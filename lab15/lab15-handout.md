# LAB 15: SHIFT REGISTER

## 1. Goals

- Understand the working principle of shift registers.
- Build 4-bit shift registers using D flip flops.

## 2. Shift Register

A shift register is a digital circuit used to store and transfer data. It creates an important link
between the main system (e.g., microprocessors) and I/O channels. Based on the method to
write data onto or read data from shift registers, there are 4 types of shift registers: SISO
(serial-in serial-out), SIPO (serial-in parallel-out), PISO (parallel-in serial-out), PIPO
(parallel-in parallel-out).

## 3. Exercises

### 3.1. 4-bit SISO

![](images/handout/page-001-figure-01.png)

### Requirements
- Test all ICs and equipment.
- Use the given ICs (74HC74-D flip flop), LEDs, and resistors to assemble the shift reg-
ister on a breadboard.
- Use switches (or buttons) to generate the Data In and Clear signal.
- Use a switch (or button or function generator) to generate the Clock signal.
- Supply 5V/GND power to the circuit.

- Define the circuit's activities and explain its operation.
- Write comments on the experimental results.

### 3.2. 4-bit PISO

Implement the following 4-bit PISO shift register using 4 D flip flop.

![](images/handout/page-002-figure-01.png)

Operation:

- Data bits are serially fed into the "Data in" port (D0) of the register.
- The data is read in parallel in the "Data out" port (Q3 Q2 Q1 Q0).
- The "Clear" input is used to reset all the flip flops' outputs to 0s.

### Requirements
- Test all ICs and equipment.
- Use the given ICs (74HC74-D flip flop), LEDs, and resistors to assemble the shift reg-
ister on a breadboard.
- Use switches (or buttons) to generate the Data In and Clear signal.
- Use a switch (or button or function generator) to generate the Clock signal.
- Supply 5V/GND power to the circuit.
- Define the circuit's activities and explain its operation.
- Write comments on the experimental results.

| Components/Equipment | Description | Quantity |
| --- | --- | --- |
| 74HC74 | 2x D flip flop | 2 |
| 74LS157 | 4× 2-bit 2-to-1 MUX | 1 |
| Resistor | 330Ω/10kΩ | Few |
| LED |  | Few |
| Buttons (or switches) for "Data in", "Clock", "Clear" inputs |  | Few |
| Breadboard |  | 1 |
| Connecting Wires |  | Few |
| Multimeter/Power Supply |  | 1/1 |
