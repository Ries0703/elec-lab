**LAB 4: DC POWER SUPPLY CIRCUIT**

**GroupID: 04**

**Full Name: Triệu Hoàng An**

**StudentID: 202516948**

| Excerise 1                                                                                                                                                                                                     |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Implement a stable DC power supply circuit, which consists of a voltage transformer, a bridge rectifier (KBP307), capacitors, resistors/variable resistors, a voltage regulator (LM317), as shown in Figure 1. |

![](/samples/diagram.png)

Figure 1. Stable DC supply power schematic using LM317 and KBP307.

Components used for implementing a stable DC power supply circuit:

| Components        | Description           | Amount    |
| ----------------- | --------------------- | --------- |
| Transformer       | 3A, 3V ~ 24VAC        | 1         |
| Bridge rectifier  | KBP307                | 1         |
| Capacitors        | 1 µF / 10 µF / 100 µF | 1 / 1 / 1 |
| Variable resistor | 1 - 10 kΩ             | 1         |
| Resistors         | 1 kΩ / 10 kΩ          | 1 / 1     |
| IC regulator      | LM317                 | 1         |
| Wires             |                       | Few       |
| Oscilloscope      |                       | 1         |
| Multimeter        |                       | 1         |

![](/samples/breadboard1.png)

_Figure 2. The implemented circuit board_

- **The voltage rectifier**
- Utilizing the oscilloscope, the waveform of the secondary voltage from the transformer is shown to be a typical sine wave with amplitude reduced to ~3V (Figure 3), demonstrating the transformer's capability.

![](/samples/image-001-cbd697e29994.jpg)

_Figure 3. Waveform of the secondary voltage of the transformer_

- After assembling the bridge rectifier into the breadboard, using the secondary voltage from the transformer as an input, the output voltage displayed on the oscilloscope has the form of a sine wave with the only negative halves flipped. Moreover, the amplitude of the voltage is only ~1.5V, as it is reduced by the diode bridge. This is a demonstration of the full wave rectification effect of a bridge rectifier.

![](/samples/image-002-18070a5249dd.jpg)

_Figure 4. Waveform of the secondary voltage after the diode bridge_

- In this step, the 100 µF capacitor is added onto the circuit, specifically the output voltage from the diode bridge. In theory, it should be observed that the output voltage waveform is smoothed by the capacitor, appearing as an almost straight line. This prediction is consitent with experimental results, as seen in Figure 5.

![](/samples/image-003-08bbf504d6d8.jpg)

_Figure 5. Output voltage after the capacitor installation_

- **Implementing voltage stabilizer**
- With the output of the voltage rectifier being input into the voltage stabilizer, the oscilloscope displayed a DC output voltage (Figure 6). The waveform displayed by the oscilloscope showed what essentially is a flat line, with negligible V<sub>pp</sub> value (~100mV).

![](/samples/image-004-882deef053f5.jpg)

_Figure 6. DC output voltage_

- For different values of the R2-to-R1 ratio, the corresponding output voltages are also distinct from each other. Results showed the output voltage is directly proportional to the R2-to-R1 ratio.

| R2-to-R1 ratio | Output voltage (V) |
| -------------- | ------------------ |
| 1              | 2.5                |
| 2              | 3.75               |
| 3              | 5                  |
| 4              | 6.25               |

_Table 1. Theoretical results_

| R2-to-R1 ratio (approx.) | Output voltage (V) |
| ------------------------ | ------------------ |
| 1                        | 2.92               |
| 2                        | 3.87               |
| 3                        | 5.32               |
| 4                        | 6.44               |

_Table 2. Experimental results_

The experimental results agreed strongly with theoretical calculations using the formula **.** The minor differences can be attributed to environmental elements or difficulties in adjusting the variable resistor to an exact value.

- Adjusting the R2-to-R1 ratio to be larger than 5 (particularly up to 9), yield expected result according to the formula. The multimeter showed a reading of 12.65 V, and varied lightly around that value despite shifting the R2-to-R1 ratio.

![](/samples/image-005-0fec0015992f.jpg)

_Figure 7. Output voltage when R2-to-R1 ratio is larger than 5_

- **Conclusion**

Figure 1. presents us with a proper circuit, specifically a DC power supply circuit and our implementation in the lab demonstrates the intended ability of the circuit. While some components (e.g. capacitors) lacked versions with the required values in the theoretical diagram, the replacements didn't hinder the circuit board in providing a DC output voltage. Experimental results' disparities can be explained by environmental elements or components' inexact value compared to theoretical models. Therefore, this experiment is evidence that the theories still hold true.