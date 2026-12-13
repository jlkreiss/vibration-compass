# Vibration Compass v0.1 · Boussole à vibrations

**TRM Open Hardware Studio. Unbuilt bench design.** Plans developed with AI assistance under the studio’s direction. No circuit has been assembled or tested. [Project overview](RELEASE.md) · [Editable KiCad schematic](Vibration-Compass-Front-End.kicad_sch) · [Schematic PDF](Vibration-Compass-Front-End.pdf) · [Bill of materials](BOM.csv).

TRM Open Hardware Studio. Open design preview, not a finished or tested product. No PCB layout, no assembled prototype, no measured performance. Open the .kicad_sch in KiCad 10; the PDF is a reading copy, the CSV is the component list, and the XML netlist records connectivity. The external USB interface is a reference test fixture; it is not part of the TRM open design. 

## Wiring and limits
Put the three repeated circuits near the interface, not at the ends of long high-impedance output runs. Each input J odd: pin 1 the piezo electrode, pin 2 return; each output J even: pin 1 6.35 mm TS tip, pin 2 sleeve. Keep the three separate channels A/B/C. For the reference interface choose INST, not LINE/XLR, leave phantom power off, match the input settings, set initial gain to minimum, and use one 48 kHz multichannel stream initially. No mains, building wiring, or pressurized/energized equipment connections. The brass electrode and electronics must be isolated from the test surface when it is conductive.

With a 1 Mohm interface input, the nominal small-signal divider is (100k || 1M)/(1M + (100k || 1M)) = 0.0833 V/V, minus 21.58 dB, ignoring diode leakage, cable capacitance and frequency response. The diodes are supplemental clamps, not a guaranteed protection rating. Verify unclipped small-signal transfer and transient levels with an oscilloscope and a 1 Mohm dummy load before attaching the interface. Operate well below the observed onset of clipping; if the demonstration taps exceed margin, stop and revise the circuit, not the gain alone. This is a feasibility design for gentle taps, not calibrated low-frequency instrumentation. Channel offsets, bandwidth, sensitivity, clamp behavior and sensor loading remain unmeasured.

## Bench gates
1. Inspect common returns, diode directions and tip/sleeve continuity. Verify leakage and clipping with dummy load and a safe low-voltage source before connecting the instrument.
2. Feed one gentle shared reference to all acquisition channels; record offset, gain and phase before selecting detection thresholds. Verify that the driver exposes three separate synchronized inputs, not a stereo downmix.
3. Attach sensors identically and swap pairs to detect coupling or instrument bias. Run the blind trial in *Revue technique 01 et plan de banc v0.1*. Treat apparent earliest onset as ambiguous unless it repeats outside measured channel and coupling uncertainty.

## References
- External interface: https://www.behringer.com/en/products/0805-AAT
- Murata piezo selection data: https://www.murata.com/-/media/webrenewal/support/faqs/products/sound/sounder/char/sc0002/p37e.ashx?la=en-gb#page=7
- BAT46RL: https://www.st.com/en/diodes-and-rectifiers/bat46rl.html

## Licensing
Copyright 2026 The Rebel Marketer (TRM Open Hardware Studio).

- Hardware design sources (`Vibration-Compass-Front-End.kicad_sch`, the exported netlist and schematic PDF, and `BOM.csv`): [CERN-OHL-S-2.0](LICENSE-CERN-OHL-S-2.0.txt), strongly reciprocal. Source location: https://github.com/jlkreiss/vibration-compass
- Original project prose and documentation: [CC BY-SA 4.0](LICENSE-CC-BY-SA-4.0.txt). Attribute TRM Open Hardware Studio and share distributed adaptations under the same license.
- Third-party parts and the external USB interface are not TRM designs. Any upstream KiCad symbol material retains its applicable upstream terms.

## Offline bench analyser

[Open the analyser folder](tools/analyzer/) for the offline HTML, editable source, synthetic examples and checks. The analyser is MIT-licensed; this does not change the hardware or documentation licences above. No physical bench validation has been completed.
