**LAB 12: ADDER-SUBTRACTOR**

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
| Test all ICs and equipment. Read the datasheet of 74LS157 (2-to-1 MUX) and 74LS83 (4-bit full adder). Assemble the 4-bit adder-subtractor on a breadboard using 74LS157, 74LS83, 74LS04, resistors, LEDs, and switches. Supply 5V/GND power. Check the circuit output for the input states and write comments on the experimental results. |

![](images/handout/page-001-figure-01.png)

Figure 1. 4-bit adder-subtractor circuit from the handout.

**Theory**

The circuit performs both addition and subtraction on two 4-bit numbers. In add mode, the input $B$ is sent directly to the 4-bit adder and the circuit computes:

$$
F = A + B
$$

In subtract mode, the circuit forms the 2's complement of $B$ by inverting each bit and adding 1 through the carry input. Therefore the subtraction operation is:

$$
F = A + \overline{B} + 1 = A - B
$$

Therefore:

| Mode | Operation |
| --- | --- |
| Add/Sub = 0 | $F = A + B$ |
| Add/Sub = 1 | $F = A - B$ |

The final carry can be ignored in subtraction, while a negative result is represented in 4-bit 2's complement form.

**1. IC and Equipment Check**

Before assembling the circuit, the ICs 74LS157, 74LS83, and 74LS04 were checked together with the breadboard, LEDs, switches, resistors, and power supply. The wiring rails were verified and the supply was adjusted to 5V before logic testing.

**2. Breadboard Assembly**

| Image | Observation |
| --- | --- |
| <img src="images/lab/1.jpg" width="170" /> | The 4-bit adder-subtractor was assembled on the breadboard using the required MUX, inverter, and full-adder ICs. LED groups were used to indicate the input bits, mode bit, and result bits. |

**3. 5V/GND Supply**

| Image | Observation |
| --- | --- |
| <img src="images/lab/2.jpg" width="170" /> | The laboratory power supply was set to approximately 5V, which matches the TTL operating requirement of the logic ICs used in the circuit. |

**4. Output Verification**

The circuit output was checked by applying representative addition and subtraction cases and observing the result LEDs.

**Static check**

| $A_3A_2A_1A_0$ | $B_3B_2B_1B_0$ | Mode | Theory result | Experimental observation |
| --- | --- | --- | --- | --- |
| 0101 | 0111 | Add | 1100 | The result LEDs showed 1100, confirming $0101 + 0111 = 1100$. |
| 1001 | 0010 | Add | 1011 | The result LEDs showed 1011, matching $1001 + 0010 = 1011$. |
| 1001 | 0101 | Subtract | 0100 | The result LEDs showed 0100, confirming $1001 - 0101 = 0100$. |
| 0110 | 1010 | Subtract | 1100 | The result LEDs showed 1100, which is the 4-bit 2's complement form of $-4$, so the subtraction result is correct. |

Representative static photos:

| Image | Observation |
| --- | --- |
| <img src="images/lab/3.jpg" width="150" /> | Addition case: $0101 + 0111 = 1100$. |
| <img src="images/lab/4.jpg" width="150" /> | Addition case: $1001 + 0010 = 1011$. |
| <img src="images/lab/5.jpg" width="150" /> | Subtraction case: $1001 - 0101 = 0100$. |
| <img src="images/lab/6.jpg" width="150" /> | Subtraction case: $0110 - 1010 = 1100$, representing $-4$ in 2's complement. |

**5. Comments on Experimental Results**

The adder-subtractor worked as required in both operating modes. In add mode, the output matched the ordinary binary sum of the two 4-bit inputs. In subtract mode, the circuit correctly implemented 2's complement subtraction by inverting $B$ and adding 1. The final subtraction case is especially important because it produced a negative result, represented as 1100, which is the correct 4-bit 2's complement form of $-4$. This confirms that the circuit behavior is consistent with the theory of adder-subtractor design.

### Exercise 2

**Requirement**

| Requirement |
| --- |
| Test all ICs and equipment. Read the datasheet of 74LS247 (BCD-to-seven-segment decoder). Assemble the BCD to seven-segment decoder on a breadboard using 74LS247, a seven-segment display, and resistors. Supply 5V/GND power. Check the circuit output for the input states and write comments on the experimental results. |

![](images/handout/page-002-figure-01.png)

Figure 2. Seven-segment display and numeral designations from the handout.

**Theory**

BCD represents each decimal digit using a 4-bit binary code. For the valid decimal range, the input codes extend from 0000 to 1001, corresponding to digits 0 to 9. The 74LS247 decoder converts the 4-bit BCD input into seven control signals for the display segments $a$ through $g$ so that the correct numeral appears on the seven-segment display.

For valid BCD inputs:

| BCD input | Displayed digit |
| --- | --- |
| 0000 | 0 |
| 0001 | 1 |
| 0010 | 2 |
| 0011 | 3 |
| 0100 | 4 |
| 0101 | 5 |
| 0110 | 6 |
| 0111 | 7 |
| 1000 | 8 |
| 1001 | 9 |

**1. IC and Equipment Check**

Before wiring the second circuit, the 74LS247, the seven-segment display, resistors, breadboard, and power supply were checked again. Special attention was given to the display pin connections because correct segment mapping is necessary for the displayed digit to match the BCD input.

**2. Breadboard Assembly**

| Image | Observation |
| --- | --- |
| <img src="images/lab/7.jpg" width="170" /> | The BCD-to-seven-segment decoder circuit was assembled on the breadboard with the 74LS247, the seven-segment display, and input indicators for the 4-bit BCD code. |

**3. 5V/GND Supply**

The decoder circuit was powered from the same 5V logic supply used in the first experiment. During testing, the circuit remained stable while the BCD inputs were changed through the valid decimal codes.

**4. Output Verification**

The circuit was tested by applying valid BCD inputs and observing the digit shown on the seven-segment display.

**Static check**

| BCD input | Theory digit | Experimental observation |
| --- | --- | --- |
| 0011 | 3 | The display showed digit 3. |
| 0101 | 5 | The display showed digit 5. |
| 0001 | 1 | The display showed digit 1. |
| 0000 | 0 | The display showed digit 0. |
| 0010 | 2 | The display showed digit 2. |
| 0100 | 4 | The display showed digit 4. |
| 0110 | 6 | The display showed digit 6. |
| 0111 | 7 | The display showed digit 7. |
| 1001 | 9 | The display showed digit 9. |
| 1000 | 8 | The display showed digit 8. |

Representative static photos:

| Image | Observation |
| --- | --- |
| <img src="images/lab/7.jpg" width="145" /> | BCD input 0011 produced the displayed digit 3. |
| <img src="images/lab/8.jpg" width="145" /> | BCD input 0101 produced the displayed digit 5. |
| <img src="images/lab/9.jpg" width="145" /> | BCD input 0001 produced the displayed digit 1. |
| <img src="images/lab/10.jpg" width="145" /> | BCD input 0000 produced the displayed digit 0. |
| <img src="images/lab/11.jpg" width="145" /> | BCD input 0010 produced the displayed digit 2. |
| <img src="images/lab/12.jpg" width="145" /> | BCD input 0100 produced the displayed digit 4. |
| <img src="images/lab/13.jpg" width="145" /> | BCD input 0110 produced the displayed digit 6. |
| <img src="images/lab/14.jpg" width="145" /> | BCD input 0111 produced the displayed digit 7. |
| <img src="images/lab/15.jpg" width="145" /> | BCD input 1001 produced the displayed digit 9. |
| <img src="images/lab/16.jpg" width="145" /> | BCD input 1000 produced the displayed digit 8. |

**5. Comments on Experimental Results**

The BCD-to-seven-segment decoder operated correctly for the tested valid BCD inputs from 0000 to 1001. Each applied input produced the expected decimal digit on the display, confirming that the decoder correctly translated the 4-bit BCD code into the required segment outputs. Since the tested cases covered all decimal digits from 0 to 9, the experiment gives strong evidence that the circuit functioned correctly across the intended operating range.

## Conclusion

The two experiments in this lab were completed successfully. In Exercise 1, the 4-bit adder-subtractor correctly performed both addition and subtraction, including a negative subtraction result represented in 2's complement form. In Exercise 2, the BCD-to-seven-segment decoder correctly displayed the decimal digits 0 through 9 for the tested valid BCD inputs. Overall, the lab verified both binary arithmetic processing and decimal output display using standard TTL logic ICs.
