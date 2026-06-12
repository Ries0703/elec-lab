# LAB 13: FLIP FLOP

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
| Test all ICs and equipment. Assemble a D flip flop on the breadboard using the given ICs (74HC00 NAND, 74HC04 NOT), resistors, LEDs, and buttons or switches. Supply 5V/GND power. Define the circuit activities, verify the truth table of the D flip flop, and write comments on the experimental results. |

![](images/handout/page-001-figure-01.png)

Figure 1. D flip flop from the handout.

**Theory**

A D flip flop is a 1-bit sequential storage element. It stores the value present at input $D$ when the active clock edge occurs, then keeps that value unchanged until the next triggering edge. In the handout circuit, the flip flop also includes active-low asynchronous inputs $\overline{S}$ and $\overline{R}$.

Its operation is summarized below.

| $\overline{S}$ | $\overline{R}$ | CLK | D | $Q_{n+1}$ | $\overline{Q}_{n+1}$ | Meaning |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 1 | X | X | 1 | 0 | Asynchronous set |
| 1 | 0 | X | X | 0 | 1 | Asynchronous reset |
| 0 | 0 | X | X | X | X | Invalid/undefined |
| 1 | 1 | $0 \rightarrow 1$ | 1 | 1 | 0 | Store logic 1 |
| 1 | 1 | $0 \rightarrow 1$ | 0 | 0 | 1 | Store logic 0 |
| 1 | 1 | 0 | X | $Q_n$ | $\overline{Q}_n$ | Hold previous state |

Therefore, in normal clocked operation:

$$
Q_{n+1} = D
$$

at the rising edge of the clock.

**1. IC and Equipment Check**

Before wiring the circuit, the 74HC00 and 74HC04 ICs, breadboard, LEDs, resistors, push buttons, jumper wires, and power supply were checked. The breadboard rails were verified for continuity and the DC power supply was adjusted to 5V before the logic circuit was assembled.

**2. Breadboard Assembly**

| Image | Observation |
| --- | --- |
| <img src="images/lab/1.jpg" width="170" /> | The D flip flop circuit was assembled on the breadboard from NAND and NOT gates. LEDs were connected to indicate the stored output states, while the switches or buttons were used as data and clock inputs. |

**3. 5V/GND Supply**

| Image | Observation |
| --- | --- |
| <img src="images/lab/2.jpg" width="170" /> | The circuit was supplied with approximately 5V, which is suitable for the logic ICs used in the experiment. During operation, the LEDs responded clearly and the circuit remained stable. |

**4. Output Verification**

The D flip flop was checked by applying data inputs and clock transitions, then observing the two output LEDs corresponding to $Q$ and $\overline{Q}$.

**Static check**

| Test condition | Theory result | Experimental observation |
| --- | --- | --- |
| $\overline{S}=1$, $\overline{R}=1$, $D=1$, apply rising clock edge | $Q_{n+1}=1$, $\overline{Q}_{n+1}=0$ | After the clock pulse, the LED corresponding to $Q$ turned on and the complementary output turned off, showing that logic 1 was stored correctly. |
| $\overline{S}=1$, $\overline{R}=1$, $D=0$, apply rising clock edge | $Q_{n+1}=0$, $\overline{Q}_{n+1}=1$ | After the trigger, the output changed to logic 0 and the complementary LED indicated the opposite state, matching theory. |
| Change $D$ while there is no rising edge | Hold previous state | The output LEDs did not change immediately when the input changed, proving that the circuit stored its previous state until the next active clock edge. |
| Force $\overline{S}=0$, $\overline{R}=1$ | Set state | The output was driven directly to the set state regardless of the data input, consistent with the asynchronous set action. |
| Force $\overline{S}=1$, $\overline{R}=0$ | Reset state | The output was driven directly to the reset state regardless of the data input, consistent with the asynchronous reset action. |

Representative static photos:

| Image | Observation |
| --- | --- |
| <img src="images/lab/1.jpg" width="145" /> | Breadboard implementation of the D flip flop circuit for Exercise 1. |
| <img src="images/lab/2.jpg" width="145" /> | Powered D flip flop circuit during verification. |
| <img src="images/lab/3.jpg" width="145" /> | Example state in which the stored output is logic 1 after a clock-triggered update. |
| <img src="images/lab/4.jpg" width="145" /> | Another output state observed while checking the D flip flop truth table. |
| <img src="images/lab/5.jpg" width="145" /> | Additional verification case showing that the output follows the sampled input at the clock edge. |
| <img src="images/lab/6.jpg" width="145" /> | Observation of the hold behavior, where the previous state remains stored until a new trigger is applied. |

**5. Comments on Experimental Results**

The D flip flop behaved as expected from theory. The output followed the input $D$ only when the active clock edge occurred, and the previously stored value was preserved when the clock was inactive. The complementary behavior of $Q$ and $\overline{Q}$ was also observed. The experiment therefore confirmed that the circuit functioned correctly as a gate-level D flip flop with asynchronous set and reset inputs.

### Exercise 2

**Requirement**

| Requirement |
| --- |
| Test all ICs and equipment. Assemble a J-K flip flop on the breadboard using the given ICs, resistors, LEDs, and buttons or switches. Supply 5V/GND power. Define the circuit activities, verify the truth table of the J-K flip flop, and write comments on the experimental results. |

![](images/handout/page-002-figure-01.png)

Figure 2. J-K flip flop from the handout.

**Theory**

A J-K flip flop is a sequential storage circuit derived from the SR flip flop. Its main advantage is that the forbidden input combination of the SR flip flop is removed. In normal operation, the state changes only at the active clock edge, while the asynchronous inputs $\overline{S}$ and $\overline{R}$ can still force the output independently of the clock.

Its truth table is:

| $\overline{S}$ | $\overline{R}$ | CLK | J | K | $Q_{n+1}$ | $\overline{Q}_{n+1}$ | Meaning |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 1 | X | X | X | 1 | 0 | Asynchronous set |
| 1 | 0 | X | X | X | 0 | 1 | Asynchronous reset |
| 0 | 0 | X | X | X | --- | --- | Invalid/undefined |
| 1 | 1 | $0 \rightarrow 1$ | 0 | 0 | $Q_n$ | $\overline{Q}_n$ | Hold |
| 1 | 1 | $0 \rightarrow 1$ | 1 | 0 | 1 | 0 | Set |
| 1 | 1 | $0 \rightarrow 1$ | 0 | 1 | 0 | 1 | Reset |
| 1 | 1 | $0 \rightarrow 1$ | 1 | 1 | Toggle | Toggle | Toggle |
| 1 | 1 | 0 | X | X | $Q_n$ | $\overline{Q}_n$ | Hold previous state |

Therefore, for normal clocked operation:

| J | K | Operation |
| --- | --- | --- |
| 0 | 0 | Hold |
| 1 | 0 | Set |
| 0 | 1 | Reset |
| 1 | 1 | Toggle |

**1. IC and Equipment Check**

Before assembling the second circuit, the 74HC08, 74HC04, and 74HC00 ICs were checked again together with the breadboard, LEDs, resistors, buttons, and connecting wires. The 5V supply and ground connections were rechecked before testing the J-K flip flop.

**2. Breadboard Assembly**

| Image | Observation |
| --- | --- |
| <img src="images/lab/7.jpg" width="170" /> | The J-K flip flop was assembled on the breadboard using AND, NOT, and NAND gates. Input switches or buttons were connected to the J, K, and clock lines, while LEDs were used to display the output states. |

**3. 5V/GND Supply**

The J-K flip flop circuit was powered from the same 5V logic supply used in the first exercise. The outputs remained stable and easy to observe while the J and K input combinations were changed.

**4. Output Verification**

The J-K flip flop was tested by applying the four main J-K input combinations and then applying a rising clock edge while observing the two output LEDs.

**Static check**

| J | K | Theory result after clock edge | Experimental observation |
| --- | --- | --- | --- |
| 0 | 0 | Hold previous state | The output LEDs remained in the previously stored condition after the clock pulse, confirming the hold function. |
| 1 | 0 | Set: $Q=1$, $\overline{Q}=0$ | The output changed to the set state after the trigger, matching the expected operation. |
| 0 | 1 | Reset: $Q=0$, $\overline{Q}=1$ | The output changed to logic 0 after the clock pulse, while the complementary output turned on, confirming reset behavior. |
| 1 | 1 | Toggle | Successive clock pulses caused the output state to alternate between 0 and 1, verifying the toggle action of the J-K flip flop. |

Representative static photos:

| Image | Observation |
| --- | --- |
| <img src="images/lab/7.jpg" width="145" /> | Breadboard implementation of the J-K flip flop circuit for Exercise 2. |
| <img src="images/lab/8.jpg" width="145" /> | Verification of one J-K input case with the corresponding output indicated by the LEDs. |
| <img src="images/lab/9.jpg" width="145" /> | Another measured state during truth-table checking of the J-K flip flop. |
| <img src="images/lab/10.jpg" width="145" /> | Output observation after applying a clock-triggered state change. |
| <img src="images/lab/11.jpg" width="145" /> | Additional verification state of the J-K circuit. |
| <img src="images/lab/12.jpg" width="145" /> | Another J-K combination observed during the experiment. |
| <img src="images/lab/13.jpg" width="145" /> | Representative output behavior consistent with the toggle or stored-state action of the J-K flip flop. |

**5. Comments on Experimental Results**

The J-K flip flop operated correctly for all tested cases. The circuit held its previous state when $J=K=0$, produced the set state when $J=1$ and $K=0$, produced the reset state when $J=0$ and $K=1$, and toggled its output when $J=K=1$. These results matched the theoretical truth table and confirmed that the gate-level implementation functioned properly.

## Conclusion

The two experiments in this lab were completed successfully. In Exercise 1, the D flip flop correctly stored the logic value applied at the data input when the rising clock edge occurred and held the previous value otherwise. In Exercise 2, the J-K flip flop correctly demonstrated the hold, set, reset, and toggle operations. Overall, the lab verified the working principles of sequential logic memory elements and showed that both D and J-K flip flops can be implemented from basic logic gates.
