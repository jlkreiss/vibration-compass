# Vibration Compass bench analyser v0.1.0

A local, offline three-channel CSV analyser for Vibration Compass. Open `Boussole-analyseur-hors-ligne.html` in a browser and load a synthetic example or import `time_s,A,B,C`. No installation, account, network request or raw-data upload. The downloadable report estimates which sensor responded first or reports an indeterminate result. It does not locate a physical source.

**Status:** 14 automated synthetic tests passed; the file-import and report flows were checked with a simulated DOM. No physical bench validation. See the included user guide and test files.

**Licences:** original analyser code and generated HTML: MIT. Original prose documentation: CC BY-SA 4.0. The project's hardware design remains CERN-OHL-S-2.0.