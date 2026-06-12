**LAB 9: DIGITAL-TO-ANALOG CONVERTER (DAC)**

**GroupID: 04**

**Full Name: Trần Anh Dũng**

**StudentID: 20226031**

Components and devices needed for the lab:

![](images/handout/components-and-devices-needed-for-the-lab.png)

| Excerise 1 |
| --- |
| Build up and analyze the working principle of a **3-bit binary weighted resistor DAC** (Figure 1), measure the output voltage for each input combination $S_1S_2S_3 = 000 \sim 111$, and compare with theory. |

![](images/handout/fig1.png)

Figure 1. Circuit diagram of a 3-bit binary weighted resistor DAC.

**Theory**

From Figure 1: $R_F = 10\,\mathrm{k}\Omega$, $R_1 = 10\,\mathrm{k}\Omega$, $R_2 = 20\,\mathrm{k}\Omega$, $R_3 = 40\,\mathrm{k}\Omega$, and $V_{ref} = 5\,\mathrm{V}$.

The output of the inverting summer is:

$$
V_o = -\left(\frac{R_F}{R_1}V_1 + \frac{R_F}{R_2}V_2 + \frac{R_F}{R_3}V_3\right)
$$

With the given resistor values (and each switch selecting either $0\,\mathrm{V}$ or $V_{ref}$):

$$
V_o = -(V_1 + 0.5V_2 + 0.25V_3)
$$

So the ideal step is $\Delta V_o = 1.25\,\mathrm{V}$ and the full-scale output (for $S_1S_2S_3=111$) is $V_o = -8.75\,\mathrm{V}$.

**Implementation (real lab)**

![](images/report/real-lab/photo_8_2026-05-15_22-58-20.jpg)

_Figure 2. Measuring the DAC output with a multimeter (example case)._

**Results (theory vs. measured)**

| $S_1S_2S_3$ | Theory $V_o$ ($\mathrm{V}$) | Measured $V_o$ ($\mathrm{V}$) | Error ($\mathrm{V}$) | Evidence |
|---|---:|---:|---:|---|
| $000$ | -0.000 | 0.000 | +0.000 | <img src="images/report/real-lab/photo_13_2026-05-15_22-58-20.jpg" width="140" /> |
| $001$ | -1.250 | -1.242 | +0.008 | <img src="images/report/real-lab/photo_21_2026-05-15_22-58-20.jpg" width="140" /> |
| $010$ | -2.500 | -2.510 | -0.010 | <img src="images/report/real-lab/photo_17_2026-05-15_22-58-20.jpg" width="140" /> |
| $011$ | -3.750 | -3.776 | -0.026 | <img src="images/report/real-lab/photo_15_2026-05-15_22-58-20.jpg" width="140" /> |
| $100$ | -5.000 | -5.029 | -0.029 | <img src="images/report/real-lab/photo_8_2026-05-15_22-58-20.jpg" width="140" /> |
| $101$ | -6.250 |  |  | _We forgot to take the image_ |
| $110$ | -7.500 | -7.530 | -0.030 | <img src="images/report/real-lab/photo_16_2026-05-15_22-58-20.jpg" width="140" /> |
| $111$ | -8.750 |  |  | _We forgot to take the image_ |

Notes:
- The provided photo set does not include multimeter readings for the $101$ and $111$ input cases, so those experimental cells are left blank.
- For the captured points, the mean absolute error is about $0.017\,\mathrm{V}$ and the max absolute error is about $0.030\,\mathrm{V}$.

| Excerise 2 |
| --- |
| Build up and analyze the working principle of a **4-bit R-2R ladder DAC** (Figure 3), measure the output voltage for each input combination $S_1S_2S_3S_4 = 0000 \sim 1111$, and compare with theory. |

![](images/handout/fig2.png)

Figure 3. Circuit diagram of a 4-bit R-2R ladder DAC.

**Theory**

From the handout (Figure 3): $R_F = R = 10\,\mathrm{k}\Omega$ and $V_{ref} = 5\,\mathrm{V}$.

$$
V_o = -\frac{R_F}{R}\cdot\frac{V_1 + 2V_2 + 4V_3 + 8V_4}{2^4}
$$

With $R_F = R$ and each $V_i \in \{0, V_{ref}\}$, this becomes:

$$
V_o = -\frac{V_{ref}\,D}{16}
$$
where $D$ is the 4-bit input value $(0..15)$.

So the ideal step is $\Delta V_o = \frac{V_{ref}}{16} = 0.3125\,\mathrm{V}$, and full-scale ($1111$) is $V_o = -4.6875\,\mathrm{V}$.

**Setup evidence**

No Exercise 2 breadboard photo was provided. The results below are taken from the multimeter reading photos only.

**Results (theory vs. measured)**

| $S_1S_2S_3S_4$ | Theory $V_o$ ($\mathrm{V}$) | Measured $V_o$ ($\mathrm{V}$) | Error ($\mathrm{V}$) | Evidence |
|---|---:|---:|---:|---|
| $0000$ | -0.000 | 0.000 | +0.000 | <img src="images/report/real-lab/photo_13_2026-05-15_22-58-20.jpg" width="140" /> |
| $0001$ | -0.312 | -0.315 | -0.003 | <img src="images/report/real-lab/photo_24_2026-05-15_22-58-20.jpg" width="140" /> |
| $0010$ | -0.625 | -0.629 | -0.004 | <img src="images/report/real-lab/photo_10_2026-05-15_22-58-20.jpg" width="140" /> |
| $0011$ | -0.938 | -0.946 | -0.008 | <img src="images/report/real-lab/photo_11_2026-05-15_22-58-20.jpg" width="140" /> |
| $0100$ | -1.250 | -1.242 | +0.008 | <img src="images/report/real-lab/photo_21_2026-05-15_22-58-20.jpg" width="140" /> |
| $0101$ | -1.562 | -1.589 | -0.026 | <img src="images/report/real-lab/photo_9_2026-05-15_22-58-20.jpg" width="140" /> |
| $0110$ | -1.875 | -1.898 | -0.023 | <img src="images/report/real-lab/photo_22_2026-05-15_22-58-20.jpg" width="140" /> |
| $0111$ | -2.188 | -2.211 | -0.023 | <img src="images/report/real-lab/photo_14_2026-05-15_22-58-20.jpg" width="140" /> |
| $1000$ | -2.500 | -2.510 | -0.010 | <img src="images/report/real-lab/photo_17_2026-05-15_22-58-20.jpg" width="140" /> |
| $1001$ | -2.812 | -2.849 | -0.037 | <img src="images/report/real-lab/photo_20_2026-05-15_22-58-20.jpg" width="140" /> |
| $1010$ | -3.125 | -3.164 | -0.039 | <img src="images/report/real-lab/photo_25_2026-05-15_22-58-20.jpg" width="140" /> |
| $1011$ | -3.438 | -3.475 | -0.038 | <img src="images/report/real-lab/photo_19_2026-05-15_22-58-20.jpg" width="140" /> |
| $1100$ | -3.750 | -3.762 | -0.012 | <img src="images/report/real-lab/photo_12_2026-05-15_22-58-20.jpg" width="140" /> |
| $1101$ | -4.062 |  |  | _We forgot to take the image_ |
| $1110$ | -4.375 | -4.388 | -0.013 | <img src="images/report/real-lab/photo_7_2026-05-15_22-58-20.jpg" width="140" /> |
| $1111$ | -4.688 | -4.702 | -0.014 | <img src="images/report/real-lab/photo_6_2026-05-15_22-58-20.jpg" width="140" /> |

Notes:
- The provided photo set does not include the multimeter reading for $1101$ (ideal $-4.062\,\mathrm{V}$), so that experimental cell is left blank.
- For the captured points, the mean absolute error is about $0.017\,\mathrm{V}$ and the max absolute error is about $0.039\,\mathrm{V}$.

## Conclusion

Both DAC implementations show output levels that track the theoretical values closely.
The small deviations (on the order of a few tens of millivolts) are consistent with resistor tolerances, wiring/contact resistance on the breadboard, and the non-ideal behavior of the LM741 (input offset, bias currents, finite gain), as well as $V_{ref}$ not being exactly $5.000\,\mathrm{V}$ during measurement.
