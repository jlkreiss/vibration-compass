# Vibration Compass v0.1
**First project of TRM Open Hardware Studio. Unbuilt bench design.**

When a surface buzzes, the loudest point is not necessarily the source. Vibration Compass explores a simple alternative: compare three contact sensors sampled together, and show where to measure next instead of claiming to know where a sound comes from.

This release contains the editable KiCad design for the passive three-channel front end, a schematic PDF, a bill of materials, and independently inspectable wiring checks. The external multichannel interface is a reference test fixture, not part of the TRM design. There is no ambient microphone, account or cloud service in the proposed instrument.

We checked all 36 pins, ran KiCad's electrical rules check and evaluated the decision logic on eight constructed signals. No circuit has been assembled and none of these results validates use on a real building.

A useful contribution would be a measurement report from one assembled channel first: gain, clipping, channel noise and usable frequency band. A complete bench trial should then compare the three-channel method against simply following the strongest signal, using hidden impact locations and cases where the device should say “undetermined”. See README.md for bench gates and electrical limits.
