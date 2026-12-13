# Vibration Compass bench analyser v0.1.0

A local, offline three-channel CSV analyser for Vibration Compass. Open `Boussole-analyseur-hors-ligne.html` in a browser and load a synthetic example or import `time_s,A,B,C`. No installation, account, network request or raw-data upload. The downloadable report estimates which sensor responded first or reports an indeterminate result. It does not locate a physical source.

**Status:** 14 automated synthetic tests passed; the file-import and report flows were checked with a simulated DOM. No physical bench validation. See the [French user guide](GUIDE-fr.md) and [test results](TESTS.txt). To use it, [download the HTML file](https://raw.githubusercontent.com/jlkreiss/vibration-compass/main/tools/analyzer/Boussole-analyseur-hors-ligne.html) and open the saved copy locally.

**Licences:** original analyser code and generated HTML: [MIT](LICENSE-MIT.txt). Original prose documentation: CC BY-SA 4.0. The project's hardware design remains CERN-OHL-S-2.0.