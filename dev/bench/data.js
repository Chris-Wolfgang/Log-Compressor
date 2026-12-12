window.BENCHMARK_DATA = {
  "lastUpdate": 1797096002533,
  "repoUrl": "https://github.com/Chris-Wolfgang/Log-Compressor",
  "entries": {
    "BenchmarkDotNet": [
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c6ed0cb9d5c186eca79611cbb0d7ac574c374528",
          "message": "Merge pull request #101 from Chris-Wolfgang/initial-dev\n\ninitial-dev → protected/vnext (features + canonical non-protected baseline)",
          "timestamp": "2026-06-11T12:55:29-04:00",
          "tree_id": "d813ea722c3a556b3b48ee6b5900210cfddd5a05",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/c6ed0cb9d5c186eca79611cbb0d7ac574c374528"
        },
        "date": 1781197436966,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 792089.6803385416,
            "unit": "ns",
            "range": "± 3273.522784395509"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 8040107.830729167,
            "unit": "ns",
            "range": "± 27005.108281526223"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 12945113.375,
            "unit": "ns",
            "range": "± 8252.63910693107"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 130038359.5,
            "unit": "ns",
            "range": "± 28981.781606079705"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 207678197,
            "unit": "ns",
            "range": "± 520202.19198253955"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2242378294.3333335,
            "unit": "ns",
            "range": "± 4243573.443115406"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2508120.9375,
            "unit": "ns",
            "range": "± 8735.397711337013"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 25293834.84375,
            "unit": "ns",
            "range": "± 58866.56629513805"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 3046448.3216145835,
            "unit": "ns",
            "range": "± 11216.122691067965"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 30822655.833333332,
            "unit": "ns",
            "range": "± 101174.3619448697"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 17090927.916666668,
            "unit": "ns",
            "range": "± 85385.88815593628"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 170579766.22222224,
            "unit": "ns",
            "range": "± 90052.8762211583"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2799077.6953125,
            "unit": "ns",
            "range": "± 11951.560176153187"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 28491668.53125,
            "unit": "ns",
            "range": "± 398977.8661845158"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3350723.9830729165,
            "unit": "ns",
            "range": "± 9708.106683310194"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 33477821.399999995,
            "unit": "ns",
            "range": "± 39482.17145446878"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 17475238.541666668,
            "unit": "ns",
            "range": "± 83365.38952989441"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 174540745.44444442,
            "unit": "ns",
            "range": "± 219537.48986406255"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 9275198.869791666,
            "unit": "ns",
            "range": "± 40769.79980961038"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 92950800.5,
            "unit": "ns",
            "range": "± 336399.271375177"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 129634641.41666667,
            "unit": "ns",
            "range": "± 283825.98975322157"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1301070017.6666667,
            "unit": "ns",
            "range": "± 2596354.099744935"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 2173568502.6666665,
            "unit": "ns",
            "range": "± 757866.2115982829"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 22002866296.666668,
            "unit": "ns",
            "range": "± 24629616.88055032"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 26429078.104166668,
            "unit": "ns",
            "range": "± 60124.98465058221"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 254760909.5,
            "unit": "ns",
            "range": "± 285352.9740939281"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 31883938.208333332,
            "unit": "ns",
            "range": "± 112626.9272116314"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 311683820,
            "unit": "ns",
            "range": "± 73097.1977968376"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 173102063.66666666,
            "unit": "ns",
            "range": "± 214706.57363817806"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1719633685,
            "unit": "ns",
            "range": "± 1621081.3305682722"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 32262743.604166668,
            "unit": "ns",
            "range": "± 61074.165667984074"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 300702235.5,
            "unit": "ns",
            "range": "± 710193.4557081965"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 35960607.69047619,
            "unit": "ns",
            "range": "± 14710.38844441174"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 353640526,
            "unit": "ns",
            "range": "± 291483.0514729802"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 175592630.88888893,
            "unit": "ns",
            "range": "± 48653.31058889533"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1806448484.6666667,
            "unit": "ns",
            "range": "± 2387196.0768278614"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "51be20e08dcf674cdb29abc43d3acf84f8fbc835",
          "message": "Merge pull request #120 from Chris-Wolfgang/ci/release-publish-binaries\n\nDistribute logc as per-RID Release binaries; disable NuGet publish",
          "timestamp": "2026-06-11T20:05:21-04:00",
          "tree_id": "491f7f2350368d6b23407a9cc92b30223c23b35c",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/51be20e08dcf674cdb29abc43d3acf84f8fbc835"
        },
        "date": 1781223228650,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 793221.9088541666,
            "unit": "ns",
            "range": "± 2634.3280554042626"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 8111228.671875,
            "unit": "ns",
            "range": "± 32340.88305745208"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 12976273.989583334,
            "unit": "ns",
            "range": "± 24678.405797402174"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 130243414.66666667,
            "unit": "ns",
            "range": "± 386801.1794884367"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 206737487.55555555,
            "unit": "ns",
            "range": "± 91760.26632803395"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2239713786.6666665,
            "unit": "ns",
            "range": "± 298157.49801796593"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2524543.26171875,
            "unit": "ns",
            "range": "± 47518.35936601251"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 25436687.15625,
            "unit": "ns",
            "range": "± 191976.12138042197"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 3076488.9479166665,
            "unit": "ns",
            "range": "± 48500.48604466517"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 31084661.8125,
            "unit": "ns",
            "range": "± 407655.2173020122"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 21581946.557291668,
            "unit": "ns",
            "range": "± 119740.15966988626"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 173263758,
            "unit": "ns",
            "range": "± 237332.143697393"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2811993.2135416665,
            "unit": "ns",
            "range": "± 15879.412483750024"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 28241233.822916668,
            "unit": "ns",
            "range": "± 54449.23176392819"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3416955.2265625,
            "unit": "ns",
            "range": "± 16498.687958333256"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 33641699.199999996,
            "unit": "ns",
            "range": "± 66601.66899113213"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 17622739.729166668,
            "unit": "ns",
            "range": "± 83878.94384467637"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 219548981.7777778,
            "unit": "ns",
            "range": "± 690136.7589644191"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 10064083.265625,
            "unit": "ns",
            "range": "± 40135.27615160235"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 102162431.26666667,
            "unit": "ns",
            "range": "± 190221.28007941743"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 130249304.41666667,
            "unit": "ns",
            "range": "± 74811.03739854056"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1306975197.6666667,
            "unit": "ns",
            "range": "± 2274027.557536261"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 2185000486,
            "unit": "ns",
            "range": "± 10424122.3290573"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 22130242116.666668,
            "unit": "ns",
            "range": "± 25816307.207742345"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 26766254.411458332,
            "unit": "ns",
            "range": "± 144846.5530283131"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 262921198.66666666,
            "unit": "ns",
            "range": "± 3091047.5157976113"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 32311524.770833332,
            "unit": "ns",
            "range": "± 47468.813375424004"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 315979339.8333333,
            "unit": "ns",
            "range": "± 209943.63747583146"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 172431341.11111113,
            "unit": "ns",
            "range": "± 95781.84941737546"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1728730859.3333333,
            "unit": "ns",
            "range": "± 2308374.8210770134"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 32235890.604166668,
            "unit": "ns",
            "range": "± 153965.49002437727"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 310863954.6666667,
            "unit": "ns",
            "range": "± 878999.2154475073"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 37067703.5952381,
            "unit": "ns",
            "range": "± 179693.22117514114"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 360849056.3333333,
            "unit": "ns",
            "range": "± 366432.3325122025"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 176670197.2222222,
            "unit": "ns",
            "range": "± 26437.60669604565"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1764381295.6666667,
            "unit": "ns",
            "range": "± 7731348.711224021"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "61501d2078a993d1be89c260cc5054997d1efaad",
          "message": "Merge pull request #119 from Chris-Wolfgang/dependabot/nuget/dotnet-dependencies-ac8ddf5dbe\n\nBump the dotnet-dependencies group with 9 updates",
          "timestamp": "2026-06-11T20:06:01-04:00",
          "tree_id": "4234d7809ece07b0ff7266e831957fd9db099ada",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/61501d2078a993d1be89c260cc5054997d1efaad"
        },
        "date": 1781223739256,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 756153.6419270834,
            "unit": "ns",
            "range": "± 4802.413780348071"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7700488.432291667,
            "unit": "ns",
            "range": "± 33727.65437251397"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 11483342.052083334,
            "unit": "ns",
            "range": "± 12413.774900817532"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 115122006.66666667,
            "unit": "ns",
            "range": "± 317294.0510191985"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 182797355.55555555,
            "unit": "ns",
            "range": "± 2082316.5078471338"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2004604397,
            "unit": "ns",
            "range": "± 319374.135585523"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2439542.8333333335,
            "unit": "ns",
            "range": "± 36029.033356522945"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 24313782.0625,
            "unit": "ns",
            "range": "± 108866.54135685987"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2969362.00390625,
            "unit": "ns",
            "range": "± 12495.328470678509"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 29262942.083333332,
            "unit": "ns",
            "range": "± 75825.44988566574"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 26103607.833333332,
            "unit": "ns",
            "range": "± 49660.24798982061"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 259909073.16666666,
            "unit": "ns",
            "range": "± 413217.6628631493"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2755086.6419270835,
            "unit": "ns",
            "range": "± 6783.029597725908"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 27266351.416666668,
            "unit": "ns",
            "range": "± 108769.80247333455"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3312322.6875,
            "unit": "ns",
            "range": "± 22096.593051578348"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 31964165.416666668,
            "unit": "ns",
            "range": "± 42353.78576452452"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 26294830.041666668,
            "unit": "ns",
            "range": "± 73860.48184495865"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 263425393.83333334,
            "unit": "ns",
            "range": "± 166375.39069400658"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 8368035.65625,
            "unit": "ns",
            "range": "± 183915.77397003252"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 83842805.66666667,
            "unit": "ns",
            "range": "± 811450.4820372807"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 114826950.26666667,
            "unit": "ns",
            "range": "± 216937.7780371403"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1150561106.6666667,
            "unit": "ns",
            "range": "± 533542.567243077"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1951858967.3333333,
            "unit": "ns",
            "range": "± 1430906.389521807"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19732606718,
            "unit": "ns",
            "range": "± 56227616.47366281"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 25159469.03125,
            "unit": "ns",
            "range": "± 104492.57070157304"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 248162128.33333334,
            "unit": "ns",
            "range": "± 161334.21026070666"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 30003494.229166668,
            "unit": "ns",
            "range": "± 19837.40837999512"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 304594220.3333333,
            "unit": "ns",
            "range": "± 2399972.8497712393"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 262298727.83333334,
            "unit": "ns",
            "range": "± 1583968.306303533"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2602013160.6666665,
            "unit": "ns",
            "range": "± 1029322.6029998241"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 30365865.96875,
            "unit": "ns",
            "range": "± 843860.9812644143"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 289063402,
            "unit": "ns",
            "range": "± 641649.0266682012"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 34681226.333333336,
            "unit": "ns",
            "range": "± 191316.40228502173"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 334421620,
            "unit": "ns",
            "range": "± 529437.5758056846"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 266846578.33333334,
            "unit": "ns",
            "range": "± 90196.98076201517"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2645198643,
            "unit": "ns",
            "range": "± 2947011.837982162"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8135a91f34a8d3718a6e24ffed476bdbda529c2",
          "message": "Merge pull request #123 from Chris-Wolfgang/feature/122-code-based-logging\n\nReplace Serilog.Settings.Configuration with code-based config (trim-safe, keep file config)",
          "timestamp": "2026-06-11T21:58:16-04:00",
          "tree_id": "3398cd843f85c273d1234164d1815828cbc1fb15",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/b8135a91f34a8d3718a6e24ffed476bdbda529c2"
        },
        "date": 1781230025572,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 903218.8782552084,
            "unit": "ns",
            "range": "± 12133.509269119178"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 9126065.380208334,
            "unit": "ns",
            "range": "± 60897.54261057999"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 28627459.822916668,
            "unit": "ns",
            "range": "± 29895.65847101155"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 277707866,
            "unit": "ns",
            "range": "± 1067631.9260049318"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 189959767.11111113,
            "unit": "ns",
            "range": "± 125872.06120427419"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2012228874.3333333,
            "unit": "ns",
            "range": "± 2376943.1991156903"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2198538.2890625,
            "unit": "ns",
            "range": "± 21029.887231058434"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 22300193.338541668,
            "unit": "ns",
            "range": "± 61067.86135456397"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2699546.8561197915,
            "unit": "ns",
            "range": "± 37475.833773808416"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 26930709.604166668,
            "unit": "ns",
            "range": "± 75392.02704981485"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 28108575.890625,
            "unit": "ns",
            "range": "± 69992.12840537046"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 282170540,
            "unit": "ns",
            "range": "± 185436.6046651793"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2618775.9049479165,
            "unit": "ns",
            "range": "± 29717.268625927172"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 26482319.677083332,
            "unit": "ns",
            "range": "± 250076.5634303212"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3054488.716796875,
            "unit": "ns",
            "range": "± 40067.19547048522"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 30424726.552083332,
            "unit": "ns",
            "range": "± 27613.37200316345"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 28175719.072916668,
            "unit": "ns",
            "range": "± 112929.71942405867"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 281123565.3333333,
            "unit": "ns",
            "range": "± 955433.2170607653"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 12700609.8828125,
            "unit": "ns",
            "range": "± 109386.0363524953"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 125254097.08333333,
            "unit": "ns",
            "range": "± 1144052.9000636656"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 282849514.5,
            "unit": "ns",
            "range": "± 337744.1068457006"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 2788572020.6666665,
            "unit": "ns",
            "range": "± 5498169.78951581"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 2045523076.6666667,
            "unit": "ns",
            "range": "± 932859.2052192729"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19583981014.333332,
            "unit": "ns",
            "range": "± 37647012.644729"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 26554089.692708332,
            "unit": "ns",
            "range": "± 101556.89436849556"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 263083676,
            "unit": "ns",
            "range": "± 472342.16884664237"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 32925934.979166668,
            "unit": "ns",
            "range": "± 128833.1481708138"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 312919800.3333333,
            "unit": "ns",
            "range": "± 845372.2170358353"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 283318619.1666667,
            "unit": "ns",
            "range": "± 108139.65415185742"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2817997072.3333335,
            "unit": "ns",
            "range": "± 5999670.212999406"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 34520355.755555555,
            "unit": "ns",
            "range": "± 240569.2112852779"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 339161523.6666667,
            "unit": "ns",
            "range": "± 92739.90571665109"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 38443558.461538464,
            "unit": "ns",
            "range": "± 81357.50318023286"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 382932837,
            "unit": "ns",
            "range": "± 4027177.684517409"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 283381876.1666667,
            "unit": "ns",
            "range": "± 550510.6964188647"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2840944783.6666665,
            "unit": "ns",
            "range": "± 1716771.9751324966"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "96ae4243396d72c8b56fa4edb0b7d59dd83f85ae",
          "message": "Merge pull request #129 from Chris-Wolfgang/docs/benchmarks-readme\n\ndocs: benchmarks README + regression-tracking instructions (#6)",
          "timestamp": "2026-06-18T18:33:22-04:00",
          "tree_id": "929efa08ab29f914fe9da54d69ffeb8db9c1a567",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/96ae4243396d72c8b56fa4edb0b7d59dd83f85ae"
        },
        "date": 1781822508319,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 752507.923828125,
            "unit": "ns",
            "range": "± 675.590293378901"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7801184.015625,
            "unit": "ns",
            "range": "± 47253.75219574531"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 11540849.296875,
            "unit": "ns",
            "range": "± 35547.899394679676"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 116220480.46666665,
            "unit": "ns",
            "range": "± 470316.5577476252"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 184990581.7777778,
            "unit": "ns",
            "range": "± 23329.975416306628"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2001827383.6666667,
            "unit": "ns",
            "range": "± 1111924.5354943532"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2439443.2486979165,
            "unit": "ns",
            "range": "± 7346.753363776701"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 24622531.505208332,
            "unit": "ns",
            "range": "± 24874.674629827394"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2948441.8697916665,
            "unit": "ns",
            "range": "± 7499.698515488256"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 30220932.5,
            "unit": "ns",
            "range": "± 119091.91937018403"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 26264208.510416668,
            "unit": "ns",
            "range": "± 56210.34458322052"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 260161960.5,
            "unit": "ns",
            "range": "± 209783.26741127376"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2701761.2955729165,
            "unit": "ns",
            "range": "± 10187.805156651097"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 27645506.59375,
            "unit": "ns",
            "range": "± 76455.51932965843"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3260440.2200520835,
            "unit": "ns",
            "range": "± 7756.2326314568045"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 32332236.041666668,
            "unit": "ns",
            "range": "± 212254.12890893768"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 26379528.791666668,
            "unit": "ns",
            "range": "± 93761.72113657839"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 262987108.33333334,
            "unit": "ns",
            "range": "± 313569.0329665596"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 8239481.171875,
            "unit": "ns",
            "range": "± 29594.51033045181"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 82504157.23809524,
            "unit": "ns",
            "range": "± 169339.30659209116"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 116258797.8,
            "unit": "ns",
            "range": "± 2102488.1158233043"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1150833012.3333333,
            "unit": "ns",
            "range": "± 754556.8785773099"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1939285553.6666667,
            "unit": "ns",
            "range": "± 949946.4038235701"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19775559928.666668,
            "unit": "ns",
            "range": "± 45629819.21466935"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 26188176.369791668,
            "unit": "ns",
            "range": "± 69251.86323069005"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 260924277,
            "unit": "ns",
            "range": "± 432737.1302670364"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 30100073.395833332,
            "unit": "ns",
            "range": "± 32846.36605459595"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 307854406.8333333,
            "unit": "ns",
            "range": "± 300022.41916744044"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 262474604.83333334,
            "unit": "ns",
            "range": "± 505544.09039972303"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2613078654.6666665,
            "unit": "ns",
            "range": "± 11499725.74033139"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 29476691.447916668,
            "unit": "ns",
            "range": "± 122178.50789403681"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 288870185.6666667,
            "unit": "ns",
            "range": "± 263384.0353753115"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 34453203.155555554,
            "unit": "ns",
            "range": "± 29798.17046922083"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 345153901,
            "unit": "ns",
            "range": "± 2527764.452008731"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 265210385.16666666,
            "unit": "ns",
            "range": "± 195072.545196866"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2653241524.3333335,
            "unit": "ns",
            "range": "± 744912.0837906534"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0ce72b271244dd1806f331001f93c070e2a8d8c",
          "message": "Merge pull request #132 from Chris-Wolfgang/dependabot/github_actions/github-actions-640176b5ab\n\nbuild(deps): bump actions/checkout from 6 to 7 in the github-actions group",
          "timestamp": "2026-06-19T12:18:01-04:00",
          "tree_id": "dbc9d4961016b1caa88dd7408896587fb36a4e26",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/d0ce72b271244dd1806f331001f93c070e2a8d8c"
        },
        "date": 1781886390578,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 801648.2747395834,
            "unit": "ns",
            "range": "± 15038.627864466946"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 8246762.901041667,
            "unit": "ns",
            "range": "± 216173.86503957756"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 13077840.864583334,
            "unit": "ns",
            "range": "± 30033.339633791562"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 131440150.75,
            "unit": "ns",
            "range": "± 1276051.4637872418"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 201505162.66666666,
            "unit": "ns",
            "range": "± 565717.1071281533"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2239067685,
            "unit": "ns",
            "range": "± 967991.0168689584"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2512813.2213541665,
            "unit": "ns",
            "range": "± 14821.063623354628"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 25295432.96875,
            "unit": "ns",
            "range": "± 36763.22837449977"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 3108576.9869791665,
            "unit": "ns",
            "range": "± 8936.226099005815"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 30720732.041666668,
            "unit": "ns",
            "range": "± 107148.0599257763"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 17080119.46875,
            "unit": "ns",
            "range": "± 86999.24630913994"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 172363162.11111107,
            "unit": "ns",
            "range": "± 57704.942990984986"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2809880.87109375,
            "unit": "ns",
            "range": "± 7372.5582476964455"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 28427686.375,
            "unit": "ns",
            "range": "± 186116.4251799021"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3357039.9244791665,
            "unit": "ns",
            "range": "± 9619.383042933863"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 33705721.26666667,
            "unit": "ns",
            "range": "± 256515.67916997138"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 18829885.630208332,
            "unit": "ns",
            "range": "± 2601288.1992324707"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 173913358,
            "unit": "ns",
            "range": "± 419816.75015535054"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 9518505.580729166,
            "unit": "ns",
            "range": "± 20006.007423835516"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 98572143.94444446,
            "unit": "ns",
            "range": "± 1933026.5607736488"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 130391220,
            "unit": "ns",
            "range": "± 909593.6889686997"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1301394801.6666667,
            "unit": "ns",
            "range": "± 1260048.7837620943"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 2176397154.3333335,
            "unit": "ns",
            "range": "± 3647313.453252453"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 22060832762.333332,
            "unit": "ns",
            "range": "± 8382111.4930934515"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 26279413.505208332,
            "unit": "ns",
            "range": "± 109826.74914109365"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 256391574.66666666,
            "unit": "ns",
            "range": "± 149637.94914086245"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 31913593.958333332,
            "unit": "ns",
            "range": "± 42181.179162239256"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 312605190.1666667,
            "unit": "ns",
            "range": "± 1933550.2462549515"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 172272918.7777778,
            "unit": "ns",
            "range": "± 109876.40795069822"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1724547572,
            "unit": "ns",
            "range": "± 4645695.489774163"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 31737012.770833332,
            "unit": "ns",
            "range": "± 119562.0437668101"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 303005067.8333333,
            "unit": "ns",
            "range": "± 240741.3795301575"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 36376353.571428575,
            "unit": "ns",
            "range": "± 4644.1795237672"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 358701260,
            "unit": "ns",
            "range": "± 732382.1666363812"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 176849504,
            "unit": "ns",
            "range": "± 473772.520108895"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1768544346.6666667,
            "unit": "ns",
            "range": "± 3712775.1601849436"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dd73c997bc5a2034aa1dca0fe2b4a79b40bf1dcb",
          "message": "Merge pull request #185 from Chris-Wolfgang/vNext\n\nRelease v0.2.0 — zstd/LZ4 formats, hardened verification, supply-chain attestation",
          "timestamp": "2026-08-31T20:05:22-04:00",
          "tree_id": "930a5e0dd97bbbc57ad592e51d9140c35aff0e87",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/dd73c997bc5a2034aa1dca0fe2b4a79b40bf1dcb"
        },
        "date": 1788222314345,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 752245.2516276041,
            "unit": "ns",
            "range": "± 1287.854353204611"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7785971.5625,
            "unit": "ns",
            "range": "± 77100.6058608494"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 11995605.046875,
            "unit": "ns",
            "range": "± 84981.72830028848"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 119084599.33333333,
            "unit": "ns",
            "range": "± 1038301.3720720868"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 182304205.2222222,
            "unit": "ns",
            "range": "± 1054792.297460731"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2011421290.3333333,
            "unit": "ns",
            "range": "± 603449.0398710842"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2433461.30859375,
            "unit": "ns",
            "range": "± 8646.651305256446"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 24900290.25,
            "unit": "ns",
            "range": "± 60102.98706730878"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 3019503.6940104165,
            "unit": "ns",
            "range": "± 9309.481799589985"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 30101483.59375,
            "unit": "ns",
            "range": "± 110692.06538354058"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 26297920.291666668,
            "unit": "ns",
            "range": "± 225387.2842645428"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 262243313.83333334,
            "unit": "ns",
            "range": "± 587061.5180205421"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1390638.515625,
            "unit": "ns",
            "range": "± 4812.218268822603"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 9860986.171875,
            "unit": "ns",
            "range": "± 29078.70119944378"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 121134666.33333333,
            "unit": "ns",
            "range": "± 599390.5970152797"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 2242674640.6666665,
            "unit": "ns",
            "range": "± 3401476.872120305"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 294532591,
            "unit": "ns",
            "range": "± 697675.6238147138"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2965084509.6666665,
            "unit": "ns",
            "range": "± 19571425.224406943"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2706138.7513020835,
            "unit": "ns",
            "range": "± 38128.75746998251"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 28385797.489583332,
            "unit": "ns",
            "range": "± 309701.1553887636"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3297295.875,
            "unit": "ns",
            "range": "± 12749.320756892532"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 32159138.416666668,
            "unit": "ns",
            "range": "± 119530.53030852512"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 26535629.15625,
            "unit": "ns",
            "range": "± 76601.00500038714"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 264570425.5,
            "unit": "ns",
            "range": "± 417008.2460824366"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1351254.2610677083,
            "unit": "ns",
            "range": "± 19177.91199208668"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 12392934.333333334,
            "unit": "ns",
            "range": "± 1991056.6296341976"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1812015.3567708333,
            "unit": "ns",
            "range": "± 4373.485230444728"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 18651162.34375,
            "unit": "ns",
            "range": "± 181485.57417607476"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 18776822.427083332,
            "unit": "ns",
            "range": "± 77600.88023236101"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 119191560.53333335,
            "unit": "ns",
            "range": "± 378147.6066300766"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 8638709.802083334,
            "unit": "ns",
            "range": "± 106832.2322900138"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 91464865.94444446,
            "unit": "ns",
            "range": "± 947332.5526713905"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 120088146.66666667,
            "unit": "ns",
            "range": "± 1694472.3453015867"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1166099038.3333333,
            "unit": "ns",
            "range": "± 10543204.765601886"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1958816239,
            "unit": "ns",
            "range": "± 21171192.087994974"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19832881066.666668,
            "unit": "ns",
            "range": "± 42795382.12613766"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 26305671.15625,
            "unit": "ns",
            "range": "± 480303.05415895284"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 258016539,
            "unit": "ns",
            "range": "± 24983.168438971068"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 31529491.791666668,
            "unit": "ns",
            "range": "± 54800.92973151826"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 304512963.6666667,
            "unit": "ns",
            "range": "± 703725.6662173715"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 261499539,
            "unit": "ns",
            "range": "± 403477.52497289114"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2615086775.3333335,
            "unit": "ns",
            "range": "± 1428286.7741760872"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 12441474.958333334,
            "unit": "ns",
            "range": "± 49706.39647930726"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 160032246.41666666,
            "unit": "ns",
            "range": "± 526555.4399999309"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 2209369840.6666665,
            "unit": "ns",
            "range": "± 1945240.592297604"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 12225639202.666666,
            "unit": "ns",
            "range": "± 26355005.896040816"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 5581200192.666667,
            "unit": "ns",
            "range": "± 33706231.578477725"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 34779580148.333336,
            "unit": "ns",
            "range": "± 65650928.13443871"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 29953466.083333332,
            "unit": "ns",
            "range": "± 115951.5934137931"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 295604313,
            "unit": "ns",
            "range": "± 372522.42226207"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 34491249.13333333,
            "unit": "ns",
            "range": "± 222965.08410697913"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 345238470.3333333,
            "unit": "ns",
            "range": "± 1265414.1069188905"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 265317995.16666666,
            "unit": "ns",
            "range": "± 236092.90413803913"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2663444338.3333335,
            "unit": "ns",
            "range": "± 6406804.316200108"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 13220145.651041666,
            "unit": "ns",
            "range": "± 285011.59786352736"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 111828793.93333334,
            "unit": "ns",
            "range": "± 648776.548365625"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 19430602.614583332,
            "unit": "ns",
            "range": "± 26440.101133053686"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 228444355.55555555,
            "unit": "ns",
            "range": "± 535974.6906571487"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 112956403.53333335,
            "unit": "ns",
            "range": "± 182697.23382922827"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1095018108.3333333,
            "unit": "ns",
            "range": "± 1901565.998048538"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 755713.9270833334,
            "unit": "ns",
            "range": "± 3992.8489235928323"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2306003.9212239585,
            "unit": "ns",
            "range": "± 16478.072189877308"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2455491.5963541665,
            "unit": "ns",
            "range": "± 6391.014159769699"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7252186.888020833,
            "unit": "ns",
            "range": "± 23059.31072287679"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2724789.5885416665,
            "unit": "ns",
            "range": "± 75427.11836799706"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8097148.494791667,
            "unit": "ns",
            "range": "± 3156.8927408806794"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "944981173e93326b41959d7ce5205572194d8847",
          "message": "Merge pull request #199 from Chris-Wolfgang/vNext\n\nRelease v0.3.0 — decompress, naming controls, --on-error",
          "timestamp": "2026-09-01T19:57:01-04:00",
          "tree_id": "e081509412d1e12879b859e958c0e9392b8e9311",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/944981173e93326b41959d7ce5205572194d8847"
        },
        "date": 1788308478018,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 769742.9352213541,
            "unit": "ns",
            "range": "± 6250.2741052956335"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7861685.973958333,
            "unit": "ns",
            "range": "± 16559.628944702057"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 12033947.75,
            "unit": "ns",
            "range": "± 38045.84393035974"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 118417402.86666667,
            "unit": "ns",
            "range": "± 265392.57249699906"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 185501523.11111113,
            "unit": "ns",
            "range": "± 586166.4508988691"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2032554488,
            "unit": "ns",
            "range": "± 6718276.541854838"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2426911.4205729165,
            "unit": "ns",
            "range": "± 16576.285941022685"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 25491500.28125,
            "unit": "ns",
            "range": "± 159669.15982112937"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2959010.8033854165,
            "unit": "ns",
            "range": "± 22991.06752618031"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 30231990.59375,
            "unit": "ns",
            "range": "± 306847.3274457871"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 26381370.46875,
            "unit": "ns",
            "range": "± 85096.07405504693"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 290493304.8333333,
            "unit": "ns",
            "range": "± 2154097.22584412"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1408748.72265625,
            "unit": "ns",
            "range": "± 4661.476113482525"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 9934417.713541666,
            "unit": "ns",
            "range": "± 99005.06491775672"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 220031686.33333334,
            "unit": "ns",
            "range": "± 196647.08499604417"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 2244165509,
            "unit": "ns",
            "range": "± 6848430.358548519"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 300360673,
            "unit": "ns",
            "range": "± 7106110.252606925"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 5558989683,
            "unit": "ns",
            "range": "± 12444968.972425"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2713996.6829427085,
            "unit": "ns",
            "range": "± 5470.6667033459"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 28271327.34375,
            "unit": "ns",
            "range": "± 34880.37315153652"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3289006.2578125,
            "unit": "ns",
            "range": "± 18628.23652060862"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 32843046.520833332,
            "unit": "ns",
            "range": "± 195973.3465938187"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 26790629.197916668,
            "unit": "ns",
            "range": "± 50834.59109977748"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 268196031.83333334,
            "unit": "ns",
            "range": "± 1595953.6314246673"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1266238.0390625,
            "unit": "ns",
            "range": "± 6692.956705199003"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 10814624.833333334,
            "unit": "ns",
            "range": "± 87202.82481662846"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1884298.587890625,
            "unit": "ns",
            "range": "± 7534.827644592581"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 22859553.78125,
            "unit": "ns",
            "range": "± 85886.84129714503"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 20180109.239583332,
            "unit": "ns",
            "range": "± 148385.13140826536"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 124663222.66666667,
            "unit": "ns",
            "range": "± 1247543.626497094"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 9432596.807291666,
            "unit": "ns",
            "range": "± 164762.15589939276"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 96139642.05555554,
            "unit": "ns",
            "range": "± 2031336.7599371788"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 119202410.13333333,
            "unit": "ns",
            "range": "± 417623.66766002745"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1179301390.3333333,
            "unit": "ns",
            "range": "± 4671453.969876438"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1990287541.6666667,
            "unit": "ns",
            "range": "± 1907633.180664022"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19920812524.666668,
            "unit": "ns",
            "range": "± 112791057.51013127"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 25391654.005208332,
            "unit": "ns",
            "range": "± 39582.95186349629"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 247046080.55555555,
            "unit": "ns",
            "range": "± 571535.8831239432"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 31250848.229166668,
            "unit": "ns",
            "range": "± 125555.7714585051"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 308240378.5,
            "unit": "ns",
            "range": "± 1012116.0538864849"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 261851929,
            "unit": "ns",
            "range": "± 81954.03530638378"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2604599532,
            "unit": "ns",
            "range": "± 2367958.0052688858"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 12028582.651041666,
            "unit": "ns",
            "range": "± 271333.0477550982"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 115574250.39999999,
            "unit": "ns",
            "range": "± 1003228.053277798"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1242811755.6666667,
            "unit": "ns",
            "range": "± 5730774.271270361"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 22193609842.333332,
            "unit": "ns",
            "range": "± 17397451.59362946"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 5557587171.666667,
            "unit": "ns",
            "range": "± 3738099.933356027"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 55677070218.666664,
            "unit": "ns",
            "range": "± 61572312.73189374"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 29432572.302083332,
            "unit": "ns",
            "range": "± 76755.91719641187"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 293102961.8333333,
            "unit": "ns",
            "range": "± 1972067.8307378485"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 35047949.711111106,
            "unit": "ns",
            "range": "± 76209.12119504446"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 349090479.6666667,
            "unit": "ns",
            "range": "± 3810164.2463574107"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 265404712.5,
            "unit": "ns",
            "range": "± 596147.1861006726"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2662959358,
            "unit": "ns",
            "range": "± 686197.3961281113"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 11033540.171875,
            "unit": "ns",
            "range": "± 118413.68976639501"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 122565561.58333333,
            "unit": "ns",
            "range": "± 842946.9723210771"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 19110022.666666668,
            "unit": "ns",
            "range": "± 55635.62110060717"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 191946750.2222222,
            "unit": "ns",
            "range": "± 861090.3050823549"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 114277815,
            "unit": "ns",
            "range": "± 1144902.4488572138"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1091787472.6666667,
            "unit": "ns",
            "range": "± 8174663.761495535"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 764073.1881510416,
            "unit": "ns",
            "range": "± 1535.2471225220615"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2346737.6953125,
            "unit": "ns",
            "range": "± 13989.493082832376"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2424564.5494791665,
            "unit": "ns",
            "range": "± 15536.464185729159"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7283634.138020833,
            "unit": "ns",
            "range": "± 63309.42130774594"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2708840.5638020835,
            "unit": "ns",
            "range": "± 8810.801142752"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8225097.307291667,
            "unit": "ns",
            "range": "± 45545.92462487879"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b7fbacff463bed747fe469b818faab6acfc4a607",
          "message": "Merge pull request #200 from Chris-Wolfgang/protected/alert-sha-pinning\n\nci: SHA-pin all 46 action refs + fix 5 template-injection findings",
          "timestamp": "2026-09-01T20:42:10-04:00",
          "tree_id": "18ab7ab44253d3c9206203891ffd1aa958a6030d",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/b7fbacff463bed747fe469b818faab6acfc4a607"
        },
        "date": 1788310696581,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 710268.2013346354,
            "unit": "ns",
            "range": "± 36594.03359030402"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7030542.453125,
            "unit": "ns",
            "range": "± 65214.20335858411"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 8096408.981770833,
            "unit": "ns",
            "range": "± 6036.376605103103"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 80538214.61904761,
            "unit": "ns",
            "range": "± 53577.20923256497"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 128907619.83333333,
            "unit": "ns",
            "range": "± 1081587.159774275"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 1338854811.6666667,
            "unit": "ns",
            "range": "± 4775417.301062739"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 1783259.6923828125,
            "unit": "ns",
            "range": "± 1301.731268407868"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 18102744.619791668,
            "unit": "ns",
            "range": "± 80402.99148977734"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2280217.6634114585,
            "unit": "ns",
            "range": "± 67745.9511317973"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 22496449.546875,
            "unit": "ns",
            "range": "± 66958.92451306464"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 10776539.057291666,
            "unit": "ns",
            "range": "± 580522.7777686383"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 106547658.06666668,
            "unit": "ns",
            "range": "± 3995199.3976962557"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1000494.5035807291,
            "unit": "ns",
            "range": "± 32504.6330728525"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 9803508.802083334,
            "unit": "ns",
            "range": "± 22248.35823588932"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 101442162.73333333,
            "unit": "ns",
            "range": "± 802414.8180011262"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1100429242.3333333,
            "unit": "ns",
            "range": "± 9985393.138159826"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 271129692.5,
            "unit": "ns",
            "range": "± 340509.6422118616"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2784215811,
            "unit": "ns",
            "range": "± 67789856.9002655"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2125983.900390625,
            "unit": "ns",
            "range": "± 2817.7646189000643"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 21779615.526041668,
            "unit": "ns",
            "range": "± 8305.00104002038"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 2501461.3209635415,
            "unit": "ns",
            "range": "± 5137.353889129335"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 26853847.708333332,
            "unit": "ns",
            "range": "± 151993.90237746708"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 10823996.768229166,
            "unit": "ns",
            "range": "± 15636.255447251508"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 112945109.93333334,
            "unit": "ns",
            "range": "± 4015061.7000118606"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 832530.474609375,
            "unit": "ns",
            "range": "± 399.25609401478226"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 8896811.114583334,
            "unit": "ns",
            "range": "± 217810.95814493185"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1844901.6569010417,
            "unit": "ns",
            "range": "± 9763.707888617633"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 18786529.885416668,
            "unit": "ns",
            "range": "± 4112.594463240391"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 14297609.708333334,
            "unit": "ns",
            "range": "± 124411.79707134515"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 89387189.27777778,
            "unit": "ns",
            "range": "± 2960714.40518442"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 7586321.15625,
            "unit": "ns",
            "range": "± 431601.38917716476"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 77350731.22222222,
            "unit": "ns",
            "range": "± 607829.0678813531"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 81948443.28571428,
            "unit": "ns",
            "range": "± 215975.47255757992"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 856249951,
            "unit": "ns",
            "range": "± 36909647.62590002"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 2422165971.6666665,
            "unit": "ns",
            "range": "± 31535476.33385756"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 12986630943.666666,
            "unit": "ns",
            "range": "± 136780327.7413688"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 19645894,
            "unit": "ns",
            "range": "± 388944.63111113233"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 194383726.33333334,
            "unit": "ns",
            "range": "± 5109758.800307115"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 23345377.052083332,
            "unit": "ns",
            "range": "± 85724.4005351947"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 231811099.55555558,
            "unit": "ns",
            "range": "± 5581917.979631412"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 105591336.39999999,
            "unit": "ns",
            "range": "± 324552.04773835494"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1462330962.6666667,
            "unit": "ns",
            "range": "± 1045539.8389933945"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 10060768.859375,
            "unit": "ns",
            "range": "± 35262.977005937675"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 101032619.33333333,
            "unit": "ns",
            "range": "± 492405.00017674157"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1017266106.3333334,
            "unit": "ns",
            "range": "± 649612.2365537254"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 10672157964.666666,
            "unit": "ns",
            "range": "± 37278566.87968456"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2732046609.6666665,
            "unit": "ns",
            "range": "± 3458071.1746176267"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 27761547312.666668,
            "unit": "ns",
            "range": "± 121646690.24178813"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 25073222.71875,
            "unit": "ns",
            "range": "± 528588.8201346218"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 247778169.44444445,
            "unit": "ns",
            "range": "± 1440708.172674667"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 28609762.385416668,
            "unit": "ns",
            "range": "± 1006433.3500788432"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 285018170,
            "unit": "ns",
            "range": "± 2202048.95039705"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 118650090.26666665,
            "unit": "ns",
            "range": "± 1922502.4058142984"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1228621019.6666667,
            "unit": "ns",
            "range": "± 67314501.05882819"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 8871341.932291666,
            "unit": "ns",
            "range": "± 89465.0349313854"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 92999399.72222222,
            "unit": "ns",
            "range": "± 380055.78061524587"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 18619409.197916668,
            "unit": "ns",
            "range": "± 62542.19047721166"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 185592353.77777776,
            "unit": "ns",
            "range": "± 1959665.2964245516"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 88235444.1111111,
            "unit": "ns",
            "range": "± 255315.86760593453"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 771782846,
            "unit": "ns",
            "range": "± 2036923.708373242"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 687844.6331380209,
            "unit": "ns",
            "range": "± 1870.91418141665"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2334226.697265625,
            "unit": "ns",
            "range": "± 53474.17617257955"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 1835338.884765625,
            "unit": "ns",
            "range": "± 116002.11007459986"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 5549246.643229167,
            "unit": "ns",
            "range": "± 168190.73405807588"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2184645.1165364585,
            "unit": "ns",
            "range": "± 45796.26855870239"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 6856389.201822917,
            "unit": "ns",
            "range": "± 279692.06447758275"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "74ffebea203710fc778cdbcfe9bfa657385048b8",
          "message": "Merge pull request #208 from Chris-Wolfgang/vNext\n\nRelease v0.3.1 — empty-file archives, retry backoff, alert clean-sweep",
          "timestamp": "2026-09-03T11:20:10-04:00",
          "tree_id": "db18e16dc3efc5b08f01a280501c78f0a90bb923",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/74ffebea203710fc778cdbcfe9bfa657385048b8"
        },
        "date": 1788449829588,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 704866.2594401041,
            "unit": "ns",
            "range": "± 8366.139633028117"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7549572.611979167,
            "unit": "ns",
            "range": "± 274176.93393657694"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 8288599.4375,
            "unit": "ns",
            "range": "± 11457.415779698184"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 82068238.47619046,
            "unit": "ns",
            "range": "± 545969.7006159367"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 134493495,
            "unit": "ns",
            "range": "± 114679.77500522924"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 1388867242,
            "unit": "ns",
            "range": "± 1452676.1419246204"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 1818524.6236979167,
            "unit": "ns",
            "range": "± 19137.442138406033"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 19093990.552083332,
            "unit": "ns",
            "range": "± 558182.26112145"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2278163.5501302085,
            "unit": "ns",
            "range": "± 63433.00989447183"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 22540329.46875,
            "unit": "ns",
            "range": "± 67663.20934157178"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 10709247.778645834,
            "unit": "ns",
            "range": "± 59700.142413471694"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 115462227.53333335,
            "unit": "ns",
            "range": "± 3047349.103220992"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 995284.3444010416,
            "unit": "ns",
            "range": "± 15985.348221191543"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 9919133.385416666,
            "unit": "ns",
            "range": "± 11718.684089484786"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 103246857.60000001,
            "unit": "ns",
            "range": "± 336241.72951060056"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1055512203.3333334,
            "unit": "ns",
            "range": "± 974498.5619883352"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 275392189.5,
            "unit": "ns",
            "range": "± 1271430.6778402235"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2800249722.3333335,
            "unit": "ns",
            "range": "± 47701717.60624272"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2258312.5240885415,
            "unit": "ns",
            "range": "± 74325.63037927794"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 22127721.703125,
            "unit": "ns",
            "range": "± 150074.75015777294"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 2595754.2428385415,
            "unit": "ns",
            "range": "± 8205.250908798505"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 26004550.25,
            "unit": "ns",
            "range": "± 109594.19826063605"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 11172769.018229166,
            "unit": "ns",
            "range": "± 8897.789669162978"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 111674907,
            "unit": "ns",
            "range": "± 798326.176435875"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 846248.5623372396,
            "unit": "ns",
            "range": "± 8353.229973879188"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 9373706.53125,
            "unit": "ns",
            "range": "± 311803.9624667087"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 2033632.9557291667,
            "unit": "ns",
            "range": "± 16953.65219415803"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 18923664.427083332,
            "unit": "ns",
            "range": "± 132965.40750642237"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 18775525.6875,
            "unit": "ns",
            "range": "± 682183.3595000743"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 89473503.6111111,
            "unit": "ns",
            "range": "± 238504.0384257618"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 12928332.864583334,
            "unit": "ns",
            "range": "± 533458.234829194"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 123118382.33333333,
            "unit": "ns",
            "range": "± 2040677.1319991988"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 90347065.33333333,
            "unit": "ns",
            "range": "± 4589395.869307755"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 843307046,
            "unit": "ns",
            "range": "± 5709957.881417428"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 2490231502.6666665,
            "unit": "ns",
            "range": "± 25645346.200885694"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 13382716082.333334,
            "unit": "ns",
            "range": "± 293118013.13117707"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 23707697.036458332,
            "unit": "ns",
            "range": "± 635640.6722547074"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 231852921.88888887,
            "unit": "ns",
            "range": "± 3764950.3300522356"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 26593373.234375,
            "unit": "ns",
            "range": "± 33318.76148531093"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 269702125.6666667,
            "unit": "ns",
            "range": "± 9878644.356283689"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 111917289.86666667,
            "unit": "ns",
            "range": "± 54028.098721439164"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1117951861.3333333,
            "unit": "ns",
            "range": "± 10197404.141350403"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 12583074.078125,
            "unit": "ns",
            "range": "± 321844.1502491507"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 122026529.41666667,
            "unit": "ns",
            "range": "± 1552607.3290668253"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1170350188.6666667,
            "unit": "ns",
            "range": "± 13826596.852591036"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 10640969690.666666,
            "unit": "ns",
            "range": "± 163779385.72788846"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2939907898.6666665,
            "unit": "ns",
            "range": "± 169669997.41085562"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 28432438854.333332,
            "unit": "ns",
            "range": "± 170845969.09690654"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 25873026.041666668,
            "unit": "ns",
            "range": "± 212026.33687860225"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 285047363.1666667,
            "unit": "ns",
            "range": "± 10423232.828037882"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 32716095.2,
            "unit": "ns",
            "range": "± 1137392.4625974642"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 322936688,
            "unit": "ns",
            "range": "± 1808141.117691592"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 121046561.33333333,
            "unit": "ns",
            "range": "± 296068.5564510707"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1210275061,
            "unit": "ns",
            "range": "± 18695908.28953279"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 10207194.036458334,
            "unit": "ns",
            "range": "± 784124.854038718"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 98691293.8888889,
            "unit": "ns",
            "range": "± 4573225.483739651"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 20361993.78125,
            "unit": "ns",
            "range": "± 468723.6687672314"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 211247877.66666666,
            "unit": "ns",
            "range": "± 2415979.7876991853"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 88920178.8888889,
            "unit": "ns",
            "range": "± 542740.6340053116"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 780423927.3333334,
            "unit": "ns",
            "range": "± 6187986.093229472"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 703870.7864583334,
            "unit": "ns",
            "range": "± 4680.22743773559"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2131601.66796875,
            "unit": "ns",
            "range": "± 48717.30920645899"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 1812268.88671875,
            "unit": "ns",
            "range": "± 7265.88872790114"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 5565947.223958333,
            "unit": "ns",
            "range": "± 103792.98400748835"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2170486.609375,
            "unit": "ns",
            "range": "± 7148.095359758538"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 6662367.401041667,
            "unit": "ns",
            "range": "± 172665.28527399202"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "946583adaab0ab497acae37db73b39723dc6f9af",
          "message": "Merge pull request #211 from Chris-Wolfgang/vNext\n\nRelease v0.3.2 — directory-scoped locking",
          "timestamp": "2026-09-04T09:46:57-04:00",
          "tree_id": "061e8c8ed92e4d310227529f918a98e937327540",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/946583adaab0ab497acae37db73b39723dc6f9af"
        },
        "date": 1788530900618,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 826549.5576171875,
            "unit": "ns",
            "range": "± 12540.140438333843"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 8230818.78125,
            "unit": "ns",
            "range": "± 162678.7600022394"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 13308985.71875,
            "unit": "ns",
            "range": "± 20122.23724337607"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 131692098.83333333,
            "unit": "ns",
            "range": "± 271446.26374769525"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 201145149.77777776,
            "unit": "ns",
            "range": "± 52113.96189798182"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2242875641.3333335,
            "unit": "ns",
            "range": "± 2273227.188877595"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2526599.9596354165,
            "unit": "ns",
            "range": "± 8168.980729814634"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 25553961,
            "unit": "ns",
            "range": "± 75694.10108357576"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 3112331.9147135415,
            "unit": "ns",
            "range": "± 61776.28677358367"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 31371043.0625,
            "unit": "ns",
            "range": "± 115067.90142819953"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 17886669.03125,
            "unit": "ns",
            "range": "± 465269.0744882758"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 173028187.55555558,
            "unit": "ns",
            "range": "± 604482.3752648279"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1207698.8854166667,
            "unit": "ns",
            "range": "± 25359.463714585407"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 11424355.401041666,
            "unit": "ns",
            "range": "± 172009.66121492855"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 245266805,
            "unit": "ns",
            "range": "± 113116.24114502278"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 2473911738.6666665,
            "unit": "ns",
            "range": "± 565820.1880724417"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 620374741.6666666,
            "unit": "ns",
            "range": "± 149485.23151245856"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 6235936950.666667,
            "unit": "ns",
            "range": "± 14458662.4153291"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2817853.0696614585,
            "unit": "ns",
            "range": "± 7593.689300454594"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 28456865,
            "unit": "ns",
            "range": "± 28128.749048790007"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3413133.3203125,
            "unit": "ns",
            "range": "± 39186.39936086715"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 33453489.46666667,
            "unit": "ns",
            "range": "± 41064.97357965664"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 17608777.489583332,
            "unit": "ns",
            "range": "± 76581.00882177305"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 175195646.66666666,
            "unit": "ns",
            "range": "± 267667.22660194896"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1065328.9075520833,
            "unit": "ns",
            "range": "± 1838.9129321527917"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 10829080,
            "unit": "ns",
            "range": "± 76704.88784437256"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1909092.0013020833,
            "unit": "ns",
            "range": "± 8023.109243298535"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 20196264.895833332,
            "unit": "ns",
            "range": "± 71202.83402382073"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 17951322.635416668,
            "unit": "ns",
            "range": "± 59999.32500113749"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 121750762.13333333,
            "unit": "ns",
            "range": "± 244462.6876790274"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 9336386.041666666,
            "unit": "ns",
            "range": "± 72488.72805245096"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 95199065.1111111,
            "unit": "ns",
            "range": "± 773324.026477621"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 130979752.5,
            "unit": "ns",
            "range": "± 182479.49735055852"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1319792004,
            "unit": "ns",
            "range": "± 12689590.096337982"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 2173483368.6666665,
            "unit": "ns",
            "range": "± 1454076.5830400176"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 22131995736.333332,
            "unit": "ns",
            "range": "± 55064759.04488153"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 26263587.28125,
            "unit": "ns",
            "range": "± 296670.5257038676"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 256189878.33333334,
            "unit": "ns",
            "range": "± 498561.0794081136"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 32883980.375,
            "unit": "ns",
            "range": "± 1122338.0647161396"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 311420773.1666667,
            "unit": "ns",
            "range": "± 768241.007846713"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 171644943.2222222,
            "unit": "ns",
            "range": "± 35414.30402525507"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1719739069.3333333,
            "unit": "ns",
            "range": "± 966779.0390054665"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 17978221.520833332,
            "unit": "ns",
            "range": "± 32575.42109052368"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 132956421.33333333,
            "unit": "ns",
            "range": "± 72155.89556185505"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 2463934470.3333335,
            "unit": "ns",
            "range": "± 880472.2147974536"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 24571162091,
            "unit": "ns",
            "range": "± 7702931.050503244"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 3245888095.3333335,
            "unit": "ns",
            "range": "± 9962216.935306987"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 32641178744.666668,
            "unit": "ns",
            "range": "± 71952631.18340515"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 31460734.75,
            "unit": "ns",
            "range": "± 60640.47758752374"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 303670795.8333333,
            "unit": "ns",
            "range": "± 452779.9583093131"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 36299630.047619045,
            "unit": "ns",
            "range": "± 212404.18936203394"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 364013866.3333333,
            "unit": "ns",
            "range": "± 11870395.523030827"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 176662985.55555555,
            "unit": "ns",
            "range": "± 393644.7565263612"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1762851337.3333333,
            "unit": "ns",
            "range": "± 894610.1757985615"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 11788447.4375,
            "unit": "ns",
            "range": "± 46364.41247666046"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 134042070.83333333,
            "unit": "ns",
            "range": "± 140571.70406734006"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 19728180.03125,
            "unit": "ns",
            "range": "± 38137.87866877879"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 200597155.2222222,
            "unit": "ns",
            "range": "± 345253.9137913728"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 117857722.73333333,
            "unit": "ns",
            "range": "± 1706675.863411317"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1105444982,
            "unit": "ns",
            "range": "± 3529623.7207148583"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 790522.7652994791,
            "unit": "ns",
            "range": "± 6039.093208928589"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2432404.1354166665,
            "unit": "ns",
            "range": "± 11249.401403233234"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2509040.0989583335,
            "unit": "ns",
            "range": "± 12107.456732293456"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7691994.279947917,
            "unit": "ns",
            "range": "± 70295.61998711718"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2817826.1145833335,
            "unit": "ns",
            "range": "± 10322.384101514033"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8498566.786458334,
            "unit": "ns",
            "range": "± 66036.71341493735"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "62b748ba3e9a86c78062588654bbc58a0d1a2f70",
          "message": "Merge pull request #219 from Chris-Wolfgang/vNext\n\nRelease v0.4.0 — --version, clean cancellation, review sweep",
          "timestamp": "2026-09-05T10:24:30-04:00",
          "tree_id": "b88ed60d00e41e3173a2d3c2467b8d852a4a5340",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/62b748ba3e9a86c78062588654bbc58a0d1a2f70"
        },
        "date": 1788619385816,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 772790.4466145834,
            "unit": "ns",
            "range": "± 4435.840564817537"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7845511.552083333,
            "unit": "ns",
            "range": "± 43169.92962124793"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 11938875.192708334,
            "unit": "ns",
            "range": "± 103351.63784431113"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 117812892.53333332,
            "unit": "ns",
            "range": "± 516261.0189713111"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 188103607,
            "unit": "ns",
            "range": "± 965054.8412055831"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2046212176.6666667,
            "unit": "ns",
            "range": "± 11645835.745564092"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2465177.1380208335,
            "unit": "ns",
            "range": "± 5994.9725853597265"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 25162147.802083332,
            "unit": "ns",
            "range": "± 353657.8282161734"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2961360.4986979165,
            "unit": "ns",
            "range": "± 25943.178522633723"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 29610405.697916668,
            "unit": "ns",
            "range": "± 99179.23385179005"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 26308888.447916668,
            "unit": "ns",
            "range": "± 30921.855021000578"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 263303118,
            "unit": "ns",
            "range": "± 319070.014227677"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1395769.7721354167,
            "unit": "ns",
            "range": "± 9067.706444197847"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 10116468.598958334,
            "unit": "ns",
            "range": "± 87963.38657444136"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 223324519.55555555,
            "unit": "ns",
            "range": "± 3732228.2370384773"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 2243553646,
            "unit": "ns",
            "range": "± 6559247.118954964"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 349608734.6666667,
            "unit": "ns",
            "range": "± 6271462.757711819"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 3043794907.6666665,
            "unit": "ns",
            "range": "± 37932357.01086649"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2678026.8255208335,
            "unit": "ns",
            "range": "± 10832.666248373485"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 27135883.791666668,
            "unit": "ns",
            "range": "± 96399.52110021054"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3230562.3841145835,
            "unit": "ns",
            "range": "± 11972.331337576356"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 31867934.270833332,
            "unit": "ns",
            "range": "± 240835.5065690936"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 26339085.875,
            "unit": "ns",
            "range": "± 62384.11307982855"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 263942924,
            "unit": "ns",
            "range": "± 100633.04456787542"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 992074.69921875,
            "unit": "ns",
            "range": "± 6840.706128157663"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 9750708.244791666,
            "unit": "ns",
            "range": "± 111077.3666199553"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 2848640.21875,
            "unit": "ns",
            "range": "± 1835020.314138481"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 18364371.791666668,
            "unit": "ns",
            "range": "± 21866.65693131641"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 18461238.197916668,
            "unit": "ns",
            "range": "± 120170.80412263535"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 121265889.46666665,
            "unit": "ns",
            "range": "± 420767.0065841318"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 8431655.75,
            "unit": "ns",
            "range": "± 124664.49249954139"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 88006578.11111112,
            "unit": "ns",
            "range": "± 1401407.8124550965"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 115580778.93333334,
            "unit": "ns",
            "range": "± 384528.514193748"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1164227298.6666667,
            "unit": "ns",
            "range": "± 12998768.135158284"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1946188260.6666667,
            "unit": "ns",
            "range": "± 1871268.9234608512"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19707513424.333332,
            "unit": "ns",
            "range": "± 55570416.8095282"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 25821953.1875,
            "unit": "ns",
            "range": "± 106251.26916122505"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 248540331.66666666,
            "unit": "ns",
            "range": "± 475746.33915704844"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 31258184.604166668,
            "unit": "ns",
            "range": "± 787939.1948190737"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 307229242.8333333,
            "unit": "ns",
            "range": "± 2162736.9850926357"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 262623223.5,
            "unit": "ns",
            "range": "± 1442795.3081178044"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2612607594.6666665,
            "unit": "ns",
            "range": "± 349607.202735203"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 15613877.020833334,
            "unit": "ns",
            "range": "± 39560.27943995736"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 116653118.13333333,
            "unit": "ns",
            "range": "± 446485.29667823913"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1384697146,
            "unit": "ns",
            "range": "± 3919674.8206402278"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 13863538574.666666,
            "unit": "ns",
            "range": "± 49175606.41222403"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 3470059313.3333335,
            "unit": "ns",
            "range": "± 1083526.4305850288"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 30078239037.666668,
            "unit": "ns",
            "range": "± 100097408.0754236"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 29589553.958333332,
            "unit": "ns",
            "range": "± 118835.50335553764"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 291956701.8333333,
            "unit": "ns",
            "range": "± 824360.6905483385"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 34715544.155555554,
            "unit": "ns",
            "range": "± 38697.50025497333"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 337442906,
            "unit": "ns",
            "range": "± 1956105.9100746564"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 267323422.33333334,
            "unit": "ns",
            "range": "± 237601.51744166814"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2659346396.6666665,
            "unit": "ns",
            "range": "± 2662369.7350751893"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 10652910.135416666,
            "unit": "ns",
            "range": "± 83419.83897409799"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 109791147.39999999,
            "unit": "ns",
            "range": "± 2024352.1820865965"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 18736996.770833332,
            "unit": "ns",
            "range": "± 103930.26637026986"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 192546584.66666666,
            "unit": "ns",
            "range": "± 507098.5264457442"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 114100465.66666667,
            "unit": "ns",
            "range": "± 232325.45113485542"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1070782137.3333334,
            "unit": "ns",
            "range": "± 1048421.4554106251"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 753450.5797526041,
            "unit": "ns",
            "range": "± 2671.7573195823875"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2348332.4765625,
            "unit": "ns",
            "range": "± 3566.4260025145263"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2433156.3658854165,
            "unit": "ns",
            "range": "± 23216.50268460435"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7320289.717447917,
            "unit": "ns",
            "range": "± 15310.305827900485"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2731425.7239583335,
            "unit": "ns",
            "range": "± 11176.357141833485"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8105659.197916667,
            "unit": "ns",
            "range": "± 41855.99800409182"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "33814e6821c4f65994d428b5c3761e6a1e70e2fa",
          "message": "Merge pull request #222 from Chris-Wolfgang/dependabot/nuget/dotnet-dependencies-be91c8afa3\n\nBump the dotnet-dependencies group with 8 updates",
          "timestamp": "2026-09-15T19:38:32-04:00",
          "tree_id": "b63708396261e27c7f000846e3da63ccd6b253cc",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/33814e6821c4f65994d428b5c3761e6a1e70e2fa"
        },
        "date": 1789516547666,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 614144.7845052084,
            "unit": "ns",
            "range": "± 3875.614054747905"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 6249214.546875,
            "unit": "ns",
            "range": "± 12705.72349318568"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 10027776.8125,
            "unit": "ns",
            "range": "± 2813.912260399836"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 100600545.13333333,
            "unit": "ns",
            "range": "± 112792.39423051945"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 156582135.83333334,
            "unit": "ns",
            "range": "± 188874.86160308187"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 1736764799.6666667,
            "unit": "ns",
            "range": "± 300429.21955318085"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 1461613.884765625,
            "unit": "ns",
            "range": "± 5595.978613525259"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 15020218.7421875,
            "unit": "ns",
            "range": "± 14348.573757903128"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 1889858.8072916667,
            "unit": "ns",
            "range": "± 5253.145273543009"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 19158900.65625,
            "unit": "ns",
            "range": "± 158641.1139495229"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 12826866.145833334,
            "unit": "ns",
            "range": "± 34512.434758876065"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 132099474,
            "unit": "ns",
            "range": "± 116447.66770206262"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1215471.27734375,
            "unit": "ns",
            "range": "± 5755.578763294443"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 8615231.463541666,
            "unit": "ns",
            "range": "± 33696.112882341135"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 101944185.26666667,
            "unit": "ns",
            "range": "± 157305.0151778213"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1068912016.6666666,
            "unit": "ns",
            "range": "± 23022883.782485947"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 251398628.83333334,
            "unit": "ns",
            "range": "± 1059819.4582291285"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2534381652,
            "unit": "ns",
            "range": "± 7642288.580196183"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 1631562.2513020833,
            "unit": "ns",
            "range": "± 9299.17463092207"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 16441594.010416666,
            "unit": "ns",
            "range": "± 48758.74355083994"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 2060547.9231770833,
            "unit": "ns",
            "range": "± 7341.09162744977"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 20700406.963541668,
            "unit": "ns",
            "range": "± 54720.997777400145"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 12952903.911458334,
            "unit": "ns",
            "range": "± 28084.047071898392"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 129321688.41666667,
            "unit": "ns",
            "range": "± 34093.70451081597"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 825221.2750651041,
            "unit": "ns",
            "range": "± 1926.9465636282016"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 9526270.239583334,
            "unit": "ns",
            "range": "± 106637.94262557014"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1484049.1588541667,
            "unit": "ns",
            "range": "± 8854.409538236758"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 15530093.390625,
            "unit": "ns",
            "range": "± 142052.59447799926"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 13975166.09375,
            "unit": "ns",
            "range": "± 2997.7908300272893"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 95163794.6111111,
            "unit": "ns",
            "range": "± 74735.09931833015"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 8044037.640625,
            "unit": "ns",
            "range": "± 35781.14211388962"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 80918808.23809524,
            "unit": "ns",
            "range": "± 351203.60945919994"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 101479969.8,
            "unit": "ns",
            "range": "± 652968.8165885106"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1015154848.6666666,
            "unit": "ns",
            "range": "± 6450798.794770639"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1706833951,
            "unit": "ns",
            "range": "± 16072788.135608302"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 17088993654,
            "unit": "ns",
            "range": "± 2836917.117274842"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 18048734.677083332,
            "unit": "ns",
            "range": "± 30022.132763256883"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 173244943,
            "unit": "ns",
            "range": "± 180474.35132664896"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 22016287.640625,
            "unit": "ns",
            "range": "± 32408.84449016194"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 216040744.66666666,
            "unit": "ns",
            "range": "± 120063.15583244087"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 130763973.41666667,
            "unit": "ns",
            "range": "± 1012028.6704783039"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1309836444.6666667,
            "unit": "ns",
            "range": "± 2541323.891440116"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 14652971.666666666,
            "unit": "ns",
            "range": "± 22682.381587168085"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 145684021.25,
            "unit": "ns",
            "range": "± 338950.2010572497"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1911886824.6666667,
            "unit": "ns",
            "range": "± 689322.5965789409"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 19065738120.333332,
            "unit": "ns",
            "range": "± 13266663.653324082"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2516815116.3333335,
            "unit": "ns",
            "range": "± 2644550.4757174393"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 25199138447.333332,
            "unit": "ns",
            "range": "± 2593069.4063145192"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 20086357.03125,
            "unit": "ns",
            "range": "± 27232.179222153707"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 197440230.44444442,
            "unit": "ns",
            "range": "± 235835.0912378143"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 24503016.6875,
            "unit": "ns",
            "range": "± 54578.762866897734"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 238309878.88888893,
            "unit": "ns",
            "range": "± 244968.01732523544"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 165985379.41666666,
            "unit": "ns",
            "range": "± 218399.8564534689"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1335794889.3333333,
            "unit": "ns",
            "range": "± 1639425.0054995907"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 11575929.46875,
            "unit": "ns",
            "range": "± 14221.570697174295"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 135599966.5,
            "unit": "ns",
            "range": "± 399648.00394589425"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 19382505.791666668,
            "unit": "ns",
            "range": "± 14168.698554484972"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 162090567.16666666,
            "unit": "ns",
            "range": "± 152184.235019871"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 90347853.27777778,
            "unit": "ns",
            "range": "± 156765.09751344097"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 874913341.3333334,
            "unit": "ns",
            "range": "± 2892788.302885355"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 612499.5123697916,
            "unit": "ns",
            "range": "± 1929.307370764346"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 1877790.5397135417,
            "unit": "ns",
            "range": "± 4861.781784548602"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 1463108.859375,
            "unit": "ns",
            "range": "± 2141.3751810105064"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 4453591.3359375,
            "unit": "ns",
            "range": "± 53463.75932241914"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 1630494.4264322917,
            "unit": "ns",
            "range": "± 4920.946114891907"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 4995572.171875,
            "unit": "ns",
            "range": "± 12426.250058786783"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d19f1231fdc24d6a11092dbb525461b52aaf4dca",
          "message": "Merge pull request #229 from Chris-Wolfgang/ci/pin-actions\n\nci: pin every workflow action to a commit SHA with an exact # vX.Y.Z comment",
          "timestamp": "2026-09-16T22:13:42-04:00",
          "tree_id": "683baca6311dcfe2805edea0734ccb5deeb345c1",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/d19f1231fdc24d6a11092dbb525461b52aaf4dca"
        },
        "date": 1789612187998,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 616279.6118164062,
            "unit": "ns",
            "range": "± 2456.8750963025204"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 6329007.96875,
            "unit": "ns",
            "range": "± 40885.066691412736"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 10053518.611979166,
            "unit": "ns",
            "range": "± 2730.5573114363324"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 100876725.26666665,
            "unit": "ns",
            "range": "± 140902.44652727994"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 160655466.66666666,
            "unit": "ns",
            "range": "± 57785.63453907323"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 1737391868.3333333,
            "unit": "ns",
            "range": "± 566537.3363356852"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 1461050.05078125,
            "unit": "ns",
            "range": "± 3533.442701539364"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 15032139.036458334,
            "unit": "ns",
            "range": "± 5659.040632169575"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 1889768.8313802083,
            "unit": "ns",
            "range": "± 5930.742971243449"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 19168389.8125,
            "unit": "ns",
            "range": "± 60131.51302023373"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 12936622.489583334,
            "unit": "ns",
            "range": "± 30255.70077983308"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 129110648.75,
            "unit": "ns",
            "range": "± 127601.08806329788"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 899986.9114583334,
            "unit": "ns",
            "range": "± 973.3431557199458"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 8614879.859375,
            "unit": "ns",
            "range": "± 32406.36649420057"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 190875800.33333334,
            "unit": "ns",
            "range": "± 673237.3096326713"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1055493316,
            "unit": "ns",
            "range": "± 9336649.943916501"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 481141543.6666667,
            "unit": "ns",
            "range": "± 208474.23582383827"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2531079219.3333335,
            "unit": "ns",
            "range": "± 4495993.948811023"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 1629162.8854166667,
            "unit": "ns",
            "range": "± 2966.2082110781844"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 16449651.947916666,
            "unit": "ns",
            "range": "± 29596.833662225206"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 2063986.0078125,
            "unit": "ns",
            "range": "± 6443.062506877401"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 20855192.145833332,
            "unit": "ns",
            "range": "± 83413.15384266917"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 13068486.317708334,
            "unit": "ns",
            "range": "± 29771.964040227198"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 130929825.25,
            "unit": "ns",
            "range": "± 85365.73693269741"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 826908.236328125,
            "unit": "ns",
            "range": "± 2102.2821664287494"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 8377575.557291667,
            "unit": "ns",
            "range": "± 73284.70346554121"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1737463.8776041667,
            "unit": "ns",
            "range": "± 11630.052547485255"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 15510297.46875,
            "unit": "ns",
            "range": "± 43567.08572189644"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 14026504.755208334,
            "unit": "ns",
            "range": "± 20913.021878629323"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 94742757.66666667,
            "unit": "ns",
            "range": "± 479566.7342755236"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 7998254.716145833,
            "unit": "ns",
            "range": "± 11773.95487500963"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 80290549.09523809,
            "unit": "ns",
            "range": "± 316228.0708070322"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 101155117.73333335,
            "unit": "ns",
            "range": "± 205003.0816097461"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1016081289.6666666,
            "unit": "ns",
            "range": "± 1998895.4409909323"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1697695239.6666667,
            "unit": "ns",
            "range": "± 8787363.371086309"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 17085424636,
            "unit": "ns",
            "range": "± 3805896.353817718"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 17779415.010416668,
            "unit": "ns",
            "range": "± 40828.99622198011"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 172965920.66666666,
            "unit": "ns",
            "range": "± 146892.1375095029"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 21946835.302083332,
            "unit": "ns",
            "range": "± 55297.07538592483"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 214618933.55555555,
            "unit": "ns",
            "range": "± 304042.643741045"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 130865259.91666667,
            "unit": "ns",
            "range": "± 143757.8544359258"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1309926205.3333333,
            "unit": "ns",
            "range": "± 3106140.7333365194"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 11194800.828125,
            "unit": "ns",
            "range": "± 24473.638675537237"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 110583515.53333335,
            "unit": "ns",
            "range": "± 305190.56755551085"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1912327735,
            "unit": "ns",
            "range": "± 758884.3657158843"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 11522082564.666666,
            "unit": "ns",
            "range": "± 42193756.988278"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2525536972.6666665,
            "unit": "ns",
            "range": "± 3168456.0379153653"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 25250094098,
            "unit": "ns",
            "range": "± 6616603.243870378"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 19913339.96875,
            "unit": "ns",
            "range": "± 63654.12226582515"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 197674160.33333334,
            "unit": "ns",
            "range": "± 212880.39356825154"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 24217745.239583332,
            "unit": "ns",
            "range": "± 30367.111063582946"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 237673985.88888893,
            "unit": "ns",
            "range": "± 849849.1651120199"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 134555492.16666666,
            "unit": "ns",
            "range": "± 1193142.1058422886"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1331670853.6666667,
            "unit": "ns",
            "range": "± 1480497.9067889063"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 9500142.161458334,
            "unit": "ns",
            "range": "± 10009.641555222956"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 110414251.13333333,
            "unit": "ns",
            "range": "± 75529.53070749191"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 16050615.791666666,
            "unit": "ns",
            "range": "± 84190.13356747749"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 170133825.2222222,
            "unit": "ns",
            "range": "± 143955.2819799577"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 89339088.77777778,
            "unit": "ns",
            "range": "± 57297.90221880772"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 884596338.6666666,
            "unit": "ns",
            "range": "± 1104900.169558469"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 616172.3160807291,
            "unit": "ns",
            "range": "± 2286.6578137842484"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 1893159.83203125,
            "unit": "ns",
            "range": "± 10229.033589749402"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 1464540.3411458333,
            "unit": "ns",
            "range": "± 7918.502188005784"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 4436070.748697917,
            "unit": "ns",
            "range": "± 21403.33334408871"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 1628529.5325520833,
            "unit": "ns",
            "range": "± 6058.4947258896755"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 4962405.645833333,
            "unit": "ns",
            "range": "± 11329.755928653201"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22ebb8f6918be06e782b1affdf1cbb6cd597532c",
          "message": "chore(deps): bump the github-actions group across 1 directory with 4 updates (#233)\n\nBumps the github-actions group with 4 updates in the / directory: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [benchmark-action/github-action-benchmark](https://github.com/benchmark-action/github-action-benchmark), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.37.9 to 4.38.0\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/v4.37.9...b96794f015dfd88f77b49b1c93e0fa7110f94c63)\n\nUpdates `benchmark-action/github-action-benchmark` from 1.22.1 to 1.22.2\n- [Release notes](https://github.com/benchmark-action/github-action-benchmark/releases)\n- [Changelog](https://github.com/benchmark-action/github-action-benchmark/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/benchmark-action/github-action-benchmark/compare/52576c92bccf6ac60c8223ec7eb2565637cae9ba...4322e5726e6334590d251fc4f92bec0efafc45dc)\n\nUpdates `github/codeql-action/init` from 4.37.9 to 4.38.0\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/cdf488f595d80d6e07e03d4674febd5ab45fa938...b96794f015dfd88f77b49b1c93e0fa7110f94c63)\n\nUpdates `github/codeql-action/analyze` from 4.37.9 to 4.38.0\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/cdf488f595d80d6e07e03d4674febd5ab45fa938...b96794f015dfd88f77b49b1c93e0fa7110f94c63)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.38.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: benchmark-action/github-action-benchmark\n  dependency-version: 1.22.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-17T21:08:27-04:00",
          "tree_id": "2d96c0469d675b6c9819738a7bcd7a94966db1d6",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/22ebb8f6918be06e782b1affdf1cbb6cd597532c"
        },
        "date": 1789695179298,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 811903.880859375,
            "unit": "ns",
            "range": "± 5862.131063835716"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 8270041.088541667,
            "unit": "ns",
            "range": "± 17348.976566412694"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 13323354.869791666,
            "unit": "ns",
            "range": "± 27891.03485436924"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 132444233,
            "unit": "ns",
            "range": "± 44855.45602334793"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 237995865,
            "unit": "ns",
            "range": "± 34992351.72490946"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2242767179.3333335,
            "unit": "ns",
            "range": "± 2157857.9505946017"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2522952.3567708335,
            "unit": "ns",
            "range": "± 8552.29492937753"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 25433319.958333332,
            "unit": "ns",
            "range": "± 37587.317787276756"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 3089225.05078125,
            "unit": "ns",
            "range": "± 17052.31563884297"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 30914580,
            "unit": "ns",
            "range": "± 137893.9548720143"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 17351173.125,
            "unit": "ns",
            "range": "± 64219.65842389721"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 173354377.55555555,
            "unit": "ns",
            "range": "± 142787.3102190504"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1587882.5846354167,
            "unit": "ns",
            "range": "± 23243.035634131753"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 11339701.807291666,
            "unit": "ns",
            "range": "± 184246.04974926152"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 246562542,
            "unit": "ns",
            "range": "± 1561423.75139881"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 2481472142.3333335,
            "unit": "ns",
            "range": "± 6071624.100004737"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 327851735.5,
            "unit": "ns",
            "range": "± 7239440.380764507"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 6241875503.333333,
            "unit": "ns",
            "range": "± 8578324.704759918"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 3036609.4518229165,
            "unit": "ns",
            "range": "± 49080.89565930526"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 28522218.010416668,
            "unit": "ns",
            "range": "± 205330.8027553313"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3401567.3587239585,
            "unit": "ns",
            "range": "± 18442.080153913113"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 33675451.44444445,
            "unit": "ns",
            "range": "± 47723.675793063485"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 17701278.583333332,
            "unit": "ns",
            "range": "± 52422.34961292538"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 176275001.8888889,
            "unit": "ns",
            "range": "± 666336.2526467072"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1063067.689453125,
            "unit": "ns",
            "range": "± 1042.782007983238"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 10916090.328125,
            "unit": "ns",
            "range": "± 83458.91525696572"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1917739.728515625,
            "unit": "ns",
            "range": "± 985.1925297653316"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 20015349.197916668,
            "unit": "ns",
            "range": "± 86473.24058076803"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 18585742.729166668,
            "unit": "ns",
            "range": "± 392363.405059791"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 130232149.25,
            "unit": "ns",
            "range": "± 10237664.133564929"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 10284729.5625,
            "unit": "ns",
            "range": "± 88835.04187899927"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 102817651.66666667,
            "unit": "ns",
            "range": "± 798765.7333028318"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 132621210.83333333,
            "unit": "ns",
            "range": "± 227541.9632311441"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1322041225.3333333,
            "unit": "ns",
            "range": "± 2906452.635720103"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 2187769898,
            "unit": "ns",
            "range": "± 619017.1327120115"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 22074388513,
            "unit": "ns",
            "range": "± 9646255.572842553"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 26674749.802083332,
            "unit": "ns",
            "range": "± 59104.29336283657"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 260763041.33333334,
            "unit": "ns",
            "range": "± 253698.0536880079"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 32297533,
            "unit": "ns",
            "range": "± 21723.306454057012"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 323313192.5,
            "unit": "ns",
            "range": "± 2086795.4395682272"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 174206661.55555558,
            "unit": "ns",
            "range": "± 94738.12655850056"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1740988261.6666667,
            "unit": "ns",
            "range": "± 5327641.860309056"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 14383582.307291666,
            "unit": "ns",
            "range": "± 36819.458267519454"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 141710254.75,
            "unit": "ns",
            "range": "± 1142281.413105999"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 2590361225,
            "unit": "ns",
            "range": "± 187674900.89490592"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 14425629259.333334,
            "unit": "ns",
            "range": "± 105192379.78259408"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 6236105360.333333,
            "unit": "ns",
            "range": "± 17272179.885164388"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 62511332771.666664,
            "unit": "ns",
            "range": "± 86601972.2056144"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 32350182.770833332,
            "unit": "ns",
            "range": "± 109224.34791716996"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 309700389.5,
            "unit": "ns",
            "range": "± 288030.2107752761"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 43703361.02380953,
            "unit": "ns",
            "range": "± 7787681.676222799"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 373898997,
            "unit": "ns",
            "range": "± 342425.71524200693"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 176771625.2222222,
            "unit": "ns",
            "range": "± 62523.942202015496"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1779102699,
            "unit": "ns",
            "range": "± 7579406.285703123"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 13898315.505208334,
            "unit": "ns",
            "range": "± 35535.67565260979"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 125375671.33333333,
            "unit": "ns",
            "range": "± 450045.7401798408"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 23698095.885416668,
            "unit": "ns",
            "range": "± 87272.00268754609"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 279647377.8333333,
            "unit": "ns",
            "range": "± 556654.5600795284"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 117905984.26666667,
            "unit": "ns",
            "range": "± 214911.52889478026"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1160148753.3333333,
            "unit": "ns",
            "range": "± 1736598.2014980705"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 803071.9547526041,
            "unit": "ns",
            "range": "± 16964.010487968615"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2441562.1588541665,
            "unit": "ns",
            "range": "± 9592.475159650514"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2515684.58203125,
            "unit": "ns",
            "range": "± 19533.588920783597"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7600446.140625,
            "unit": "ns",
            "range": "± 16361.324266057278"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2804907.96875,
            "unit": "ns",
            "range": "± 9143.842326391785"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8454184.625,
            "unit": "ns",
            "range": "± 33393.10696848661"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1ab0ccf59fd67b3fe39102efed6b61f26470cbcf",
          "message": "fix(analyzers): S6667 off for the three cancellation catches, with the reason (#283)\n\n* fix(analyzers): S6667 off for the three cancellation catches, with the reason\n\nCloses the last three InspectCode alerts in src/. All three are the same\nconstruct:\n\n    catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)\n    {\n        logger.LogInformation(\"Run canceled.\");\n\nS6667 wants the caught exception passed to the logger so diagnostic context is\nnot lost. Here there is none to lose: the exception filter has already proven\nthe token was canceled, so the exception says only what the message says, and\npassing it would put a stack trace in an Information-level log every time\nsomeone presses Ctrl-C. The rule's premise does not hold for a filtered\ncancellation catch, so this is a suppression rather than a code change.\n\nNarrow and in-file, matching the MA0051 / S2325 / CA1849 pragmas already in\nthese files rather than a repository-wide .editorconfig severity.\n\nCloses #240\nCloses #241\nCloses #242\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs(changelog): internal fragment for the S6667 suppressions\n\nThe Changelog Fragment Check requires one for any change under src/ that is not\nanalyzer config or a PublicAPI baseline. These are pragma comments with no\nconsumer-visible effect, so the fragment is `internal`.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T20:25:14-04:00",
          "tree_id": "b94402cb2d765198b481d4e2d8fdde5ce966ba22",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/1ab0ccf59fd67b3fe39102efed6b61f26470cbcf"
        },
        "date": 1790210955776,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 799739.9254557291,
            "unit": "ns",
            "range": "± 12064.869242397117"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 8084804.494791667,
            "unit": "ns",
            "range": "± 23616.7822322796"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 13085770.822916666,
            "unit": "ns",
            "range": "± 204269.5280129823"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 129636790.25,
            "unit": "ns",
            "range": "± 99903.59131526503"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 202467236.88888893,
            "unit": "ns",
            "range": "± 781996.0571884413"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2238493801,
            "unit": "ns",
            "range": "± 1190437.8369192572"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2499175.302734375,
            "unit": "ns",
            "range": "± 9274.864865494164"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 25229659.34375,
            "unit": "ns",
            "range": "± 35003.19125363395"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 3080399.509765625,
            "unit": "ns",
            "range": "± 52439.48705814834"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 30824322.635416668,
            "unit": "ns",
            "range": "± 106743.64244299692"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 17244140.822916668,
            "unit": "ns",
            "range": "± 68564.31485351805"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 175300042.66666666,
            "unit": "ns",
            "range": "± 4213997.63291664"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1171387.5872395833,
            "unit": "ns",
            "range": "± 10866.108787617704"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 15632016.75,
            "unit": "ns",
            "range": "± 43235.29770767276"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 131348734.66666667,
            "unit": "ns",
            "range": "± 388245.92940093507"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 2483430262.3333335,
            "unit": "ns",
            "range": "± 3647193.39908735"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 619889921,
            "unit": "ns",
            "range": "± 196679.8990720709"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 6239829931.333333,
            "unit": "ns",
            "range": "± 15764413.82690829"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2791457.1536458335,
            "unit": "ns",
            "range": "± 8868.278652842975"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 28238190.03125,
            "unit": "ns",
            "range": "± 108561.60853153431"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3397429.2278645835,
            "unit": "ns",
            "range": "± 68092.55457511552"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 33869454.13333333,
            "unit": "ns",
            "range": "± 40907.222855685126"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 17674125.213541668,
            "unit": "ns",
            "range": "± 115266.3360004265"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 176457061.66666666,
            "unit": "ns",
            "range": "± 444725.8766915896"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1202652.5358072917,
            "unit": "ns",
            "range": "± 1371.251428835787"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 12351818.776041666,
            "unit": "ns",
            "range": "± 166392.06086141276"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1939443.0338541667,
            "unit": "ns",
            "range": "± 32481.19746811174"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 20105685.5625,
            "unit": "ns",
            "range": "± 116501.91574147018"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 18264017.989583332,
            "unit": "ns",
            "range": "± 501647.94289235864"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 122202563.53333335,
            "unit": "ns",
            "range": "± 1809789.2492155656"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 9490524.072916666,
            "unit": "ns",
            "range": "± 36933.09157215559"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 96333054.27777779,
            "unit": "ns",
            "range": "± 737614.2168609919"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 132151630.58333333,
            "unit": "ns",
            "range": "± 127074.77452132596"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1302238537.6666667,
            "unit": "ns",
            "range": "± 1869868.009541137"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 2185472396.6666665,
            "unit": "ns",
            "range": "± 13705235.805020442"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 22043835625,
            "unit": "ns",
            "range": "± 9066048.352608705"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 26348314.583333332,
            "unit": "ns",
            "range": "± 82832.61499357698"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 256100372.83333334,
            "unit": "ns",
            "range": "± 266371.0236161834"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 31923698.583333332,
            "unit": "ns",
            "range": "± 42333.39474193278"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 310543428.6666667,
            "unit": "ns",
            "range": "± 257001.49251382437"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 172151390,
            "unit": "ns",
            "range": "± 310022.7789299336"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1727255281.6666667,
            "unit": "ns",
            "range": "± 1814020.0985695648"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 18344269.854166668,
            "unit": "ns",
            "range": "± 420282.20683072146"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 179287079,
            "unit": "ns",
            "range": "± 154485.72560703897"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 2465277811.6666665,
            "unit": "ns",
            "range": "± 3143967.3433689373"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 14257626312,
            "unit": "ns",
            "range": "± 200039206.50774583"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 3242583984.3333335,
            "unit": "ns",
            "range": "± 9004819.602585515"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 62430468188.666664,
            "unit": "ns",
            "range": "± 26639612.939440098"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 31663552.270833332,
            "unit": "ns",
            "range": "± 77795.97627060048"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 303105425.5,
            "unit": "ns",
            "range": "± 508475.24155827885"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 36432508.02380952,
            "unit": "ns",
            "range": "± 312484.16567766474"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 361477778,
            "unit": "ns",
            "range": "± 3771363.7741919034"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 218827274.88888887,
            "unit": "ns",
            "range": "± 629232.9478325468"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1765319676.3333333,
            "unit": "ns",
            "range": "± 6071281.272536658"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 13593945.989583334,
            "unit": "ns",
            "range": "± 102155.19171279554"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 119650215.73333333,
            "unit": "ns",
            "range": "± 432418.2331712867"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 20054775.833333332,
            "unit": "ns",
            "range": "± 290708.30552272307"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 203736877.44444442,
            "unit": "ns",
            "range": "± 430556.4397847886"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 114166881.25,
            "unit": "ns",
            "range": "± 207448.52154314693"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1142544041.6666667,
            "unit": "ns",
            "range": "± 847736.356906045"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 788069.1840820312,
            "unit": "ns",
            "range": "± 1071.579182834648"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2423496.6959635415,
            "unit": "ns",
            "range": "± 3159.666855164513"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2511806.8880208335,
            "unit": "ns",
            "range": "± 7153.684521748176"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7526963.161458333,
            "unit": "ns",
            "range": "± 29293.641229047236"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2799420.390625,
            "unit": "ns",
            "range": "± 7780.883400123206"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8539607.661458334,
            "unit": "ns",
            "range": "± 210671.98158330328"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5f79f5654354fd750f3a2e2c1b303cde478af375",
          "message": "release: v0.4.1 (#301)\n\nPATCH release. Since v0.4.0 the shipped binary changes only by the 10.0.12\nservicing bump of four Microsoft runtime packages (Hosting,\nFileSystemGlobbing, ConfigurationManager, IO.Hashing) and three S6667\nsuppressions with no behaviour change (#283). Everything else in the 42\ncommits is CI, tests and docs: template workflow sync, the protected-files\nguard, Scorecard publishing (#297), the Stryker PR gate and floor 91\n(#298/#300), 100 % test-assembly coverage, the fuzz coverage flake (#299).\n\nCHANGELOG assembled with scripts/changelog.ps1 from 2 fragments (one added\nhere for the Dependabot bump, which carries no fragment of its own);\ncompare links updated. Released from main: vNext holds only #220, which\n#283/#284 superseded.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-26T18:27:29-04:00",
          "tree_id": "c628091ebbf3d9c7acf2ade55f7d7d76d78d4e3b",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/5f79f5654354fd750f3a2e2c1b303cde478af375"
        },
        "date": 1790462826225,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 754758.228515625,
            "unit": "ns",
            "range": "± 3318.5210764890844"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7769513.057291667,
            "unit": "ns",
            "range": "± 25691.52075051141"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 11689984.088541666,
            "unit": "ns",
            "range": "± 108605.796369246"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 116817942.40000002,
            "unit": "ns",
            "range": "± 797977.7779509693"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 182354085.55555555,
            "unit": "ns",
            "range": "± 583184.0086498675"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2026441260.6666667,
            "unit": "ns",
            "range": "± 8331585.471635416"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2442476.0299479165,
            "unit": "ns",
            "range": "± 7811.906508250418"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 24619391.072916668,
            "unit": "ns",
            "range": "± 31020.93377817715"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2972370.9609375,
            "unit": "ns",
            "range": "± 29473.77311589424"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 29779035.552083332,
            "unit": "ns",
            "range": "± 612882.9507767034"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 26187267.791666668,
            "unit": "ns",
            "range": "± 35048.29718765566"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 261158534.5,
            "unit": "ns",
            "range": "± 115078.42472309916"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1058392.109375,
            "unit": "ns",
            "range": "± 7483.114400151283"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 10025138.875,
            "unit": "ns",
            "range": "± 99362.4358492201"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 220394313,
            "unit": "ns",
            "range": "± 388471.04310403025"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1391823920.3333333,
            "unit": "ns",
            "range": "± 39149512.814897984"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 347328207.6666667,
            "unit": "ns",
            "range": "± 1966036.6262105429"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2956486547,
            "unit": "ns",
            "range": "± 10474484.371272363"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2727985.44921875,
            "unit": "ns",
            "range": "± 11228.385623328115"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 27603809.302083332,
            "unit": "ns",
            "range": "± 33687.02019481383"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3263745.44140625,
            "unit": "ns",
            "range": "± 8438.179228884406"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 32359826.3125,
            "unit": "ns",
            "range": "± 73563.00476141078"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 26525513.760416668,
            "unit": "ns",
            "range": "± 140110.664778946"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 265152127,
            "unit": "ns",
            "range": "± 694272.2034870401"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1091470.669921875,
            "unit": "ns",
            "range": "± 4176.695424575979"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 10590540.822916666,
            "unit": "ns",
            "range": "± 54975.34742018731"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1886663.3287760417,
            "unit": "ns",
            "range": "± 44810.35676921127"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 21674113.677083332,
            "unit": "ns",
            "range": "± 73620.23395526041"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 19045626.9375,
            "unit": "ns",
            "range": "± 189001.6729023366"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 117336303.86666667,
            "unit": "ns",
            "range": "± 489200.801168282"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 8347505.947916667,
            "unit": "ns",
            "range": "± 50640.0746809575"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 84608777.27777779,
            "unit": "ns",
            "range": "± 685900.0380622449"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 116761539,
            "unit": "ns",
            "range": "± 415185.1510074528"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1166932169,
            "unit": "ns",
            "range": "± 3255080.4677735693"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1980932348.6666667,
            "unit": "ns",
            "range": "± 2013406.529448619"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19770972527,
            "unit": "ns",
            "range": "± 49802702.3776849"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 25809551.557291668,
            "unit": "ns",
            "range": "± 76412.72991372258"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 248779985.55555558,
            "unit": "ns",
            "range": "± 256727.55037681203"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 31594149.666666668,
            "unit": "ns",
            "range": "± 236255.91654139332"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 299863664.3333333,
            "unit": "ns",
            "range": "± 351692.2780159999"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 261609944.16666666,
            "unit": "ns",
            "range": "± 321596.6322030337"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2601687519,
            "unit": "ns",
            "range": "± 3553832.1816263357"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 15930959.291666666,
            "unit": "ns",
            "range": "± 60279.3034439664"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 118072309.19999999,
            "unit": "ns",
            "range": "± 398173.4850742345"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1233915874.3333333,
            "unit": "ns",
            "range": "± 2753357.3504037457"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 22191786710.333332,
            "unit": "ns",
            "range": "± 11261226.006878663"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 3489922875.3333335,
            "unit": "ns",
            "range": "± 15396214.396895112"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 29458277325.666668,
            "unit": "ns",
            "range": "± 12901477.870181087"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 30101279.125,
            "unit": "ns",
            "range": "± 92660.83336764632"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 292387179.1666667,
            "unit": "ns",
            "range": "± 259782.36559297732"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 34434053.06666667,
            "unit": "ns",
            "range": "± 42763.09232602706"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 342854312.3333333,
            "unit": "ns",
            "range": "± 319502.7849993382"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 265685933.66666666,
            "unit": "ns",
            "range": "± 119503.06500288322"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2659009306.3333335,
            "unit": "ns",
            "range": "± 4569163.803031396"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 13227134.416666666,
            "unit": "ns",
            "range": "± 34749.80580310977"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 112137763.06666666,
            "unit": "ns",
            "range": "± 611446.2142054436"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 20100933.270833332,
            "unit": "ns",
            "range": "± 17495.74284201947"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 193953076.66666666,
            "unit": "ns",
            "range": "± 204768.39400677057"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 112906176.26666667,
            "unit": "ns",
            "range": "± 80431.23467840566"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1081706225.3333333,
            "unit": "ns",
            "range": "± 1259682.932737573"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 769402.3030598959,
            "unit": "ns",
            "range": "± 6104.684375181535"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2369077.677734375,
            "unit": "ns",
            "range": "± 24693.08492495713"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2446573.58984375,
            "unit": "ns",
            "range": "± 13339.415388787165"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7489142.884114583,
            "unit": "ns",
            "range": "± 34480.26609240154"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2759225.7200520835,
            "unit": "ns",
            "range": "± 6110.363943846999"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8283393.661458333,
            "unit": "ns",
            "range": "± 16304.500273708923"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "80bc44d46d5c0897f884eb4f48b2df4f4afd8c87",
          "message": "fix(verify): check zip entry CRC-32/length; kill 7 Stryker survivors (#304)\n\n* fix(verify): check zip entry CRC-32/length; kill 7 Stryker survivors\n\nZipArchive does not validate an entry's CRC-32 on read, so a zip whose\nentry data was corrupted (central directory intact) verified as good and\nverify-then-delete would remove the original. Found while writing a test\nto kill the VerifyZipAsync block-removal survivor. The verifier now\ncompares each entry's recorded CRC-32 and length against the data read.\n\nNew tests also pin CompressionOptions.Verify defaulting to true, the file\nsink's default path, the Serilog Application enrichment, and the\ndecompress default report file name.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* chore(stryker): record 93.36 % CI measurement; floor 91 -> 92\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(stryker): close the survivorProfile string in the baseline JSON\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-12T14:03:12-04:00",
          "tree_id": "7611b141cd25469bdacb6f5a4fe6f33d9e2f5153",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/80bc44d46d5c0897f884eb4f48b2df4f4afd8c87"
        },
        "date": 1791829383927,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 889439.7298177084,
            "unit": "ns",
            "range": "± 2411.3357749190673"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 9102734.786458334,
            "unit": "ns",
            "range": "± 9270.396755662921"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 11993457.8125,
            "unit": "ns",
            "range": "± 100532.57837046517"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 116808301.53333335,
            "unit": "ns",
            "range": "± 429349.0207143984"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 333677492.6666667,
            "unit": "ns",
            "range": "± 595545.8291385587"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 1755306639.3333333,
            "unit": "ns",
            "range": "± 5331696.764962007"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2614132.9088541665,
            "unit": "ns",
            "range": "± 13422.196873062026"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 26613822.885416668,
            "unit": "ns",
            "range": "± 89862.77631211287"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 3075328.0345052085,
            "unit": "ns",
            "range": "± 11621.385958566496"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 31445018.729166668,
            "unit": "ns",
            "range": "± 217480.63167844218"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 15943255.645833334,
            "unit": "ns",
            "range": "± 174880.36272425705"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 158628119.08333334,
            "unit": "ns",
            "range": "± 2206061.914839106"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1551821.9762369792,
            "unit": "ns",
            "range": "± 9191.912979078917"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 13014750.869791666,
            "unit": "ns",
            "range": "± 52293.721318885684"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 219583012.11111107,
            "unit": "ns",
            "range": "± 5541565.536810723"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1465838409.6666667,
            "unit": "ns",
            "range": "± 4490147.03842094"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 392833575.6666667,
            "unit": "ns",
            "range": "± 13331214.86023132"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 3852360287.6666665,
            "unit": "ns",
            "range": "± 5543497.550168696"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2861118.8424479165,
            "unit": "ns",
            "range": "± 5163.580899699185"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 29165019.354166668,
            "unit": "ns",
            "range": "± 92076.64740658754"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3317295.3561197915,
            "unit": "ns",
            "range": "± 10373.915458307018"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 33431103.208333332,
            "unit": "ns",
            "range": "± 173856.41943906812"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 16346447.75,
            "unit": "ns",
            "range": "± 89515.28689796399"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 163339030.2222222,
            "unit": "ns",
            "range": "± 1014881.9734252817"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1293826.3880208333,
            "unit": "ns",
            "range": "± 3385.0297996332483"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 13744519.072916666,
            "unit": "ns",
            "range": "± 66352.38753761414"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 2347762.4192708335,
            "unit": "ns",
            "range": "± 15327.18946945235"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 23748761.21875,
            "unit": "ns",
            "range": "± 23741.90026913702"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 24876886.458333332,
            "unit": "ns",
            "range": "± 97895.96071880069"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 131892900.16666667,
            "unit": "ns",
            "range": "± 807473.4001725821"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 15356508.71875,
            "unit": "ns",
            "range": "± 2011.7030762132126"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 156269862.5,
            "unit": "ns",
            "range": "± 694036.8774400158"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 118002566.66666667,
            "unit": "ns",
            "range": "± 626207.2889839034"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1173402735.3333333,
            "unit": "ns",
            "range": "± 1787670.732185973"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 3224935242.3333335,
            "unit": "ns",
            "range": "± 4826649.675972179"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 17083796555.333334,
            "unit": "ns",
            "range": "± 31336678.83379324"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 29991140.6875,
            "unit": "ns",
            "range": "± 109833.65014179274"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 297646103.6666667,
            "unit": "ns",
            "range": "± 1627749.8173443559"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 34711705.311111115,
            "unit": "ns",
            "range": "± 23734.467586411476"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 342086864,
            "unit": "ns",
            "range": "± 1578154.1653932293"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 157321536.83333334,
            "unit": "ns",
            "range": "± 2579462.68053131"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1585461663.6666667,
            "unit": "ns",
            "range": "± 30775583.462030824"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 16760944.208333334,
            "unit": "ns",
            "range": "± 52594.801422732024"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 192264637.66666666,
            "unit": "ns",
            "range": "± 1157289.2998630167"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1438742414.6666667,
            "unit": "ns",
            "range": "± 4610122.494638221"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 14438370631,
            "unit": "ns",
            "range": "± 77313552.77566455"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 3853075945.3333335,
            "unit": "ns",
            "range": "± 5184281.348828334"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 38560702802.333336,
            "unit": "ns",
            "range": "± 21360315.189994607"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 36647866.19047619,
            "unit": "ns",
            "range": "± 67826.16664681799"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 357551951.3333333,
            "unit": "ns",
            "range": "± 637113.2629747503"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 40984215.666666664,
            "unit": "ns",
            "range": "± 73192.31909658013"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 404950701.6666667,
            "unit": "ns",
            "range": "± 4759339.896431052"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 165857587.25,
            "unit": "ns",
            "range": "± 314043.3225909086"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1649885768.3333333,
            "unit": "ns",
            "range": "± 668071.0858915639"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 14669152.25,
            "unit": "ns",
            "range": "± 31201.67483504241"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 152887644.08333334,
            "unit": "ns",
            "range": "± 1139738.6824693724"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 26090715.739583332,
            "unit": "ns",
            "range": "± 42229.81809624252"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 265409780.5,
            "unit": "ns",
            "range": "± 603665.361401704"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 129892593.33333333,
            "unit": "ns",
            "range": "± 2693013.564055776"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1196053128.3333333,
            "unit": "ns",
            "range": "± 896181.116391287"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 890133.8977864584,
            "unit": "ns",
            "range": "± 2344.0658338974563"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2741446.306640625,
            "unit": "ns",
            "range": "± 13967.742141441488"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2628459.3899739585,
            "unit": "ns",
            "range": "± 12813.178520421005"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 8004593.932291667,
            "unit": "ns",
            "range": "± 32016.182426368836"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2906403.705078125,
            "unit": "ns",
            "range": "± 4379.258706508125"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8733787.736979166,
            "unit": "ns",
            "range": "± 40985.23766014929"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ea38f2c86e203a87687b8ab075f90d8e9aa8ff7f",
          "message": "release: v0.4.2 (#320)\n\nVersion bump and CHANGELOG assembly. v0.4.1 never published binaries because\nrelease.yaml failed in \"Validate Release Build\" (bare `reportgenerator`, fixed\nin #319); v0.4.2 is the first release carrying that fix plus the zip-entry\nCRC verification fix (#304).\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-15T14:06:10-04:00",
          "tree_id": "a561f48ebc53f66ccf8eff3aef676413e8ade444",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/ea38f2c86e203a87687b8ab075f90d8e9aa8ff7f"
        },
        "date": 1792088709926,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 769608.3191731771,
            "unit": "ns",
            "range": "± 2037.354366597601"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7842830.744791667,
            "unit": "ns",
            "range": "± 22241.376552965074"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 11966712.526041666,
            "unit": "ns",
            "range": "± 22236.31788463386"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 117867836.60000001,
            "unit": "ns",
            "range": "± 187309.86097512016"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 185097049.66666666,
            "unit": "ns",
            "range": "± 135092.01019099136"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2033851786.3333333,
            "unit": "ns",
            "range": "± 20624932.356058102"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2454993.671875,
            "unit": "ns",
            "range": "± 49787.00002031864"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 24507383.427083332,
            "unit": "ns",
            "range": "± 98863.34218630493"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 3003173.1002604165,
            "unit": "ns",
            "range": "± 29820.80706313212"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 30186016.802083332,
            "unit": "ns",
            "range": "± 132519.92796084072"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 26456768.1875,
            "unit": "ns",
            "range": "± 243188.0691929598"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 261412582.16666666,
            "unit": "ns",
            "range": "± 114472.6788379364"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1404060.453125,
            "unit": "ns",
            "range": "± 4089.660567023012"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 10239385.869791666,
            "unit": "ns",
            "range": "± 82468.25991325807"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 220274658.44444445,
            "unit": "ns",
            "range": "± 714734.6022692929"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1370340686.3333333,
            "unit": "ns",
            "range": "± 53742329.58342782"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 323499379.3333333,
            "unit": "ns",
            "range": "± 978265.0621347893"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2967819120,
            "unit": "ns",
            "range": "± 12080140.287586855"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2750787.6341145835,
            "unit": "ns",
            "range": "± 15732.899325298158"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 27388707.40625,
            "unit": "ns",
            "range": "± 42127.0525486245"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3267255.8802083335,
            "unit": "ns",
            "range": "± 15902.711074148106"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 32574831.625,
            "unit": "ns",
            "range": "± 219667.5464297821"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 26977709.96875,
            "unit": "ns",
            "range": "± 81818.57020927366"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 265017016.33333334,
            "unit": "ns",
            "range": "± 235957.63337214442"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1011118.3326822916,
            "unit": "ns",
            "range": "± 37285.02329459962"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 10736655.286458334,
            "unit": "ns",
            "range": "± 10420.82309928"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1902604.6139322917,
            "unit": "ns",
            "range": "± 63548.132232250515"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 18153377.177083332,
            "unit": "ns",
            "range": "± 527683.1595092813"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 19221366.260416668,
            "unit": "ns",
            "range": "± 106943.38484741995"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 116974555.86666667,
            "unit": "ns",
            "range": "± 939008.619749795"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 8703956.161458334,
            "unit": "ns",
            "range": "± 114455.27699910128"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 87106075.94444443,
            "unit": "ns",
            "range": "± 392309.5553780855"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 146274415.91666666,
            "unit": "ns",
            "range": "± 261122.71936849123"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1161965599.3333333,
            "unit": "ns",
            "range": "± 2989629.3028591913"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1962625629.6666667,
            "unit": "ns",
            "range": "± 1706025.5714045828"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19745959048.666668,
            "unit": "ns",
            "range": "± 66954367.90030118"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 25594787.28125,
            "unit": "ns",
            "range": "± 124805.59565455189"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 257609582.33333334,
            "unit": "ns",
            "range": "± 6199618.633538969"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 31575514.53125,
            "unit": "ns",
            "range": "± 737399.9106908119"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 302411729.3333333,
            "unit": "ns",
            "range": "± 1229188.6916178018"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 261328233.5,
            "unit": "ns",
            "range": "± 151058.66093425427"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2626821230,
            "unit": "ns",
            "range": "± 15322195.080134047"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 12643636.057291666,
            "unit": "ns",
            "range": "± 435027.38211797713"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 121833684.53333335,
            "unit": "ns",
            "range": "± 4713209.899324918"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1296884028,
            "unit": "ns",
            "range": "± 29813079.450436298"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 13962889399,
            "unit": "ns",
            "range": "± 43777153.51428062"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 3102931457.3333335,
            "unit": "ns",
            "range": "± 22188922.419565227"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 29970756662.666668,
            "unit": "ns",
            "range": "± 148680474.9719969"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 29913550.229166668,
            "unit": "ns",
            "range": "± 313491.2809160894"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 301960141,
            "unit": "ns",
            "range": "± 386906.3372901121"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 35932677.46666666,
            "unit": "ns",
            "range": "± 308085.7763690048"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 351617582.6666667,
            "unit": "ns",
            "range": "± 2284436.922703784"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 268328204.66666666,
            "unit": "ns",
            "range": "± 2219863.345961094"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2670587048.3333335,
            "unit": "ns",
            "range": "± 13588812.879085587"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 13498973.692708334,
            "unit": "ns",
            "range": "± 77635.27283954875"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 130716559.5,
            "unit": "ns",
            "range": "± 640230.8113920225"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 19613707.208333332,
            "unit": "ns",
            "range": "± 15264.112098212914"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 198328990.33333334,
            "unit": "ns",
            "range": "± 699265.8581805635"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 115953019.66666667,
            "unit": "ns",
            "range": "± 2504588.656293089"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1091576323.6666667,
            "unit": "ns",
            "range": "± 3003385.9788446"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 771900.1002604166,
            "unit": "ns",
            "range": "± 5875.874348233477"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2396597.2526041665,
            "unit": "ns",
            "range": "± 22586.402372145505"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2497415.1627604165,
            "unit": "ns",
            "range": "± 8857.625144937358"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7370160.37109375,
            "unit": "ns",
            "range": "± 15420.1228817567"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2728329.1197916665,
            "unit": "ns",
            "range": "± 8636.913327240856"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8282046.427083333,
            "unit": "ns",
            "range": "± 19597.225331558602"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "12aacec74cd2df8fbfedf32fc5617e8996fe8a2a",
          "message": "Bump the dotnet-dependencies group with 10 updates (#322)\n\nBumps cyclonedx from 6.2.0 to 6.3.1\nBumps Meziantou.Analyzer from 3.0.296 to 3.0.303\nBumps Microsoft.Extensions.FileSystemGlobbing from 10.0.12 to 10.0.13\nBumps Microsoft.Extensions.Hosting from 10.0.12 to 10.0.13\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.12 to 10.0.13\nBumps Microsoft.NET.Test.Sdk from 18.10.1 to 18.11.0\nBumps Microsoft.SourceLink.GitHub from 10.0.401 to 10.0.402\nBumps Microsoft.VisualStudio.Threading.Analyzers from 18.7.23 to 18.12.1\nBumps System.Configuration.ConfigurationManager from 10.0.12 to 10.0.13\nBumps xunit.runner.visualstudio from 4.0.0 to 4.0.1\n\n---\nupdated-dependencies:\n- dependency-name: cyclonedx\n  dependency-version: 6.3.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.303\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.FileSystemGlobbing\n  dependency-version: 10.0.13\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Hosting\n  dependency-version: 10.0.13\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 10.0.13\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.11.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.11.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.11.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.402\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.VisualStudio.Threading.Analyzers\n  dependency-version: 18.12.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Configuration.ConfigurationManager\n  dependency-version: 10.0.13\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: xunit.runner.visualstudio\n  dependency-version: 4.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: xunit.runner.visualstudio\n  dependency-version: 4.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: xunit.runner.visualstudio\n  dependency-version: 4.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-16T08:14:52-04:00",
          "tree_id": "0a5637d1f55a355aaadcbd319058077a023e0fee",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/12aacec74cd2df8fbfedf32fc5617e8996fe8a2a"
        },
        "date": 1792154112638,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 762140.6647135416,
            "unit": "ns",
            "range": "± 833.6562608873139"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7905150.578125,
            "unit": "ns",
            "range": "± 36784.326265946474"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 11813325.65625,
            "unit": "ns",
            "range": "± 146083.2670724986"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 115899520.93333334,
            "unit": "ns",
            "range": "± 290273.72403483937"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 190256994.88888893,
            "unit": "ns",
            "range": "± 121940.67131297436"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2029452178,
            "unit": "ns",
            "range": "± 5424733.760505026"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2435950.7643229165,
            "unit": "ns",
            "range": "± 19025.556887936902"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 24600566.875,
            "unit": "ns",
            "range": "± 139878.58334148268"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2955981.4934895835,
            "unit": "ns",
            "range": "± 3885.8020296510654"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 30014052.583333332,
            "unit": "ns",
            "range": "± 67464.66474692058"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 26159825.614583332,
            "unit": "ns",
            "range": "± 29921.13781967781"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 264453819,
            "unit": "ns",
            "range": "± 116256.9349877675"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1399358.044921875,
            "unit": "ns",
            "range": "± 15262.24654629084"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 9976860.96875,
            "unit": "ns",
            "range": "± 57236.61653079104"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 220409862.66666666,
            "unit": "ns",
            "range": "± 528107.0169757262"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1411580067.3333333,
            "unit": "ns",
            "range": "± 2331606.350568066"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 554752677,
            "unit": "ns",
            "range": "± 3923658.556463725"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2991859409,
            "unit": "ns",
            "range": "± 12890828.164940413"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2721830.36328125,
            "unit": "ns",
            "range": "± 13126.854545716162"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 27881133.083333332,
            "unit": "ns",
            "range": "± 24669.889052954637"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3220166.3125,
            "unit": "ns",
            "range": "± 9332.575042595396"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 32445339.958333332,
            "unit": "ns",
            "range": "± 96100.69386265698"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 29183348.59375,
            "unit": "ns",
            "range": "± 125897.71539913921"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 264825834.5,
            "unit": "ns",
            "range": "± 258795.53518801284"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 973181.9075520834,
            "unit": "ns",
            "range": "± 3525.8872005437156"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 10602967.979166666,
            "unit": "ns",
            "range": "± 63218.938861634626"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1895014.015625,
            "unit": "ns",
            "range": "± 2642.235699598595"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 23742468.520833332,
            "unit": "ns",
            "range": "± 79101.82236937767"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 18687746.15625,
            "unit": "ns",
            "range": "± 204310.12753974204"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 117821025.2,
            "unit": "ns",
            "range": "± 445110.58137999877"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 9023990.369791666,
            "unit": "ns",
            "range": "± 238567.0663511431"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 92046508.3888889,
            "unit": "ns",
            "range": "± 2733697.5550487577"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 116560137.73333333,
            "unit": "ns",
            "range": "± 24104.019089219615"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1195132586.6666667,
            "unit": "ns",
            "range": "± 1368640.8097489763"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1971401531.3333333,
            "unit": "ns",
            "range": "± 6665780.497963936"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19748820665.666668,
            "unit": "ns",
            "range": "± 71130058.33067319"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 26125625.578125,
            "unit": "ns",
            "range": "± 76183.4716155061"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 249127787.83333334,
            "unit": "ns",
            "range": "± 218845.57907651077"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 30905476.083333332,
            "unit": "ns",
            "range": "± 12295.675773414607"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 306547878.6666667,
            "unit": "ns",
            "range": "± 802456.1517326559"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 261857798.16666666,
            "unit": "ns",
            "range": "± 132245.71671828668"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2620417006.3333335,
            "unit": "ns",
            "range": "± 2026804.079680701"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 12275150.010416666,
            "unit": "ns",
            "range": "± 61730.477392010274"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 162280488.08333334,
            "unit": "ns",
            "range": "± 77309.08551083005"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 2216736490,
            "unit": "ns",
            "range": "± 9269982.98214301"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 22199414962,
            "unit": "ns",
            "range": "± 3812931.019267068"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 5548562276,
            "unit": "ns",
            "range": "± 2552599.6034025783"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 29537044922,
            "unit": "ns",
            "range": "± 47348770.30738949"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 30440722.59375,
            "unit": "ns",
            "range": "± 388074.71294361923"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 296974363.3333333,
            "unit": "ns",
            "range": "± 1227942.205124526"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 35579946.95555556,
            "unit": "ns",
            "range": "± 108433.8771069528"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 346303400.6666667,
            "unit": "ns",
            "range": "± 302007.4920764936"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 271586921.3333333,
            "unit": "ns",
            "range": "± 82434.71643721068"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2667985610.6666665,
            "unit": "ns",
            "range": "± 759132.8149292015"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 11394844.9375,
            "unit": "ns",
            "range": "± 184289.6340566862"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 158756260,
            "unit": "ns",
            "range": "± 451664.14005105884"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 19261321.1875,
            "unit": "ns",
            "range": "± 77523.78006215884"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 193936390.44444442,
            "unit": "ns",
            "range": "± 523940.3870544912"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 110790374.73333333,
            "unit": "ns",
            "range": "± 1162505.2300785624"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1071615714.6666666,
            "unit": "ns",
            "range": "± 1360860.4877272812"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 767343.2021484375,
            "unit": "ns",
            "range": "± 3309.7660336710096"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2320872.2942708335,
            "unit": "ns",
            "range": "± 8666.576230473836"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2446114.2350260415,
            "unit": "ns",
            "range": "± 2777.1444263954672"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7386395.79296875,
            "unit": "ns",
            "range": "± 43139.5091506396"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2707321.7838541665,
            "unit": "ns",
            "range": "± 8451.151815556717"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8160070.9375,
            "unit": "ns",
            "range": "± 18305.618945538226"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0eb4e2577266e95a7f44c360cdaf50e932b1fe3a",
          "message": "release: v0.4.3 (#324)\n\nVersion bump and CHANGELOG entry. v0.4.1 and v0.4.2 were tagged but their\nrelease runs failed (bare `reportgenerator`, fixed in #319; stale license\npolicy paths in the notices step, fixed in #323), so neither published\nbinaries. v0.4.3 is the first release carrying both fixes.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T10:01:49-04:00",
          "tree_id": "c5e72969a8fa2c91f8f4065aa6b31a848b4542d8",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/0eb4e2577266e95a7f44c360cdaf50e932b1fe3a"
        },
        "date": 1792160528398,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 768505.0872395834,
            "unit": "ns",
            "range": "± 2003.418681952611"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 8039343.5234375,
            "unit": "ns",
            "range": "± 257555.58220224114"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 11698478.557291666,
            "unit": "ns",
            "range": "± 12888.337486393166"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 116631836,
            "unit": "ns",
            "range": "± 710373.7149470267"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 185488013.11111107,
            "unit": "ns",
            "range": "± 971141.0589615303"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2023590809,
            "unit": "ns",
            "range": "± 1896489.4114312897"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2418817.732421875,
            "unit": "ns",
            "range": "± 5584.835670020727"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 24536534.802083332,
            "unit": "ns",
            "range": "± 62897.59587610237"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 3013422.046875,
            "unit": "ns",
            "range": "± 9833.963820546263"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 29628105.520833332,
            "unit": "ns",
            "range": "± 159884.00947662836"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 26147425.385416668,
            "unit": "ns",
            "range": "± 74441.88015548982"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 260817643.83333334,
            "unit": "ns",
            "range": "± 2451.104308945936"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1407779.3111979167,
            "unit": "ns",
            "range": "± 10531.45273337127"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 9934193.026041666,
            "unit": "ns",
            "range": "± 39453.559120217826"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 220278501.88888887,
            "unit": "ns",
            "range": "± 409082.60872975196"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1409638309.3333333,
            "unit": "ns",
            "range": "± 6791103.756949995"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 348332906.3333333,
            "unit": "ns",
            "range": "± 631185.0468779606"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 5545633714.333333,
            "unit": "ns",
            "range": "± 1984931.4684556073"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2695924.6614583335,
            "unit": "ns",
            "range": "± 4251.532537166614"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 27726314.770833332,
            "unit": "ns",
            "range": "± 174771.03377183562"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3214004.4973958335,
            "unit": "ns",
            "range": "± 8193.613480495475"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 32285786.854166668,
            "unit": "ns",
            "range": "± 35948.6343638573"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 26588122.666666668,
            "unit": "ns",
            "range": "± 58239.96523998467"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 265798681.66666666,
            "unit": "ns",
            "range": "± 311335.3858017642"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1185872.1419270833,
            "unit": "ns",
            "range": "± 3437.7108997705664"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 13081082.125,
            "unit": "ns",
            "range": "± 1885772.1899033904"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1870776.595703125,
            "unit": "ns",
            "range": "± 18014.99418136043"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 19298973.760416668,
            "unit": "ns",
            "range": "± 52257.0492650791"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 18494467.479166668,
            "unit": "ns",
            "range": "± 58346.467327608225"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 119728241.33333333,
            "unit": "ns",
            "range": "± 794617.6318529655"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 8465834.052083334,
            "unit": "ns",
            "range": "± 73515.40170109607"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 84930423.94444443,
            "unit": "ns",
            "range": "± 449429.5566349856"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 116293078.2,
            "unit": "ns",
            "range": "± 1206017.5511840417"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1158604530,
            "unit": "ns",
            "range": "± 244180.97378174248"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1957724525,
            "unit": "ns",
            "range": "± 1207420.8562340639"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19908806514.666668,
            "unit": "ns",
            "range": "± 237220527.28057978"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 26048137.447916668,
            "unit": "ns",
            "range": "± 40266.564599828984"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 260050608.16666666,
            "unit": "ns",
            "range": "± 648412.4392393574"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 30266302.25,
            "unit": "ns",
            "range": "± 72763.50538310203"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 305144618.8333333,
            "unit": "ns",
            "range": "± 884949.7465766536"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 261549932,
            "unit": "ns",
            "range": "± 226546.89949048078"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2878878135,
            "unit": "ns",
            "range": "± 1080663.966674655"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 12255050.078125,
            "unit": "ns",
            "range": "± 68151.05094738744"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 159754695.25,
            "unit": "ns",
            "range": "± 1211814.404571328"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 2209719290.6666665,
            "unit": "ns",
            "range": "± 1388385.1302348832"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 22203469177.666668,
            "unit": "ns",
            "range": "± 7877578.305790576"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2942188550,
            "unit": "ns",
            "range": "± 2646364.7906346926"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 29456907601.666668,
            "unit": "ns",
            "range": "± 30375473.572007075"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 30141074.4375,
            "unit": "ns",
            "range": "± 31599.422828305444"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 294649610.6666667,
            "unit": "ns",
            "range": "± 1967072.5146129166"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 34539498.333333336,
            "unit": "ns",
            "range": "± 83057.70689356752"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 345643534.6666667,
            "unit": "ns",
            "range": "± 626913.9783736947"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 265718226.66666666,
            "unit": "ns",
            "range": "± 187040.71138814496"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2659780048.6666665,
            "unit": "ns",
            "range": "± 1252695.083891261"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 12469527.604166666,
            "unit": "ns",
            "range": "± 104873.74408093198"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 112543800,
            "unit": "ns",
            "range": "± 414231.03945441043"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 19068726.322916668,
            "unit": "ns",
            "range": "± 62921.15967904433"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 194161943,
            "unit": "ns",
            "range": "± 1106228.7915493592"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 112185019,
            "unit": "ns",
            "range": "± 563009.0415508786"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1105141780.3333333,
            "unit": "ns",
            "range": "± 2475318.1987462407"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 765313.953125,
            "unit": "ns",
            "range": "± 3612.9708866301303"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2293934.19921875,
            "unit": "ns",
            "range": "± 12769.018048009219"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2464800.8802083335,
            "unit": "ns",
            "range": "± 10752.408540036033"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7318052.127604167,
            "unit": "ns",
            "range": "± 26731.384138924557"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2724948.9036458335,
            "unit": "ns",
            "range": "± 9828.36581531617"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8413479,
            "unit": "ns",
            "range": "± 23601.567940731955"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8be9193ed422c4e94023d850d366fec09d929416",
          "message": "fix: tolerate blank lines and indented comments in @response files (#330)\n\nMcMaster's line-separated response-file mode skips only lines that start with\n'#' in the first column. A blank line, a whitespace-only line or an indented\ncomment becomes an empty argument, which takes the first positional slot, so\nthe real path is reported as unrecognized. The file `logc init` generates has\n15 blank lines, so editing it as its own header instructs made it unusable\n(exit 10).\n\nProgram now passes the arguments through ResponseFileSanitizer first. A file\nthat needs no change is left alone; otherwise the offending lines are dropped\ninto a temporary copy that McMaster reads instead, so `--opt value` splitting,\ncomments and quoting stay McMaster's own behaviour. The user's file is never\nmodified and the copy is deleted on exit. `init` disables response files and\nis skipped.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T22:12:57-04:00",
          "tree_id": "60a01de00af542351b45cefd99f3c4c88964ffa7",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/8be9193ed422c4e94023d850d366fec09d929416"
        },
        "date": 1792204295875,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 759681.9065755209,
            "unit": "ns",
            "range": "± 5260.796815195398"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7866643.380208333,
            "unit": "ns",
            "range": "± 193287.3076997389"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 11552827.828125,
            "unit": "ns",
            "range": "± 54490.75464661208"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 115420491.8,
            "unit": "ns",
            "range": "± 268142.5373881614"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 180879124.22222224,
            "unit": "ns",
            "range": "± 818168.4203764901"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2005698810.3333333,
            "unit": "ns",
            "range": "± 1877442.0779897135"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2405307.8365885415,
            "unit": "ns",
            "range": "± 10639.25962676472"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 24481366.395833332,
            "unit": "ns",
            "range": "± 66899.45638937349"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2923979.962890625,
            "unit": "ns",
            "range": "± 7293.375650986196"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 29509503.802083332,
            "unit": "ns",
            "range": "± 87849.74141056233"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 26140975.604166668,
            "unit": "ns",
            "range": "± 115248.75086648655"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 261014621.83333334,
            "unit": "ns",
            "range": "± 57383.58318006408"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1051332.1666666667,
            "unit": "ns",
            "range": "± 9048.875992465246"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 9865946.875,
            "unit": "ns",
            "range": "± 83071.05124477399"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 220271165,
            "unit": "ns",
            "range": "± 360339.66272578615"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1356675964.3333333,
            "unit": "ns",
            "range": "± 68631427.30370674"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 293280585.6666667,
            "unit": "ns",
            "range": "± 822857.4866245572"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2952816874,
            "unit": "ns",
            "range": "± 7674675.721844474"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2679882.5592447915,
            "unit": "ns",
            "range": "± 6385.313109435493"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 26984928.802083332,
            "unit": "ns",
            "range": "± 51709.96689881078"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3222953.916015625,
            "unit": "ns",
            "range": "± 6279.3851810798415"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 32318247.041666668,
            "unit": "ns",
            "range": "± 197430.20197505614"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 26439286.166666668,
            "unit": "ns",
            "range": "± 86323.92090411043"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 263898948.5,
            "unit": "ns",
            "range": "± 214527.7427589495"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1032274.0013020834,
            "unit": "ns",
            "range": "± 45717.477113063636"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 10393946.354166666,
            "unit": "ns",
            "range": "± 28935.79796917435"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1747610.9348958333,
            "unit": "ns",
            "range": "± 7085.065678695303"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 18133492.458333332,
            "unit": "ns",
            "range": "± 75551.5449509985"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 18696988.760416668,
            "unit": "ns",
            "range": "± 208849.562667326"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 118785869.93333334,
            "unit": "ns",
            "range": "± 980641.1919376099"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 8062420.838541667,
            "unit": "ns",
            "range": "± 50457.650958188126"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 81398729.47619046,
            "unit": "ns",
            "range": "± 683703.1939265992"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 116197087.73333333,
            "unit": "ns",
            "range": "± 528402.9363575637"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1159667714.6666667,
            "unit": "ns",
            "range": "± 975396.1623408886"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1958571197,
            "unit": "ns",
            "range": "± 2274471.67194208"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19781959443.333332,
            "unit": "ns",
            "range": "± 52693788.8935208"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 25492668.8125,
            "unit": "ns",
            "range": "± 56991.025778024436"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 248937395.16666666,
            "unit": "ns",
            "range": "± 192744.88248870146"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 30600606.635416668,
            "unit": "ns",
            "range": "± 397367.6694134274"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 303149546.3333333,
            "unit": "ns",
            "range": "± 474029.35630463157"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 263062687.5,
            "unit": "ns",
            "range": "± 1286078.067747736"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2601251305.6666665,
            "unit": "ns",
            "range": "± 422156.40041616483"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 11666352.453125,
            "unit": "ns",
            "range": "± 63413.61271417886"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 115881881.73333333,
            "unit": "ns",
            "range": "± 449937.06995162193"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1221063558,
            "unit": "ns",
            "range": "± 10350458.787447395"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 13781370006.333334,
            "unit": "ns",
            "range": "± 114688758.13717788"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 3481796151,
            "unit": "ns",
            "range": "± 4310972.260254988"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 29529641466,
            "unit": "ns",
            "range": "± 42209963.46331311"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 29433943.65625,
            "unit": "ns",
            "range": "± 160833.62230291936"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 285476780.5,
            "unit": "ns",
            "range": "± 461691.8975087715"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 35230153.199999996,
            "unit": "ns",
            "range": "± 380932.9556614416"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 341407221.6666667,
            "unit": "ns",
            "range": "± 924709.2220013452"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 292699426.5,
            "unit": "ns",
            "range": "± 70363.50995189197"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2919537314.3333335,
            "unit": "ns",
            "range": "± 697790.8724656216"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 10694273.666666666,
            "unit": "ns",
            "range": "± 31528.871026244098"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 121967164.06666666,
            "unit": "ns",
            "range": "± 678081.1976227165"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 18459604.072916668,
            "unit": "ns",
            "range": "± 37470.04705264298"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 192207255.66666666,
            "unit": "ns",
            "range": "± 726520.8671774908"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 112071261.66666667,
            "unit": "ns",
            "range": "± 345563.1603301661"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1085486785.6666667,
            "unit": "ns",
            "range": "± 434655.5271664371"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 756430.4947916666,
            "unit": "ns",
            "range": "± 3435.3169452206907"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2323890.4739583335,
            "unit": "ns",
            "range": "± 11381.056880854929"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2426832.7154947915,
            "unit": "ns",
            "range": "± 7375.890245698161"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7289519.643229167,
            "unit": "ns",
            "range": "± 30756.487859712135"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2703777.796875,
            "unit": "ns",
            "range": "± 6090.153626002279"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8148844.234375,
            "unit": "ns",
            "range": "± 35280.602497369466"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b4fa81fbe419f283b6f44480f62afde5489845a1",
          "message": "refactor: remove code that mutation testing showed to be redundant (#337)\n\nStryker survivors that were not missing tests but code that cannot matter:\n\n- Elapsed time is now taken with Stopwatch.GetTimestamp/GetElapsedTime right\n  after the awaited call, instead of StartNew/Stop/Elapsed. Same value, and\n  no Stop() call whose removal is unobservable.\n- ParseDateTime no longer special-cases null: DateTime.TryParse is false for\n  null, so the result was already null.\n- ResponseFileSanitizer's argument guard is now a single StartsWith('@'). The\n  old length check was redundant (File.Exists(\"\") is false).\n\nTests added where behaviour was unpinned: a non-'@' argument whose tail names\na real file, an empty-string argument, and the verifier's gzip-trailer\nmismatch message (reachable only for a truncated stream, which GZipStream\naccepts silently).\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T13:58:56-04:00",
          "tree_id": "e34e35cc9a020bf0723a1de6377861cb89859c2b",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/b4fa81fbe419f283b6f44480f62afde5489845a1"
        },
        "date": 1792261328470,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 764192.4254557291,
            "unit": "ns",
            "range": "± 3007.027865035637"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7774719.682291667,
            "unit": "ns",
            "range": "± 42781.23608135369"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 11579936.723958334,
            "unit": "ns",
            "range": "± 29188.376723258367"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 115666770.26666665,
            "unit": "ns",
            "range": "± 536857.9765757232"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 182312143,
            "unit": "ns",
            "range": "± 784911.0317682249"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2006838947.6666667,
            "unit": "ns",
            "range": "± 1576281.6414810943"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2428752.91796875,
            "unit": "ns",
            "range": "± 34759.6026598065"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 24605810.416666668,
            "unit": "ns",
            "range": "± 45928.450492839154"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2927366.6822916665,
            "unit": "ns",
            "range": "± 8763.300467280525"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 29660069.166666668,
            "unit": "ns",
            "range": "± 55993.79655700722"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 26009900.03125,
            "unit": "ns",
            "range": "± 64517.2712168952"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 260175612.5,
            "unit": "ns",
            "range": "± 56672.377841855196"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1030897.5859375,
            "unit": "ns",
            "range": "± 5415.870987607536"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 9876747.057291666,
            "unit": "ns",
            "range": "± 19905.638415161902"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 220676998.11111113,
            "unit": "ns",
            "range": "± 765713.2694429654"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1372305689.3333333,
            "unit": "ns",
            "range": "± 81250833.96554062"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 297797634.3333333,
            "unit": "ns",
            "range": "± 1062917.640666756"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 5553120566.333333,
            "unit": "ns",
            "range": "± 11416799.02192582"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2691119.8138020835,
            "unit": "ns",
            "range": "± 20285.248201176095"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 27329721.875,
            "unit": "ns",
            "range": "± 66835.95909497752"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3189115.5494791665,
            "unit": "ns",
            "range": "± 9589.79230514566"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 32229507.104166668,
            "unit": "ns",
            "range": "± 199668.28907861016"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 26537659.197916668,
            "unit": "ns",
            "range": "± 70825.37977553638"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 264016999.16666666,
            "unit": "ns",
            "range": "± 148354.93137180622"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1303920.1829427083,
            "unit": "ns",
            "range": "± 7302.052322545119"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 9829717.890625,
            "unit": "ns",
            "range": "± 45083.9601795656"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1887696.02734375,
            "unit": "ns",
            "range": "± 5747.538683711586"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 24407518.177083332,
            "unit": "ns",
            "range": "± 47726.65476736798"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 18305190.6875,
            "unit": "ns",
            "range": "± 75409.2851603211"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 115596266.06666668,
            "unit": "ns",
            "range": "± 59160.54887991322"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 8231896.791666667,
            "unit": "ns",
            "range": "± 25902.19683726968"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 83282251,
            "unit": "ns",
            "range": "± 381976.89660287305"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 115159091.86666666,
            "unit": "ns",
            "range": "± 315455.141493194"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1185104774.3333333,
            "unit": "ns",
            "range": "± 1496223.1731160071"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1941989781.3333333,
            "unit": "ns",
            "range": "± 1822975.218418049"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19668574970.333332,
            "unit": "ns",
            "range": "± 62039932.017861046"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 25649756.630208332,
            "unit": "ns",
            "range": "± 44568.47037605687"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 253066616.16666666,
            "unit": "ns",
            "range": "± 169619.5510225261"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 30592221.28125,
            "unit": "ns",
            "range": "± 25454.68488229684"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 296191379.8333333,
            "unit": "ns",
            "range": "± 371341.16474487894"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 261485870.33333334,
            "unit": "ns",
            "range": "± 152827.31819469755"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2613874638.3333335,
            "unit": "ns",
            "range": "± 5962395.0834735315"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 15493248.151041666,
            "unit": "ns",
            "range": "± 55014.77278046342"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 114937871.86666667,
            "unit": "ns",
            "range": "± 827130.8692474341"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 2207285810.6666665,
            "unit": "ns",
            "range": "± 783959.553599759"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 13948242047,
            "unit": "ns",
            "range": "± 15904826.726523902"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 5545362302.333333,
            "unit": "ns",
            "range": "± 1669747.113708041"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 55531287253,
            "unit": "ns",
            "range": "± 28781523.106717754"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 29003986.083333332,
            "unit": "ns",
            "range": "± 96906.50270569947"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 293039507.3333333,
            "unit": "ns",
            "range": "± 1910799.233644415"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 34952035.53333333,
            "unit": "ns",
            "range": "± 219381.82141743187"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 339450892,
            "unit": "ns",
            "range": "± 1975677.764745304"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 265306824.5,
            "unit": "ns",
            "range": "± 108154.32692569448"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2649427493.3333335,
            "unit": "ns",
            "range": "± 1084045.3712849538"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 12068871.895833334,
            "unit": "ns",
            "range": "± 182432.76033429152"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 109515162.53333335,
            "unit": "ns",
            "range": "± 1036962.0272997546"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 21485740.552083332,
            "unit": "ns",
            "range": "± 34613.93609243064"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 191469147.33333334,
            "unit": "ns",
            "range": "± 398798.2531209651"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 110743631.86666667,
            "unit": "ns",
            "range": "± 221680.61325811397"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1046687192.6666666,
            "unit": "ns",
            "range": "± 777176.3046833925"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 764887.5283203125,
            "unit": "ns",
            "range": "± 589.9281089052214"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2350962.7721354165,
            "unit": "ns",
            "range": "± 9943.705432268669"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2458727.8919270835,
            "unit": "ns",
            "range": "± 18317.005481214674"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7358526.2734375,
            "unit": "ns",
            "range": "± 27342.62970337949"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2683272.5598958335,
            "unit": "ns",
            "range": "± 10841.35638410185"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8129301.848958333,
            "unit": "ns",
            "range": "± 30468.821664917054"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "972607e7dffc0b146848835d4f36c141b58f7a79",
          "message": "ci: run the trimmed binary through the smoke test on every OS (#340)\n\nTrimming (ADR-0006) can leave a binary that builds cleanly and still fails at\nrun time, which unit tests of the un-trimmed assemblies cannot see.\n\npr.yaml gets a \"Published binary smoke\" job: on ubuntu, windows and macOS it\npublishes the self-contained single-file binary exactly as release.yaml does and\nruns scripts/smoke-published.ps1 against it. macOS publishes osx-arm64 because the\nrunner is Apple silicon and cannot execute the osx-x64 binary the release ships.\n\nrelease.yaml smoke-tests the linux-x64 binary before staging its archive. All three\nRIDs build on one Linux runner, so linux-x64 is the only one that can be executed\nthere; the others are covered by the pr.yaml job.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T14:41:02-04:00",
          "tree_id": "0705c21dfee9063edc8b8ae59faa4662de2f7919",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/972607e7dffc0b146848835d4f36c141b58f7a79"
        },
        "date": 1792263815475,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 776624.5960286459,
            "unit": "ns",
            "range": "± 19211.070730280502"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 8022721.770833333,
            "unit": "ns",
            "range": "± 151669.62670511595"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 11644625.010416666,
            "unit": "ns",
            "range": "± 73048.4862283738"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 116240024.8,
            "unit": "ns",
            "range": "± 216035.85942458746"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 181717936.7777778,
            "unit": "ns",
            "range": "± 951817.3470491094"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2029137648.3333333,
            "unit": "ns",
            "range": "± 2015189.758437734"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2421444.75,
            "unit": "ns",
            "range": "± 4792.3627586107905"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 24627960.854166668,
            "unit": "ns",
            "range": "± 107888.73121115507"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2937750.8385416665,
            "unit": "ns",
            "range": "± 10738.156047623152"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 29529452.34375,
            "unit": "ns",
            "range": "± 175375.61364398387"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 28861979.401041668,
            "unit": "ns",
            "range": "± 97893.84407571422"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 261724960.5,
            "unit": "ns",
            "range": "± 110141.92460752626"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1081262.732421875,
            "unit": "ns",
            "range": "± 21112.21221993418"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 9946656.994791666,
            "unit": "ns",
            "range": "± 112725.21046759876"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 219750132.88888893,
            "unit": "ns",
            "range": "± 114476.35232479827"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1302417274.3333333,
            "unit": "ns",
            "range": "± 62578431.65602604"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 299524192.5,
            "unit": "ns",
            "range": "± 783100.6640432633"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 3049098928.6666665,
            "unit": "ns",
            "range": "± 43868534.64810095"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2690550.0638020835,
            "unit": "ns",
            "range": "± 8032.1779185051855"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 27200878.34375,
            "unit": "ns",
            "range": "± 105638.48942352211"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3287179.6666666665,
            "unit": "ns",
            "range": "± 6130.123221081921"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 32688042.979166668,
            "unit": "ns",
            "range": "± 667520.0063672874"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 26763072.322916668,
            "unit": "ns",
            "range": "± 348412.274310018"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 266810839.16666666,
            "unit": "ns",
            "range": "± 671212.8856693555"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 982175.9348958334,
            "unit": "ns",
            "range": "± 1435.0705752869553"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 9929997.541666666,
            "unit": "ns",
            "range": "± 64775.37756137802"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1798109.1953125,
            "unit": "ns",
            "range": "± 29708.563148979127"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 18036976.270833332,
            "unit": "ns",
            "range": "± 34158.55667400346"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 19293431.645833332,
            "unit": "ns",
            "range": "± 75386.16188176713"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 117592090.26666667,
            "unit": "ns",
            "range": "± 415656.07401433965"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 8903446.260416666,
            "unit": "ns",
            "range": "± 285637.0468357098"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 87313160.83333333,
            "unit": "ns",
            "range": "± 573222.7645166261"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 117026726.73333333,
            "unit": "ns",
            "range": "± 1858725.029844131"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1158597026.3333333,
            "unit": "ns",
            "range": "± 4290228.27457891"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1946310955.6666667,
            "unit": "ns",
            "range": "± 2046799.5474330976"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19810659895.333332,
            "unit": "ns",
            "range": "± 50522825.12095753"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 26012859.895833332,
            "unit": "ns",
            "range": "± 192930.86023252184"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 252321748.11111107,
            "unit": "ns",
            "range": "± 1010754.2428715867"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 30908042.416666668,
            "unit": "ns",
            "range": "± 428558.2580586062"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 303957352.3333333,
            "unit": "ns",
            "range": "± 76633.07598115408"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 266913160.83333334,
            "unit": "ns",
            "range": "± 3980117.9553815154"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2603487139.6666665,
            "unit": "ns",
            "range": "± 364647.4945181076"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 15743927.520833334,
            "unit": "ns",
            "range": "± 98664.61089094733"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 155718002.41666666,
            "unit": "ns",
            "range": "± 481795.61036776355"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1245744796,
            "unit": "ns",
            "range": "± 10082849.20683375"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 13873430105.666666,
            "unit": "ns",
            "range": "± 17500863.844327725"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 5565176426.333333,
            "unit": "ns",
            "range": "± 14511292.433930216"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 55659973650.333336,
            "unit": "ns",
            "range": "± 22792377.45929701"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 30041026.885416668,
            "unit": "ns",
            "range": "± 116450.70902473546"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 293469620.3333333,
            "unit": "ns",
            "range": "± 1380787.0499900891"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 35551036.53333333,
            "unit": "ns",
            "range": "± 1180261.209059855"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 345048511.3333333,
            "unit": "ns",
            "range": "± 2041818.7355106557"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 267315420.5,
            "unit": "ns",
            "range": "± 1055535.0705368582"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2657283561,
            "unit": "ns",
            "range": "± 1756986.9676059068"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 11034206.338541666,
            "unit": "ns",
            "range": "± 27469.59187513011"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 111340407,
            "unit": "ns",
            "range": "± 827672.8656845819"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 21776052.4375,
            "unit": "ns",
            "range": "± 12375.85584433993"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 205702169.33333334,
            "unit": "ns",
            "range": "± 733641.154929159"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 116221348.73333333,
            "unit": "ns",
            "range": "± 2071992.6971243524"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1066081498.3333334,
            "unit": "ns",
            "range": "± 749940.2832288271"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 765718.3444010416,
            "unit": "ns",
            "range": "± 636.5239065242575"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2353055.05078125,
            "unit": "ns",
            "range": "± 9479.578099004177"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2452753.96875,
            "unit": "ns",
            "range": "± 14324.661067426343"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7532310.533854167,
            "unit": "ns",
            "range": "± 143926.8543001084"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2793308.7760416665,
            "unit": "ns",
            "range": "± 4505.595815644254"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8396834.890625,
            "unit": "ns",
            "range": "± 65265.96862421698"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9b7672fdbf7bd6294e6e46b14c3ab9d449e70c54",
          "message": "build(deps): bump actions/setup-python 7.1.0 and github/codeql-action 4.39.1 (#381)\n\nSame SHA pins as Dependabot #374, applied on top of the dependency stack.\nWorkflow files only (protected).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T13:39:19-05:00",
          "tree_id": "f9ec2754abfa555b1982524810bc8e5b14763217",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/9b7672fdbf7bd6294e6e46b14c3ab9d449e70c54"
        },
        "date": 1793647145034,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 816923.2210286459,
            "unit": "ns",
            "range": "± 2842.719397191405"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 8284281.588541667,
            "unit": "ns",
            "range": "± 20320.559875586794"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 12954225.875,
            "unit": "ns",
            "range": "± 13276.417472939433"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 129980563.66666667,
            "unit": "ns",
            "range": "± 122089.47528921497"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 211346951,
            "unit": "ns",
            "range": "± 388258.10707411"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2244544935.3333335,
            "unit": "ns",
            "range": "± 1003574.7857097314"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2514080.3815104165,
            "unit": "ns",
            "range": "± 7212.404272623605"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 25403256.104166668,
            "unit": "ns",
            "range": "± 30527.548800116423"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 3069245.4928385415,
            "unit": "ns",
            "range": "± 7649.323386249964"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 31035781.270833332,
            "unit": "ns",
            "range": "± 282049.17249564285"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 17214614.510416668,
            "unit": "ns",
            "range": "± 42894.67629365257"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 173431847.55555555,
            "unit": "ns",
            "range": "± 565125.7384435489"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1177506.8294270833,
            "unit": "ns",
            "range": "± 6452.996282882464"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 11351479.755208334,
            "unit": "ns",
            "range": "± 35831.03219048442"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 131992840.5,
            "unit": "ns",
            "range": "± 233281.09479485796"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 2480544486.3333335,
            "unit": "ns",
            "range": "± 1257939.3108382986"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 627290091.6666666,
            "unit": "ns",
            "range": "± 9661974.140802817"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 3270737929.3333335,
            "unit": "ns",
            "range": "± 3309755.1785569172"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2806520.0677083335,
            "unit": "ns",
            "range": "± 8054.3907097001065"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 28349948.1875,
            "unit": "ns",
            "range": "± 57906.17063955031"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3367524.5260416665,
            "unit": "ns",
            "range": "± 18127.5437205864"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 33546547.66666667,
            "unit": "ns",
            "range": "± 32807.78115718761"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 18034242.510416668,
            "unit": "ns",
            "range": "± 63263.77922727596"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 174187513.33333334,
            "unit": "ns",
            "range": "± 127870.34471985929"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1252150.61328125,
            "unit": "ns",
            "range": "± 4436.403280248815"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 12094030.557291666,
            "unit": "ns",
            "range": "± 16300.962851599948"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1962008.9088541667,
            "unit": "ns",
            "range": "± 1496.030906879869"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 19527491.479166668,
            "unit": "ns",
            "range": "± 69774.65511815697"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 59172452.2962963,
            "unit": "ns",
            "range": "± 1463703.5934605608"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 162325196.66666666,
            "unit": "ns",
            "range": "± 1528484.9986599342"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 13134201.161458334,
            "unit": "ns",
            "range": "± 114879.46555105477"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 130664090.75,
            "unit": "ns",
            "range": "± 559069.2703663831"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 130623245.16666667,
            "unit": "ns",
            "range": "± 49606.93239377772"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1310231577,
            "unit": "ns",
            "range": "± 448820.5812738538"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 2183251846.3333335,
            "unit": "ns",
            "range": "± 2734609.672950115"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 22034079454,
            "unit": "ns",
            "range": "± 9677305.243740171"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 28965352.677083332,
            "unit": "ns",
            "range": "± 23912.783011964093"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 296331705.3333333,
            "unit": "ns",
            "range": "± 3473923.991229239"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 34405255.6,
            "unit": "ns",
            "range": "± 133842.53201277723"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 347844315.6666667,
            "unit": "ns",
            "range": "± 3586642.284659056"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 174695058.55555558,
            "unit": "ns",
            "range": "± 204276.8854663097"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2166645177.3333335,
            "unit": "ns",
            "range": "± 2514936.2494109734"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 19613278.21875,
            "unit": "ns",
            "range": "± 38092.42754450546"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 150813731.16666666,
            "unit": "ns",
            "range": "± 300568.1416721853"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 2481582545.3333335,
            "unit": "ns",
            "range": "± 22133296.416461453"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 24616611690.333332,
            "unit": "ns",
            "range": "± 9739132.9679965"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 6242541615.666667,
            "unit": "ns",
            "range": "± 726162.0749421808"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 62462513777.666664,
            "unit": "ns",
            "range": "± 60463639.64033447"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 33245722.458333332,
            "unit": "ns",
            "range": "± 62379.94474433261"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 328937738.5,
            "unit": "ns",
            "range": "± 1724224.016633787"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 38553509.047619045,
            "unit": "ns",
            "range": "± 398645.1324944978"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 378813592.6666667,
            "unit": "ns",
            "range": "± 2349580.358900358"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 180267793.44444445,
            "unit": "ns",
            "range": "± 2497566.6395110087"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1780735488.3333333,
            "unit": "ns",
            "range": "± 1252156.1018616382"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 14065663.875,
            "unit": "ns",
            "range": "± 58116.40379262848"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 130397422.5,
            "unit": "ns",
            "range": "± 797680.4945382267"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 20656596.239583332,
            "unit": "ns",
            "range": "± 89926.81155890448"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 213557293.33333334,
            "unit": "ns",
            "range": "± 641202.0159399316"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 178845156.41666666,
            "unit": "ns",
            "range": "± 2528455.808129061"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1189780754.3333333,
            "unit": "ns",
            "range": "± 6346875.8642015625"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 827943.9697265625,
            "unit": "ns",
            "range": "± 20683.485148862288"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2506897.0598958335,
            "unit": "ns",
            "range": "± 9125.551807270369"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2533918.9817708335,
            "unit": "ns",
            "range": "± 11420.127721556186"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7597982.817708333,
            "unit": "ns",
            "range": "± 12819.736675469005"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2805346.0813802085,
            "unit": "ns",
            "range": "± 8354.545932679199"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8446698.515625,
            "unit": "ns",
            "range": "± 35632.187891409514"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ed7ea90c80bce0ab0f0bae6af569aeb6acd96956",
          "message": "build(deps): Bump actions/setup-dotnet (#400)\n\nBumps the github-actions group with 1 update: [actions/setup-dotnet](https://github.com/actions/setup-dotnet).\n\n\nUpdates `actions/setup-dotnet` from 6.0.0 to 6.1.0\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/a98b56852c35b8e3190ac28c8c2271da59106c68...0f4a354dd5547a28c70b7853dbd95d5b67886e73)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-dotnet\n  dependency-version: 6.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-11T09:01:55-05:00",
          "tree_id": "bc5c08d4ab03cd9acc5baef01e782b3e347bd293",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/ed7ea90c80bce0ab0f0bae6af569aeb6acd96956"
        },
        "date": 1794406935365,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 776059.0473632812,
            "unit": "ns",
            "range": "± 7564.51315181284"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7901605.895833333,
            "unit": "ns",
            "range": "± 113605.25716808892"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 11731648.1875,
            "unit": "ns",
            "range": "± 26013.758122717223"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 116681509.33333333,
            "unit": "ns",
            "range": "± 226299.20825140792"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 191460206.33333334,
            "unit": "ns",
            "range": "± 960717.7995027698"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2009728102.3333333,
            "unit": "ns",
            "range": "± 1618914.3148843097"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2497139.66015625,
            "unit": "ns",
            "range": "± 2127.4492975883595"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 24608562.90625,
            "unit": "ns",
            "range": "± 63685.16331837185"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2972846.03125,
            "unit": "ns",
            "range": "± 12795.31658225718"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 29566100.635416668,
            "unit": "ns",
            "range": "± 165607.23954968256"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 26151472.354166668,
            "unit": "ns",
            "range": "± 64764.64864298991"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 261678652.5,
            "unit": "ns",
            "range": "± 583485.6452227423"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1384602.6236979167,
            "unit": "ns",
            "range": "± 14690.148187646126"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 9797709.067708334,
            "unit": "ns",
            "range": "± 18500.72593310433"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 219694520.88888893,
            "unit": "ns",
            "range": "± 85773.3815912162"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1391706976.3333333,
            "unit": "ns",
            "range": "± 83324053.13576822"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 299755347.8333333,
            "unit": "ns",
            "range": "± 1641012.7170223524"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2949324410.6666665,
            "unit": "ns",
            "range": "± 9136374.063630294"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2712508.0846354165,
            "unit": "ns",
            "range": "± 8520.87369637622"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 27488244.041666668,
            "unit": "ns",
            "range": "± 34056.57344802664"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3264337.5846354165,
            "unit": "ns",
            "range": "± 128841.58715909226"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 32264957.020833332,
            "unit": "ns",
            "range": "± 375734.0932933475"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 26435665.5625,
            "unit": "ns",
            "range": "± 21197.70373879802"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 265180503.33333334,
            "unit": "ns",
            "range": "± 867305.0017619714"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1005093.279296875,
            "unit": "ns",
            "range": "± 41423.76257892603"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 9734178.296875,
            "unit": "ns",
            "range": "± 32522.64784111103"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1782107.1165364583,
            "unit": "ns",
            "range": "± 31897.75847616228"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 18636148.145833332,
            "unit": "ns",
            "range": "± 34494.408807470354"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 53224112.53333333,
            "unit": "ns",
            "range": "± 358730.74196467217"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 150727336.5,
            "unit": "ns",
            "range": "± 799062.8414206936"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 9462403.565104166,
            "unit": "ns",
            "range": "± 96856.04985318764"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 94523814.77777778,
            "unit": "ns",
            "range": "± 1042706.0836583751"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 116872081.8,
            "unit": "ns",
            "range": "± 815719.0506177251"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1162013807,
            "unit": "ns",
            "range": "± 1208107.0782894206"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1966875870.6666667,
            "unit": "ns",
            "range": "± 2897442.081351987"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19757255834.333332,
            "unit": "ns",
            "range": "± 53673950.909642205"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 25635233.458333332,
            "unit": "ns",
            "range": "± 58847.74196105883"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 261021209.66666666,
            "unit": "ns",
            "range": "± 1113329.3143253182"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 30828012.979166668,
            "unit": "ns",
            "range": "± 367576.4078534311"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 304103748.3333333,
            "unit": "ns",
            "range": "± 822394.0379134465"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 260856060.5,
            "unit": "ns",
            "range": "± 410105.45901298366"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2607111024.3333335,
            "unit": "ns",
            "range": "± 3573131.8294664603"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 16239190.65625,
            "unit": "ns",
            "range": "± 84711.29949738203"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 165462354.91666666,
            "unit": "ns",
            "range": "± 2191996.0894088964"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 2210928921,
            "unit": "ns",
            "range": "± 6211088.277941878"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 22235305874,
            "unit": "ns",
            "range": "± 20193355.426171947"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 5549645748.333333,
            "unit": "ns",
            "range": "± 4331493.101471401"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 29512951309.333332,
            "unit": "ns",
            "range": "± 96169163.96769086"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 29981673.854166668,
            "unit": "ns",
            "range": "± 37622.31539454756"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 302046125,
            "unit": "ns",
            "range": "± 1729621.774065359"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 35049493.311111115,
            "unit": "ns",
            "range": "± 141685.63962413307"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 354844104,
            "unit": "ns",
            "range": "± 1310394.8942757675"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 266282106.5,
            "unit": "ns",
            "range": "± 154630.2857972849"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2690288809.3333335,
            "unit": "ns",
            "range": "± 3486250.362599527"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 11360660,
            "unit": "ns",
            "range": "± 101831.83436237751"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 115067879.53333335,
            "unit": "ns",
            "range": "± 661574.2216632486"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 19897289.135416668,
            "unit": "ns",
            "range": "± 74483.2413901197"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 197964113.33333334,
            "unit": "ns",
            "range": "± 1634548.4426300535"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 147044064.75,
            "unit": "ns",
            "range": "± 494648.6284365777"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1123828074.3333333,
            "unit": "ns",
            "range": "± 1352507.3014805997"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 761662.9166666666,
            "unit": "ns",
            "range": "± 2139.495528508719"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2364204.0833333335,
            "unit": "ns",
            "range": "± 11072.206485216419"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2424900.9309895835,
            "unit": "ns",
            "range": "± 4232.768349224706"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7319555.671875,
            "unit": "ns",
            "range": "± 25317.027552403786"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2694469.9479166665,
            "unit": "ns",
            "range": "± 2597.7889925444983"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8126285.833333333,
            "unit": "ns",
            "range": "± 24301.75404697873"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "34e36d8df747f1e8c4f0aee135a7de3af19f96fb",
          "message": "docs: state the cross-OS reproducible-build guarantee (#350)\n\n* docs: state the cross-OS reproducible-build guarantee accurately\n\nREPRODUCIBLE-BUILD.md described a same-OS, DLL-only check. Describe the\nLinux/Windows guarantee for logc.dll and logc.pdb, what keeps it true\n(LF-normalised generated sources, no source generators, an LF\napp.manifest), and that macOS is not compared.\n\nRefs #343\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* docs: say cross-OS reproduction also needs the compiler's runtime pinned\n\nA local Windows vs Linux build of #345 + #347 + #350 with SDK 10.0.400\ndiffered only in the PDB's compilation options: the Windows compiler had\nrolled forward to runtime 10.0.14, the Linux container ran 10.0.11.\nWith DOTNET_ROLL_FORWARD=Disable the Windows build matched the Linux one\nbyte for byte (logc.dll b3508778..., logc.pdb a785618d...).\n\n- Reproduce steps pin the runtime with DOTNET_ROLL_FORWARD=Disable and\n  give a PowerShell block (lower-case Get-FileHash output).\n- Fix the garbled Windows hash line.\n- Name .gitattributes eol=lf as part of what keeps sources LF.\n- PDB comparison: two of your own builds (CI publishes no PDB hash).\n- Note that the manifest does not record the runtime.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T20:19:23-05:00",
          "tree_id": "1e91b7df56ae295eeb03b86ff1aaf731bb76b2da",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/34e36d8df747f1e8c4f0aee135a7de3af19f96fb"
        },
        "date": 1794533793187,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 742418.2024739584,
            "unit": "ns",
            "range": "± 177.01557696580858"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7570144.7109375,
            "unit": "ns",
            "range": "± 15249.445248971098"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 8183620.763020833,
            "unit": "ns",
            "range": "± 28853.968749210282"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 81277038.71428572,
            "unit": "ns",
            "range": "± 78809.39838377392"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 132972849.5,
            "unit": "ns",
            "range": "± 747089.4001630595"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 1399292113,
            "unit": "ns",
            "range": "± 7204261.776374037"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 1931659.2825520833,
            "unit": "ns",
            "range": "± 2727.1661669561217"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 19847201.291666668,
            "unit": "ns",
            "range": "± 71778.04398849818"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2269946.5325520835,
            "unit": "ns",
            "range": "± 16392.51196439996"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 22913044.390625,
            "unit": "ns",
            "range": "± 132152.94855465932"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 11476384.552083334,
            "unit": "ns",
            "range": "± 22935.96741926001"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 113737428.8,
            "unit": "ns",
            "range": "± 774503.6957379349"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1028610.2916666666,
            "unit": "ns",
            "range": "± 1625.2506456106362"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 10320107.015625,
            "unit": "ns",
            "range": "± 18082.818727229063"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 108016290.66666667,
            "unit": "ns",
            "range": "± 577012.2585915935"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1097255584.3333333,
            "unit": "ns",
            "range": "± 8151369.476354285"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 293001111.5,
            "unit": "ns",
            "range": "± 1114869.497002564"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2916897775.6666665,
            "unit": "ns",
            "range": "± 3081782.1279523205"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2254605.4602864585,
            "unit": "ns",
            "range": "± 5048.78070051671"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 22888994.963541668,
            "unit": "ns",
            "range": "± 58271.630490235635"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 2582002.2623697915,
            "unit": "ns",
            "range": "± 8215.435723602046"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 25835234.5625,
            "unit": "ns",
            "range": "± 51805.71867433419"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 11729025.125,
            "unit": "ns",
            "range": "± 93645.05603538481"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 117185695.66666667,
            "unit": "ns",
            "range": "± 52974.11497187913"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 861754.1606445312,
            "unit": "ns",
            "range": "± 1365.2661066895191"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 9001826.984375,
            "unit": "ns",
            "range": "± 22647.297681029715"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1921290.7890625,
            "unit": "ns",
            "range": "± 665.9017126655696"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 19596892.697916668,
            "unit": "ns",
            "range": "± 3756.019002013912"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 35830089.57777778,
            "unit": "ns",
            "range": "± 513728.99502127065"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 107134742.73333335,
            "unit": "ns",
            "range": "± 69889.76262896686"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 7989209.770833333,
            "unit": "ns",
            "range": "± 158825.83673672687"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 125503146.13333333,
            "unit": "ns",
            "range": "± 1183536.515660356"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 84230430.05555557,
            "unit": "ns",
            "range": "± 213717.05403727773"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 838673364.3333334,
            "unit": "ns",
            "range": "± 2442821.9573457115"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 2547135890.6666665,
            "unit": "ns",
            "range": "± 12207361.657994423"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 13602109661.333334,
            "unit": "ns",
            "range": "± 135553148.49596474"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 23596099.442708332,
            "unit": "ns",
            "range": "± 138078.91779030542"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 222118943,
            "unit": "ns",
            "range": "± 3709518.1930793594"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 26183493.5,
            "unit": "ns",
            "range": "± 111684.53580282797"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 270062252.1666667,
            "unit": "ns",
            "range": "± 3979962.680607895"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 118123509.73333333,
            "unit": "ns",
            "range": "± 410116.3981419106"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1166676088.6666667,
            "unit": "ns",
            "range": "± 3616932.562317458"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 11178447.260416666,
            "unit": "ns",
            "range": "± 175091.68184762678"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 113774637.33333333,
            "unit": "ns",
            "range": "± 4998286.8991294075"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1074105280.6666667,
            "unit": "ns",
            "range": "± 3012931.7652768595"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 11541726095.333334,
            "unit": "ns",
            "range": "± 18814130.744739424"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2914238787,
            "unit": "ns",
            "range": "± 5656470.36113803"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 29222113547.333332,
            "unit": "ns",
            "range": "± 18224782.073719464"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 27403191.635416668,
            "unit": "ns",
            "range": "± 630362.644450118"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 272461029.5,
            "unit": "ns",
            "range": "± 15709934.746651344"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 32590292.755555555,
            "unit": "ns",
            "range": "± 298779.2090011786"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 313664246.6666667,
            "unit": "ns",
            "range": "± 7968123.971677734"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 125091723.83333333,
            "unit": "ns",
            "range": "± 360082.15070091415"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1253354898.6666667,
            "unit": "ns",
            "range": "± 7680752.236154043"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 8918646.885416666,
            "unit": "ns",
            "range": "± 111088.30958602266"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 92417167.72222222,
            "unit": "ns",
            "range": "± 635066.5421591732"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 19310834.760416668,
            "unit": "ns",
            "range": "± 237760.06149113827"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 199685476.66666666,
            "unit": "ns",
            "range": "± 1190880.7552157042"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 106144432.66666667,
            "unit": "ns",
            "range": "± 770135.0317193095"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 809937884.3333334,
            "unit": "ns",
            "range": "± 5738049.680671764"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 740844.2027994791,
            "unit": "ns",
            "range": "± 1768.8174769306584"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2260003.8561197915,
            "unit": "ns",
            "range": "± 8485.218379463144"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 1926670.828125,
            "unit": "ns",
            "range": "± 3030.981804065966"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 5846505.829427083,
            "unit": "ns",
            "range": "± 12756.252313118775"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2255466.884765625,
            "unit": "ns",
            "range": "± 4042.1659013336425"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 6837439.524739583,
            "unit": "ns",
            "range": "± 6328.845215440702"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c398bcca33096eaaf315e74ed08b3932c2bf30bd",
          "message": "Bump dotnet-reportgenerator-globaltool and 9 others (#411)\n\nBumps dotnet-reportgenerator-globaltool from 5.5.12 to 5.6.0\nBumps dotnet-stryker from 5.0.0 to 5.1.0\nBumps jetbrains.resharper.globaltools from 2026.2.4.1 to 2026.3.0\nBumps Meziantou.Analyzer from 3.0.321 to 3.0.339\nBumps Microsoft.Extensions.FileSystemGlobbing from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Hosting from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.14 to 11.0.0\nBumps Microsoft.NET.Test.Sdk from 18.11.0 to 18.12.0\nBumps Microsoft.SourceLink.GitHub from 10.0.403 to 11.0.100\nBumps SonarAnalyzer.CSharp from 10.35.0.4138 to 10.36.0.15337\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-stryker\n  dependency-version: 5.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.339\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.FileSystemGlobbing\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Hosting\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 11.0.100\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.36.0.15337\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-12T23:18:32-05:00",
          "tree_id": "c3ad9648b84a0f90d851c80c4b980444a3c7a488",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/c398bcca33096eaaf315e74ed08b3932c2bf30bd"
        },
        "date": 1794544338274,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 440398.28499348956,
            "unit": "ns",
            "range": "± 6004.300306021879"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 4465807.705729167,
            "unit": "ns",
            "range": "± 45226.85781484043"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 5619250.63671875,
            "unit": "ns",
            "range": "± 192594.51714248888"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 54542050.800000004,
            "unit": "ns",
            "range": "± 404976.38948460814"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 86339594.33333333,
            "unit": "ns",
            "range": "± 784216.2328058501"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 955773101,
            "unit": "ns",
            "range": "± 3088804.969964436"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 911646.5732421875,
            "unit": "ns",
            "range": "± 26931.24312775284"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 9128525.778645834,
            "unit": "ns",
            "range": "± 4973.26229330125"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 1159092.2184244792,
            "unit": "ns",
            "range": "± 5130.48189603358"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 11896629.348958334,
            "unit": "ns",
            "range": "± 32786.36460907019"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 16217618.666666666,
            "unit": "ns",
            "range": "± 94404.22541228589"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 89581840.05555557,
            "unit": "ns",
            "range": "± 1265351.9915258163"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 611284.4431966146,
            "unit": "ns",
            "range": "± 3431.184388378308"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 6187273.895833333,
            "unit": "ns",
            "range": "± 16342.36563728088"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 83481465.33333333,
            "unit": "ns",
            "range": "± 801829.9403398689"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 843039922.3333334,
            "unit": "ns",
            "range": "± 4662541.458313946"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 206917532.55555558,
            "unit": "ns",
            "range": "± 267169.3812349757"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2094554924.6666667,
            "unit": "ns",
            "range": "± 7706814.651568074"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 1045446.9583333334,
            "unit": "ns",
            "range": "± 7604.421463114131"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 10656673.1484375,
            "unit": "ns",
            "range": "± 15101.422507854755"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 1336255.7747395833,
            "unit": "ns",
            "range": "± 18505.84758342718"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 13379297.1875,
            "unit": "ns",
            "range": "± 50388.31968648481"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 8939554.791666666,
            "unit": "ns",
            "range": "± 110805.82250485806"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 90964887.6111111,
            "unit": "ns",
            "range": "± 518097.4673184425"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 564992.8307291666,
            "unit": "ns",
            "range": "± 1445.5869750033846"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 6587801.565104167,
            "unit": "ns",
            "range": "± 73727.94144452867"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1139396.0032552083,
            "unit": "ns",
            "range": "± 65016.03888528171"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 11056132.255208334,
            "unit": "ns",
            "range": "± 98058.70509614333"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 36497243.04444444,
            "unit": "ns",
            "range": "± 353738.78382334334"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 92529466,
            "unit": "ns",
            "range": "± 2482713.789253781"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 6613442.697916667,
            "unit": "ns",
            "range": "± 67438.59660639726"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 66888188.083333336,
            "unit": "ns",
            "range": "± 655473.2511200559"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 58427519,
            "unit": "ns",
            "range": "± 2261062.4113615477"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 572756556.3333334,
            "unit": "ns",
            "range": "± 24368646.783115808"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 926312260.3333334,
            "unit": "ns",
            "range": "± 4477563.294119284"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 9369038414.666666,
            "unit": "ns",
            "range": "± 85810025.22800604"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 12593961.84375,
            "unit": "ns",
            "range": "± 79799.25156523603"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 127440108,
            "unit": "ns",
            "range": "± 662242.0521272792"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 15126996.450520834,
            "unit": "ns",
            "range": "± 488652.85350070643"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 155233186.5,
            "unit": "ns",
            "range": "± 1268956.4763540947"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 92276973,
            "unit": "ns",
            "range": "± 497706.9906261254"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1066256817.6666666,
            "unit": "ns",
            "range": "± 181697063.65434474"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 8673657.385416666,
            "unit": "ns",
            "range": "± 104819.03549667961"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 85546598.38888888,
            "unit": "ns",
            "range": "± 404586.57499179366"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 906961730.6666666,
            "unit": "ns",
            "range": "± 54162205.25266379"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 8572436227,
            "unit": "ns",
            "range": "± 95461185.71895516"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2100795271,
            "unit": "ns",
            "range": "± 19529407.034115784"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 21083967756,
            "unit": "ns",
            "range": "± 140757889.21922278"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 15328337.270833334,
            "unit": "ns",
            "range": "± 134895.06744162083"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 152158939.83333334,
            "unit": "ns",
            "range": "± 2729872.139636424"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 17821244.739583332,
            "unit": "ns",
            "range": "± 133920.81924024312"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 178737961,
            "unit": "ns",
            "range": "± 2000280.3895845034"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 97656935.38888888,
            "unit": "ns",
            "range": "± 3422007.4349438036"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 948495081,
            "unit": "ns",
            "range": "± 5836494.339659382"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 7547993.380208333,
            "unit": "ns",
            "range": "± 39354.19603579909"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 80551050.1904762,
            "unit": "ns",
            "range": "± 5701936.721094573"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 14000000.1875,
            "unit": "ns",
            "range": "± 84216.25744314733"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 137129868.41666666,
            "unit": "ns",
            "range": "± 521696.93461220455"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 94302633.55555557,
            "unit": "ns",
            "range": "± 330882.81698449363"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 638661400,
            "unit": "ns",
            "range": "± 15371757.689515796"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 460722.14729817706,
            "unit": "ns",
            "range": "± 2615.3533031295547"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 1397805.8434244792,
            "unit": "ns",
            "range": "± 6174.60486355401"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 950034.1422526041,
            "unit": "ns",
            "range": "± 20789.568275718833"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 2888892.8541666665,
            "unit": "ns",
            "range": "± 67313.91282401085"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 1057030.7428385417,
            "unit": "ns",
            "range": "± 5898.670409662093"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 3368668.810546875,
            "unit": "ns",
            "range": "± 90129.15730381073"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1329b4317a4b20b6852f7c76be752ad1e6c39955",
          "message": "chore(benchmarks): drop unused System.Text using in PerfSmokeBenchmarks (#419)\n\nResolves code-scanning alert 502 / issue #413.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T09:09:53-05:00",
          "tree_id": "f847e80b5e18a3699d39ec8bc99415bfe803832f",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/1329b4317a4b20b6852f7c76be752ad1e6c39955"
        },
        "date": 1794667109743,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 438940.8922526042,
            "unit": "ns",
            "range": "± 5841.096351848172"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 4500627.1328125,
            "unit": "ns",
            "range": "± 52870.042315350394"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 5878716.247395833,
            "unit": "ns",
            "range": "± 36369.20880555402"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 58388683.74074074,
            "unit": "ns",
            "range": "± 863900.2153901313"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 92540080.77777778,
            "unit": "ns",
            "range": "± 597044.7306214297"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 961139471.6666666,
            "unit": "ns",
            "range": "± 2608729.493270878"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 1002500.6194661459,
            "unit": "ns",
            "range": "± 16507.753682012142"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 10888289.765625,
            "unit": "ns",
            "range": "± 887047.335813022"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 1396042.6533203125,
            "unit": "ns",
            "range": "± 73802.42850240489"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 12218232.364583334,
            "unit": "ns",
            "range": "± 311319.2291416198"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 9109683.315104166,
            "unit": "ns",
            "range": "± 198879.35901704663"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 92306035.77777779,
            "unit": "ns",
            "range": "± 2705561.691777323"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 620905.771484375,
            "unit": "ns",
            "range": "± 9763.042130056925"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 6190174.263020833,
            "unit": "ns",
            "range": "± 46881.979125478065"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 90855014.83333333,
            "unit": "ns",
            "range": "± 6790030.218165534"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 879106608.3333334,
            "unit": "ns",
            "range": "± 30408483.769490287"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 216796631.22222224,
            "unit": "ns",
            "range": "± 5889295.220201316"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2093977420.3333333,
            "unit": "ns",
            "range": "± 17666997.714679606"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 1053982.3645833333,
            "unit": "ns",
            "range": "± 17065.73274702518"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 10885312.2421875,
            "unit": "ns",
            "range": "± 95810.8846686941"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 1325836.2366536458,
            "unit": "ns",
            "range": "± 22745.013465059357"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 13151839.9453125,
            "unit": "ns",
            "range": "± 142461.08404120943"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 9240004.385416666,
            "unit": "ns",
            "range": "± 52839.98237317638"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 92123755.1111111,
            "unit": "ns",
            "range": "± 747152.098831033"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 576156.1788736979,
            "unit": "ns",
            "range": "± 9119.748179920703"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 6892635.640625,
            "unit": "ns",
            "range": "± 342344.1474134768"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1099054.5201822917,
            "unit": "ns",
            "range": "± 6774.234980279902"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 11518092.614583334,
            "unit": "ns",
            "range": "± 397235.4712099106"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 36214685.24444445,
            "unit": "ns",
            "range": "± 301530.05415970844"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 91202122.44444446,
            "unit": "ns",
            "range": "± 723854.2988961211"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 6599503.184895833,
            "unit": "ns",
            "range": "± 16572.50944485551"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 75768500.625,
            "unit": "ns",
            "range": "± 6574157.378090666"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 58395116.03703704,
            "unit": "ns",
            "range": "± 1085145.5331114188"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 569289698.6666666,
            "unit": "ns",
            "range": "± 5150137.18156151"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 968030874,
            "unit": "ns",
            "range": "± 7688474.323823355"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 9392288659.333334,
            "unit": "ns",
            "range": "± 60722683.82682251"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 13157586.9296875,
            "unit": "ns",
            "range": "± 78556.46544614801"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 133943107.83333333,
            "unit": "ns",
            "range": "± 831992.2593592867"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 15983603.401041666,
            "unit": "ns",
            "range": "± 175978.67418310518"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 167232834.33333334,
            "unit": "ns",
            "range": "± 909024.2248215023"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 97234898.5,
            "unit": "ns",
            "range": "± 1668843.168442814"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 978257480,
            "unit": "ns",
            "range": "± 31281642.809297293"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 8877222.630208334,
            "unit": "ns",
            "range": "± 157015.57869013128"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 92479583.22222222,
            "unit": "ns",
            "range": "± 1587694.8411635146"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 921874947.3333334,
            "unit": "ns",
            "range": "± 25714272.165470626"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 8583649655,
            "unit": "ns",
            "range": "± 26214873.478431724"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2242822291.3333335,
            "unit": "ns",
            "range": "± 61043242.79966422"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 22651536492,
            "unit": "ns",
            "range": "± 78794737.80838275"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 16359558.645833334,
            "unit": "ns",
            "range": "± 68569.45279195979"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 162724775.44444445,
            "unit": "ns",
            "range": "± 2915182.405878302"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 19406325.057291668,
            "unit": "ns",
            "range": "± 630010.4961719189"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 191695305.33333334,
            "unit": "ns",
            "range": "± 1497221.3694343115"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 107719569.06666666,
            "unit": "ns",
            "range": "± 3373788.232215329"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1027223328.6666666,
            "unit": "ns",
            "range": "± 4792708.473885756"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 8257215.885416667,
            "unit": "ns",
            "range": "± 28044.746384781276"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 82235234.14285715,
            "unit": "ns",
            "range": "± 653997.5419794691"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 14264204.276041666,
            "unit": "ns",
            "range": "± 110887.19117273991"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 145152042.33333334,
            "unit": "ns",
            "range": "± 3399046.1925311335"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 101517454.1111111,
            "unit": "ns",
            "range": "± 3029881.5970577765"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 676661089.3333334,
            "unit": "ns",
            "range": "± 6566254.723182183"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 482374.8447265625,
            "unit": "ns",
            "range": "± 3538.386279026813"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 1497558.0380859375,
            "unit": "ns",
            "range": "± 39040.68266524455"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 1012779.9339192709,
            "unit": "ns",
            "range": "± 3245.0291442822136"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 3079146.5950520835,
            "unit": "ns",
            "range": "± 71031.22450655492"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 1150938.3828125,
            "unit": "ns",
            "range": "± 8612.249888571507"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 3550425.8671875,
            "unit": "ns",
            "range": "± 39371.3980930692"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "208acb7d92d108cefc32e4f8fbad865a135d8db5",
          "message": "Bump the dotnet-dependencies group with 7 updates (#429)\n\nBumps coverlet.collector from 10.1.0 to 10.1.1\nBumps jetbrains.resharper.globaltools from 2026.3.0 to 2026.3.0.1\nBumps Meziantou.Analyzer from 3.0.339 to 3.0.341\nBumps microsoft.cst.devskim.cli from 1.0.100 to 1.0.103\nBumps nuget-license from 4.0.18 to 4.0.19\nBumps Serilog.Extensions.Hosting from 10.0.0 to 11.0.0\nBumps Serilog.Extensions.Logging from 10.0.0 to 11.0.0\n\n---\nupdated-dependencies:\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.341\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: microsoft.cst.devskim.cli\n  dependency-version: 1.0.103\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: nuget-license\n  dependency-version: 4.0.19\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Extensions.Hosting\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Extensions.Logging\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-20T09:30:42-05:00",
          "tree_id": "f4d3e468e1a8b2260c5385abaee5ecfea9199cae",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/208acb7d92d108cefc32e4f8fbad865a135d8db5"
        },
        "date": 1795186077247,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 431480.8037109375,
            "unit": "ns",
            "range": "± 584.0877561959168"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 4436562.5,
            "unit": "ns",
            "range": "± 34792.77729167581"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 5451354.796875,
            "unit": "ns",
            "range": "± 108198.47581106823"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 54046051.06666666,
            "unit": "ns",
            "range": "± 411770.88589413953"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 91543999.55555557,
            "unit": "ns",
            "range": "± 101661.67675081524"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 947736778.6666666,
            "unit": "ns",
            "range": "± 1986449.0833822882"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 903148.2216796875,
            "unit": "ns",
            "range": "± 21410.814467640073"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 9047537.661458334,
            "unit": "ns",
            "range": "± 108880.6685767185"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 1146055.2493489583,
            "unit": "ns",
            "range": "± 1820.16906661708"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 11744769.932291666,
            "unit": "ns",
            "range": "± 25682.80373711947"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 9004200.9375,
            "unit": "ns",
            "range": "± 115599.4429641851"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 90362827.66666667,
            "unit": "ns",
            "range": "± 1610760.7757770184"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 605293.875,
            "unit": "ns",
            "range": "± 1385.7876710779738"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 6138916.096354167,
            "unit": "ns",
            "range": "± 26208.702517243186"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 82510839.16666667,
            "unit": "ns",
            "range": "± 745337.8245870159"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 842167402.3333334,
            "unit": "ns",
            "range": "± 6273389.825640068"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 215863589.66666666,
            "unit": "ns",
            "range": "± 5094987.554974171"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2066551317.3333333,
            "unit": "ns",
            "range": "± 7648822.43191397"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 1039793.9680989584,
            "unit": "ns",
            "range": "± 3236.712565397811"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 10483817.994791666,
            "unit": "ns",
            "range": "± 11128.291832694125"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 1305139.2994791667,
            "unit": "ns",
            "range": "± 3984.2976105082516"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 13049636.395833334,
            "unit": "ns",
            "range": "± 48615.21867679162"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 8925999.8125,
            "unit": "ns",
            "range": "± 117372.7437390565"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 89251418.8888889,
            "unit": "ns",
            "range": "± 454142.17485748837"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 557553.8660481771,
            "unit": "ns",
            "range": "± 1040.6631173558612"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 6872906.192708333,
            "unit": "ns",
            "range": "± 20928.72460359887"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1070104.22265625,
            "unit": "ns",
            "range": "± 2695.165610465382"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 11081972.140625,
            "unit": "ns",
            "range": "± 13470.381283381616"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 35735429.62222222,
            "unit": "ns",
            "range": "± 78892.44644888402"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 88622397.33333333,
            "unit": "ns",
            "range": "± 425918.0117419219"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 6043903.602864583,
            "unit": "ns",
            "range": "± 30651.473599061523"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 60115773.77777777,
            "unit": "ns",
            "range": "± 215768.06349894678"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 70162219.73333333,
            "unit": "ns",
            "range": "± 18385662.612276763"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 553378078.3333334,
            "unit": "ns",
            "range": "± 1697962.6953623963"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 927173881.3333334,
            "unit": "ns",
            "range": "± 13364150.107381215"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 9199915957.333334,
            "unit": "ns",
            "range": "± 6331847.836637763"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 11826100.963541666,
            "unit": "ns",
            "range": "± 33515.61434197941"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 122709027.60000001,
            "unit": "ns",
            "range": "± 670849.4234181914"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 15244273.497395834,
            "unit": "ns",
            "range": "± 18552.322788270187"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 148959837.5,
            "unit": "ns",
            "range": "± 551729.561900348"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 90879602.3888889,
            "unit": "ns",
            "range": "± 1103375.7176813087"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 912515822.3333334,
            "unit": "ns",
            "range": "± 9168650.46547115"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 8247609.239583333,
            "unit": "ns",
            "range": "± 99880.35220291723"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 81832292.04761906,
            "unit": "ns",
            "range": "± 533906.1083930715"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 861275470.6666666,
            "unit": "ns",
            "range": "± 17491196.44629447"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 8336290282,
            "unit": "ns",
            "range": "± 22528587.953033984"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2064700463.3333333,
            "unit": "ns",
            "range": "± 651820.4629016593"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 20956732436.333332,
            "unit": "ns",
            "range": "± 101705143.29317547"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 14201768.989583334,
            "unit": "ns",
            "range": "± 76453.14670504804"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 142075686.33333334,
            "unit": "ns",
            "range": "± 707288.7689162634"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 17159116.984375,
            "unit": "ns",
            "range": "± 45701.005432677484"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 171888919.22222224,
            "unit": "ns",
            "range": "± 477033.44420983555"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 92817903.77777779,
            "unit": "ns",
            "range": "± 496862.506930607"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 928918962.6666666,
            "unit": "ns",
            "range": "± 5245118.752949674"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 7157157.671875,
            "unit": "ns",
            "range": "± 37679.2257510543"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 70865811.66666667,
            "unit": "ns",
            "range": "± 318523.85769103735"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 12162650.359375,
            "unit": "ns",
            "range": "± 67602.19450974537"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 123165556.2,
            "unit": "ns",
            "range": "± 440580.49839415355"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 86699248.66666667,
            "unit": "ns",
            "range": "± 30790.34967910154"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 614950480.3333334,
            "unit": "ns",
            "range": "± 987710.3583385836"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 430075.3111979167,
            "unit": "ns",
            "range": "± 261.463817875142"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 1322956.140625,
            "unit": "ns",
            "range": "± 2306.2527527236016"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 888671.1328125,
            "unit": "ns",
            "range": "± 1070.6700880525284"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 2682784.9348958335,
            "unit": "ns",
            "range": "± 5179.199118918127"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 1065155.2998046875,
            "unit": "ns",
            "range": "± 3747.2452170995357"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 3150646.0651041665,
            "unit": "ns",
            "range": "± 8483.157994990293"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "171ac98511cfcfa34ce6bb5fac61cf2f91a42cad",
          "message": "Bump the dotnet-dependencies group with 6 updates (#438)\n\nBumps cyclonedx from 6.3.1 to 6.3.2\nBumps dotnet-reportgenerator-globaltool from 5.6.0 to 5.6.1\nBumps jetbrains.resharper.globaltools from 2026.3.0.1 to 2026.3.0.2\nBumps Meziantou.Analyzer from 3.0.341 to 3.0.342\nBumps SonarAnalyzer.CSharp from 10.36.0.15337 to 10.37.0.15768\nBumps ZstdSharp.Port from 0.8.8 to 0.9.1\n\n---\nupdated-dependencies:\n- dependency-name: cyclonedx\n  dependency-version: 6.3.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.0.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.342\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.37.0.15768\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: ZstdSharp.Port\n  dependency-version: 0.9.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-27T21:12:21-05:00",
          "tree_id": "07b73f3c989c39ad51ac0d411c720cafe39a744d",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/171ac98511cfcfa34ce6bb5fac61cf2f91a42cad"
        },
        "date": 1795833743193,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 634761.3837890625,
            "unit": "ns",
            "range": "± 1836.952307806489"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 6506687.338541667,
            "unit": "ns",
            "range": "± 55182.04174082246"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 10091549.296875,
            "unit": "ns",
            "range": "± 53579.11965989681"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 100999200.2,
            "unit": "ns",
            "range": "± 206690.15598629517"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 160250477.2222222,
            "unit": "ns",
            "range": "± 302329.90293245006"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 1743757012.6666667,
            "unit": "ns",
            "range": "± 5665942.227532005"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 1482643.828125,
            "unit": "ns",
            "range": "± 2313.6748573660384"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 15329635.809895834,
            "unit": "ns",
            "range": "± 23559.672647853306"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 1907739.3424479167,
            "unit": "ns",
            "range": "± 1924.5430001601771"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 20177966.65625,
            "unit": "ns",
            "range": "± 1261369.5382980509"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 12864780.4765625,
            "unit": "ns",
            "range": "± 59850.63434364068"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 130270106.91666667,
            "unit": "ns",
            "range": "± 797053.7499047011"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1217328.3544921875,
            "unit": "ns",
            "range": "± 10231.727168022368"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 8637560.770833334,
            "unit": "ns",
            "range": "± 23815.699923081273"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 191513230.55555558,
            "unit": "ns",
            "range": "± 374839.97472719674"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1058431648,
            "unit": "ns",
            "range": "± 6246779.612493224"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 251800958.5,
            "unit": "ns",
            "range": "± 1998684.0010756452"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 4839712837,
            "unit": "ns",
            "range": "± 6594148.690932515"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 1646311.5462239583,
            "unit": "ns",
            "range": "± 2544.0399555229055"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 16579779.708333334,
            "unit": "ns",
            "range": "± 76669.6888536682"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 2070275.4869791667,
            "unit": "ns",
            "range": "± 6246.851118673298"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 20644256.307291668,
            "unit": "ns",
            "range": "± 52955.00417588411"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 13171197.708333334,
            "unit": "ns",
            "range": "± 78418.57412237897"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 163283224.91666666,
            "unit": "ns",
            "range": "± 88112.78025219063"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 972045.130859375,
            "unit": "ns",
            "range": "± 2323.0160013652326"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 8325130.630208333,
            "unit": "ns",
            "range": "± 23910.129463881487"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1481956.96875,
            "unit": "ns",
            "range": "± 7044.188542535867"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 15307933.09375,
            "unit": "ns",
            "range": "± 58937.30669943613"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 46051808.666666664,
            "unit": "ns",
            "range": "± 390348.1719645026"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 127204126.83333333,
            "unit": "ns",
            "range": "± 788433.7925335873"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 10919773.229166666,
            "unit": "ns",
            "range": "± 189976.9788723387"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 108726064.66666667,
            "unit": "ns",
            "range": "± 443073.3110808819"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 102542428.33333333,
            "unit": "ns",
            "range": "± 1150792.0974271656"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1030292126.3333334,
            "unit": "ns",
            "range": "± 1949479.8025376752"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1718758106.6666667,
            "unit": "ns",
            "range": "± 19077498.873029724"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 17106035169.333334,
            "unit": "ns",
            "range": "± 11614070.650154937"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 19384741.979166668,
            "unit": "ns",
            "range": "± 113065.98957315403"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 194055159.11111113,
            "unit": "ns",
            "range": "± 901387.029811666"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 23295125.854166668,
            "unit": "ns",
            "range": "± 47790.20138917295"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 233733352.88888887,
            "unit": "ns",
            "range": "± 488837.42111091"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 132648323.83333333,
            "unit": "ns",
            "range": "± 147937.95532721086"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1326424371.3333333,
            "unit": "ns",
            "range": "± 4047751.196736446"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 12857437.541666666,
            "unit": "ns",
            "range": "± 13960.715920539225"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 122740163.39999999,
            "unit": "ns",
            "range": "± 1078178.3497392994"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1917667483.3333333,
            "unit": "ns",
            "range": "± 4844834.213479584"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 11338463534,
            "unit": "ns",
            "range": "± 79034662.66915785"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2532820250.6666665,
            "unit": "ns",
            "range": "± 9161989.036991496"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 48494192507.333336,
            "unit": "ns",
            "range": "± 30777358.02661366"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 21507720.739583332,
            "unit": "ns",
            "range": "± 79663.73741527605"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 216234486.55555555,
            "unit": "ns",
            "range": "± 310919.6018475577"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 26015786.364583332,
            "unit": "ns",
            "range": "± 410591.5304704563"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 256932785.16666666,
            "unit": "ns",
            "range": "± 585044.0729467169"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 135956402.58333334,
            "unit": "ns",
            "range": "± 1222016.0030925672"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1346563580,
            "unit": "ns",
            "range": "± 867660.1558058317"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 11858483.723958334,
            "unit": "ns",
            "range": "± 43933.39271317015"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 105221844.86666667,
            "unit": "ns",
            "range": "± 221012.45770149172"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 16802937.020833332,
            "unit": "ns",
            "range": "± 65441.747658389366"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 174302802,
            "unit": "ns",
            "range": "± 1216777.0810663444"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 121183543.46666665,
            "unit": "ns",
            "range": "± 555444.3843321984"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 959850281.6666666,
            "unit": "ns",
            "range": "± 2933084.657438536"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 629413.81640625,
            "unit": "ns",
            "range": "± 1396.1923241286268"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 1925759.6328125,
            "unit": "ns",
            "range": "± 9906.191301245035"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 1492628.185546875,
            "unit": "ns",
            "range": "± 5641.7990408181795"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 4503627.932291667,
            "unit": "ns",
            "range": "± 18062.88331866515"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 1664086.31640625,
            "unit": "ns",
            "range": "± 2488.105448160247"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 4995392.036458333,
            "unit": "ns",
            "range": "± 15167.971290453233"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "25589899da2b344bf5951125095d7edc43502421",
          "message": "test: kill the zip cancellation survivor and annotate equivalent mutants (#439)\n\nWorks the 20 Stryker survivors listed on #303 (main run 45029890947):\n- ZipCompressionStrategy:74 (ThrowIfCancellationRequested removed) is killed\n  by a new test: without the check, CreateEntry runs for the next input and\n  the disposed archive holds an extra empty entry.\n- FileFilterService:70 (Count > 0 -> >= 0) is removed at the source: an\n  empty exclude list already excluded nothing, so the guard is now a null\n  check, whose mutant the existing null-exclude tests kill.\n- The other 18 are provably equivalent (second no-op dispose from\n  leaveOpen: false, a cancellation check the next awaited call repeats, the\n  tar walk drain, ArrayPool.Return) and get // Stryker disable once comments\n  with the reason.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-27T22:01:13-05:00",
          "tree_id": "df351f7c6fb518e9aa4100fa181a912cc67bdf97",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/25589899da2b344bf5951125095d7edc43502421"
        },
        "date": 1795836249521,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 781854.7467447916,
            "unit": "ns",
            "range": "± 6815.1273250379145"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7835565.854166667,
            "unit": "ns",
            "range": "± 27058.842965984266"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 11934742.291666666,
            "unit": "ns",
            "range": "± 28269.916814829267"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 118434074.33333333,
            "unit": "ns",
            "range": "± 847756.7789664741"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 187154127.33333334,
            "unit": "ns",
            "range": "± 227039.83839945035"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2018208906,
            "unit": "ns",
            "range": "± 1173825.4051386858"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2547489.2057291665,
            "unit": "ns",
            "range": "± 15110.67538632472"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 25308883.229166668,
            "unit": "ns",
            "range": "± 91259.49464047827"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2926728.8541666665,
            "unit": "ns",
            "range": "± 4628.487818189529"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 29590147.020833332,
            "unit": "ns",
            "range": "± 15289.465360249802"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 26153684.364583332,
            "unit": "ns",
            "range": "± 25582.328168423748"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 261147187.66666666,
            "unit": "ns",
            "range": "± 1006921.1148789577"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1023242.1692708334,
            "unit": "ns",
            "range": "± 8134.706339116884"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 9949801.067708334,
            "unit": "ns",
            "range": "± 79881.07722433761"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 124646222.46666665,
            "unit": "ns",
            "range": "± 1559236.4582231694"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1386669631,
            "unit": "ns",
            "range": "± 98247091.52439134"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 300014523.3333333,
            "unit": "ns",
            "range": "± 1517392.351754675"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 5562758804,
            "unit": "ns",
            "range": "± 26081764.53068933"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2765039.953125,
            "unit": "ns",
            "range": "± 20679.232785938922"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 28112529.583333332,
            "unit": "ns",
            "range": "± 93207.99730384139"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3243821.3092447915,
            "unit": "ns",
            "range": "± 4382.991270457116"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 32305733.375,
            "unit": "ns",
            "range": "± 101575.97199385341"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 26562132.979166668,
            "unit": "ns",
            "range": "± 139377.0272718535"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 267039926.5,
            "unit": "ns",
            "range": "± 801716.9214298773"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1062066.5442708333,
            "unit": "ns",
            "range": "± 1591.2030090493613"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 10123423.098958334,
            "unit": "ns",
            "range": "± 115327.8473178394"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1808590.2779947917,
            "unit": "ns",
            "range": "± 5751.042140451872"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 19883308.635416668,
            "unit": "ns",
            "range": "± 42275.50283875825"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 54444335.699999996,
            "unit": "ns",
            "range": "± 269183.6977022943"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 155961073.33333334,
            "unit": "ns",
            "range": "± 623671.3023258091"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 9305637.213541666,
            "unit": "ns",
            "range": "± 94871.57931202343"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 93360546.27777779,
            "unit": "ns",
            "range": "± 942265.9616646364"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 116407570.66666667,
            "unit": "ns",
            "range": "± 418075.9891059148"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1182093715.6666667,
            "unit": "ns",
            "range": "± 21790483.521638665"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1964408304,
            "unit": "ns",
            "range": "± 1052449.5243426166"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19759868383,
            "unit": "ns",
            "range": "± 64652864.524702534"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 25671269.104166668,
            "unit": "ns",
            "range": "± 67302.71483151856"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 259450109,
            "unit": "ns",
            "range": "± 1343947.0372054288"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 30386980.75,
            "unit": "ns",
            "range": "± 55632.26785732556"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 306371019.3333333,
            "unit": "ns",
            "range": "± 284857.903588058"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 262023349,
            "unit": "ns",
            "range": "± 701662.0558167585"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2602939173,
            "unit": "ns",
            "range": "± 546383.315195477"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 13075452.802083334,
            "unit": "ns",
            "range": "± 51881.18829341612"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 133713050.08333333,
            "unit": "ns",
            "range": "± 2301816.9046174744"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1383525514.6666667,
            "unit": "ns",
            "range": "± 4146530.6451999526"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 13857271123.333334,
            "unit": "ns",
            "range": "± 16874722.53605855"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 5562103115.333333,
            "unit": "ns",
            "range": "± 15462534.751694832"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 29396283242.666668,
            "unit": "ns",
            "range": "± 11340328.453279575"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 29977159.65625,
            "unit": "ns",
            "range": "± 15802.771646886276"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 303212188.1666667,
            "unit": "ns",
            "range": "± 682370.8730247675"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 35231929.06666667,
            "unit": "ns",
            "range": "± 327000.0992048838"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 349711184.3333333,
            "unit": "ns",
            "range": "± 737506.4770029706"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 265691338.16666666,
            "unit": "ns",
            "range": "± 205119.1205180135"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2676195047,
            "unit": "ns",
            "range": "± 8671100.775944252"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 12681762.135416666,
            "unit": "ns",
            "range": "± 8890.809073738852"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 131481417.58333333,
            "unit": "ns",
            "range": "± 740068.3888831801"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 19628906.572916668,
            "unit": "ns",
            "range": "± 35229.12163822306"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 205855295.88888887,
            "unit": "ns",
            "range": "± 236691.46185238296"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 148221594.33333334,
            "unit": "ns",
            "range": "± 1087819.6649852612"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1118422594,
            "unit": "ns",
            "range": "± 14790192.546920104"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 794137.9720052084,
            "unit": "ns",
            "range": "± 22780.214603113287"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2385003.8502604165,
            "unit": "ns",
            "range": "± 6032.517673486883"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2468320.9348958335,
            "unit": "ns",
            "range": "± 19022.12509919685"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7523030.201822917,
            "unit": "ns",
            "range": "± 9870.43569101015"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2688390.33203125,
            "unit": "ns",
            "range": "± 3775.609263135764"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8095381.796875,
            "unit": "ns",
            "range": "± 25570.38361151508"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d88fcd34b1b3f0d160372a759044ada9404368bf",
          "message": "fix: keep subdirectory paths in recursive bundle entries (#441) (#461)\n\nbundle --recurse stored every file under its bare name, so a/app.log and\nb/app.log became duplicate entries; decompress then failed, or with --force\nextracted them over each other and deleted the archive. Directory sources\nnow use the path relative to the source with / separators, and decompress\nfails an archive that names the same file twice, even under --force.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T15:54:00-05:00",
          "tree_id": "c4a44a936420d0e27caf344f5076cbeff59025e1",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/d88fcd34b1b3f0d160372a759044ada9404368bf"
        },
        "date": 1795900747574,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 507554.5325520833,
            "unit": "ns",
            "range": "± 13001.03439158908"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 5038773.302083333,
            "unit": "ns",
            "range": "± 137288.97776031293"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 6539970.888020833,
            "unit": "ns",
            "range": "± 113457.51915009365"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 63491847.166666664,
            "unit": "ns",
            "range": "± 473788.79595979943"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 105811789.26666667,
            "unit": "ns",
            "range": "± 716571.2778396956"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 1084171973,
            "unit": "ns",
            "range": "± 4865369.824309248"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 1104209.8863932292,
            "unit": "ns",
            "range": "± 45261.80626411589"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 10644152.028645834,
            "unit": "ns",
            "range": "± 404370.30336859135"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 1365393.59765625,
            "unit": "ns",
            "range": "± 26402.869790736975"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 14474185.713541666,
            "unit": "ns",
            "range": "± 694743.860268845"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 18733170.473958332,
            "unit": "ns",
            "range": "± 165400.4711652416"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 99517410.60000001,
            "unit": "ns",
            "range": "± 1952492.6891429003"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 709945.7242838541,
            "unit": "ns",
            "range": "± 12454.651832709105"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 7124314.986979167,
            "unit": "ns",
            "range": "± 237020.2473516863"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 91914510.27777779,
            "unit": "ns",
            "range": "± 265334.52131592785"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 949229707.6666666,
            "unit": "ns",
            "range": "± 18503523.87874508"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 230657057.44444445,
            "unit": "ns",
            "range": "± 512947.2371042952"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2411742583.6666665,
            "unit": "ns",
            "range": "± 37295762.10326549"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 1184250.7395833333,
            "unit": "ns",
            "range": "± 25849.71129128837"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 11783995.494791666,
            "unit": "ns",
            "range": "± 259446.69232192606"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 1473596.806640625,
            "unit": "ns",
            "range": "± 11157.468974970669"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 14855647.572916666,
            "unit": "ns",
            "range": "± 82981.49099023959"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 10828455.838541666,
            "unit": "ns",
            "range": "± 851061.2641345386"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 102645095.05555557,
            "unit": "ns",
            "range": "± 2859929.787574445"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 630469.1162109375,
            "unit": "ns",
            "range": "± 17061.615125324784"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 6243495.8984375,
            "unit": "ns",
            "range": "± 94096.46136298229"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1267379.2138671875,
            "unit": "ns",
            "range": "± 35649.25564772369"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 12230141.208333334,
            "unit": "ns",
            "range": "± 126234.65337173239"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 40800386.025641024,
            "unit": "ns",
            "range": "± 456311.05950794247"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 101106583.1111111,
            "unit": "ns",
            "range": "± 230281.36518605833"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 7901111.552083333,
            "unit": "ns",
            "range": "± 17682.63377236329"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 76165443.95238096,
            "unit": "ns",
            "range": "± 3314974.3170199133"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 61484910.666666664,
            "unit": "ns",
            "range": "± 89107.0599843181"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 614653108,
            "unit": "ns",
            "range": "± 3973835.030445149"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1017531513.6666666,
            "unit": "ns",
            "range": "± 10891695.441945957"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 10275904185.666666,
            "unit": "ns",
            "range": "± 107775086.34666966"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 14768512.9453125,
            "unit": "ns",
            "range": "± 99643.53816219205"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 152255330.16666666,
            "unit": "ns",
            "range": "± 5068480.734807037"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 17828572.40625,
            "unit": "ns",
            "range": "± 76424.02976370222"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 178518039,
            "unit": "ns",
            "range": "± 5116941.455202154"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 102148415.33333333,
            "unit": "ns",
            "range": "± 1073822.8100629863"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1046083102.3333334,
            "unit": "ns",
            "range": "± 14752448.820669547"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 10201080.703125,
            "unit": "ns",
            "range": "± 523689.0454218201"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 101429437.27777778,
            "unit": "ns",
            "range": "± 3377790.4014255856"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 940511874.6666666,
            "unit": "ns",
            "range": "± 3006786.0963228387"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 9635962227,
            "unit": "ns",
            "range": "± 12889509.236632828"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2370743477.3333335,
            "unit": "ns",
            "range": "± 8777697.943041805"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 23695056704,
            "unit": "ns",
            "range": "± 407864375.7790187"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 16514560.770833334,
            "unit": "ns",
            "range": "± 59280.42487907855"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 172964759.11111113,
            "unit": "ns",
            "range": "± 10601069.054697014"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 19706064.203125,
            "unit": "ns",
            "range": "± 213473.93965098937"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 194666134.11111113,
            "unit": "ns",
            "range": "± 1379270.1160922532"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 107432228.46666665,
            "unit": "ns",
            "range": "± 797594.2893248253"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1075392236.3333333,
            "unit": "ns",
            "range": "± 6655507.678583682"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 8523807.026041666,
            "unit": "ns",
            "range": "± 41560.670038947435"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 83301650.85714287,
            "unit": "ns",
            "range": "± 665252.1864950052"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 14169916.291666666,
            "unit": "ns",
            "range": "± 43754.68109154088"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 140804384.41666666,
            "unit": "ns",
            "range": "± 757744.9307889797"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 100568546.66666667,
            "unit": "ns",
            "range": "± 6205889.674253335"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 710532263.6666666,
            "unit": "ns",
            "range": "± 7316046.283583117"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 488656.6451822917,
            "unit": "ns",
            "range": "± 5292.428005486125"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 1492448.9176432292,
            "unit": "ns",
            "range": "± 23648.27042393658"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 1024480.736328125,
            "unit": "ns",
            "range": "± 10451.980103331094"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 3219084.7740885415,
            "unit": "ns",
            "range": "± 17821.86093927931"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 1173480.1796875,
            "unit": "ns",
            "range": "± 4733.056831656994"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 3586675.8958333335,
            "unit": "ns",
            "range": "± 83298.35694825905"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "affcedd67ce5bbacc433ca79066efb9b62f42912",
          "message": "fix: check the gzip trailer when decompressing .gz and .tar.gz (#466) (#467)\n\n* fix: check the gzip trailer when decompressing .gz and .tar.gz (#466)\n\nGZipStream returns a truncated archive's partial data without error, so\ndecompress restored a shorter file, reported success and deleted the\narchive. A new GZipTrailerCheckingStream compares the CRC-32 and length in\nthe trailer when the data ends and throws InvalidDataException on a\nmismatch; tar extraction now reads to the end of the compressed stream so\nthe check also runs for .tar.gz.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: drop the redundant LZ4Stream qualifier in the #448 tests\n\nInspectCode reported RedundantNameQualifier twice in\nLz4CompressionStrategyTests (added by #462); the file already imports\nK4os.Compression.LZ4.Streams.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: assert the small-archive throw without a Record.Exception closure\n\nInspectCode reported AccessToDisposedClosure on the Record.Exception lambda\nin GZipTrailerCheckingStreamTests (added by #467); Assert.Throws runs the\nlambda immediately and is annotated as such.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T21:18:26-05:00",
          "tree_id": "c9c064bb5a1b1145e5c279cebc796895025d01d2",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/affcedd67ce5bbacc433ca79066efb9b62f42912"
        },
        "date": 1795919771022,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 642226.5345052084,
            "unit": "ns",
            "range": "± 3770.71765629817"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 6542333.666666667,
            "unit": "ns",
            "range": "± 18044.15047742749"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 10425387.140625,
            "unit": "ns",
            "range": "± 61914.79306750167"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 103607638.39999999,
            "unit": "ns",
            "range": "± 388449.625017815"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 156998293.7777778,
            "unit": "ns",
            "range": "± 1399712.7104179657"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 1742980516,
            "unit": "ns",
            "range": "± 1901062.315844223"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 1540416.6204427083,
            "unit": "ns",
            "range": "± 13784.673329201609"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 15481909.640625,
            "unit": "ns",
            "range": "± 138479.1144347755"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 1962550.2265625,
            "unit": "ns",
            "range": "± 13296.506909879407"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 19286368.21875,
            "unit": "ns",
            "range": "± 73899.6060462108"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 13019467.447916666,
            "unit": "ns",
            "range": "± 194087.63152898068"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 133768779.5,
            "unit": "ns",
            "range": "± 116684.79660687377"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 2697893.8098958335,
            "unit": "ns",
            "range": "± 14026.480031303206"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 23459327.114583332,
            "unit": "ns",
            "range": "± 71027.41304526491"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 192344019,
            "unit": "ns",
            "range": "± 618851.0196840593"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1936099324.3333333,
            "unit": "ns",
            "range": "± 3192349.7141958512"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 255826704.83333334,
            "unit": "ns",
            "range": "± 5770356.235386649"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2553054903,
            "unit": "ns",
            "range": "± 1672890.8006788727"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 1654592.0110677083,
            "unit": "ns",
            "range": "± 7172.946016746509"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 17012477.083333332,
            "unit": "ns",
            "range": "± 102306.67083480483"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 2089057.9140625,
            "unit": "ns",
            "range": "± 12888.145048012542"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 21072782.447916668,
            "unit": "ns",
            "range": "± 93026.33032938097"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 13299241.328125,
            "unit": "ns",
            "range": "± 24481.078921463726"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 132970702.33333333,
            "unit": "ns",
            "range": "± 1239018.9942306506"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1599947.4908854167,
            "unit": "ns",
            "range": "± 61428.41104461589"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 17253077.104166668,
            "unit": "ns",
            "range": "± 616147.780353784"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 2425299.3255208335,
            "unit": "ns",
            "range": "± 5132.534298183167"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 24840095.708333332,
            "unit": "ns",
            "range": "± 137207.73066475592"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 48027484.96969697,
            "unit": "ns",
            "range": "± 329844.5821818911"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 137304800.16666666,
            "unit": "ns",
            "range": "± 1083818.4559782238"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 11583835.403645834,
            "unit": "ns",
            "range": "± 66143.83089443552"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 115469418.26666667,
            "unit": "ns",
            "range": "± 446559.7049101623"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 105679490.73333333,
            "unit": "ns",
            "range": "± 1077825.2658145386"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1040835284.6666666,
            "unit": "ns",
            "range": "± 2343598.2083062646"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1717117275.6666667,
            "unit": "ns",
            "range": "± 21643864.83051131"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 17131815153.666666,
            "unit": "ns",
            "range": "± 15695664.153058873"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 19732313.104166668,
            "unit": "ns",
            "range": "± 40862.13412086376"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 203376852.66666666,
            "unit": "ns",
            "range": "± 1941066.8558033048"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 24481805.614583332,
            "unit": "ns",
            "range": "± 326624.21918044996"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 240336818.11111107,
            "unit": "ns",
            "range": "± 2388821.819988868"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 132404302.66666667,
            "unit": "ns",
            "range": "± 270271.4508106079"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1336648362.6666667,
            "unit": "ns",
            "range": "± 3608068.5681858007"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 28486398.770833332,
            "unit": "ns",
            "range": "± 79774.07652048762"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 276816081.6666667,
            "unit": "ns",
            "range": "± 2044631.6784727594"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1044080688.3333334,
            "unit": "ns",
            "range": "± 1949017.9988241086"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 19278308870,
            "unit": "ns",
            "range": "± 21242761.427716218"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2546982681.6666665,
            "unit": "ns",
            "range": "± 632827.9026278261"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 25517244095.333332,
            "unit": "ns",
            "range": "± 15841351.963881943"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 21971113.953125,
            "unit": "ns",
            "range": "± 38475.78749243589"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 219908789.44444445,
            "unit": "ns",
            "range": "± 647340.2516981309"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 26042272.9375,
            "unit": "ns",
            "range": "± 79372.63479943754"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 260049963.5,
            "unit": "ns",
            "range": "± 1219722.1883374713"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 135987384.66666666,
            "unit": "ns",
            "range": "± 885933.7940171282"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1363787082.3333333,
            "unit": "ns",
            "range": "± 15104349.338714672"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 17540968.604166668,
            "unit": "ns",
            "range": "± 26496.75607231561"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 180578666.33333334,
            "unit": "ns",
            "range": "± 421744.8343204692"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 24628843.770833332,
            "unit": "ns",
            "range": "± 91620.78202373603"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 244346661.66666666,
            "unit": "ns",
            "range": "± 607118.5493845296"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 132474291.58333333,
            "unit": "ns",
            "range": "± 2110360.323590579"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 988465826,
            "unit": "ns",
            "range": "± 17850231.603490163"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 647597.6569010416,
            "unit": "ns",
            "range": "± 7059.170717795591"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2072208.83984375,
            "unit": "ns",
            "range": "± 81612.41652548398"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 1596761.8658854167,
            "unit": "ns",
            "range": "± 15326.76782362993"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 4886028.856770833,
            "unit": "ns",
            "range": "± 143402.79603942807"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 1674419.1171875,
            "unit": "ns",
            "range": "± 776.4187545472608"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 5095476.936197917,
            "unit": "ns",
            "range": "± 28668.849339018827"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dfa218165f46d2fbb8e7a5bc546557a7224f6937",
          "message": "Bump the dotnet-dependencies group with 6 updates (#476)\n\nBumps CsCheck from 5.0.1 to 5.0.2\nBumps dotnet-reportgenerator-globaltool from 5.6.1 to 5.6.2\nBumps dotnet-stryker from 5.1.0 to 5.2.0\nBumps Meziantou.Analyzer from 3.0.342 to 3.0.344\nBumps Serilog from 4.4.0 to 4.4.1\nBumps SonarAnalyzer.CSharp from 10.37.0.15768 to 10.38.0.16364\n\n---\nupdated-dependencies:\n- dependency-name: CsCheck\n  dependency-version: 5.0.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-stryker\n  dependency-version: 5.2.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.344\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog\n  dependency-version: 4.4.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.38.0.16364\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-04T14:03:27-05:00",
          "tree_id": "bdda188c2a5af8d3a0bac75ae2041b90c9a24844",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/dfa218165f46d2fbb8e7a5bc546557a7224f6937"
        },
        "date": 1796411864424,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 445416.97607421875,
            "unit": "ns",
            "range": "± 16267.777675057489"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 4471812.240885417,
            "unit": "ns",
            "range": "± 25447.570328618098"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 5801262.609375,
            "unit": "ns",
            "range": "± 196419.38046630705"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 55519231.2962963,
            "unit": "ns",
            "range": "± 984388.8009588948"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 92514318.8888889,
            "unit": "ns",
            "range": "± 110933.42806440151"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 973008420,
            "unit": "ns",
            "range": "± 23550419.48862975"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 922557.2190755209,
            "unit": "ns",
            "range": "± 12192.294689455526"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 9668625.4609375,
            "unit": "ns",
            "range": "± 381275.1283220592"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 1241632.7268880208,
            "unit": "ns",
            "range": "± 38884.32900845384"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 12486066.442708334,
            "unit": "ns",
            "range": "± 206031.23202472378"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 9334751.401041666,
            "unit": "ns",
            "range": "± 56714.834128826784"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 92358300.66666667,
            "unit": "ns",
            "range": "± 2030351.392719508"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1576760.2451171875,
            "unit": "ns",
            "range": "± 59004.622943976596"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 14954108.088541666,
            "unit": "ns",
            "range": "± 139568.07461315684"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 83678064.1111111,
            "unit": "ns",
            "range": "± 259871.32646125814"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 895731460,
            "unit": "ns",
            "range": "± 11880011.467453599"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 209916765.11111107,
            "unit": "ns",
            "range": "± 515161.3977518099"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2105058163,
            "unit": "ns",
            "range": "± 17505256.943960607"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 1058451.2060546875,
            "unit": "ns",
            "range": "± 14518.286375065534"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 10755988.125,
            "unit": "ns",
            "range": "± 98415.4288065879"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 1325908.8753255208,
            "unit": "ns",
            "range": "± 13660.57216027777"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 14155364.111979166,
            "unit": "ns",
            "range": "± 282127.9418067378"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 9128876.265625,
            "unit": "ns",
            "range": "± 29909.595107668018"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 92098607.16666667,
            "unit": "ns",
            "range": "± 2429738.1288480214"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1162606.6321614583,
            "unit": "ns",
            "range": "± 11945.139725423558"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 13392080.375,
            "unit": "ns",
            "range": "± 338722.48206644575"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1707619.5911458333,
            "unit": "ns",
            "range": "± 16158.746610737335"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 18974656.90625,
            "unit": "ns",
            "range": "± 854234.6896020066"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 38366332.95238095,
            "unit": "ns",
            "range": "± 337608.4649912484"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 103679869.66666667,
            "unit": "ns",
            "range": "± 817478.6391203228"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 6670405.463541667,
            "unit": "ns",
            "range": "± 70743.59318222688"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 68331036.29166667,
            "unit": "ns",
            "range": "± 1600507.2540628836"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 56290009.92592592,
            "unit": "ns",
            "range": "± 313261.6170485237"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 564475047.6666666,
            "unit": "ns",
            "range": "± 940167.9100508235"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 931222792,
            "unit": "ns",
            "range": "± 3095602.786794843"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 9356445248.666666,
            "unit": "ns",
            "range": "± 97389529.30548403"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 13030262.625,
            "unit": "ns",
            "range": "± 240163.94531156463"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 131630985.41666667,
            "unit": "ns",
            "range": "± 2900619.9109132295"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 15328632.067708334,
            "unit": "ns",
            "range": "± 79783.31898504606"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 154869137.08333334,
            "unit": "ns",
            "range": "± 1378264.0279464175"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 91844847.94444446,
            "unit": "ns",
            "range": "± 425813.3562801465"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 936525321.6666666,
            "unit": "ns",
            "range": "± 24517995.24884368"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 17005634.0625,
            "unit": "ns",
            "range": "± 128332.27670241038"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 173264071.11111113,
            "unit": "ns",
            "range": "± 2894033.6765487054"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1024963509,
            "unit": "ns",
            "range": "± 202879898.59333566"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 8778327575.666666,
            "unit": "ns",
            "range": "± 95555058.78569087"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2227859875,
            "unit": "ns",
            "range": "± 29637722.754724745"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 20982455023,
            "unit": "ns",
            "range": "± 66946387.731451295"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 14246554.317708334,
            "unit": "ns",
            "range": "± 39367.937983225725"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 146865375.75,
            "unit": "ns",
            "range": "± 316771.34826766216"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 17264228.84375,
            "unit": "ns",
            "range": "± 176718.43818792948"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 173666087.55555555,
            "unit": "ns",
            "range": "± 1103831.5287700982"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 95190239.22222221,
            "unit": "ns",
            "range": "± 146169.00501601206"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 977957910.3333334,
            "unit": "ns",
            "range": "± 38399117.99439352"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 13124055.598958334,
            "unit": "ns",
            "range": "± 73592.36789791688"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 131019309.83333333,
            "unit": "ns",
            "range": "± 1144990.9171813966"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 18434166.135416668,
            "unit": "ns",
            "range": "± 218551.08630671693"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 188879243.11111113,
            "unit": "ns",
            "range": "± 5270384.324890739"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 99088326.77777779,
            "unit": "ns",
            "range": "± 2698809.0520577393"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 694352630.3333334,
            "unit": "ns",
            "range": "± 11069322.503139762"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 447881.07421875,
            "unit": "ns",
            "range": "± 3680.021918726386"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 1366131.7122395833,
            "unit": "ns",
            "range": "± 21430.97589036292"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 941202.6276041666,
            "unit": "ns",
            "range": "± 13201.670749443061"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 2767123.4075520835,
            "unit": "ns",
            "range": "± 29960.934994207833"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 1061676.6178385417,
            "unit": "ns",
            "range": "± 20953.835583387976"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 3214974.7486979165,
            "unit": "ns",
            "range": "± 34476.56676282524"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "27766a874e0c80ef77ed786f1e0342b5a25d62d0",
          "message": "test: annotate the remaining equivalent Stryker mutants (#303) (#478)\n\nBrotli leaveOpen (tar and raw), GZipTrailerCheckingStream's base.Dispose\ncall, and the OS-dependent case rule in NewEntrySet are equivalent where\nStryker runs; annotate them with Stryker disable once and the reason.\n\nRefs #303\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-05T12:17:10-05:00",
          "tree_id": "78896ffeadd17464169144e9fc110b58153b7877",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/27766a874e0c80ef77ed786f1e0342b5a25d62d0"
        },
        "date": 1796492101327,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 664428.0152994791,
            "unit": "ns",
            "range": "± 7307.2552574842075"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 6505436.953125,
            "unit": "ns",
            "range": "± 86610.32030829816"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 10381349.296875,
            "unit": "ns",
            "range": "± 47653.01568475815"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 102797127.06666668,
            "unit": "ns",
            "range": "± 109874.82702827043"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 156526565.77777776,
            "unit": "ns",
            "range": "± 749701.756183772"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 1743904467.3333333,
            "unit": "ns",
            "range": "± 1708910.8593631599"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 1591092.9759114583,
            "unit": "ns",
            "range": "± 26103.69038605054"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 15849129.6875,
            "unit": "ns",
            "range": "± 115428.81121556449"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2010245.28515625,
            "unit": "ns",
            "range": "± 14438.878539875355"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 20437729.6875,
            "unit": "ns",
            "range": "± 360185.6479799268"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 13107305.893229166,
            "unit": "ns",
            "range": "± 6621.8953467997435"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 134358665.83333334,
            "unit": "ns",
            "range": "± 518775.3719441304"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 2375673.83984375,
            "unit": "ns",
            "range": "± 10720.131599562928"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 23857264.635416668,
            "unit": "ns",
            "range": "± 526173.6408652182"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 194280948.66666666,
            "unit": "ns",
            "range": "± 769860.26985248"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 1144531947,
            "unit": "ns",
            "range": "± 3710951.2502498603"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 485245768.3333333,
            "unit": "ns",
            "range": "± 3245913.853860317"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2567479844,
            "unit": "ns",
            "range": "± 4958488.803446066"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 1679050.759765625,
            "unit": "ns",
            "range": "± 22322.66617575804"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 17102711.791666668,
            "unit": "ns",
            "range": "± 220507.54542403077"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 2123738.0104166665,
            "unit": "ns",
            "range": "± 13732.438668800918"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 21197493.1875,
            "unit": "ns",
            "range": "± 125986.28208535416"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 13603762.255208334,
            "unit": "ns",
            "range": "± 344362.6091671507"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 167049235.66666666,
            "unit": "ns",
            "range": "± 1000332.9049710255"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1607101.3541666667,
            "unit": "ns",
            "range": "± 14060.624166802718"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 17231729.239583332,
            "unit": "ns",
            "range": "± 145430.19394464037"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 2269451.0130208335,
            "unit": "ns",
            "range": "± 17702.506486127262"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 24890244.96875,
            "unit": "ns",
            "range": "± 161921.25152349388"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 46405455.93939394,
            "unit": "ns",
            "range": "± 89941.4421615635"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 134984727.58333334,
            "unit": "ns",
            "range": "± 694513.6629013469"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 11221695.518229166,
            "unit": "ns",
            "range": "± 58032.500599682346"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 112072676.46666665,
            "unit": "ns",
            "range": "± 131184.4460561281"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 102391869,
            "unit": "ns",
            "range": "± 312981.51631967374"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1037308978.6666666,
            "unit": "ns",
            "range": "± 3315251.943691811"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1733366422.3333333,
            "unit": "ns",
            "range": "± 18042060.362772327"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 17148080221.666666,
            "unit": "ns",
            "range": "± 17163699.529127814"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 19779120.03125,
            "unit": "ns",
            "range": "± 82758.45237597784"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 197533979.33333334,
            "unit": "ns",
            "range": "± 92192.98021058843"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 23888749.822916668,
            "unit": "ns",
            "range": "± 58815.76398821921"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 243096319.2222222,
            "unit": "ns",
            "range": "± 4178798.1762177157"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 133339430.75,
            "unit": "ns",
            "range": "± 532590.3012336851"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 1330537354.3333333,
            "unit": "ns",
            "range": "± 3355925.6029060497"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 27943743.833333332,
            "unit": "ns",
            "range": "± 130800.64685856666"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 275433096.6666667,
            "unit": "ns",
            "range": "± 197622.6155437007"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 1932073034,
            "unit": "ns",
            "range": "± 1066137.1409101177"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 11742548346,
            "unit": "ns",
            "range": "± 29802630.317988295"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2547466449.3333335,
            "unit": "ns",
            "range": "± 12475104.841778658"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 25502290905,
            "unit": "ns",
            "range": "± 47299044.79066649"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 23334087.203125,
            "unit": "ns",
            "range": "± 419034.0783919583"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 226832450.7777778,
            "unit": "ns",
            "range": "± 720556.7757709933"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 27348097.489583332,
            "unit": "ns",
            "range": "± 179169.9773566889"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 273134985,
            "unit": "ns",
            "range": "± 1018386.8503659354"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 136753334.91666666,
            "unit": "ns",
            "range": "± 275449.5012228119"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1367411066,
            "unit": "ns",
            "range": "± 450058.24243202124"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 19437847.208333332,
            "unit": "ns",
            "range": "± 120023.6765646025"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 189600144.88888887,
            "unit": "ns",
            "range": "± 358251.5915151636"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 24759153.46875,
            "unit": "ns",
            "range": "± 105639.87315385188"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 246141929.16666666,
            "unit": "ns",
            "range": "± 766132.4545958638"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 134244072.83333334,
            "unit": "ns",
            "range": "± 833602.7144081186"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1048159879,
            "unit": "ns",
            "range": "± 4381787.838170169"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 650422.8994140625,
            "unit": "ns",
            "range": "± 3969.8234324973546"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2032384.1067708333,
            "unit": "ns",
            "range": "± 22053.578435047493"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 1636939.7057291667,
            "unit": "ns",
            "range": "± 22126.541852056675"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 5004021.90234375,
            "unit": "ns",
            "range": "± 24149.55550488574"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 1696583.91015625,
            "unit": "ns",
            "range": "± 25213.338538156146"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 5093265.3125,
            "unit": "ns",
            "range": "± 43524.20767606066"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3e5b6fc806ebdbd80bb7356363bec4da67b72543",
          "message": "Release v0.5.0 — Native AOT logc binaries, ARM64 builds, bundle/decompress fixes (#479)\n\n* release: v0.5.0\n\nBump <Version> 0.4.3 -> 0.5.0 (0.x policy: MINOR bump; logc now ships as a\nNative AOT executable, plus ARM64 binaries and many decompress/bundle fixes)\nand assemble CHANGELOG.md from the 29 changelog fragments.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-run checks with the no-changelog label\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T12:45:53-05:00",
          "tree_id": "7b60da4343d8dd3a4d952d36b55bfe227b2cdc90",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/3e5b6fc806ebdbd80bb7356363bec4da67b72543"
        },
        "date": 1796666812590,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 789426.4274088541,
            "unit": "ns",
            "range": "± 1652.6189272574964"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 7898558.53125,
            "unit": "ns",
            "range": "± 44356.40615543738"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 11777124.90625,
            "unit": "ns",
            "range": "± 82583.00800200326"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 117637309.73333333,
            "unit": "ns",
            "range": "± 1055675.582360744"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 180299753.55555555,
            "unit": "ns",
            "range": "± 211298.83453227853"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 2068212594.6666667,
            "unit": "ns",
            "range": "± 40534203.37892562"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 2422042.859375,
            "unit": "ns",
            "range": "± 15793.88439139875"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 24699305.09375,
            "unit": "ns",
            "range": "± 21425.994294041087"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 2936235.6751302085,
            "unit": "ns",
            "range": "± 14208.516662197158"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 29544752.979166668,
            "unit": "ns",
            "range": "± 36037.346000314996"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 26213742.416666668,
            "unit": "ns",
            "range": "± 275319.8665323871"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 260571359.33333334,
            "unit": "ns",
            "range": "± 846336.1268807938"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 2727798.2174479165,
            "unit": "ns",
            "range": "± 31392.890996004102"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 26482695.9375,
            "unit": "ns",
            "range": "± 81980.97477957062"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 125653254.16666667,
            "unit": "ns",
            "range": "± 2512876.216475385"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 2267401138.3333335,
            "unit": "ns",
            "range": "± 11302007.408663752"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 299015429.8333333,
            "unit": "ns",
            "range": "± 2030640.0204157513"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 5603592675.333333,
            "unit": "ns",
            "range": "± 16519721.675945159"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 2672620.9635416665,
            "unit": "ns",
            "range": "± 15679.473186593139"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 26739506.416666668,
            "unit": "ns",
            "range": "± 44712.987001835405"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 3193131.1002604165,
            "unit": "ns",
            "range": "± 15013.340247779788"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 32111839.583333332,
            "unit": "ns",
            "range": "± 357536.9162600246"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 26555536.395833332,
            "unit": "ns",
            "range": "± 63172.95300128584"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 264215277.5,
            "unit": "ns",
            "range": "± 217204.79686001412"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1817826.0279947917,
            "unit": "ns",
            "range": "± 585.0424089378378"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 18095899.75,
            "unit": "ns",
            "range": "± 35345.511940885524"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 2756742.8333333335,
            "unit": "ns",
            "range": "± 41611.99754988114"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 26671064.947916668,
            "unit": "ns",
            "range": "± 103122.85091802526"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 53955840.36666667,
            "unit": "ns",
            "range": "± 122959.10621935924"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 160628512.5,
            "unit": "ns",
            "range": "± 986724.5005072654"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 9338404.265625,
            "unit": "ns",
            "range": "± 81349.21522345301"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 93206224.55555557,
            "unit": "ns",
            "range": "± 560875.3338559391"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 117613069.06666666,
            "unit": "ns",
            "range": "± 410928.844015227"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 1158597714.3333333,
            "unit": "ns",
            "range": "± 923359.5229602245"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1961363154.6666667,
            "unit": "ns",
            "range": "± 3376160.231953503"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 19704314686.666668,
            "unit": "ns",
            "range": "± 59994929.65459832"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 26970048.822916668,
            "unit": "ns",
            "range": "± 927938.780272979"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 255904273,
            "unit": "ns",
            "range": "± 422593.54600993375"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 30345219.177083332,
            "unit": "ns",
            "range": "± 61339.678145841965"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 305015788.8333333,
            "unit": "ns",
            "range": "± 1927278.0583808043"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 261295117.33333334,
            "unit": "ns",
            "range": "± 817478.6790249231"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 2609213979.6666665,
            "unit": "ns",
            "range": "± 1722350.2238422167"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 29666433.96875,
            "unit": "ns",
            "range": "± 348264.47024568106"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 293498850.5,
            "unit": "ns",
            "range": "± 2139919.5352070485"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 2237949516.3333335,
            "unit": "ns",
            "range": "± 8182551.748940567"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 22452905478,
            "unit": "ns",
            "range": "± 52841640.72055506"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2983039463.6666665,
            "unit": "ns",
            "range": "± 1590665.2371068946"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 29781617317.666668,
            "unit": "ns",
            "range": "± 26790982.460633826"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 29662394.697916668,
            "unit": "ns",
            "range": "± 67639.83289232386"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 302351232.3333333,
            "unit": "ns",
            "range": "± 900639.6598719897"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 34869709.88888889,
            "unit": "ns",
            "range": "± 52017.76775860408"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 353149850.6666667,
            "unit": "ns",
            "range": "± 3119009.405674554"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 266689796.33333334,
            "unit": "ns",
            "range": "± 695924.1216947314"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 2658252268.3333335,
            "unit": "ns",
            "range": "± 2833999.040097285"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 19225122.822916668,
            "unit": "ns",
            "range": "± 77117.35297977847"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 196766931.2222222,
            "unit": "ns",
            "range": "± 1397113.3651743906"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 27451946.833333332,
            "unit": "ns",
            "range": "± 59352.093925818925"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 316335700.8333333,
            "unit": "ns",
            "range": "± 159669.216278791"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 155462446.75,
            "unit": "ns",
            "range": "± 305593.34140815306"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 1231580916.6666667,
            "unit": "ns",
            "range": "± 4371010.199949016"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 760783.1982421875,
            "unit": "ns",
            "range": "± 2609.836473128255"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 2354008.3203125,
            "unit": "ns",
            "range": "± 14996.005853349607"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 2419210.390625,
            "unit": "ns",
            "range": "± 9209.110345973646"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 7442910.489583333,
            "unit": "ns",
            "range": "± 30185.80654349381"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 2728246.69140625,
            "unit": "ns",
            "range": "± 19834.60875673222"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 8068615.080729167,
            "unit": "ns",
            "range": "± 21651.245854411638"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b9ad7c998c44b2c0709393bafe532a4c9a67745",
          "message": "Bump the dotnet-dependencies group with 16 updates (#482)\n\nBumps docfx from 2.81.0 to 2.82.0\nBumps dotnet-reportgenerator-globaltool from 5.6.2 to 5.6.3\nBumps jetbrains.resharper.globaltools from 2026.3.0.2 to 2026.3.1\nBumps K4os.Compression.LZ4.Streams from 1.3.8 to 1.3.10\nBumps Meziantou.Analyzer from 3.0.344 to 3.0.350\nBumps Microsoft.Extensions.FileSystemGlobbing from 11.0.0 to 11.0.1\nBumps Microsoft.Extensions.Hosting from 11.0.0 to 11.0.1\nBumps Microsoft.Extensions.Logging.Abstractions from 11.0.0 to 11.0.1\nBumps Microsoft.NET.Test.Sdk from 18.12.0 to 18.13.0\nBumps Microsoft.VisualStudio.Threading.Analyzers from 18.12.1 to 18.13.4\nBumps Serilog from 4.4.1 to 4.4.2\nBumps Serilog.Extensions.Hosting from 11.0.0 to 11.0.1\nBumps Serilog.Extensions.Logging from 11.0.0 to 11.0.1\nBumps Serilog.Sinks.Console from 6.1.1 to 6.1.2\nBumps Serilog.Sinks.File from 7.0.0 to 8.0.0\nBumps System.IO.Hashing from 11.0.0 to 11.0.1\n\n---\nupdated-dependencies:\n- dependency-name: docfx\n  dependency-version: 2.82.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: K4os.Compression.LZ4.Streams\n  dependency-version: 1.3.10\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.350\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.FileSystemGlobbing\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Hosting\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.VisualStudio.Threading.Analyzers\n  dependency-version: 18.13.4\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog\n  dependency-version: 4.4.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Extensions.Hosting\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Extensions.Logging\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Sinks.Console\n  dependency-version: 6.1.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Sinks.File\n  dependency-version: 8.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.IO.Hashing\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-12T12:05:21-05:00",
          "tree_id": "6aea53697ee186ea384a8fd8d91a5a71b507f75a",
          "url": "https://github.com/Chris-Wolfgang/Log-Compressor/commit/1b9ad7c998c44b2c0709393bafe532a4c9a67745"
        },
        "date": 1797095999615,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 491469.3876953125,
            "unit": "ns",
            "range": "± 9427.811536091727"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"fastest\")",
            "value": 4870706.372395833,
            "unit": "ns",
            "range": "± 50291.20137410375"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 6163690.5390625,
            "unit": "ns",
            "range": "± 114975.85490687845"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"optimal\")",
            "value": 61822995.333333336,
            "unit": "ns",
            "range": "± 2667229.349588748"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 100638012.44444443,
            "unit": "ns",
            "range": "± 921488.3973244976"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"brotli\", Level: \"smallest\")",
            "value": 1019896715.3333334,
            "unit": "ns",
            "range": "± 4666053.757367282"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 1146371.384765625,
            "unit": "ns",
            "range": "± 49657.968565679475"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"fastest\")",
            "value": 11798740.276041666,
            "unit": "ns",
            "range": "± 309163.29124359606"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 1371260.330078125,
            "unit": "ns",
            "range": "± 46398.34922638065"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"optimal\")",
            "value": 14463777.9140625,
            "unit": "ns",
            "range": "± 348047.9440368809"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 10067233.924479166,
            "unit": "ns",
            "range": "± 136349.4114404525"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"gz\", Level: \"smallest\")",
            "value": 100789086,
            "unit": "ns",
            "range": "± 4663518.804293401"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 1567603.0543619792,
            "unit": "ns",
            "range": "± 8644.091099783815"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"fastest\")",
            "value": 15632417.197916666,
            "unit": "ns",
            "range": "± 62649.50044743234"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 92860754.55555557,
            "unit": "ns",
            "range": "± 307742.81898654613"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"optimal\")",
            "value": 917899916,
            "unit": "ns",
            "range": "± 4726712.288076248"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 243585125.55555555,
            "unit": "ns",
            "range": "± 8709024.381315485"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"lz4\", Level: \"smallest\")",
            "value": 2296913630.6666665,
            "unit": "ns",
            "range": "± 32670557.280240525"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 1127740.0182291667,
            "unit": "ns",
            "range": "± 17089.948385604825"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"fastest\")",
            "value": 11769704.361979166,
            "unit": "ns",
            "range": "± 186984.83430692297"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 1434781.3154296875,
            "unit": "ns",
            "range": "± 24990.354617706336"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"optimal\")",
            "value": 14494209.697916666,
            "unit": "ns",
            "range": "± 317133.3657486399"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 9701885.4375,
            "unit": "ns",
            "range": "± 135219.8634434609"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zip\", Level: \"smallest\")",
            "value": 100503220.27777779,
            "unit": "ns",
            "range": "± 1421298.207517911"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 1242091.9453125,
            "unit": "ns",
            "range": "± 7256.0991861857165"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"fastest\")",
            "value": 13912633.572916666,
            "unit": "ns",
            "range": "± 489580.75047822157"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 1860098.6985677083,
            "unit": "ns",
            "range": "± 81106.45783866371"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"optimal\")",
            "value": 19367688.75,
            "unit": "ns",
            "range": "± 254443.64170437463"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 40383896.92307692,
            "unit": "ns",
            "range": "± 323518.58435100695"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 10485760, Format: \"zstd\", Level: \"smallest\")",
            "value": 104096249.86666667,
            "unit": "ns",
            "range": "± 1362297.448111484"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 7375264.40625,
            "unit": "ns",
            "range": "± 38237.74729279816"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"fastest\")",
            "value": 73220414.42857142,
            "unit": "ns",
            "range": "± 391775.70503456454"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 60029361.44444444,
            "unit": "ns",
            "range": "± 581549.9624143654"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"optimal\")",
            "value": 612227562.6666666,
            "unit": "ns",
            "range": "± 6703755.983750925"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 1024053841.3333334,
            "unit": "ns",
            "range": "± 8241267.055344665"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"brotli\", Level: \"smallest\")",
            "value": 9962064014,
            "unit": "ns",
            "range": "± 54575742.72349693"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 13756286.421875,
            "unit": "ns",
            "range": "± 119036.93804243006"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"fastest\")",
            "value": 139041478.75,
            "unit": "ns",
            "range": "± 310724.1113846011"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 16265270.223958334,
            "unit": "ns",
            "range": "± 109660.09014582454"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"optimal\")",
            "value": 166257096.66666666,
            "unit": "ns",
            "range": "± 1699615.9947647979"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 100217152.8,
            "unit": "ns",
            "range": "± 501526.12956403435"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"gz\", Level: \"smallest\")",
            "value": 990554235.3333334,
            "unit": "ns",
            "range": "± 5198698.188718627"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 18736282.3125,
            "unit": "ns",
            "range": "± 352859.760825525"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"fastest\")",
            "value": 186886097.2222222,
            "unit": "ns",
            "range": "± 606579.0099501812"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 921936235.3333334,
            "unit": "ns",
            "range": "± 4152243.005114986"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"optimal\")",
            "value": 11687449826.333334,
            "unit": "ns",
            "range": "± 86887677.27921194"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 2293461416.6666665,
            "unit": "ns",
            "range": "± 29452567.31362727"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"lz4\", Level: \"smallest\")",
            "value": 22790287751.333332,
            "unit": "ns",
            "range": "± 206809933.57235083"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 16121201.90625,
            "unit": "ns",
            "range": "± 160272.69267372324"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"fastest\")",
            "value": 163196093.5,
            "unit": "ns",
            "range": "± 516763.4657043298"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 19208230.848958332,
            "unit": "ns",
            "range": "± 170024.04183998168"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"optimal\")",
            "value": 190787531.2222222,
            "unit": "ns",
            "range": "± 1463258.635232892"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 106404768.53333335,
            "unit": "ns",
            "range": "± 2761128.7124200175"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zip\", Level: \"smallest\")",
            "value": 1047934569.3333334,
            "unit": "ns",
            "range": "± 2887974.4084870857"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 14695549.911458334,
            "unit": "ns",
            "range": "± 71128.40865328984"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"fastest\")",
            "value": 158508246.91666666,
            "unit": "ns",
            "range": "± 3518509.3326517045"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 20283528.697916668,
            "unit": "ns",
            "range": "± 63848.012582382325"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"optimal\")",
            "value": 202361699.88888887,
            "unit": "ns",
            "range": "± 549158.9019564717"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressSingleFile(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 102551461.06666668,
            "unit": "ns",
            "range": "± 2245575.4113625064"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.CompressionBenchmarks.CompressBundle(FileSize: 104857600, Format: \"zstd\", Level: \"smallest\")",
            "value": 743931671.6666666,
            "unit": "ns",
            "range": "± 21713131.91415104"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"brotli\")",
            "value": 471922.80387369794,
            "unit": "ns",
            "range": "± 6037.803744447364"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"brotli\")",
            "value": 1460040.1979166667,
            "unit": "ns",
            "range": "± 2978.6950096573"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"gz\")",
            "value": 985130.3743489584,
            "unit": "ns",
            "range": "± 13253.6740093436"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"gz\")",
            "value": 3028082.4283854165,
            "unit": "ns",
            "range": "± 12338.869511622588"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressSingleFile(Format: \"zip\")",
            "value": 1158067.490234375,
            "unit": "ns",
            "range": "± 4102.708050980666"
          },
          {
            "name": "Wolfgang.LogCompressor.Benchmarks.PerfSmokeBenchmarks.CompressBundle(Format: \"zip\")",
            "value": 3470837.3190104165,
            "unit": "ns",
            "range": "± 32652.661588520277"
          }
        ]
      }
    ]
  }
}