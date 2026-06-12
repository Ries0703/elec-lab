**LAB 10: 1-BIT FULL ADDER**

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
| Build a XOR gate using AND, OR, and NOT gates. Check all input states with LEDs and check circuit activity with the function generator and oscilloscope. |

![](images/handout/page-001-figure-01.png)

Figure 1. XOR symbol and truth table from the handout.

**Theory**

$$
Y = A \oplus B = \overline{A}B + A\overline{B}
$$

When one input is driven by the function generator:

| Fixed input | Expected oscilloscope relation |
| --- | --- |
| $B=0$ | $Y=A$, so output is in phase with the driven input. |
| $B=1$ | $Y=\overline{A}$, so output is out of phase with the driven input. |

**Implementation Evidence**

| Image | Observation |
| --- | --- |
| <img src="images/lab/photo_2026-05-22_22-29-55.jpg" width="160" /> | XOR circuit assembled on the breadboard using logic ICs, LEDs, and wiring. |

**Obtained Results: static truth-table check**

| Image | $A$ | $B$ | Theory $Y$ | Observation |
| --- | --- | --- | --- | --- |
| <img src="images/lab/photo_2026-05-22_22-29-45.jpg" width="150" /> | 0 | 1 | 1 | One input LED ON, one OFF; output LED ON. |
| <img src="images/lab/photo_2026-05-22_22-29-51.jpg" width="150" /> | 1 | 0 | 1 | One input LED ON, one OFF; output LED ON. |
| <img src="images/lab/photo_2026-05-22_22-29-54.jpg" width="150" /> | 1 | 1 | 0 | Both input LEDs ON; output LED OFF. |
| <img src="images/lab/photo_2026-05-22_22-29-55.jpg" width="150" /> | 0 | 0 | 0 | Both input LEDs OFF; output LED OFF. |

**Measurement Evidence: function generator and oscilloscope check**

Channel 1 measured the driven input $A$. Channel 2 measured the XOR output $Y$.

| Image | Fixed input | States covered | Formula | Observation |
| --- | --- | --- | --- | --- |
| <img src="images/lab/photo_2026-05-22_22-30-01.jpg" width="150" /> | $B=0$ | $00 \rightarrow 10$ | $Y=A$ | Input and output are in phase. |
| <img src="images/lab/photo_2026-05-22_22-30-00.jpg" width="150" /> | $B=1$ | $01 \rightarrow 11$ | $Y=\overline{A}$ | Input and output are out of phase. |

**Explanation**

The LED tests matched the XOR truth table. The oscilloscope captures also matched the XOR formula: with $B=0$ the output followed the driven input, and with $B=1$ the output inverted the driven input.

### Exercise 2

**Requirement**

| Requirement |
| --- |
| Build a 1-bit full adder using the given logic ICs. Check the truth table and use the function generator and oscilloscope to observe $S$ and $C_{out}$. |

![](images/handout/page-002-figure-01.png)

![](images/handout/page-002-figure-02.png)

Figure 2. 1-bit full adder block diagram, truth table, and logic diagram from the handout.

**Theory**

$$
S = A \oplus B \oplus C_{in}
$$

$$
C_{out} = A \cdot B + C_{in}(A \oplus B)
$$

When $C_{in}$ is driven by the function generator and $A,B$ are fixed:

| Fixed inputs | Expected oscilloscope relation |
| --- | --- |
| $A=0,\;B=0$ | $S=C_{in}$ and $C_{out}=0$ |
| $A=0,\;B=1$ | $S=\overline{C_{in}}$ and $C_{out}=C_{in}$ |
| $A=1,\;B=1$ | $S=C_{in}$ and $C_{out}=1$ |

**Implementation Evidence**

| Image | Observation |
| --- | --- |
| <img src="images/lab/photo_2026-05-22_22-30-03.jpg" width="170" /> | Full-adder circuit wired on the breadboard. |
| <img src="images/lab/photo_2026-05-22_22-30-04.jpg" width="170" /> | LEDs used to observe static output states. |
| <img src="images/lab/photo_2026-05-22_22-30-09.jpg" width="170" /> | Circuit connected for function-generator testing. |

**Obtained Results: truth-table check**

| $A$ | $B$ | $C_{in}$ | Theory $C_{out}$ | Theory $S$ | Observed $C_{out},S$ |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 | 0, 0 |
| 0 | 0 | 1 | 0 | 1 | 0, 1 |
| 0 | 1 | 0 | 0 | 1 | 0, 1 |
| 0 | 1 | 1 | 1 | 0 | 1, 0 |
| 1 | 0 | 0 | 0 | 1 | 0, 1 |
| 1 | 0 | 1 | 1 | 0 | 1, 0 |
| 1 | 1 | 0 | 1 | 0 | 1, 0 |
| 1 | 1 | 1 | 1 | 1 | 1, 1 |

**Measurement Evidence: function generator and oscilloscope check**

The function generator drove $C_{in}$. The oscilloscope compared $C_{in}$ with one selected output at a time, first $S$ and then $C_{out}$ for each fixed input scenario.

| Scenario | Image | Fixed $A$ | Fixed $B$ | Output checked | States covered | Formula | Observation |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | <img src="images/lab/photo_2026-05-22_22-30-13.jpg" width="145" /> | 0 | 0 | $S$ | $000 \rightarrow 001$ | $S=C_{in}$ | In phase. |
| 1 | <img src="images/lab/photo_2026-05-22_22-30-19.jpg" width="145" /> | 0 | 0 | $C_{out}$ | $000 \rightarrow 001$ | $C_{out}=0$ | Output stays LOW. |
| 2 | <img src="images/lab/photo_2026-05-22_22-30-14.jpg" width="145" /> | 0 | 1 | $S$ | $010 \rightarrow 011$ | $S=\overline{C_{in}}$ | Out of phase. |
| 2 | <img src="images/lab/photo_2026-05-22_22-30-20.jpg" width="145" /> | 0 | 1 | $C_{out}$ | $010 \rightarrow 011$ | $C_{out}=C_{in}$ | In phase. |
| 3 | <img src="images/lab/photo_2026-05-22_22-30-17.jpg" width="145" /> | 1 | 1 | $S$ | $110 \rightarrow 111$ | $S=C_{in}$ | In phase. |
| 3 | <img src="images/lab/photo_2026-05-22_22-30-10.jpg" width="145" /> | 1 | 1 | $C_{out}$ | $110 \rightarrow 111$ | $C_{out}=1$ | Output stays HIGH. |

**Explanation**

The full-adder results matched the formulas. In Scenario 1, $S$ followed $C_{in}$ and $C_{out}$ stayed LOW. In Scenario 2, $S$ inverted $C_{in}$ while $C_{out}$ followed $C_{in}$. In Scenario 3, $S$ followed $C_{in}$ and $C_{out}$ stayed HIGH.

## Conclusion

Both circuits matched the expected logic behavior from theory. The XOR output was HIGH only when the two inputs were different, and the oscilloscope showed the expected in-phase and out-of-phase behavior for the fixed-input cases. The full adder produced the expected $S$ and $C_{out}$ values for the truth table and for the three function-generator scenarios.

The practical results were stable enough for verification on the oscilloscope. Small waveform imperfections were caused by breadboard wiring, probe contact, and function-generator/oscilloscope setup, but they did not change the observed logic states. A possible improvement is to shorten the breadboard wiring and keep probe grounds closer to the IC ground pins to reduce noise.
