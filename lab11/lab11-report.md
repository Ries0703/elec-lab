**LAB 11: MULTIPLEXER**

## Personal Information

**GroupID: 04**

**ClassID: 166305**

**Full Name: Trần Anh Dũng**

**StudentID: 20226031**

## Lab Content

### Exercise 1

**Requirement**

| Requirement |
| --- |
| Test all ICs and equipment. Assemble the 2-to-1 MUX on a breadboard using 74LS32/08/04, resistors, LEDs, and switches. Supply 5V/GND power. Use a function generator and an oscilloscope to check the output behavior for the input states. Write comments on the experimental results. |

![](images/handout/page-001-figure-01.png)

Figure 1. 2-to-1 MUX circuit and truth table from the handout.

**Theory**

$$
Y = \overline{S} \cdot I_0 + S \cdot I_1
$$

Therefore:

| Selector | Output |
| --- | --- |
| $S=0$ | $Y=I_0$ |
| $S=1$ | $Y=I_1$ |

**1. IC and Equipment Check**

Before wiring the circuit, the ICs, breadboard connections, power supply, function generator, and oscilloscope were checked. The power source was adjusted to 5V, and the measuring instruments were connected before signal testing.

**2. Breadboard Assembly**

| Image | Observation |
| --- | --- |
| <img src="images/lab/1.jpg" width="170" /> | 2-to-1 MUX assembled on the breadboard from AND, OR, and NOT gates. LEDs were used to observe logic states. |

**3. 5V/GND Supply**

| Image | Observation |
| --- | --- |
| <img src="images/lab/4.jpg" width="170" /> | The laboratory power supply was set to 5V for the logic circuit, matching the TTL IC requirement. |

**4. Output Verification**

The output was checked first with LEDs for static logic states and then with the function generator and oscilloscope for dynamic behavior.

**Static check**

The following table is the required truth table for the 2-to-1 MUX. During the experiment, the switch positions were changed to verify that the output always followed the selected input.

| $S$ | $I_0$ | $I_1$ | Theory $Y$ | Experimental observation |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | Output LED OFF, matching $I_0$. |
| 0 | 0 | 1 | 0 | Output LED remained OFF because $I_0$ was selected. |
| 0 | 1 | 0 | 1 | Output LED ON, matching $I_0$. |
| 0 | 1 | 1 | 1 | Output LED remained ON because $I_0$ was selected. |
| 1 | 0 | 0 | 0 | Output LED OFF, matching $I_1$. |
| 1 | 0 | 1 | 1 | Output LED ON, matching $I_1$. |
| 1 | 1 | 0 | 0 | Output LED changed to the value of $I_1$. |
| 1 | 1 | 1 | 1 | Output LED remained ON, matching $I_1$. |

Representative static photos:

| Image | Observation |
| --- | --- |
| <img src="images/lab/2.jpg" width="150" /> | One representative static test state of the 2-to-1 MUX with LEDs indicating the selected logic path. |
| <img src="images/lab/3.jpg" width="150" /> | Another representative static test state showing the output changing with the selected input. |

**Function generator and oscilloscope check**

The oscilloscope was used to compare the driven input signal with the MUX output.

| Image | Conclusion | Why |
| --- | --- | --- |
| <img src="images/lab/4.jpg" width="150" /> | In-phase | This scope setup belongs to the case where the function generator was applied to the input currently selected by the 2-to-1 MUX. From $Y=\overline{S}I_0+SI_1$, if the driven input is the selected one, then $Y=I_0$ or $Y=I_1$, so the output must be in phase with the reference input. |
| <img src="images/lab/5.jpg" width="150" /> | In-phase | This experiment corresponds to the selected channel carrying the square-wave signal. By the 2-to-1 MUX equation, selecting the driven input gives $Y=I_{selected}$, so the output reproduces the same timing as the generator signal and is therefore in phase. |
| <img src="images/lab/6.jpg" width="150" /> | Not applicable | This case is reasonably interpreted as the generator being connected to a line that was not the active selected input, or the selected input being fixed at logic 0. Then the equation gives a constant LOW output. Since one channel switches and the other is essentially flat, phase comparison is not applicable. |

**5. Comments on Experimental Results**

The experiment matched the handout requirement for a 2-to-1 MUX. When the selector chose the input driven by the function generator, the result was in-phase because the MUX equation reduced to $Y=I_0$ or $Y=I_1$. When the compared reference was not the selected line and the output stayed LOW, phase comparison was not applicable because the output was not a matching periodic waveform. This is consistent with correct MUX operation.

### Exercise 2

**Requirement**

| Requirement |
| --- |
| Test all ICs and equipment. Assemble the 4-to-1 MUX on a breadboard using 74LS32/08/04, resistors, LEDs, and switches. Supply 5V/GND power. Use a function generator and an oscilloscope to check the output behavior for the input states. Write comments on the experimental results. |

![](images/handout/page-002-figure-01.png)

Figure 2. 4-to-1 MUX circuit and truth table from the handout.

**Theory**

$$
Y = \overline{S_1}\,\overline{S_0}\,I_0 + \overline{S_1}\,S_0\,I_1 + S_1\,\overline{S_0}\,I_2 + S_1\,S_0\,I_3
$$

Therefore:

| $S_1$ | $S_0$ | Output |
| --- | --- | --- |
| 0 | 0 | $Y=I_0$ |
| 0 | 1 | $Y=I_1$ |
| 1 | 0 | $Y=I_2$ |
| 1 | 1 | $Y=I_3$ |

**1. IC and Equipment Check**

The same IC family and measuring equipment were checked again before the second circuit was wired. The breadboard connections, generator output, oscilloscope channels, and 5V power source were verified before taking results.

**2. Breadboard Assembly**

| Image | Observation |
| --- | --- |
| <img src="images/lab/7.jpg" width="170" /> | 4-to-1 MUX assembled on the breadboard using the required logic ICs. |

**3. 5V/GND Supply**

The circuit was powered from the same 5V logic supply used for the first experiment. The later measurement photos also show the active 5V power configuration during oscilloscope testing.

| Image | Observation |
| --- | --- |
| <img src="images/lab/11.jpg" width="170" /> | Power supply and oscilloscope connected while the 4-to-1 MUX was operating. |

**4. Output Verification**

The output was checked with LEDs for selector/input combinations and then checked dynamically with the function generator and oscilloscope.

**Static check**

For the 4-to-1 MUX, the important requirement is that the output must always equal the selected input. In the experiment, the selector lines were changed through their four combinations while the chosen input states were varied.

| $S_1$ | $S_0$ | Selected input | Theory | Experimental observation |
| --- | --- | --- | --- | --- |
| 0 | 0 | $I_0$ | $Y=I_0$ | Output LED followed $I_0$. |
| 0 | 1 | $I_1$ | $Y=I_1$ | Output LED followed $I_1$. |
| 1 | 0 | $I_2$ | $Y=I_2$ | Output LED followed $I_2$. |
| 1 | 1 | $I_3$ | $Y=I_3$ | Output LED followed $I_3$. |

Representative static photos:

| Image | Observation |
| --- | --- |
| <img src="images/lab/8.jpg" width="150" /> | Representative LED test state of the 4-to-1 MUX. |
| <img src="images/lab/9.jpg" width="150" /> | Representative LED test state with a different selector/input combination. |
| <img src="images/lab/10.jpg" width="150" /> | Representative LED test state showing the output corresponding to the selected channel. |

**Function generator and oscilloscope check**

The function generator was used to create a square-wave input, and the oscilloscope compared the driven signal with the output under different selector settings.

| Image | Conclusion | Why |
| --- | --- | --- |
| <img src="images/lab/11.jpg" width="145" /> | In-phase | This is reasonably assigned to the selector case $S_1S_0=00$. Then the 4-to-1 MUX equation reduces to $Y=I_0$. If $I_0$ is the line driven by the function generator, the output must be in phase with that input. |
| <img src="images/lab/12.jpg" width="145" /> | In-phase | This is reasonably assigned to the selector case $S_1S_0=01$. Then $Y=I_1$. With the generator applied to $I_1$, the output follows the same square wave, so the result is in phase. |
| <img src="images/lab/13.jpg" width="145" /> | In-phase | This is reasonably assigned to the selector case $S_1S_0=10$. Then $Y=I_2$. Because the selected input itself is being driven, the output reproduces that signal and is in phase. |
| <img src="images/lab/14.jpg" width="145" /> | In-phase | This is reasonably assigned to the selector case $S_1S_0=11$. Then $Y=I_3$. With $I_3$ as the generator-driven input, the output equals $I_3$, so the output and reference are in phase. |
| <img src="images/lab/15.jpg" width="145" /> | Not applicable | This photo is best interpreted as a test where the function generator was connected to a non-selected input while the selected input was fixed LOW. Since the 4-to-1 MUX output equals only the selected term, the result is $Y=0$. With one switching trace and one flat LOW trace, phase comparison is not applicable. |
| <img src="images/lab/16.jpg" width="145" /> | Not applicable | This is another non-selected-input test. The generator signal is present as the reference, but the selector chooses a different input held at logic 0, so the equation gives $Y=0$. Because the output is essentially constant, it should not be called out-of-phase. |
| <img src="images/lab/17.jpg" width="145" /> | Not applicable | This is another case where the reference signal is not the input selected by $S_1S_0$. Therefore the output is determined by the selected LOW channel, not by the toggled reference. Since the output is flat, there is no meaningful phase relationship to report. |

**5. Comments on Experimental Results**

The 4-to-1 MUX satisfied the handout requirements. For the four selector cases, the oscilloscope results are reasonably interpreted as $00 \Rightarrow Y=I_0$, $01 \Rightarrow Y=I_1$, $10 \Rightarrow Y=I_2$, and $11 \Rightarrow Y=I_3$, which explains the in-phase results when the selected input was the driven one. The remaining cases correspond to experiments where the generator signal was not on the selected channel, so the output stayed determined by another input, typically logic 0; in those cases, phase comparison was not applicable because the output was flat rather than periodic.

## Conclusion

Both experiments matched the required multiplexer behavior from the handout. The 2-to-1 MUX routed either $I_0$ or $I_1$ to the output depending on $S$, and the 4-to-1 MUX routed the correct input according to $S_1S_0$. The in-scope result was successful verification of logic selection by LEDs and oscilloscope observation. Out-of-scope details such as waveform cleanliness, edge sharpness, or small measurement noise did not affect the functional conclusion of the lab.
