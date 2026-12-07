# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.5.0] - 2026-12-07

### Added

- Releases add native `logc` binaries for Linux ARM64 (`logc-linux-arm64.tar.gz`) and Apple-silicon macOS (`logc-osx-arm64.tar.gz`), alongside win-x64, linux-x64 and osx-x64. (#427)
- Release binaries are now Native AOT executables for win-x64, linux-x64 and osx-arm64: no .NET runtime, faster startup, and a smaller download (measured on Windows: `logc.exe` 11.7 MB, from 13.6 MB trimmed single-file). Behaviour is unchanged, checked against the JIT build by `scripts/smoke-published.ps1`. (#375)
- Release binaries are now trimmed. Measured on Windows: the download drops from 32.1 MB to 8.6 MB and the executable from 37.2 MB to 13.6 MB, with behaviour checked against the untrimmed build by `scripts/smoke-published.ps1`. (#339)

### Fixed

- `bundle --recurse` now stores each file under its path relative to the source directory, so same-named files in different subdirectories are no longer written as duplicate entries and the layout is restored by `decompress`. `decompress` fails an archive that holds the same entry twice, even with `--force`, and keeps it, instead of extracting the copies over each other and deleting the archive. (#441)
- Bundle retention (`--delete-archives-older-than`) now only deletes archives whose name is the bundle's base name followed directly by the logc timestamp: a bundle named `app` no longer deletes old archives of `app-server` or any other bundle whose name starts with `app-`. (#445)
- `bundle <file> --delete-archives-older-than N` now deletes that file's old archives: the retention target is resolved before the bundle runs, instead of after the source file was deleted, when it was taken for a directory and matched nothing. (#446)
- `logc bundle` of a root directory (`C:\`, `/`) now names the archive `archive-<timestamp>...` in that root instead of building an invalid file name from the root path. (#303)
- `bundle` with no matching files now exits 0 ("No files matched; nothing bundled.") like `compress`, instead of 11; `decompress --report` accepts `JSON`/`CSV` in any case like the other commands; `logc init` refuses to overwrite an existing config file unless `--force` is given; the `--output` help text states each command's default. (#353)
- `compress --timestamp compressed --no-verify` no longer aborts the run with "Could not find file" after archiving the first file: the source size is read before the source is deleted. (#440)
- A corrupt `.br` or `.tar.br` archive no longer aborts the whole `decompress` run with exit 11: it fails that archive under `--on-error` like any other bad archive, and the run continues. (#443)
- `decompress` now checks the gzip trailer (CRC-32 and length) of `.gz` and `.tar.gz` archives, so a truncated or corrupted gzip archive fails and is kept instead of being extracted as a shorter file, reported as success and deleted. (#466)
- `decompress` now writes each extracted file under a `.partial` name and gives it its final name only once it is complete, so a failed or interrupted extraction no longer leaves a truncated file that blocks the re-run with "Extraction target already exists", and `--force` replaces an existing file only with a complete one. (#444)
- A lock that cannot be taken for a reason other than another instance no longer reports "Another instance is already processing this directory." with exit 2: a source path whose directory does not exist now prints `Source path not found` and a lock file that cannot be created (read-only or access-denied directory) prints the reason and the `--no-lock` hint, both with exit 11. (#447)
- `--min-datetime` later than `--max-datetime` is now rejected with exit 1 (`Error: --min-datetime must not be later than --max-datetime.`) instead of matching nothing and exiting 0. (#449)
- A failed, interrupted or unverifiable compress or bundle no longer leaves an archive at its final name that blocks every later run with "Output archive already exists": archives are written as `.partial` and renamed only once verified, and an archive that fails verification is kept as `.failed` for inspection. (#351)
- logc's own log file (`Logging:File:Path`, default `logs/log-.txt`) is now written next to the executable when the path is relative, instead of under whatever working directory the scheduler started it in; two unused packages (Serilog.Exceptions, System.Configuration.ConfigurationManager) are removed, which drops their trim warnings and shrinks the self-contained binary. (#364)
- A response file (`@file`) with blank lines, whitespace-only lines or indented `#` comments no longer fails with "Unrecognized command or argument": the file `logc init` generates now works after editing it as its header instructs. (#330)
- `--delete-archives-older-than` now deletes only archives named the way logc names them (and, for `bundle`, only archives of that bundle's base name), so unrelated `.zip`/`.gz`/... files in the scanned directory are no longer deleted; `compress --recurse` without `--output` now also cleans the subdirectories its archives were written to. (#352)
- When `compress` cannot delete a source after archiving it (a file another process holds open, a read-only file), the archive is now removed again, so the failed file no longer leaves an archive that makes every later run refuse it with "Output archive already exists". `bundle` does the same when its first source cannot be deleted; once a source is deleted the archive is its only copy and is kept. (#442)
- Ctrl+C during archive verification now stops the run promptly instead of after the whole archive has been re-read, a corrupt `.zst` archive is skipped under `--on-error skip` instead of aborting the whole `decompress` run, and `.tar.gz` bundles are verified in one read instead of two. (#361)
- Zstandard and LZ4 archives are now written with a content checksum (LZ4 also with block checksums), so a corrupted `.zst`, `.lz4`, `.tar.zst` or `.tar.lz4` fails verification and `decompress` instead of extracting damaged data and deleting the archive. Archives written by earlier versions have no checksum and are read as before. (#448)

### Documentation

- The reproducible-build guide now says `logc.dll` and `logc.pdb` are byte-identical across Linux and Windows builds made with the same .NET SDK and runtime, how to pin the runtime when reproducing a release, how that is kept true, and that macOS is not compared. (#350)

### Internal

- `init compress` and `init bundle` now count toward the coverage gate instead of being excluded from it. (#452)
- Elapsed time is taken with `Stopwatch.GetElapsedTime` instead of start/stop, and two guards that other code already made redundant (the response-file argument length check, the null check in date parsing) are removed; no behaviour change. (#337)
- The JSON report is written directly with `Utf8JsonWriter`, and the `Logging` configuration section is read by hand, instead of by two .NET source generators. Behaviour and the report output are unchanged (byte for byte); the generators wrote their code with the build machine's newline, which made `logc.dll` differ between Windows and Linux builds. (#345)
- The JSON report is serialized with a source-generated serializer instead of reflection, so it keeps working in trimmed builds; the report output is unchanged. (#338)
- Update Microsoft.Extensions.FileSystemGlobbing, Microsoft.Extensions.Hosting, System.Configuration.ConfigurationManager and System.IO.Hashing to 10.0.14. (#379)
- Annotate the remaining equivalent Stryker mutants (leaveOpen on Brotli decompression, the base Dispose call, and the OS case rule for duplicate entries). (#303)
- The exclude-pattern filter no longer special-cases an empty list (it already excluded nothing), and provably equivalent mutation-testing survivors are annotated for Stryker; no behaviour change. (#439)

## [0.4.3] - 2026-10-16

### Internal

- Release pipeline repairs; no change to the `logc` binary. v0.4.1 and v0.4.2 were tagged but their release runs failed, so neither published binaries, the SBOM/manifest or provenance; v0.4.3 is the first release of the 0.4.x line that does, and carries the v0.4.2 changes below. The manifest-restored CI tools (`reportgenerator`, `docfx`, `nuget-license`) are now invoked as `dotnet <tool>` (#319), and the third-party-notices step reads the policy files from `.github/license-audit/` (#323).

## [0.4.2] - 2026-10-15

### Fixed

- Archive verification now checks each zip entry's recorded CRC-32 and length, so a zip whose entry data is corrupt (but whose directory is intact) fails verification and the original file is kept instead of deleted. (#304)

## [0.4.1] - 2026-09-26

### Internal

- Runtime dependencies (`Microsoft.Extensions.Hosting`, `Microsoft.Extensions.FileSystemGlobbing`, `System.Configuration.ConfigurationManager`, `System.IO.Hashing`) move to the 10.0.12 servicing releases; no behaviour change.
- Suppressed S6667 on the three cancellation catches in the command handlers; no behaviour change — a canceled run still logs `Run canceled.` and exits with the canceled exit code. (#283)

## [0.4.0] - 2026-09-05

### Added

- `logc --version` prints the version (previously an unrecognized-option error).
- Ctrl+C cancels a run cleanly: in-flight work stops at the next safe point and the process exits with new code **4 — canceled** (previously the interrupt surfaced as an unhandled error).

### Changed

- Log output (console sink) now goes to **stderr**; stdout carries only command results, so the tool composes in pipelines.
- Report durations longer than 24 hours render as total hours (`25:00:00`) instead of wrapping; CSV report fields starting with `=`, `+`, `-` or `@` (even behind whitespace) are apostrophe-guarded against spreadsheet formula injection.
- `init` starter templates document all current formats and flags.

## [0.3.2] - 2026-09-04

### Fixed

- **Directory sources now lock the directory itself, not its parent** (#194): `logc compress /var/log/app` previously placed `.logc.lock` in `/var/log`, making scheduled jobs on sibling directories contend on the shared parent. All three commands (`compress`, `bundle`, `decompress`) now lock the directory being processed, matching ProcessLock's documented contract. **Migration note:** anything observing the lock-file location (monitoring, cleanup scripts) should look inside the source directory; file sources still lock the containing directory.

## [0.3.1] - 2026-09-03

### Fixed

- **Empty source files now produce valid archives.** .NET's `GZipStream` and the LZ4 encoder emit zero bytes when no data is ever written, so compressing an empty file produced a 0-byte, malformed `.gz`/`.lz4` that failed verification (leaving the source in place and the run degraded). Empty sources now get the canonical empty gzip member / LZ4 frame. Found by the weekly fuzz sweep's first scheduled-cadence run (seed `6ynpRrX3UoE1`).
- The weekly cross-platform differential no longer reports false divergence from macOS's locale-dependent sort collation (`LC_ALL=C`), and its issue-filing step works without a checkout (`GH_REPO`).

### Changed

- `--on-error retry:N` now backs off between attempts (200 ms x attempt, capped at 2 s) instead of retrying immediately — transient conditions like a writer rotating the file rarely clear within microseconds.

## [0.3.0] - 2026-09-01

### Added

- **Naming controls** (#188, #189): `--timestamp <modified|compressed>` selects whether archive names embed the source's last-modified time (default, stable across re-runs) or the compression time; `--name <prefix>` replaces the source file/folder name in generated archive names. Two sources resolving to the same archive name in one run are uniquified (`-2`, `-3`, ...) — this also fixes a pre-existing edge where recursed same-named files with identical modification times could silently overwrite each other's archives.
- **`--on-error <skip|fail|retry:N>`** (#190) on `compress`, `bundle` and `decompress`: `skip` (default) logs a failing item and continues; `fail` stops at the first failure and exits 11; `retry:N` (1–100) re-attempts a failing item N times before skipping it. For `bundle`, `fail` aborts the whole archive instead of shipping one that silently omits an unreadable input.
- New exit code **3 — completed with skips**: a run that finishes but skipped one or more failed items now exits 3 instead of 11, so schedulers can distinguish a degraded run from a broken one. **Migration note:** scripts that treated exit 11 as "some files failed" should also (or instead) check for exit 3; exit 11 now means the run itself failed (`--on-error fail` or a fatal error).
- **`decompress` sub-command** (#187) — extracts logc archives back out: every format (`zip`/`gz`/`brotli`/`zstd`/`lz4`), single archives and tar bundles, with `--output`, `--recurse`, `--include`/`--exclude`, `--force`, `--keep-archives`, `--no-lock` and `--report`. Safety mirrors compress's verify-then-delete: entries are confined to the destination (zip-slip protected), collisions fail the archive unless `--force`, and an archive is deleted only after every entry extracted successfully. An explicitly named file with an unknown extension falls back to magic-byte sniffing (directory scans select recognized archive extensions only; brotli excepted — the format has no signature).

### Changed

- CI: weekly cross-platform differential run (Linux/macOS/Windows × x64/ARM64 output-equivalence checks, #78) and nightly shadow testing against sampled consumer workloads (#69). No consumer-visible behavior change.

## [0.2.0] - 2026-08-31

### Added

- **Zstandard (`zstd`) and LZ4 (`lz4`) compression formats** (#3, #4) — singles as `.zst`/`.lz4`, bundles as `.tar.zst`/`.tar.lz4`, selectable via `-f zstd` / `-f lz4`.
- Compression comparison chart in the README with measured ratio, compression and decompression throughput for all five formats (#5); regenerate with `dotnet run -c Release --project benchmarks/Wolfgang.LogCompressor.Benchmarks -- --ratio`.
- Supply-chain artifacts attached to every release (#77, #86, #93): SLSA build-provenance attestation for each binary archive (verify with `gh attestation verify`), a CycloneDX SBOM (`logc.bom.json`), a reproducible-build manifest (`reproducible-build-manifest.json`), and generated `THIRD-PARTY-NOTICES.md`.
- Documentation: Architecture Decision Records under `docs/adr/` (#88), a major-version migration-guide template (#87), `docs/REPRODUCIBLE-BUILD.md` (#93), and a "Release path & compromise scope" appendix in `SECURITY.md` (#89).

### Fixed

- **Archive verification now detects truncated archives.** Modern .NET's `GZipStream`/`BrotliStream` silently return partial data on truncated input, so a torn write could previously pass verification — and verify-then-delete would remove the original. Gzip archives are now validated against their CRC-32/length trailer; brotli, zstd and LZ4 are checked against the source file's size. Found by the new property-fuzz suite.
- **`ProcessLock` race conditions on Linux** (#172): the stale-lock takeover and release paths each had a window where two instances could hold the lock simultaneously; acquisition is now a single atomic open. The `.logc.lock` file is also excluded from compression, so a run can no longer compress-and-delete its own live lock.
- **Archive names are now locale-invariant** (#83): on hosts with a non-Gregorian default calendar (e.g. `ar-SA`), embedded timestamps previously used that calendar (Hijri dates in archive names). Note: this changes generated archive names on such systems.
- Exit-code and retention-directory edge cases pinned by new tests; retention's age cutoff is exclusive by contract (a file exactly N days old is kept).

### Changed

- Test and CI hardening across the board: property-based fuzzing (CsCheck, weekly deep sweep), mutation testing enabled with a gated score floor (Stryker, floor 83%), per-PR benchmark deltas with an allocation-regression gate, OSSF Scorecard, workflow security linting (zizmor + actionlint), a transitive-dependency license audit, reproducible-build verification, and 100% line coverage across all assemblies (test code included).

## [0.1.0] - 2026-06-14

First release of `logc`, a cross-platform .NET CLI for compressing log files.

### Added

- `compress` command — produces one archive per source file.
- `bundle` command — produces a single archive containing many files.
- Three compression formats — ZIP (default), GZip (`.tar.gz`), and Brotli (`.tar.br`) — each with a selectable compression level (`fastest` / `optimal` / `smallest`).
- Filtering: `-r|--recurse`, `--older-than <days>`, and an explicit `--min-datetime` / `--max-datetime` range (mutually exclusive with `--older-than`).
- Archive integrity verification before the original is deleted — a source file is never deleted unless its archive was written and verified (`--no-verify` to skip).
- `bundle` skips unreadable files (logging a warning) and returns a non-success exit code instead of aborting; a file that was not archived is never deleted.
- Output-collision safety — an existing output archive is never overwritten, and already-compressed archives are excluded from directory enumeration so a repeated run does not re-compress its own output.
- Single-instance directory lock to prevent concurrent runs (`--no-lock` to disable).
- Archive retention via `--delete-archives-older-than <days>`.
- `init` command to generate starter response/configuration files.
- Optional JSON/CSV run report (`--report`).
- Response-file support (`@args.txt`) for repeatable scheduled jobs.
- Structured logging via Serilog (console + file sinks).
- Self-contained, per-platform release archives for `win-x64`, `linux-x64`, and `osx-x64` (each bundles the single-file `logc` executable plus its `AppSettings.json`); no .NET runtime required on the target. Distributed via GitHub Releases, not NuGet.

[Unreleased]: https://github.com/Chris-Wolfgang/Log-Compressor/compare/v0.5.0...HEAD
[0.5.0]: https://github.com/Chris-Wolfgang/Log-Compressor/compare/v0.4.3...v0.5.0
[0.4.3]: https://github.com/Chris-Wolfgang/Log-Compressor/compare/v0.4.2...v0.4.3
[0.4.2]: https://github.com/Chris-Wolfgang/Log-Compressor/compare/v0.4.1...v0.4.2
[0.4.1]: https://github.com/Chris-Wolfgang/Log-Compressor/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/Chris-Wolfgang/Log-Compressor/compare/v0.3.2...v0.4.0
[0.3.2]: https://github.com/Chris-Wolfgang/Log-Compressor/compare/v0.3.1...v0.3.2
[0.3.1]: https://github.com/Chris-Wolfgang/Log-Compressor/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/Chris-Wolfgang/Log-Compressor/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/Chris-Wolfgang/Log-Compressor/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/Chris-Wolfgang/Log-Compressor/releases/tag/v0.1.0
