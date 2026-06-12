

{113}------------------------------------------------

# Chương 5

# Cơ sở lý thuyết mạch số

| 5.1. | Dẫn nhập                                |  |  |  |  |  |  |  |
|------|-----------------------------------------|--|--|--|--|--|--|--|
| 5.2. | Hệ đếm                                  |  |  |  |  |  |  |  |
| 5.3. | Phép toán số học với số nhị phân có dấu |  |  |  |  |  |  |  |
| 5.4. | Các cổng logic cơ bản                   |  |  |  |  |  |  |  |
| 5.5. | Tổng kết Chương 5                       |  |  |  |  |  |  |  |
| 5.6. | Bài tập                                 |  |  |  |  |  |  |  |
|      | Đáp số bài tập Chương 5                 |  |  |  |  |  |  |  |

# 5.1. Dẫn nhập

Trong thế giới máy tính và hệ thống nhúng, mọi thông tin – từ dữ liệu văn bản, hình ảnh đến lệnh điều khiển – đều được xử lý dưới dạng các tín hiệu nhị phân. Chương 5 giới thiệu những kiến thức nền tảng về mạch số, bao gồm các hệ đếm, phép toán số học nhị phân có dấu, và các cổng logic cơ bản. Đây là những khối kiến thức cốt lõi giúp sinh viên ngành khoa học và kỹ thuật máy tính hiểu được cách dữ liệu được biểu diễn, tính toán và xử lý bên trong bộ vi xử lý, vi điều khiển và các mạch tích hợp số. Từ đó, chương này làm tiền đề để học các môn sâu hơn như thiết kế hệ thống số, cấu trúc máy tính, hoặc lập trình hệ thống nhúng.

# 5.2. Hệ đếm

#### 5.2.1. Khái niệm

- Các hệ thống số thường xử lý dữ liệu và thực hiện các phép toán trong phần lớn các thiết bị đo, điều khiển và truyền thông.
- Các hệ thống số thường chỉ có thể nhận các giá trị rời rạc, do đó cần chuyển đổi thông tin thực sang tín hiệu số.
- Một giá trị có thể được biểu diễn theo hệ đếm cơ số bất kỳ.

{114}------------------------------------------------

5.2. Hệ đếm 115

• Hệ đếm là một tập hợp các ký hiệu và quy tắc để biểu diễn và xác định các giá trị.

- Mỗi hệ đếm sử dụng một số ký hiệu hữu hạn (ký tự, chữ số).
- Tổng số ký số của mỗi hệ đếm được gọi là cơ số (base, radix), ký hiệu là r.
- Sử dụng các chữ số từ 0 đến r-1 để biểu diễn giá trị.
- Một số N trong hệ cơ số r được biểu diễn dưới dạng: an−1..a0..a−1..a−m.
- Tổng quát, N có thể viết dưới dạng tổng các tích của chữ số với trọng số của nó: N = an−<sup>1</sup> × r <sup>n</sup>−<sup>1</sup> + ... + a<sup>0</sup> × r <sup>0</sup> + a−<sup>1</sup> × r <sup>−</sup><sup>1</sup> + ... + a−<sup>m</sup> × r <sup>−</sup>m.
- Trọng số phần nguyên: r 0 , r 1 , r 2 ..
- Trọng số phần phân số: r −1 , r −2 , r −3 ..

## 5.2.2. Các hệ đếm phổ biến trong tin học

- Hệ thập phân (Decimal System):
  - Sử dụng 10 chữ số từ 0 đến 9.
  - Đối với giá trị lớn hơn 9, sử dụng từ 2 ký số trở lên, vị trí của chữ số biểu diễn độ lớn (trọng số).
  - Ký hiệu: 1234.56710. (Ví dụ: Số 3 có trọng số 1, Số 2 có trọng số 10).
- Hệ nhị phân (Binary System):
  - Sử dụng 2 chữ số: 0, 1 để biểu diễn giá trị.
  - Ký hiệu: 0011.01112.
  - Ưu điểm:
    - ∗ Sử dụng được các phép toán logic.
    - ∗ Tất cả các loại dữ liệu được biểu diễn dưới dạng 0, 1.
    - ∗ Các mạch điện sử dụng cho các phép toán 0, 1 được đơn giản hóa.
  - MSB (Most Significant Bit): Bit có trọng số lớn nhất.
  - LSB (Least Significant Bit): Bit có trọng số nhỏ nhất.
- Hệ đếm bát phân/hệ cơ số 8 (Octal System):
  - Sử dụng 8 chữ số: 0 đến 7.

{115}------------------------------------------------

- Ký hiệu: 1238.
- Thường dùng để viết gọn số nhị phân.
- Hệ mười sáu (Hexadecimal System):
  - Sử dụng 16 ký hiệu: 0 đến 9 và A, B, C, D, E, F.
  - Ký hiệu: 2ABE16.
  - Được sử dụng để biểu diễn các số lớn.

## 5.2.3. Chuyển đổi giữa các hệ cơ số

- a. Chuyển sang hệ cơ số 10:
- Phân tách phần nguyên và phân số.
- Biểu diễn phần nguyên dưới dạng: r 0 , r 1 , r 2 , r 3 ...
- Biểu diễn phân số dưới dạng: r −1 , r −2 , r −3 ...

Ví dụ: nhị phân → thập phân

$$(1101.0101)_2 = (13.3125)_{10}$$

$$(1101) = 1 \times 2^3 + 1 \times 2^2 + 0 \times 2^1 + 1 \times 2^0 = 13$$

$$(0101) = 0 \times 2^{-1} + 1 \times 2^{-2} + 0 \times 2^{-3} + 1 \times 2^{-4} = 0.3125$$

Ví dụ: bát phân → thập phân

$$(135.21)_8 = (93.265625)_{10}$$

$$(135) = 1 \times 8^2 + 3 \times 8^1 + 5 \times 8^0 = 93$$

$$(21) = 2 \times 8^{-1} + 1 \times 8^{-2} = 0.265625$$

Ví dụ: thập lục phân → thập phân

$$(1BF.A1)_{16} = (447.62890625)_{10}$$
  
 $(1BF) = 1 \times 16^2 + 11 \times 16^1 + 15 \times 16^0 = 447$   
 $(A1) = 10 \times 16^{-1} + 1 \times 16^{-2} = 0.62890625$ 

## b. Chuyển từ hệ cơ số 10 sang hệ cơ số r:

{116}------------------------------------------------

5.2. Hệ đếm 117

• Phần nguyên: Chia phần nguyên cho r cho đến khi kết quả phép chia bằng 0. Phần chuyển đổi là tập hợp phần dư viết theo chiều ngược lại.

• Phần phân số: Nhân phần phân số với r và lấy phần nguyên của kết quả. Lặp lại cho đến khi phần phân số bằng 0 hoặc đạt số lượng bit mong muốn.

Ví dụ: (12.3125)<sup>10</sup> = (1100.0101)<sup>10</sup>

Hình 5.1 minh họa thủ tục chuyển đổi phần nguyên và phần phân số của số (12.3125)<sup>10</sup> sang số nhị phân tương ứng.

![](_page_116_Figure_5.jpeg)

Hình 5.1: Chuyển đổi số thập phân sang số nhị phân.

Thủ tục có thể áp dụng để chuyển một số thập phân sang số bát phân và thập lục phân tương ứng. Ví dụ: (23.75)<sup>10</sup> = (27.6)<sup>8</sup> = (17.C)16.

#### c. Chuyển đổi giữa hệ cơ số 2 và 8:

• Bằng cách chuyển các số tương đương trong hệ cơ số 8 sang hệ cơ số 2 và ngược lại.

Ví dụ: bát phân → nhị phân

$$375.2_8 = 011111101.010_2$$
$$= 11111101.01_2$$

{117}------------------------------------------------

Ví dụ: nhị phân → bát phân

$$1100110001.0111_2 = 001100110001.011100_2$$
$$= 1461.34_8$$

## d. Chuyển đổi giữa hệ cơ số 8 và 16:

• Bằng cách chuyển sang hệ cơ số 2 hoặc 10 tương đương.

Ví dụ: bát phân → thập lục phân

$$375.2_8 = FD.4_{16}$$

Ví dụ: thập lục phân → bát phân

$$3BF.1A_{16} = 1677.064_8$$

### 5.2.4. Mã BCD (Binary Coded Decimal)

- Mã BCD biểu diễn các chữ số trong hệ cơ số 10 bằng số nhị phân.
- Bao gồm 10 tổ hợp 4 bit trong hệ cơ số 2 tương ứng với 10 chữ số thập phân.

| Chữ số thập phân | Mã BCD |      |
|------------------|--------|------|
| 0                | 0000   |      |
| 1                |        | 0001 |
| 2                |        | 0010 |
| 3                |        | 0011 |
| 4                |        | 0100 |
| 5                |        | 0101 |
| 6                |        | 0110 |
| 7                | 0111   |      |
| 8                | 1000   |      |
| 9                | 1001   |      |

- Có 6 tổ hợp nhị phân không sử dụng (1010, 1011, 1100, 1101, 1110, 1111).
- Thường được sử dụng trong các ứng dụng như đồng hồ điện tử, nhiệt kế điện tử, và các thiết bị có đèn LED 7 thanh.

#### 5.2.5. Phương pháp biểu diễn số âm

• Phương pháp dấu lượng (Sign-Magnitude):

{118}------------------------------------------------

5.2. Hệ đếm 119

- Sử dụng 1 bit ngoài cùng để biểu diễn dấu, và (n-1) bit còn lại để biểu diễn độ lớn/giá trị của số.
- Dải biểu diễn: −(2(n−1) − 1) đến +(2(n−1) − 1), bao gồm (+0) và (-0).
- Ưu điểm: Dễ dàng nhận biết số âm/dương.
- Nhược điểm: Có hai cách biểu diễn cho số 0 (+0 và -0), phép cộng nhị phân không hiệu quả.

Ví dụ sử dụng 8 bit để biểu diễn:

- (+9) → (00001001)<sup>2</sup>
- (-9) → (10001001)<sup>2</sup>

## • Phương pháp bù 1 (1's Complement):

- Số bù 1 của một số nhị phân tìm được bằng cách thay đổi 1 thành 0 và 0 thành 1.
- Dải biểu diễn: −(2(n−1) − 1) đến +(2(n−1) − 1), bao gồm (+0) và (-0).
- Ưu điểm: Dễ dàng nhận biết số âm/dương.
- Nhược điểm: Vẫn có hai cách biểu diễn cho số 0, phép cộng nhị phân không hiệu quả nếu phát sinh bit nhớ (phải cộng tiếp bit nhớ vào kết quả).

Ví dụ sử dụng 8 bit để biểu diễn:

- (+9) → (00001001)<sup>2</sup>
- (-9) → (11110110)<sup>2</sup>

#### • Phương pháp bù 2 (2's Complement):

- Số bù 2 của một số nhị phân tìm được bằng cách cộng 1 vào bit LSB của số bù 1.
- Dải biểu diễn: −(2(n−1)) đến +(2(n−1) − 1).
- Ưu điểm: Có một cách biểu diễn duy nhất cho số 0, có thể bỏ qua bit nhớ nếu phát sinh khi thực hiện phép cộng số bù 2.
- Trong máy tính hiện nay sử dụng phương pháp biểu diễn số âm bằng số bù 2.
- Để thực hiện phép trừ: Chuyển thành phép cộng số bù 2 của số trừ và loại bỏ bit nhớ cuối cùng nếu có.

{119}------------------------------------------------

Ví dụ sử dụng 8 bit để biểu diễn:

$$(+9) \rightarrow (00001001)_2$$

$$(-9) \rightarrow (11110110)_2 \rightarrow (11110111)_2$$

Lưu ý: Bit bên trái nhất (MSB) của một số được sử dụng để biểu diễn dấu: 0 cho số dương, 1 cho số âm.

## 5.2.6. Dấu chấm động (Floating Point)

- Được sử dụng để biểu diễn các số rất lớn và rất nhỏ.
- Biểu thị dưới dạng: N = M × b E.
  - M: giá trị phần định trị (mantissa).
  - b: cơ số (base).
  - E: số mũ (exponent).
- Chuẩn ANSI/IEEE 754-1985 định nghĩa 3 dạng biểu diễn dấu chấm động:
  - Độ chính xác đơn (Single precision): 32 bit.
  - Độ chính xác kép (Double precision): 64 bit.
  - Độ chính xác mở rộng (Extended precision): 80 bit.
- Định dạng cho độ chính xác đơn bao gồm: bit dấu (S), phần mũ (E), phần định trị (F).

Ví dụ: Tìm giá trị (cơ số 10) của số biểu diễn ở dạng độ chính xác đơn dưới đây.

1 10010001 10001110001000000000000

Bit dấu = 1 
$$\rightarrow$$
 số âm

Phần mũ = 
$$10010001 = 145$$

Giá trị = 
$$(-1)^1 \times (1.10001110001)(2^{145-127}) = (-1) \times (1.10001110001)(2^{18})$$

$$= -(1100011100010000000_2) = -(2^{18} + 2^{17} + 2^{13} + 2^{12} + 2^{11} + 2^7)$$

= −407680

# 5.3. Phép toán số học với số nhị phân có dấu

#### 5.3.1. Phép cộng

Quy luật cơ bản:

{120}------------------------------------------------

- 0 + 0 = 0
- 0 + 1 = 1
- 1 + 0 = 1
- 1 + 1 = 0 (nhớ 1)
- 1 + 1 + 1 = 1 (nhớ 1)

Các trường hợp có thể xảy ra: Cả hai số đều dương, số lớn hơn là số dương, số lớn hơn là số âm, cả hai số đều âm.

Tràn số (Overflow): Có thể xảy ra khi cộng hai số cùng dương hoặc hai số cùng âm. Khi bit dấu của kết quả khác với bit dấu của các số trong phép cộng, khi đó đã xảy ra tràn số, kết quả bị sai.

## 5.3.2. Phép trừ

Quy luật cơ bản:

- 0 0 = 0
- 1 0 = 1
- 1 1 = 0
- 10 1 = 1

Trừ là một trường hợp cơ bản của phép cộng: Có thể thực hiện phép trừ bằng cách thực hiện phép cộng với số bù 2 của số trừ, và loại bỏ bit nhớ cuối cùng nếu có.

## 5.3.3. Phép nhân

Quy luật cơ bản:

- 0 × 0 = 0
- 0 × 1 = 0
- 1 × 0 = 0
- 1 × 1 = 1

Có thể thực hiện phép nhân thông qua phép cộng: Phép cộng và dịch bit trái/phải.

{121}------------------------------------------------

#### 5.3.4. Phép chia

Có thể thực hiện phép chia bằng máy tính thông qua: Thuật toán trừ và dịch bit phải hoặc thuật toán trừ và dịch bit trái.

## 5.4. Các cổng logic cơ bản

Hình 5.2 trình bày ký hiệu thông dụng của một số cổng logic.

![](_page_121_Picture_6.jpeg)

Hình 5.2: Ký hiệu thông dụng của một số cổng logic.

# Cổng NOT (ĐẢO):

- Có 1 đầu vào và 1 đầu ra.
- Thực hiện phép toán đảo ngược hoặc bù, thay đổi một mức logic thành mức ngược lại (từ 0 thành 1 hoặc từ 1 thành 0).
- Bảng thật: Vào THẤP -> Ra CAO; Vào CAO -> Ra THẤP.
- Ứng dụng: Tạo mạch bù 1 cho một chuỗi bit.

# Cổng AND (VÀ):

- Có hai hay nhiều đầu vào và một đầu ra.
- Thực hiện phép nhân logic.
- Đầu ra chỉ ở mức logic 1 khi và chỉ khi tất cả các đầu vào đều ở mức logic 1.

# Cổng OR (HOẶC):

• Có hai hay nhiều đầu vào và một đầu ra.

{122}------------------------------------------------

- Thực hiện phép cộng logic.
- Đầu ra chỉ ở mức logic 0 khi và chỉ khi tất cả các đầu vào đều ở mức logic 0.
- Ứng dụng: Xây dựng hệ thống phát hiện và cảnh báo xâm nhập (chỉ cần 1 cửa mở, hệ thống sẽ báo động).

## Cổng NAND (VÀ ĐẢO):

- Có hai hay nhiều đầu vào và một đầu ra.
- Thực hiện phép nhân logic đảo.
- Đầu ra chỉ ở mức logic 0 khi và chỉ khi tất cả các đầu vào đều ở mức logic 1.
- Ứng dụng: Kiểm tra bình chứa (đèn sáng khi cả 2 bình đầy).

## Cổng NOR (HOẶC ĐẢO):

- Có hai hay nhiều đầu vào và một đầu ra.
- Thực hiện phép cộng logic đảo.
- Đầu ra ở mức logic 0 khi một trong các đầu vào ở mức logic 1.

## Cổng XOR:

- Có hai đầu vào và một đầu ra.
- Thực hiện phép cộng module 2.
- Đầu ra ở mức logic 1 khi và chỉ khi 2 đầu vào ở mức logic khác nhau.

## Cổng XNOR:

- Có hai đầu vào và một đầu ra.
- Thực hiện phép cộng module 2 đảo.
- Đầu ra ở mức logic 0 khi và chỉ khi 2 đầu vào ở mức logic khác nhau.

## Thực hiện các cổng logic dùng Diode và Transistor:

• Trên thực tế, các cổng logic được thực hiện từ các linh kiện điện tử cơ bản như diode và transistor.

{123}------------------------------------------------

• Tùy vào cách cấu hình mạch mà sẽ có các họ logic khác nhau như TTL, RTL, DTL, v.v..

## Các mạch tích hợp số (Integrated Circuits - ICs):

- Các phần tử logic khi kết hợp với nhau thường ở dạng các mạch tích hợp hay còn gọi là IC (Integrated Circuit), chip, vi mạch, bo.
- Ưu điểm: Mật độ linh kiện cao, giảm thể tích, trọng lượng và kích thước mạch.
- Nhược điểm: Hỏng một linh kiện thì hỏng cả mạch.
- Có 2 loại IC: Tương tự và Số.

## Phân loại mạch tích hợp số:

- Theo mật độ linh kiện (số lượng cổng):
  - Một cổng có khoảng 2-10 transistor. (Ví dụ: cổng NAND 2 đầu vào cấu tạo từ 4 transistor).
  - SSI (Small Scale Integration): < 10 cổng/chip.
  - MSI (Medium Scale Integration): 10 100 cổng/chip.
  - LSI (Large Scale Integration): 100 1000 cổng/chip.
  - VLSI (Very Large Scale Integration): 10<sup>3</sup> - 10<sup>6</sup> cổng/chip.
  - ULSI (Ultra Large Scale Integration): > 10<sup>6</sup> cổng/chip.
- Theo bản chất linh kiện được sử dụng:
  - IC sử dụng Transistor lưỡng cực (BJT): RTL, DTL, TTL, ECL.
  - IC sử dụng Transistor trường FET (Field Effect Transistor): MOS, CMOS.
- Đặc tính điện của mạch tích hợp số:
  - Dải điện áp quy định mức logic: Ví dụ với chuẩn TTL: mức logic 0 là 0-0.8V, mức logic 1 là 2.5-5V (đầu vào); đầu ra là 0-0.5V (mức 0) và 3.5-5V (mức 1).
- Công suất tiêu thụ ở chế độ động:
  - Là công suất tổn hao trên các phần tử trong vi mạch, cần càng nhỏ càng tốt.

{124}------------------------------------------------

- Phụ thuộc vào tần số làm việc và công nghệ chế tạo.
- Công nghệ CMOS có công suất tiêu thụ thấp nhất.
- Đặc tính cơ của mạch tích hợp số:
  - Có 2 loại thông dụng: Vỏ tròn kim loại (<10 chân) và Vỏ dẹt gốm/chất dẻo.
  - Các loại vỏ dẹt: SIP (Single Inline Package), DIP (Dual Inline Package), PGA (Pin Grid Array).

.

- Đặc tính nhiệt của mạch tích hợp số:
  - IC dùng trong công nghiệp: 0 ◦ - 70◦ .
  - IC dùng trong quân sự: −55◦ - 125◦
- Một số mạch tích hợp số của các cổng logic cơ bản:

– AND: 74LS08

– OR: 74LS32

– NOT: 74LS04/05

– NAND: 74LS00

– NOR: 74LS02

– XOR: 74LS136

– XNOR: 74LS266

# 5.5. Tổng kết Chương 5

Chương 5 giới thiệu nền tảng của mạch số, giúp sinh viên chuyển từ tư duy điện tử tương tự sang điện tử số.

- Hệ đếm: trình bày các hệ cơ số (nhị phân, thập phân, bát phân, thập lục phân) và cách chuyển đổi giữa các hệ số. Đây là kiến thức cơ bản để biểu diễn và xử lý dữ liệu trong máy tính.
- Mã hóa số liệu: gồm mã BCD (Binary Coded Decimal), mã ASCII và các chuẩn biểu diễn thông tin. Đồng thời giới thiệu phương pháp biểu diễn số âm (bù 1, bù 2) và số chấm động (floating point).
- Phép toán số học: gồm cộng, trừ, nhân, chia trong hệ nhị phân. Đây là cơ sở để hiểu cách CPU và ALU thực hiện các phép tính.

{125}------------------------------------------------

• Cổng logic cơ bản: AND, OR, NOT, NAND, NOR, XOR, XNOR – là khối xây dựng nền tảng của mọi mạch số.

Sinh viên cần lưu ý:

- Thành thạo chuyển đổi cơ số và các phép toán nhị phân vì đây là kỹ năng bắt buộc trong xử lý dữ liệu số.
- Hiểu rõ sự khác biệt giữa biểu diễn bù 1, bù 2 và số chấm động, từ đó liên hệ đến cách máy tính thực hiện tính toán.
- Nắm chắc bảng chân trị và ứng dụng cơ bản của các cổng logic, vì chúng là "viên gạch" để xây dựng các mạch tổ hợp và tuần tự sau này.
- Ghi nhớ rằng mọi hệ thống tính toán từ mạch cộng cơ bản đến CPU hiện đại – đều dựa trên các nguyên lý đã học ở chương này.

Sinh viên nên đọc thêm các tài liệu tham khảo sau:

- Digital Electronics: Principles, Devices, and Applications, Anil Kumar Maini (2007 John Wiley & Sons)
- Fundamentals of Logic Design, Seventh Edition, Charles H. Roth, Jr. and Larry L. Kinney
- Digital Fundamentals, Thomas L. Floyd, Eleventh Edition, Pearson Education Limited (2015)

#### 5.6. Bài tập

Bài tập 5.1. Chuyển đổi các số nhị phân sau sang số thập phân: a) 110011.11

- b) 101010.01
- c) 1000001.111
- d) 1111000.101
- e) 1011100.10101
- f) 1110001.1010
- g) 1011010.1010
- h) 1111111.11111

{126}------------------------------------------------

5.6. Bài tập 127

Bài tập 5.2. Thực hiện các phép tính sau đối với số nhị phân: a) 10 + 10

- b) 100 11
- c) 100 + 11
- d) 1111 11
- e) 1110 × 1110
- f) 1111 × 1100
- g) 1010 ÷ 10
- h) 1111 ÷ 101

Bài tập 5.3. Tìm giá trị thập phân của các số âm biểu diễn dưới dạng sau.

Phương pháp dấu lượng:

- a) 10011001 b) 01110100

Phương pháp bù 1:

- c) 01110100 d) 10111111

Phương pháp bù 2:

- e) 01110100 f) 10111111

Bài tập 5.4. Tìm giá trị thập phân của các số biểu diễn dưới dạng dấu chấm động độ chính xác đơn:

- a) 1 10000001 01001001110001000000000
- b) 0 11001100 10000111110010000000000

Bài tập 5.5. Chuyển các số BCD sau sang số thập phân tương ứng:

- a) 10000000
- b) 001000110111
- c) 001101000110
- d) 0001011010000011

{127}------------------------------------------------

# Đáp số bài tập Chương 5

Ghi chú: Các bài tập trong chương này có mục đích giúp sinh viên ôn tập lại các kiến thức cơ bản về các hệ đếm, cách biểu diễn số âm, số thực trong hệ thống máy tính, các phép toán với số nhị phân, ... Sinh viên có thể dễ dàng sử dụng các công cụ/phần mềm hỗ trợ để kiểm chứng lại đáp án của mình.

![](_page_127_Picture_4.jpeg)