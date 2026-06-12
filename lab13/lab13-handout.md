# LAB 13: FLIP FLOP

## 1. Goals

- Understand the working principle of D and J-K type flip flops.
- Know how to build type D and J-K flip flops from basic logic gates.

## 2. Exercises

A flip flop is a sequential logic circuit that remains its output states unchanged indefinitely
until something is applied to change these output states. In sequential logic, flip flops are
mainly used as the basic data storage element. There are 4 common types of flip flops: SR
(set-reset), D (data), T (toggle), and JK (Jack Kilb).

### 2.1. D Flip Flop

![](images/handout/page-001-figure-01.png)

|  | 𝑺̅ |  |  | 𝑹̅ |  | 𝑪𝑳𝑲 | D | 𝑸 𝒏+𝟏 | 𝑸̅̅̅̅̅̅̅ 𝒏+𝟏 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | 0 |  |  | 1 |  | X | X | 1 | 0 |
|  | 1 |  |  | 0 |  | X | X | 0 | 1 |
|  | 0 |  |  | 0 |  | X | X | X | X |
|  | 1 |  |  | 1 |  | 0 → 1 | 1 | 1 | 0 |
|  | 1 |  |  | 1 |  | 0 → 1 | 0 | 0 | 1 |
|  | 1 |  |  | 1 |  | 0 | X | 𝑄 𝑛 | 𝑄̅̅̅̅ 𝑛 |

Figure 1. D flip flop

### Requirements
- Test all ICs and equipment.
- Assemble a D flip flop on the breadboard using the given ICs (74HC00-NAND,
74HC04-NOT), resistors, LEDs, and buttons (or switches).
- Supply 5V/GND power to the circuit.
- Define the circuit's activities and verify the truth table of a D flip flop.
- Write comments on the experimental results.

### 2.2. J-K Flip Flop

Figure 2 shows the symbol, truth table, and logic implementation of a J-K flip flop, with
inputs J, K and Clock, outputs Q and Q'.

When there is a rising edge at the Clock:

- If J = K = 1, the outputs of the flip flop are preserved, i.e., Qn+1 = Qn and Q'n+1 = Q'n.
- If J = 1 and J = 0, Qn+1 = 1 and Q'n+1 = 0.
- If J = 0 and J = 1, Qn+1 = 0 and Q'n+1 = 1.
- If J = K = 0, the outputs of the flip flop toggle (i.e., 0 → 1 or 1 → 0).

![](images/handout/page-002-figure-01.png)

|  | 𝑺̅ |  |  | 𝑹̅ |  | 𝑪𝑳𝑲 | J | K | 𝑸 𝒏+𝟏 | 𝑸̅̅̅̅̅̅̅ 𝒏+𝟏 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | 0 |  |  | 1 |  | X | X | X | 1 | 0 |
|  | 1 |  |  | 0 |  | X | X | X | 0 | 1 |
|  | 0 |  |  | 0 |  | X | X | X | --- | --- |
|  | 1 |  |  | 1 |  | 0 → 1 | 0 | 0 | 𝑄 𝑛 | 𝑄̅̅̅̅ 𝑛 |
|  | 1 |  |  | 1 |  | 0 → 1 | 1 | 0 | 1 | 0 |
|  | 1 |  |  | 1 |  | 0 → 1 | 0 | 1 | 0 | 1 |
|  | 1 |  |  | 1 |  | 0 → 1 | 1 | 1 | Toggle |  |
|  | 1 |  |  | 1 |  | 0 | X | X | 𝑄 𝑛 | 𝑄̅̅̅̅ 𝑛 |

Figure 2. J-K flip flop.

### Requirements
- Test all ICs and equipment.
- Assemble a J-K flip flop on the breadboard using the given ICs, resistors, LEDs, and
buttons (or switches).
- Supply 5V/GND power to the circuit.
- Define the circuit's activities and verify the truth table of a J-K flip flop.
- Write comments on the experimental results.

| Components/Equipment | Description | Quantity |
| --- | --- | --- |
| 74LS(HC)08 | 4× 2-input AND | 1 |
| 74LS(HC)04 | 6× NOT | 1 |
| 74LS(HC)00 | 4× 2-input NAND | 2 |
| Resistor | 330Ω/10kΩ | Few |
| LED | 2V-2.5V, 20mA | Few |
| Buttons (or switches) | 3-pin/4-pin | Few |
| Power Supply | Aditeg PS-3030DD | 1 |
| Breadboard |  | 1 |
| Connecting Wires |  | Few |
| Multimeter |  | 1 |
