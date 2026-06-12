# LAB 9 : DIGITAL-TO-ANALOG CONVERTER

1. Goals
    - Understand the working principle of basic digital-to-analog converters (DAC).
    - Know to build up and analyze basic digital-to-analog converters.

2. Exercises

Exercise 1. Build up and analyze the working principle of a 3-bit binary weighted resistor
DAC shown in Figure 1.

Figure 1. Circuit diagram of a 3 - bit binary weighted resistor DAC.

![](images/handout/fig1.png)

Requirements:

- Implement the circuit in Figure 1 on a breadboard.
- Set Vref = 5 V and bias the op-amp with V+ = 15 V and V– = - 15 V.
- Use a multimeter to measure the output voltage for each combination of the inputs
    (S 1 S 2 S 3 = 000 ~ 111).
- Record the measurements and compare them with the theory.

Exercise 2. Build up and analyze the working principle of a 4-bit R-2R ladder DAC shown
in Figure 2. Note: RF = R = 10k.

```
Figure 2. Circuit diagram of a 4 - bit R-2R ladder DAC.
```

![](images/handout/fig2.png)

```
𝑉𝑜= −(𝑅𝑅𝐹 1 𝑉 1 +𝑅𝑅𝐹 2 𝑉 2 +𝑅𝑅𝐹 3 𝑉 3 )
```
```
𝑉𝑜= −
𝑅𝐹
𝑅(
```
```
𝑉 1 + 2 𝑉 2 + 4 𝑉 3 + 8 𝑉 4
24 )^
```

IT2140E _–_ Electronics for Information Technology lab DCE-SOICT-HUST

```
2
```
Requirements:

- Implement the circuit in Figure 2 on a breadboard.
- Set Vref = 5 V and bias the op-amp with V+ = 15 V and V– = - 15 V.
- Use a multimeter to measure the output voltage corresponding to the different
    combinations of the input (S 1 S 2 S 3 S 4 = 000 0 ~ 1111).
- Record the measurements and compare them with the theory.

Components and devices needed for the lab:

![](images/handout/components-and-devices-needed-for-the-lab.png)


## LM741 PINOUT


