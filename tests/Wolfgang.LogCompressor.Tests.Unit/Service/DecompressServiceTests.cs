using System.IO.Compression;
using Microsoft.Extensions.Logging;
using NSubstitute;
using Wolfgang.LogCompressor.Abstraction;
using Wolfgang.LogCompressor.Model;
using Wolfgang.LogCompressor.Service;

namespace Wolfgang.LogCompressor.Tests.Unit.Service;

public sealed class DecompressServiceTests : IDisposable
{
    private readonly TempDirectory _tempDir = new();
    private readonly IFileSystem _fileSystem = Substitute.For<IFileSystem>();
    private readonly DecompressService _sut;
    private readonly Dictionary<string, MemoryStream> _written = new(StringComparer.Ordinal);



    public DecompressServiceTests()
    {
        var fileFilter = new FileFilterService(TimeProvider.System);
        _sut = new DecompressService(_fileSystem, fileFilter, Substitute.For<ILogger<DecompressService>>());

        _fileSystem.CreateWrite(Arg.Any<string>()).Returns(call =>
        {
            var stream = new MemoryStream();
            _written[call.Arg<string>()] = stream;
            return stream;
        });

        // Entries are written under .partial and then moved (#444): follow the
        // move so _written is keyed by the final names.
        _fileSystem.When(f => f.MoveFile(Arg.Any<string>(), Arg.Any<string>(), Arg.Any<bool>())).Do(call =>
        {
            if (_written.Remove(call.ArgAt<string>(0), out var stream))
            {
                _written[call.ArgAt<string>(1)] = stream;
            }
        });
    }



    private static byte[] ZipBytes(params (string Name, string Content)[] entries)
    {
        using var buffer = new MemoryStream();
        using (var zip = new ZipArchive(buffer, ZipArchiveMode.Create, leaveOpen: true))
        {
            foreach (var (name, content) in entries)
            {
                var entry = zip.CreateEntry(name);
                using var stream = entry.Open();
                var bytes = System.Text.Encoding.UTF8.GetBytes(content);
                stream.Write(bytes);
            }
        }

        return buffer.ToArray();
    }



    private static byte[] GzBytes(string content)
    {
        using var buffer = new MemoryStream();
        using (var gz = new GZipStream(buffer, CompressionLevel.Fastest, leaveOpen: true))
        {
            gz.Write(System.Text.Encoding.UTF8.GetBytes(content));
        }

        return buffer.ToArray();
    }



    private string SetupSingleArchive(string name, byte[] bytes)
    {
        // A REAL file backs the FileInfo: the service materializes Length,
        // and real paths keep Windows/Unix path semantics honest.
        var path = Path.Combine(_tempDir.Path, name);
        File.WriteAllBytes(path, bytes);
        _fileSystem.FileExists(path).Returns(returnThis: true);
        _fileSystem.GetFileInfo(path).Returns(new FileInfo(path));
        _fileSystem.OpenRead(path).Returns(_ => new MemoryStream(bytes));
        _fileSystem.DirectoryExists(Arg.Any<string>()).Returns(returnThis: true);
        return path;
    }



    public void Dispose()
    {
        _tempDir.Dispose();
    }



    [Fact]
    public async Task ExecuteAsync_when_nullOptions_expected_throws()
    {
        await Assert.ThrowsAsync<ArgumentNullException>(() => _sut.ExecuteAsync(null!));
    }



    [Fact]
    public async Task ExecuteAsync_when_sourceMissing_expected_fileNotFound()
    {
        _fileSystem.FileExists("/tmp/nope").Returns(returnThis: false);
        _fileSystem.DirectoryExists("/tmp/nope").Returns(returnThis: false);

        var ex = await Assert.ThrowsAsync<FileNotFoundException>(
            () => _sut.ExecuteAsync(new DecompressionOptions { SourcePath = "/tmp/nope" }));

        Assert.Contains("Source path not found: /tmp/nope", ex.Message, StringComparison.Ordinal);
    }



    [Fact]
    public async Task ExecuteAsync_when_zipWithEntries_expected_allExtractedAndArchiveDeleted()
    {
        var archive = SetupSingleArchive("bundle.zip", ZipBytes(("a.log", "alpha"), ("sub/b.log", "beta")));
        // Substitute default: FileExists is false for every other path.

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive });

        var result = Assert.Single(results);
        Assert.True(result.Success);
        Assert.Equal(2, _written.Count);
        Assert.Contains(_written.Keys, k => k.EndsWith("a.log", StringComparison.Ordinal));
        Assert.Contains(_written.Keys, k => k.Replace('\\', '/').EndsWith("sub/b.log", StringComparison.Ordinal));
        Assert.Equal("alpha", System.Text.Encoding.UTF8.GetString(
            _written.First(kv => kv.Key.EndsWith("a.log", StringComparison.Ordinal)).Value.ToArray()));
        _fileSystem.Received(1).DeleteFile(archive);
    }



    [Fact]
    public async Task ExecuteAsync_when_keepArchives_expected_archiveNotDeleted()
    {
        var archive = SetupSingleArchive("bundle.zip", ZipBytes(("a.log", "alpha")));
        // Substitute default: FileExists is false for every other path.

        var results = await _sut.ExecuteAsync(
            new DecompressionOptions { SourcePath = archive, KeepArchives = true });

        Assert.True(Assert.Single(results).Success);
        _fileSystem.DidNotReceive().DeleteFile(Arg.Any<string>());
    }



    [Fact]
    public async Task ExecuteAsync_when_targetExists_withoutForce_expected_failureAndArchiveKept()
    {
        var archive = SetupSingleArchive("bundle.zip", ZipBytes(("a.log", "alpha")));
        // Every extraction target already exists.
        _fileSystem.FileExists(Arg.Is<string>(p => !string.Equals(p, archive, StringComparison.Ordinal))).Returns(returnThis: true);

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive });

        var result = Assert.Single(results);
        Assert.False(result.Success);
        Assert.Contains("--force", result.ErrorMessage, StringComparison.Ordinal);
        _fileSystem.DidNotReceive().DeleteFile(Arg.Any<string>());
    }



    [Fact]
    public async Task ExecuteAsync_when_targetExists_withForce_expected_overwritten()
    {
        var archive = SetupSingleArchive("bundle.zip", ZipBytes(("a.log", "alpha")));
        _fileSystem.FileExists(Arg.Is<string>(p => !string.Equals(p, archive, StringComparison.Ordinal))).Returns(returnThis: true);

        var results = await _sut.ExecuteAsync(
            new DecompressionOptions { SourcePath = archive, Force = true });

        Assert.True(Assert.Single(results).Success);
        Assert.Single(_written);
    }



    [Fact]
    public async Task ExecuteAsync_when_zipHasDuplicateEntry_withForce_expected_failureAndArchiveKept()
    {
        // An archive from an older recursive bundle can name the same file
        // twice; extracting it would overwrite the first copy and then delete
        // the archive, so it fails even under --force (#441).
        var archive = SetupSingleArchive("dup.zip", ZipBytes(("app.log", "AAA"), ("app.log", "BBB")));

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive, Force = true });

        var result = Assert.Single(results);
        Assert.False(result.Success);
        Assert.Contains("more than one entry", result.ErrorMessage, StringComparison.Ordinal);
        _fileSystem.DidNotReceive().DeleteFile(archive);
    }



    [Fact]
    public async Task ExecuteAsync_when_tarHasDuplicateEntry_withForce_expected_failureAndArchiveKept()
    {
        var archive = SetupSingleArchive("dup.tar.gz", TarGzBytes(("app.log", "AAA"), ("app.log", "BBB")));

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive, Force = true });

        var result = Assert.Single(results);
        Assert.False(result.Success);
        Assert.Contains("more than one entry", result.ErrorMessage, StringComparison.Ordinal);
        _fileSystem.DidNotReceive().DeleteFile(archive);
    }



    [Fact]
    public async Task ExecuteAsync_when_entryFailsMidway_expected_partialDeletedAndNothingAtFinalName()
    {
        // #444: a corrupt stream fails while the entry is being written; the
        // truncated output must not stay at the final name.
        var archive = SetupSingleArchive("bad.br", Enumerable.Repeat((byte)0xFF, 64).ToArray());
        var destination = Path.Combine(_tempDir.Path, "bad");
        var partial = destination + ".partial";
        _fileSystem.FileExists(destination).Returns(returnThis: false);
        _fileSystem.When(f => f.CreateWrite(partial)).Do(_ => _fileSystem.FileExists(partial).Returns(returnThis: true));

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive });

        Assert.False(Assert.Single(results).Success);
        _fileSystem.Received(1).CreateWrite(partial);
        _fileSystem.Received(1).DeleteFile(partial);
        _fileSystem.DidNotReceive().MoveFile(Arg.Any<string>(), destination, Arg.Any<bool>());
        _fileSystem.DidNotReceive().CreateWrite(destination);
    }



    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task ExecuteAsync_when_entryComplete_expected_partialMovedToFinalNameWithForceAsOverwrite(bool force)
    {
        var archive = SetupSingleArchive("app.gz", GzBytes("log line"));
        var destination = Path.Combine(_tempDir.Path, "app");

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive, Force = force });

        Assert.True(Assert.Single(results).Success);
        _fileSystem.Received(1).MoveFile(destination + ".partial", destination, force);
    }



    [Fact]
    public async Task ExecuteAsync_when_zipSlipEntry_expected_failureAndArchiveKept()
    {
        var archive = SetupSingleArchive("evil.zip", ZipBytes(("../evil.txt", "pwned")));
        // Substitute default: FileExists is false for every other path.

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive });

        var result = Assert.Single(results);
        Assert.False(result.Success);
        Assert.Contains("escapes", result.ErrorMessage, StringComparison.Ordinal);
        Assert.Empty(_written);
        _fileSystem.DidNotReceive().DeleteFile(Arg.Any<string>());
    }



    [Fact]
    public async Task ExecuteAsync_when_rawGz_expected_suffixStrippedOutputName()
    {
        var archive = SetupSingleArchive("app-2026-01-05_09-30-00.gz", GzBytes("log line"));
        // Substitute default: FileExists is false for every other path.

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive });

        Assert.True(Assert.Single(results).Success);
        var written = Assert.Single(_written);
        Assert.EndsWith("app-2026-01-05_09-30-00", written.Key, StringComparison.Ordinal);
        Assert.Equal("log line", System.Text.Encoding.UTF8.GetString(written.Value.ToArray()));
    }



    [Fact]
    public async Task ExecuteAsync_when_unknownExtension_withGzipMagic_expected_sniffedAndExtracted()
    {
        var archive = SetupSingleArchive("mystery.bin", GzBytes("sniffed"));
        // Substitute default: FileExists is false for every other path.

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive });

        Assert.True(Assert.Single(results).Success);
        var written = Assert.Single(_written);
        Assert.EndsWith("mystery.bin.extracted", written.Key, StringComparison.Ordinal);
        Assert.Equal("sniffed", System.Text.Encoding.UTF8.GetString(written.Value.ToArray()));
    }



    [Fact]
    public async Task ExecuteAsync_when_unknownExtension_withUnknownMagic_expected_failure()
    {
        var archive = SetupSingleArchive("mystery.bin", [0x00, 0x01, 0x02, 0x03, 0x04]);

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive });

        var result = Assert.Single(results);
        Assert.False(result.Success);
        Assert.Contains("brotli", result.ErrorMessage, StringComparison.OrdinalIgnoreCase);
    }



    [Fact]
    public void Ctor_when_anyDependencyNull_expected_throwsWithParamName()
    {
        var fileFilter = new FileFilterService(TimeProvider.System);
        var logger = Substitute.For<ILogger<DecompressService>>();

        Assert.Equal("fileSystem", Assert.Throws<ArgumentNullException>(() => new DecompressService(null!, fileFilter, logger)).ParamName);
        Assert.Equal("fileFilter", Assert.Throws<ArgumentNullException>(() => new DecompressService(_fileSystem, null!, logger)).ParamName);
        Assert.Equal("logger", Assert.Throws<ArgumentNullException>(() => new DecompressService(_fileSystem, fileFilter, null!)).ParamName);
    }



    [Fact]
    public async Task ExecuteAsync_when_retriesExhausted_expected_exactAttemptCount()
    {
        var bad = SetupSingleArchive("bad.zip", [0x50, 0x4B, 0x03, 0x04, 0xFF, 0xFF]);
        var attempts = 0;
        _fileSystem.OpenRead(bad).Returns(_ =>
        {
            attempts++;
            return new MemoryStream([0x50, 0x4B, 0x03, 0x04, 0xFF, 0xFF]);
        });

        var results = await _sut.ExecuteAsync(new DecompressionOptions
        {
            SourcePath = bad,
            OnError = new ErrorPolicy { RetryCount = 1 }
        });

        // Exactly 1 initial attempt + 1 retry.
        Assert.False(Assert.Single(results).Success);
        Assert.Equal(2, attempts);
    }



    [Fact]
    public async Task ExecuteAsync_when_recurse_expected_subdirectoriesScanned()
    {
        var dir = _tempDir.Path;
        var archive = SetupSingleArchive("a.zip", ZipBytes(("a.log", "a")));
        _fileSystem.FileExists(dir).Returns(returnThis: false);
        _fileSystem.EnumerateFiles(dir, "*", SearchOption.AllDirectories).Returns([archive]);

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = dir, Recurse = true });

        Assert.Single(results);
        _fileSystem.Received(1).EnumerateFiles(dir, "*", SearchOption.AllDirectories);
        _fileSystem.DidNotReceive().EnumerateFiles(dir, "*", SearchOption.TopDirectoryOnly);
    }



    [Fact]
    public async Task ExecuteAsync_when_tarGzExtracted_expected_byteCountSummed()
    {
        var archive = SetupSingleArchive("counted.tar.gz", TarGzBytes(("a.log", "abc"), ("b.log", "hello")));

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive });

        var result = Assert.Single(results);
        Assert.True(result.Success);
        // 3 + 5 bytes across the two tar entries.
        Assert.Equal(8, result.CompressedSize);
    }



    [Fact]
    public async Task ExecuteAsync_when_zipContainsDirectoryEntry_expected_onlyFilesWritten()
    {
        byte[] bytes;
        using (var buffer = new MemoryStream())
        {
            using (var zip = new ZipArchive(buffer, ZipArchiveMode.Create, leaveOpen: true))
            {
                zip.CreateEntry("sub/");
                var entry = zip.CreateEntry("sub/a.log");
                using var s = entry.Open();
                s.Write("abc"u8);
            }

            bytes = buffer.ToArray();
        }
        var archive = SetupSingleArchive("dirs.zip", bytes);

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive });

        // The directory entry is skipped; only the file contributes bytes.
        Assert.True(Assert.Single(results).Success);
        Assert.Equal(3, results[0].CompressedSize);
        Assert.EndsWith("a.log", Assert.Single(_written.Keys), StringComparison.Ordinal);
    }



    [Fact]
    public async Task ExecuteAsync_when_tarContainsDirectoryEntry_expected_onlyFilesWritten()
    {
        var archive = SetupSingleArchive("dirs.tar.gz", TarGzBytesWithDirectory("sub", ("sub/a.log", "abc")));

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive });

        Assert.True(Assert.Single(results).Success);
        Assert.Equal(3, results[0].CompressedSize);
        Assert.EndsWith("a.log", Assert.Single(_written.Keys), StringComparison.Ordinal);
    }



    private static byte[] TarGzBytes(params (string Name, string Content)[] entries)
    {
        using var tarBuffer = new MemoryStream();
        using (var writer = new System.Formats.Tar.TarWriter(tarBuffer, leaveOpen: true))
        {
            foreach (var (name, content) in entries)
            {
                var entry = new System.Formats.Tar.PaxTarEntry(System.Formats.Tar.TarEntryType.RegularFile, name)
                {
                    DataStream = new MemoryStream(System.Text.Encoding.UTF8.GetBytes(content))
                };
                writer.WriteEntry(entry);
            }
        }

        return GzipBytes(tarBuffer.ToArray());
    }



    private static byte[] TarGzBytesWithDirectory(string directoryName, params (string Name, string Content)[] entries)
    {
        using var tarBuffer = new MemoryStream();
        using (var writer = new System.Formats.Tar.TarWriter(tarBuffer, leaveOpen: true))
        {
            writer.WriteEntry(new System.Formats.Tar.PaxTarEntry(System.Formats.Tar.TarEntryType.Directory, directoryName));
            foreach (var (name, content) in entries)
            {
                var entry = new System.Formats.Tar.PaxTarEntry(System.Formats.Tar.TarEntryType.RegularFile, name)
                {
                    DataStream = new MemoryStream(System.Text.Encoding.UTF8.GetBytes(content))
                };
                writer.WriteEntry(entry);
            }
        }

        return GzipBytes(tarBuffer.ToArray());
    }



    private static byte[] GzipBytes(byte[] content)
    {
        using var buffer = new MemoryStream();
        using (var gz = new GZipStream(buffer, CompressionLevel.Fastest, leaveOpen: true))
        {
            gz.Write(content);
        }

        return buffer.ToArray();
    }



    private static byte[] ZstdBytes(string content)
    {
        using var buffer = new MemoryStream();
        using (var z = new ZstdSharp.CompressionStream(buffer, leaveOpen: true))
        {
            z.Write(System.Text.Encoding.UTF8.GetBytes(content));
        }

        return buffer.ToArray();
    }



    private static byte[] Lz4Bytes(string content)
    {
        using var buffer = new MemoryStream();
        using (var l = K4os.Compression.LZ4.Streams.LZ4Stream.Encode(buffer, leaveOpen: true))
        {
            l.Write(System.Text.Encoding.UTF8.GetBytes(content));
        }

        return buffer.ToArray();
    }



    [Theory]
    [InlineData("zip")]
    [InlineData("zst")]
    [InlineData("lz4")]
    public async Task ExecuteAsync_when_unknownExtension_withKnownMagic_expected_sniffed(string flavor)
    {
        var bytes = flavor switch
        {
            "zip" => ZipBytes(("a.log", "z")),
            "zst" => ZstdBytes("z"),
            _ => Lz4Bytes("z")
        };
        var archive = SetupSingleArchive($"mystery-{flavor}.dat", bytes);

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive });

        Assert.True(Assert.Single(results).Success);
    }



    [Fact]
    public async Task ExecuteAsync_when_fileTooSmallToSniff_expected_failure()
    {
        var archive = SetupSingleArchive("tiny.dat", [0x01, 0x02]);

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive });

        var result = Assert.Single(results);
        Assert.False(result.Success);
        Assert.Contains("too small", result.ErrorMessage, StringComparison.Ordinal);
    }



    [Fact]
    public async Task ExecuteAsync_when_entryParentDirectoryMissing_expected_created()
    {
        var archive = SetupSingleArchive("nested.zip", ZipBytes(("deep/nested/a.log", "x")));
        // Output dir exists, but the entry's nested parents do not.
        _fileSystem.DirectoryExists(Arg.Is<string>(p => p.Contains("deep", StringComparison.Ordinal)))
            .Returns(returnThis: false);

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive });

        Assert.True(Assert.Single(results).Success);
        _fileSystem.Received().CreateDirectory(Arg.Is<string>(p => p.Contains("deep", StringComparison.Ordinal)));
    }



    [Fact]
    public async Task ExecuteAsync_when_outputPathHasTrailingSeparator_expected_entriesExtracted()
    {
        // Regression (review finding): GetFullPath preserves a trailing
        // separator, and the old prefix check built "root//" which rejected
        // every valid entry as an escape.
        var archive = SetupSingleArchive("t.zip", ZipBytes(("a.log", "x")));
        var outputDir = Path.Combine(_tempDir.Path, "out") + Path.DirectorySeparatorChar;

        var results = await _sut.ExecuteAsync(new DecompressionOptions
        {
            SourcePath = archive,
            OutputPath = outputDir
        });

        Assert.True(Assert.Single(results).Success);
        Assert.Single(_written);
    }



    [Fact]
    public async Task ExecuteAsync_when_skipMode_withFailureFirst_expected_laterArchivesStillProcessed()
    {
        var dir = _tempDir.Path;
        var bad = SetupSingleArchive("bad.zip", [0x50, 0x4B, 0x03, 0x04, 0xFF, 0xFF]);
        var good = SetupSingleArchive("good.zip", ZipBytes(("a.log", "a")));
        _fileSystem.FileExists(dir).Returns(returnThis: false);
        _fileSystem.EnumerateFiles(dir, "*", SearchOption.TopDirectoryOnly).Returns([bad, good]);

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = dir });

        // Default skip mode: a failure must not stop the run.
        Assert.Equal(2, results.Count);
        Assert.False(results[0].Success);
        Assert.True(results[1].Success);
    }



    [Fact]
    public async Task ExecuteAsync_when_outputDirMissing_expected_createdExactlyOnce()
    {
        var archive = SetupSingleArchive("a.zip", ZipBytes(("a.log", "a")));
        // Missing on the pre-extraction check, present when the per-entry
        // parent guard looks again after creation.
        _fileSystem.DirectoryExists(Arg.Any<string>()).Returns(returnThis: false, returnThese: true);

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive });

        Assert.True(Assert.Single(results).Success);
        _fileSystem.Received(1).CreateDirectory(Arg.Any<string>());
    }



    [Fact]
    public async Task ExecuteAsync_when_zipExtracted_expected_byteCountAndOutputDirReported()
    {
        var archive = SetupSingleArchive("counted.zip", ZipBytes(("a.log", "abc"), ("b.log", "hello")));

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive });

        var result = Assert.Single(results);
        Assert.True(result.Success);
        // 3 + 5 extracted bytes, reported against the archive's own directory.
        Assert.Equal(8, result.CompressedSize);
        Assert.Equal(_tempDir.Path, result.OutputPath);
        // Every directory already existed — nothing may be created.
        _fileSystem.DidNotReceive().CreateDirectory(Arg.Any<string>());
    }



    [Fact]
    public async Task ExecuteAsync_when_onErrorRetry_expected_secondAttemptSucceeds()
    {
        var bytes = ZipBytes(("a.log", "hello"));
        var archive = SetupSingleArchive("flaky.zip", bytes);
        // Unreadable once (transient lock), readable on the retry.
        var attempts = 0;
        _fileSystem.OpenRead(archive).Returns(_ =>
            ++attempts == 1 ? throw new IOException("locked") : new MemoryStream(bytes));

        var results = await _sut.ExecuteAsync(new DecompressionOptions
        {
            SourcePath = archive,
            OnError = new ErrorPolicy { RetryCount = 1 }
        });

        var result = Assert.Single(results);
        Assert.True(result.Success);
        Assert.Equal(2, attempts);
    }



    [Fact]
    public async Task ExecuteAsync_when_onErrorFail_expected_stopsAtFirstFailure()
    {
        var dir = _tempDir.Path;
        // First archive is corrupt (garbage after the zip magic), second is valid.
        var bad = SetupSingleArchive("bad.zip", [0x50, 0x4B, 0x03, 0x04, 0xFF, 0xFF]);
        var good = SetupSingleArchive("good.zip", ZipBytes(("a.log", "a")));
        _fileSystem.FileExists(dir).Returns(returnThis: false);
        _fileSystem.EnumerateFiles(dir, "*", SearchOption.TopDirectoryOnly).Returns([bad, good]);

        var results = await _sut.ExecuteAsync(new DecompressionOptions
        {
            SourcePath = dir,
            OnError = new ErrorPolicy { Mode = OnErrorMode.Fail }
        });

        var result = Assert.Single(results);
        Assert.False(result.Success);
        _fileSystem.DidNotReceive().OpenRead(good);
    }



    [Fact]
    public async Task ExecuteAsync_when_directorySource_expected_onlyRecognizedArchivesSelected()
    {
        var dir = _tempDir.Path;
        var zipPath = SetupSingleArchive("a.zip", ZipBytes(("a.log", "a")));
        var gzPath = SetupSingleArchive("b.gz", GzBytes("b"));
        var txtPath = Path.Combine(dir, "readme.txt");
        File.WriteAllText(txtPath, "not an archive");
        _fileSystem.FileExists(dir).Returns(returnThis: false);
        _fileSystem.EnumerateFiles(dir, "*", SearchOption.TopDirectoryOnly)
            .Returns([zipPath, txtPath, gzPath]);

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = dir });

        Assert.Equal(2, results.Count);
        Assert.All(results, r => Assert.True(r.Success));
        _fileSystem.DidNotReceive().OpenRead(txtPath);
    }


    [Fact]
    public async Task ExecuteAsync_when_tokenAlreadyCanceled_expected_canceledBeforeTheArchiveIsOpened()
    {
        var archive = SetupSingleArchive("a.gz", GzBytes("a"));
        using var cancellation = new CancellationTokenSource();
        await cancellation.CancelAsync();

        await Assert.ThrowsAnyAsync<OperationCanceledException>
        (
            () => _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive }, cancellation.Token)
        );

        // The per-archive check must stop the run before the archive is read or an
        // output file is created; the copy observing the token later is too late.
        _fileSystem.DidNotReceive().OpenRead(Arg.Any<string>());
        _fileSystem.DidNotReceive().CreateWrite(Arg.Any<string>());
    }



    [Theory]
    [InlineData("bad.zst", true)]
    [InlineData("bad.lz4", false)]
    public async Task ExecuteAsync_when_zstdOrLz4StreamCorrupt_expected_archiveSkippedAndRunContinues(string badName, bool zstd)
    {
        // A decoder that throws its own exception type for corrupt input must
        // not escape the per-archive handler: under the default --on-error skip
        // the bad archive fails and the next one is still extracted (#354).
        var dir = _tempDir.Path;
        var valid = zstd
            ? ZstdBytes(new string('x', 4096) + "tail")
            : Lz4Bytes(new string('x', 4096) + "tail");
        var corrupt = valid.ToArray();
        for (var i = 4; i < corrupt.Length; i++)
        {
            corrupt[i] = (byte)(corrupt[i] ^ 0xA5);
        }

        var bad = SetupSingleArchive(badName, corrupt);
        var good = SetupSingleArchive("good.gz", GzBytes("good"));
        _fileSystem.FileExists(dir).Returns(returnThis: false);
        _fileSystem.EnumerateFiles(dir, "*", SearchOption.TopDirectoryOnly).Returns([bad, good]);

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = dir });

        Assert.Equal(2, results.Count);
        Assert.False(results[0].Success);
        Assert.True(results[1].Success);
    }



    [Theory]
    [InlineData("bad.br")]
    [InlineData("bad.tar.br")]
    public async Task ExecuteAsync_when_brotliStreamCorrupt_expected_archiveSkippedAndRunContinues(string badName)
    {
        // BrotliStream throws InvalidOperationException ("Decoder ran into
        // invalid data") for corrupt input; under the default --on-error skip
        // the bad archive fails and the next one is still extracted (#443).
        var dir = _tempDir.Path;
        var corrupt = Enumerable.Repeat((byte)0xFF, 64).ToArray();

        var bad = SetupSingleArchive(badName, corrupt);
        var good = SetupSingleArchive("good.gz", GzBytes("good"));
        _fileSystem.FileExists(dir).Returns(returnThis: false);
        _fileSystem.EnumerateFiles(dir, "*", SearchOption.TopDirectoryOnly).Returns([bad, good]);

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = dir });

        Assert.Equal(2, results.Count);
        Assert.False(results[0].Success);
        Assert.True(results[1].Success);
    }



    [Fact]
    public async Task ExecuteAsync_when_outputPathGiven_expected_entriesWrittenUnderOutputPath()
    {
        // Kills the #303 survivor that drops `options.OutputPath ??`: the entries
        // would land beside the archive instead of under --output.
        var archive = SetupSingleArchive("o.zip", ZipBytes(("a.log", "x")));
        var outputDir = Path.Combine(_tempDir.Path, "elsewhere");

        var results = await _sut.ExecuteAsync(new DecompressionOptions
        {
            SourcePath = archive,
            OutputPath = outputDir
        });

        Assert.True(Assert.Single(results).Success);
        Assert.Equal
        (
            Path.Combine(Path.GetFullPath(outputDir), "a.log"),
            Path.GetFullPath(Assert.Single(_written).Key)
        );
    }



    [Fact]
    public async Task ExecuteAsync_when_nonBrotliArchiveThrowsInvalidOperation_expected_exceptionPropagates()
    {
        // Kills the #303 Logical survivor in IsArchiveFailure (&& -> ||): only the
        // Brotli kinds count InvalidOperationException as a bad archive; for any
        // other kind it is a programming error and must surface (#443).
        var archive = SetupSingleArchive("a.gz", GzBytes("x"));
        _fileSystem.CreateWrite(Arg.Any<string>()).Returns(_ => throw new InvalidOperationException("not an archive failure"));

        await Assert.ThrowsAsync<InvalidOperationException>(() => _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive }));
    }



    [Fact]
    public async Task ExecuteAsync_when_zipEntriesDifferOnlyInCase_expected_duplicateUnlessLinux()
    {
        // Kills the #303 Conditional survivor in NewEntrySet that matches the
        // running OS's opposite: "App.log" and "app.log" are one file on Windows
        // and macOS, two on Linux. (Each OS kills one of the two mutants.)
        var archive = SetupSingleArchive("case.zip", ZipBytes(("App.log", "AAA"), ("app.log", "BBB")));

        var results = await _sut.ExecuteAsync(new DecompressionOptions { SourcePath = archive, Force = true });

        // One branch-free assertion so every line runs on every OS (the test
        // assembly is gated at 100% line coverage). Off Linux the first entry is
        // written before the second is rejected as a duplicate.
        var caseSensitive = OperatingSystem.IsLinux();
        var result = Assert.Single(results);
        Assert.Equal
        (
            (caseSensitive, caseSensitive ? 2 : 1, !caseSensitive),
            (result.Success, _written.Count, result.ErrorMessage?.Contains("more than one entry", StringComparison.Ordinal) == true)
        );
    }
}
