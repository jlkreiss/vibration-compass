# Vibration Compass v0.1 · Boussole à vibrations

[Lire en français](README.fr.md)

**Find where to measure next when a surface buzzes.** Three wired contact sensors compare when a vibration reaches each point. The analyser reports the first arrival when the timing supports it, or says **indeterminate**. It does not locate a source or identify a person.

An open-hardware project from **[The Rebel Marketer](https://therebelmarketer.jlkreiss.com)**, developed by **TRM Open Hardware Studio** with AI assistance. We publish editable designs and distinguish what we have measured from what we have only designed.

**Project status: unbuilt bench design.** The schematic passed KiCad's electrical rules check and the analyser passed 14 synthetic tests. No circuit has been assembled, no physical result has been measured, and the design is not validated for use in buildings.

## Try it in one minute

1. [Download the standalone analyser](https://raw.githubusercontent.com/jlkreiss/vibration-compass/main/tools/analyzer/Boussole-analyseur-hors-ligne.html), save it as an HTML file, and open the local copy. No installation or upload.
2. Select a synthetic example and click **Charger l’exemple**, then **Analyser**. Try the example where C vibrates the most but A receives the shock first.
3. For workshop data, import a single-event CSV with columns `time_s,A,B,C`. Read the [analyser guide](tools/analyzer/GUIDE-fr.md) before entering timing and full-scale settings.

**Project files:** [Overview](RELEASE.md) · [Editable KiCad schematic](Vibration-Compass-Front-End.kicad_sch) · [Schematic PDF](Vibration-Compass-Front-End.pdf) · [Bill of materials](BOM.csv) · [Analyser source and tests](tools/analyzer/).

The external USB interface is a reference test fixture; it is not part of the TRM open design. The XML netlist records connectivity. Open the schematic in KiCad 10; there is no board layout yet.

## Contribute a bench result

The most useful first contribution is a **single-channel measurement**: mounting method, reference input, gain, noise, and the point where clipping starts. Once that channel is understood, the three-channel test can compare the first measured arrival against simply following the strongest signal. Include a case where another surface vibrates more strongly and a case that should be indeterminate.

In a [GitHub issue](https://github.com/jlkreiss/vibration-compass/issues), include the hardware revision, mounting, sample rate, timing uncertainty, and result. A report without raw signals is welcome. Share only recordings you are authorised to share; no names, addresses or private conversations are needed. Do not treat an untested bench design as a diagnostic or safety instrument.

## Wiring and limits
Put the three repeated circuits near the interface, not at the ends of long high-impedance output runs. Each input J odd: pin 1 the piezo electrode, pin 2 return; each output J even: pin 1 6.35 mm TS tip, pin 2 sleeve. Keep the three separate channels A/B/C. For the reference interface choose INST, not LINE/XLR, leave phantom power off, match the input settings, set initial gain to minimum, and use one 48 kHz multichannel stream initially. No mains, building wiring, or pressurized/energized equipment connections. The brass electrode and electronics must be isolated from the test surface when it is conductive.

With a 1 Mohm interface input, the nominal small-signal divider is (100k || 1M)/(1M + (100k || 1M)) = 0.0833 V/V, minus 21.58 dB, ignoring diode leakage, cable capacitance and frequency response. The diodes are supplemental clamps, not a guaranteed protection rating. Verify unclipped small-signal transfer and transient levels with an oscilloscope and a 1 Mohm dummy load before attaching the interface. Operate well below the observed onset of clipping; if the demonstration taps exceed margin, stop and revise the circuit, not the gain alone. This is a feasibility design for gentle taps, not calibrated low-frequency instrumentation. Channel offsets, bandwidth, sensitivity, clamp behavior and sensor loading remain unmeasured.

## Bench gates
1. Inspect common returns, diode directions and tip/sleeve continuity. Verify leakage and clipping with dummy load and a safe low-voltage source before connecting the instrument.
2. Feed one gentle shared reference to all acquisition channels; record offset, gain and phase before selecting detection thresholds. Verify that the driver exposes three separate synchronized inputs, not a stereo downmix.
3. Attach sensors identically and swap pairs to detect coupling or instrument bias. Run a blind trial on a controlled fixture: one person chooses an excitation location, another reads the instrument without knowing it. Repeat after remounting and retain errors and abstentions. Treat apparent earliest onset as ambiguous unless it repeats outside measured channel and coupling uncertainty.

## References
- External interface: https://www.behringer.com/en/products/0805-AAT
- Murata piezo selection data: https://www.murata.com/-/media/webrenewal/support/faqs/products/sound/sounder/char/sc0002/p37e.ashx?la=en-gb#page=7
- BAT46RL: https://www.st.com/en/diodes-and-rectifiers/bat46rl.html

## Licensing
Copyright 2026 The Rebel Marketer (TRM Open Hardware Studio).

- Hardware design sources (`Vibration-Compass-Front-End.kicad_sch`, the exported netlist and schematic PDF, and `BOM.csv`): [CERN-OHL-S-2.0](LICENSE-CERN-OHL-S-2.0.txt), strongly reciprocal. Source location: https://github.com/jlkreiss/vibration-compass
- Original project prose and documentation: [CC BY-SA 4.0](LICENSE-CC-BY-SA-4.0.txt). Attribute TRM Open Hardware Studio and share distributed adaptations under the same license.
- Offline analyser code: [MIT](tools/analyzer/LICENSE-MIT.txt). This does not change the hardware or documentation licences.
- Third-party parts and the external USB interface are not TRM designs. Any upstream KiCad symbol material retains its applicable upstream terms.
