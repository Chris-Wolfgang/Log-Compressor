# Review flow map — Log-Compressor

The thorough code review (`claude-sessions/standards/code-review.md`) uses this map. A **file pass** reads every file. A **flow pass** traces each flow below end to end, through every file it crosses, and checks the invariants listed against it. When a reviewer finds a flow that is missing, they add it here in the ledger PR.

`logc` is a console application (`src/Wolfgang.LogCompressor`, `IsPackable=false`), shipped as self-contained and native AOT binaries rather than a NuGet package (ADR 0001, 0007). Its flows are the CLI commands.

## Areas

A file belongs to the first area whose pattern it matches.

| # | Area | Paths | Files | Lines (approx.) |
|---|---|---|---|---|
| 1 | src-benchmarks-docs | `src/`, `benchmarks/`, `examples/`, `docs/`, `docfx_project/`, `changelog/`, root `*.md`, `LICENSE` | 112 | 9.8k |
| 2 | tests | `tests/` | 59 | 11.9k |
| 3 | ci-build | `.github/`, `scripts/`, `.githooks/`, `.config/`, and the root build and config files (`Directory.Build.*`, `.editorconfig`, `.globalconfig`, `BannedSymbols.txt`, `global.json`, `*.slnx`, `coverlet.runsettings`, `.gitleaks*`, `.gitattributes`, `.gitignore`, `.template-version`) | 74 | 15.4k |

## Invariants

| Id | Name | Meaning |
|---|---|---|
| I1 | verify-then-delete | An original file is deleted only after its archive is fully written, closed, moved from `.partial` to its final name and (unless `--no-verify`) verified (ADR 0003). A failed verify leaves the original and moves the archive to `.failed`; no path loses data. |
| I2 | atomic-output | Archives are written to `ArchiveWorkFile` `.partial` paths and renamed into place without overwriting an existing archive; `.partial` / `.failed` / lock files are never picked up as inputs; partial files are cleaned up on failure and cancellation. |
| I3 | safe-extract | Decompression never writes outside the output directory (the `GetFullPath` + `StartsWith` guard in `DecompressService`); existing targets are overwritten only with `--force`; archives are deleted only after a successful extraction and only without `--keep-archives`. |
| I4 | integrity | Every `CompressionFormat` (zip, gz, brotli, zstd, lz4), single-file and bundled (tar inside the stream codecs), round-trips byte for byte; `ArchiveVerifier`, `HashingReadStream` (CRC-32) and `GZipTrailerCheckingStream` detect truncation and corruption instead of reporting success. |
| I5 | single-instance | `ProcessLock` allows one `logc` run per directory unless `--no-lock`; the lock is released on every exit path; a held lock gives `ExitCode.AlreadyRunning` and processes nothing. |
| I6 | exit-codes | Each outcome maps to its documented `ExitCode` (`Success`, `InvalidArguments`, `AlreadyRunning`, `CompletedWithSkips`, `Canceled`, `UnhandledException`); `--on-error skip|fail|retry:N` (`ErrorPolicy` / `OnErrorMode`) is honoured exactly. |
| I7 | time-and-culture | File selection by `--older-than`, `--min-datetime` / `--max-datetime` and `--timestamp`, archive naming and retention use the injected `TimeProvider`; date options parse with the current culture per ADR 0004 and the result does not depend on the host time zone beyond what is documented. |
| I8 | cancel | Ctrl+C / host shutdown stops the run promptly, cleans up `.partial` files, keeps originals, and exits with `Canceled`. |
| I9 | aot-trim | The published single-file, trimmed and native AOT binaries behave exactly like the un-trimmed build (ADR 0006, 0007; 0005 is superseded): command parsing, `--report json`, `logc init` response files; `smoke-published.ps1` checks the real binary. |
| I10 | fail-closed | A CI or release gate that cannot evaluate fails instead of passing. Coverage, mutation (`docs/stryker-baseline.json`) and benchmark floors read real results. |

## Flows

| Id | Flow | Path | Invariants |
|---|---|---|---|
| F1 | Compress files individually | `Program` → `Compress` command (`SharedOptions`, `RunOptionValidation`) → `ProcessLock` → `FileFilterService` → `CompressService.ExecuteAsync` → `CompressWithPolicyAsync` → `CompressFileAsync` → `CompressionStrategyFactory` / `*CompressionStrategy` → `FileNamingService.GetCompressedFileName` → `.partial` → `ArchiveVerifier.VerifyAsync` → move into place → delete original → `CompressionResult` | I1 I2 I4 I5 I6 I7 I8 |
| F2 | Bundle into one archive | `Bundle` command → `ProcessLock` → `FileFilterService` → `BundleService.ExecuteAsync` → `ResolveTarget` → `CompressAndDeleteAsync` (strategy bundle: zip, or tar inside the stream codec) → `FileNamingService.GetBundleFileName` → verify → delete originals | I1 I2 I4 I5 I6 I7 I8 |
| F3 | Decompress | `Decompress` command (`--include` / `--exclude`, `-o`, `--force`, `--keep-archives`) → `ProcessLock` → `DecompressService` → per-format decode / tar entry extraction → path guard → archive deletion | I3 I4 I5 I6 I8 |
| F4 | Retention | `--delete-archives-older-than` → `RetentionService.DeleteOldArchives` (`IsArchiveFile`, `TimeProvider`) | I7 I2 |
| F5 | Reports | `--report json|csv` / `--report-path` → `ReportService` → `CompressionResult` list → report file | I6 I9 |
| F6 | Starter configuration | `Init` / `InitCompress` / `InitBundle` commands → generated response file → `ResponseFileSanitizer.SanitizeAsync` / `SanitizedArguments` on the next run | I6 I9 |
| F7 | Host, logging and errors | `Program` → `IHostBuilderExtensions` → `LoggingOptionsBinder` / `SerilogConfigurator` (`ConsoleSinkOptions`, `FileSinkOptions`, `-l|--level`) → `LockFailureConsole` / `ProcessLockFailure` → `ExitCode` | I5 I6 I8 |
| F8 | Release binaries | `Directory.Build.*` → `release.yaml` (`validate-release`, `publish-binaries`: self-contained / trimmed / native AOT per RID; the NuGet jobs no-op because `IsPackable=false`) → `smoke-published.ps1` → reproducible build / SBOM / `sbom-and-manifest` | I9 I10 |
| F9 | CI gates | `pr.yaml` stages, `build-pr.ps1`, `tfm-parity.ps1`, coverage, stryker, fuzz, integration, shadow workload (`New-ShadowCorpus.py`), cross-platform differential, benchmarks (`Compare-Benchmarks.py`), CodeQL / semgrep / zizmor / actionlint / license audit / security scans | I10 I4 I9 |
