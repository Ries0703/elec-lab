# Lab 10 ELI5 + Oral Prep

Tai lieu nay danh cho nguoi chua hoc sau ve electronic va chua quen lap mach.

Muc tieu:
- Hieu y tuong cua XOR va full adder theo kieu rat de hieu
- Biet breadboard la gi va lap tu dau nhu the nao
- Co "schematic bang chu" de lap theo, khong phai tu tuong tuong mo ho
- Co bo cau hoi mieng de tra loi thay co trong phong lab

Nguon:
- `lab10/lab10-handout.md`
- `lab10/IT3421_IT3420_IT3420E_LectureNote_v1.2_27_10_2025.md`

## 0. Neu ban dang bi "ngop"

Neu doc cong thuc ma thay kho, hay nho 3 cau nay:

1. `0` nghia la muc dien ap thap, tam hieu la `tat`.
2. `1` nghia la muc dien ap cao, tam hieu la `bat`.
3. Cong logic la "cai hop ra quyet dinh" xem dau ra la `0` hay `1`.

Ban khong can tro thanh dan chuyen electronic trong 1 dem. Ban chi can hieu:
- moi day noi la de dua mot tin hieu `0` hoac `1` di cho khac
- moi cong logic nhan tin hieu vao, roi cho ra ket qua
- full adder chi la mot mach cong 1 bit

## 1. ELI5: Mach so dang lam gi?

Hay tuong tuong:
- `5V` la "co dien", gan voi logic `1`
- `0V` hay `GND` la "khong dien", gan voi logic `0`

Moi cong logic la mot "cai may tra loi":
- `AND`: "Ca hai cung bat thi toi moi bat"
- `OR`: "Chi can mot cai bat thi toi bat"
- `NOT`: "Ban dua vao bat thi toi cho ra tat, dua vao tat thi toi cho ra bat"
- `XOR`: "Hai cai khac nhau thi toi bat, giong nhau thi toi tat"

### Vi du doi thuong

- `AND`: Muon mo cua thi can "co the + co khoa". Thieu 1 trong 2 la khong mo.
- `OR`: Chuong bao dong. Chi can 1 cua mo la bao dong.
- `XOR`: Den cau thang hai cong tac. Neu 2 cong tac khac trang thai nhau thi den sang.

## 2. ELI5: XOR la gi?

Bang chan tri XOR:

| A | B | Y |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

Noi bang loi thuong:
- Hai input giong nhau -> output = 0
- Hai input khac nhau -> output = 1

Cong thuc:

`Y = A'B + AB'`

Doc kieu nguoi moi:
- `A'B` nghia la: A phai la 0, B phai la 1
- `AB'` nghia la: A phai la 1, B phai la 0
- OR 2 truong hop nay lai, ta duoc XOR

## 3. ELI5: Full adder la gi?

Full adder cong 3 bit:
- `A`
- `B`
- `Cin` = bit nho tu hang truoc chuyen sang

Dau ra:
- `S` = bit tong
- `Cout` = bit nho chuyen sang hang sau

Cong thuc:

- `S = A XOR B XOR Cin`
- `Cout = AB + Cin(A XOR B)`

Doc kieu nguoi moi:
- `S` cho biet ket qua o "hang hien tai"
- `Cout` cho biet co bi "nho 1" sang hang ke khong

### Cach nho cuc nhanh

- `S = 1` khi so luong bit `1` trong `A, B, Cin` la so le
- `Cout = 1` khi co it nhat 2 bit bang `1`

### Vi du

- `A=0, B=0, Cin=0` -> tong = 0 -> `S=0, Cout=0`
- `A=1, B=0, Cin=0` -> tong = 1 -> `S=1, Cout=0`
- `A=1, B=1, Cin=0` -> tong = 2 -> nhi phan la `10` -> `S=0, Cout=1`
- `A=1, B=1, Cin=1` -> tong = 3 -> nhi phan la `11` -> `S=1, Cout=1`

## 4. Breadboard la gi? Giai thich tu so 0

Breadboard la tam nhua co nhieu lo cam. Ben trong, mot so lo da duoc noi san voi nhau.

### 4.1. Hai dieu quan trong nhat

- Hai lo nam cung mot "nhom noi san" thi cam day vao 2 lo do cung nhu da noi day voi nhau.
- Cac lo o 2 ben khe giua KHONG tu dong noi voi nhau.

### 4.2. Cach nho don gian

Voi breadboard thong dung:
- Moi hang 5 lo ben trai noi voi nhau
- Moi hang 5 lo ben phai noi voi nhau
- Khe giua de dat IC DIP vao
- Thanh nguon dai o ria breadboard dung cho `+5V` va `GND`

### 4.3. Loi rat hay gap

- Tuong rang 2 ben khe giua da noi san. Thuc te la KHONG.
- Tuong rang thanh nguon tren va duoi luon thong nhau. Nhieu breadboard bi dut o giua, phai tu noi them day.

## 5. IC cam len breadboard nhu the nao?

### 5.1. Chieu dat IC

IC DIP co 14 chan thuong co:
- 1 cai not khuyet hoac dau cham de danh dau huong

Quy tac dem chan:
- Dat IC sao cho not khuyet o phia tren
- `chan 1` o goc tren ben trai
- dem xuong ben trai den `chan 7`
- nhay sang goc duoi ben phai la `chan 8`
- dem nguoc len tren ben phai den `chan 14`

### 5.2. Nguon cho IC 74LS

Voi cac IC trong lab:
- `VCC = chan 14`
- `GND = chan 7`

Phai cap nguon truoc khi mong mach chay.

### 5.3. Dat IC vao breadboard

- Dat IC nam ngang qua khe giua breadboard
- Moi chan roi vao 1 hang rieng
- Khong de 2 chan cua IC cam cung 1 nhom lo

## 6. Input la gi? Tao input nhu the nao?

Input la tin hieu dua vao cong logic. Trong bai nay, input la:
- `A`
- `B`
- co the them `Cin`

Ban can cach de buoc input thanh `0` hoac `1`.

Mot y rat quan trong:
- cung 1 tin hieu, vi du `A`, co the di vao NHIEU cho cung luc
- vi du `A` vua di vao cong NOT, vua di vao cong AND
- dieu do khong sai; do la cach mach hoat dong binh thuong

### 6.1. Cach de nhat cho nguoi moi: dung day jumper

Day la cach de test truoc khi dung nut nhan:

- Muon `A = 0`: noi nut A xuong `GND`
- Muon `A = 1`: noi nut A len `+5V`

Lam tuong tu cho `B` va `Cin`.

Canh bao:
- Tuyet doi khong noi cung luc 1 nut vua vao `+5V` vua vao `GND`

### 6.2. Cach dung nut nhan chuan hon

Moi nut nhan can:
- 1 dau len `+5V`
- 1 dau la nut tin hieu, vi du nut `A`
- 1 dien tro `10k` tu nut `A` xuong `GND`

Y nghia:
- Khong bam -> dien tro keo A xuong `0`
- Bam -> nut noi A len `1`

Noi cach khac:
- dien tro `10k` giu cho input khong bi "lo lung"

### 6.3. Neu la nut nhan 4 chan

Nut nhan 4 chan rat hay gay roi.

Hay nho:
- 2 chan cung 1 ben thuong da noi san
- khi bam, no moi noi 2 ben lai voi nhau

Neu bam ma khong doi logic:
- xoay nut 90 do roi thu lai

## 7. Output la gi? Noi LED nhu the nao?

Output la chan ra cua cong logic, vi du:
- `Y` trong bai XOR
- `S`, `Cout` trong bai full adder

### 7.1. Vai tro cua dien tro 330 ohm

Dien tro `330 ohm` dung de han dong qua LED.

Khong co no:
- LED co the hong
- chan output IC co the bi qua tai

### 7.2. Cach noi LED don gian nhat

Neu phong lab dung `74HC` hoac cho phep test don gian:

- `output -> 330 ohm -> LED -> GND`

Khi output = `1`, LED thuong sang.

### 7.3. Chu y ve 74LS

Voi `74LS` that, kha nang "day dong ra muc 1" khong manh bang kha nang "hut dong ve muc 0".

Nen neu ban noi LED ma thay den sang yeu hoac kho doan:
- dung oscilloscope hoac dong ho de xac minh muc logic
- hoac hoi TA cach mac LED cua bo kit

Dieu quan trong:
- dung vi LED khong sang ma vo ket luan mach sai ngay

## 8. Truoc khi lap bai, hay lam 4 viec nay

1. Noi thanh `+5V` va `GND` len breadboard
2. Dat IC dung chieu qua khe giua
3. Noi `chan 14` cua moi IC len `+5V`
4. Noi `chan 7` cua moi IC xuong `GND`

Neu chua lam xong 4 viec nay thi dung noi den cong thuc vo ich.

## 9. Schematic bang chu: Bai 1 XOR

Ban lap theo cong thuc:

`Y = A'B + AB'`

Nghia la ta can:
- dao `A` thanh `A'`
- dao `B` thanh `B'`
- tao `A'B`
- tao `AB'`
- OR 2 ket qua lai

### 9.0. Hinh dung XOR bang ASCII

```text
A ----+----> NOT ----> A' ----> AND ----\
      |                                 OR ----> Y
      +-----------------------> AND ----/

B ----+-----------------------> AND ----\
      |                                 OR ----> Y
      +----> NOT ----> B' ----> AND ----/
```

Doc hinh nay nhu sau:
- nhanh tren tao `A'B`
- nhanh duoi tao `AB'`
- cong OR o cuoi gop 2 nhanh lai thanh `Y`

### 9.1. IC dung

- `74LS04` de dao
- `74LS08` de AND
- `74LS32` de OR

### 9.2. Dung 1 cong tren moi IC nhu sau

#### Tren 74LS04

- `pin 1` = input A
- `pin 2` = output A'
- `pin 3` = input B
- `pin 4` = output B'

#### Tren 74LS08

Cong AND thu 1:
- `pin 1` nhan `A'`
- `pin 2` nhan `B`
- `pin 3` cho ra `A'B`

Cong AND thu 2:
- `pin 4` nhan `A`
- `pin 5` nhan `B'`
- `pin 6` cho ra `AB'`

#### Tren 74LS32

Cong OR thu 1:
- `pin 1` nhan `A'B`
- `pin 2` nhan `AB'`
- `pin 3` cho ra `Y`

### 9.3. Cach noi day tung buoc

#### Buoc 1: Cap nguon

- `74LS04 pin 14 -> +5V`
- `74LS04 pin 7 -> GND`
- `74LS08 pin 14 -> +5V`
- `74LS08 pin 7 -> GND`
- `74LS32 pin 14 -> +5V`
- `74LS32 pin 7 -> GND`

#### Buoc 2: Tao 2 nut input A va B

Cach de:
- tao 1 nut la `A`
- tao 1 nut la `B`

Neu dung nut nhan:
- 1 ben nut `A` len `+5V`
- nut tin hieu `A` kem dien tro `10k` xuong `GND`
- lam y het nhu vay cho `B`

Neu test nhanh bang day:
- tao 1 diem noi ten `A`
- tao 1 diem noi ten `B`
- can thi noi tam sang `+5V` hoac `GND`

#### Buoc 3: Dua A, B vao mach dao

- `A -> 74LS04 pin 1`
- `B -> 74LS04 pin 3`

Luc nay:
- `74LS04 pin 2` la `A'`
- `74LS04 pin 4` la `B'`

#### Buoc 4: Tao nhanh `A'B`

- `74LS04 pin 2 -> 74LS08 pin 1`
- `B -> 74LS08 pin 2`

Ket qua:
- `74LS08 pin 3 = A'B`

#### Buoc 5: Tao nhanh `AB'`

- `A -> 74LS08 pin 4`
- `74LS04 pin 4 -> 74LS08 pin 5`

Ket qua:
- `74LS08 pin 6 = AB'`

#### Buoc 6: OR 2 nhanh lai

- `74LS08 pin 3 -> 74LS32 pin 1`
- `74LS08 pin 6 -> 74LS32 pin 2`

Ket qua cuoi:
- `74LS32 pin 3 = Y`

#### Buoc 7: Noi output ra de xem

- `74LS32 pin 3 -> LED qua dien tro 330 ohm`
- dong thoi co the kep dau do oscilloscope vao day

### 9.4. Thu mach XOR ra sao

Thu 4 truong hop:

| A | B | Y dung |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

Neu sai:
- kiem tra co noi nham `A'` voi `A` khong
- kiem tra co noi nham `B'` voi `B` khong
- kiem tra co cap nguon cho tat ca IC khong

## 10. Schematic bang chu: Bai 2 Full adder

Day la cach DE NHAT de hieu va lap:

1. Tinh `X = A XOR B`
2. Tinh `S = X XOR Cin`
3. Tinh `C1 = AB`
4. Tinh `C2 = X.Cin`
5. Tinh `Cout = C1 OR C2`

No chinh la:
- 2 XOR
- 2 AND
- 1 OR

### 10.1. Hinh dung full adder bang ASCII

```text
A --------\ 
           XOR ---- X ----\ 
B --------/                XOR ---- S
                          /
Cin ---------------------/

A --------\ 
           AND ---- C1 --\
B --------/               OR ---- Cout
                         /
X --------\             /
           AND ---- C2 -/
Cin ------/
```

Doc hinh nay nhu sau:
- nhom tren tinh `S`
- nhom duoi tinh `Cout`
- `X = A XOR B` duoc dung lai o ca 2 nhom

## 11. Bai 2 cach de nhat: neu co 74LS08 + 74LS32 + 74LS86

Neu phong lab co AND that `74LS08`, day la cach ban nen hieu truoc vi rat ro rang.

### 11.1. IC dung

- `74LS86` cho XOR
- `74LS08` cho AND
- `74LS32` cho OR

### 11.2. Pin dung

#### Tren 74LS86

Cong XOR 1:
- `pin 1` nhan `A`
- `pin 2` nhan `B`
- `pin 3` cho ra `X = A XOR B`

Cong XOR 2:
- `pin 4` nhan `X`
- `pin 5` nhan `Cin`
- `pin 6` cho ra `S`

#### Tren 74LS08

Cong AND 1:
- `pin 1` nhan `A`
- `pin 2` nhan `B`
- `pin 3` cho ra `C1 = AB`

Cong AND 2:
- `pin 4` nhan `X`
- `pin 5` nhan `Cin`
- `pin 6` cho ra `C2 = X.Cin`

#### Tren 74LS32

Cong OR 1:
- `pin 1` nhan `C1`
- `pin 2` nhan `C2`
- `pin 3` cho ra `Cout`

### 11.3. Cach noi day tung buoc

#### Buoc 1: Cap nguon

- `74LS86 pin 14 -> +5V`, `pin 7 -> GND`
- `74LS08 pin 14 -> +5V`, `pin 7 -> GND`
- `74LS32 pin 14 -> +5V`, `pin 7 -> GND`

#### Buoc 2: Tao 3 nut input

Tao 3 nut:
- `A`
- `B`
- `Cin`

Moi nut dung kieu:
- 1 dau len `+5V`
- diem tin hieu xuong `GND` qua `10k`

#### Buoc 3: Tao `X = A XOR B`

- `A -> 74LS86 pin 1`
- `B -> 74LS86 pin 2`
- `74LS86 pin 3 = X`

#### Buoc 4: Tao bit tong `S`

- `74LS86 pin 3 -> 74LS86 pin 4`
- `Cin -> 74LS86 pin 5`
- `74LS86 pin 6 = S`

#### Buoc 5: Tao nhanh carry thu nhat `C1 = AB`

- `A -> 74LS08 pin 1`
- `B -> 74LS08 pin 2`
- `74LS08 pin 3 = C1`

#### Buoc 6: Tao nhanh carry thu hai `C2 = X.Cin`

- `74LS86 pin 3 -> 74LS08 pin 4`
- `Cin -> 74LS08 pin 5`
- `74LS08 pin 6 = C2`

#### Buoc 7: Gop carry

- `74LS08 pin 3 -> 74LS32 pin 1`
- `74LS08 pin 6 -> 74LS32 pin 2`
- `74LS32 pin 3 = Cout`

#### Buoc 8: Noi output ra de xem

- `S` va `Cout` moi cai co the di ra 1 LED rieng qua dien tro `330 ohm`
- va co the kep oscilloscope vao `S` hoac `Cout`

### 11.4. Cach thu full adder

Thu 8 truong hop:

| A | B | Cin | Cout dung | S dung |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 1 |

## 12. Neu THAY BAT BUOC dung 74LS00 thay cho 74LS08

Day la phan de gay roi nhat trong handout, nen doc ky.

`74LS00` la NAND, khong phai AND.

Nhung ta co the bien NAND thanh AND:

1. Tao `N = A NAND B = (AB)'`
2. Sau do noi `N` vao ca 2 dau vao cua 1 cong NAND khac
3. Ket qua la `AB`

Tuc la:

`AB = (A NAND B) NAND (A NAND B)`

### 12.1. Cach lap `C1 = AB` bang 74LS00

Tren `74LS00`:

Cong NAND 1:
- `pin 1` nhan `A`
- `pin 2` nhan `B`
- `pin 3` cho ra `N1 = (AB)'`

Cong NAND 2:
- `pin 4` nhan `N1`
- `pin 5` nhan `N1`
- `pin 6` cho ra `C1 = AB`

### 12.2. Cach lap `C2 = X.Cin` bang 74LS00

Cong NAND 3:
- `pin 9` nhan `X`
- `pin 10` nhan `Cin`
- `pin 8` cho ra `N2 = (X.Cin)'`

Cong NAND 4:
- `pin 12` nhan `N2`
- `pin 13` nhan `N2`
- `pin 11` cho ra `C2 = X.Cin`

### 12.3. Sau do OR nhu cu

Tren `74LS32`:
- `pin 1` nhan `C1`
- `pin 2` nhan `C2`
- `pin 3 = Cout`

### 12.4. Cach hieu ELI5

NAND cho ra "ket qua AND roi lat nguoc".

Neu ban "lat nguoc them lan nua" bang cach NAND voi chinh no, ban quay lai duoc AND that.

## 13. Cach tu nghi schematic khi khong co hinh ve

Day la ky nang quan trong nhat cho ban.

### Buoc 1: Viet cong thuc logic

Vi du XOR:
- `Y = A'B + AB'`

Vi du full adder:
- `X = A XOR B`
- `S = X XOR Cin`
- `C1 = AB`
- `C2 = X.Cin`
- `Cout = C1 + C2`

### Buoc 2: Tach cong thuc thanh tung "khoi nho"

Vi du `A'B + AB'` tach thanh:
- tao `A'`
- tao `B'`
- tao `A'B`
- tao `AB'`
- OR 2 nhanh

### Buoc 3: Moi khoi nho doi thanh 1 cong that

- dao -> NOT
- nhan -> AND
- cong -> OR
- XOR -> cong XOR

### Buoc 4: Noi output cua khoi truoc vao input cua khoi sau

Do la ly do schematic chi la:
- ve hop
- roi noi day giua cac hop

No khong phai "phep mau". No chi la cong thuc bien thanh day noi.

## 14. Checklist cuc thuc dung khi ban bat dau lap

### 14.1. Truoc khi cap nguon

- IC da dat dung chieu chua
- Co chan nao bi cong vao nham lo khong
- Co noi nham `+5V` voi `GND` truc tiep khong

### 14.2. Sau khi cap nguon

- Moi IC da co `pin 14 = +5V` chua
- Moi IC da co `pin 7 = GND` chua
- Thanh nguon co bi dut giua breadboard khong

### 14.3. Truoc khi ket luan mach sai

- input co bi floating khong
- co noi nham output vao output khong
- co noi nham `A` voi `A'` khong
- co noi nham `B` voi `B'` khong
- co chung mass voi oscilloscope/function generator khong

## 15. Ly thuyet can hoc thuoc, ban ELI5

### 15.1. Cac cong logic co ban

- `NOT`: dao nguoc 0 thanh 1, 1 thanh 0
- `AND`: tat ca phai la 1 thi moi ra 1
- `OR`: chi can 1 cai la 1 thi ra 1
- `XOR`: hai cai phai khac nhau thi moi ra 1
- `NAND`: AND roi dao nguoc

### 15.2. Bang chan tri quan trong

| A | B | AND | OR | XOR |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |

### 15.3. Phep cong nhi phan

- `0 + 0 = 0`
- `0 + 1 = 1`
- `1 + 0 = 1`
- `1 + 1 = 10`
- `1 + 1 + 1 = 11`

Ban chi can nho:
- cot ben phai la `S`
- cot ben trai la `carry`

### 15.4. Half adder

- `S = A XOR B`
- `C = AB`

### 15.5. Full adder

- `S = A XOR B XOR Cin`
- `Cout = AB + Cin(A XOR B)`

### 15.6. Cac IC trong bai

- `74LS08`: 4 cong AND
- `74LS32`: 4 cong OR
- `74LS86`: 4 cong XOR
- `74LS04`: 6 cong NOT
- `74LS00`: 4 cong NAND

## 16. Cau hoi mieng co the bi hoi va cach tra loi

### 16.1. Cau hoi nen tang

**1. XOR la gi?**

XOR la cong cho ra `1` khi hai input khac nhau, va cho ra `0` khi hai input giong nhau.

**2. XOR khac OR o diem nao?**

OR chi can 1 input bang `1` la output co the bang `1`. XOR thi truong hop `1,1` lai cho ra `0`.

**3. Vi sao XOR goi la cong modulo 2?**

Vi no giong phep cong nhi phan neu chi lay bit tong, bo bit nho.

**4. Cong thuc cua XOR bang cong co ban la gi?**

`A XOR B = A'B + AB'`

**5. NOT dung de lam gi?**

Dung de dao 1 thanh 0, 0 thanh 1.

**6. AND dung de lam gi?**

Dung de kiem tra xem tat ca dieu kien da cung la `1` chua.

### 16.2. Cau hoi ve adder

**7. Half adder la gi?**

Mach cong 2 bit `A, B`, cho ra bit tong `S` va bit nho `C`.

**8. Full adder la gi?**

Mach cong 3 bit `A, B, Cin`, cho ra `S` va `Cout`.

**9. Tai sao full adder can `Cin`?**

Vi khi cong nhieu bit, hang nay phai nhan bit nho tu hang truoc.

**10. Cong thuc cua full adder la gi?**

- `S = A XOR B XOR Cin`
- `Cout = AB + Cin(A XOR B)`

**11. Khi nao `Cout = 1`?**

Khi co it nhat 2 trong 3 input bang `1`.

**12. Khi nao `S = 1`?**

Khi so luong bit `1` trong `A, B, Cin` la so le.

**13. Full adder duoc ghep tu gi?**

Tu 2 half adder va 1 cong OR.

### 16.3. Cau hoi ve lap mach

**14. Tai sao can dien tro 330 ohm voi LED?**

De han dong, tranh hong LED va tranh qua tai output.

**15. Tai sao can dien tro 10k voi nut nhan?**

De giu input o muc logic xac dinh khi khong bam nut, tranh floating.

**16. Floating input la gi?**

La input khong duoc noi ro rang ve `0` hay `1`, nen co the nhay loan.

**17. Chan nguon cua IC 74LS la chan nao?**

`chan 14 = VCC`, `chan 7 = GND`

**18. Neu mach khong chay thi kiem tra gi dau tien?**

Kiem tra nguon, chieu IC, day noi sai, input floating, va mass chung cua thiet bi do.

**19. Neu khong co XOR chuyen dung thi lam sao?**

Dung cong thuc `A'B + AB'`, tu do lap bang NOT, AND, OR.

**20. Neu khong co AND ma chi co NAND thi lam sao?**

Tao `(AB)'` bang 1 cong NAND, roi NAND lai chinh no de quay ve `AB`.

## 17. Mau tra loi rat ngan khi thay hoi nhanh

- `XOR la gi?` -> Hai input khac nhau thi ra 1.
- `Full adder la gi?` -> Mach cong 3 bit `A, B, Cin`.
- `S la gi?` -> Bit tong.
- `Cout la gi?` -> Bit nho dua sang hang sau.
- `Cong thuc S?` -> `A XOR B XOR Cin`
- `Cong thuc Cout?` -> `AB + Cin(A XOR B)`
- `74LS08 la gi?` -> IC 4 cong AND
- `74LS32 la gi?` -> IC 4 cong OR
- `74LS86 la gi?` -> IC 4 cong XOR
- `74LS04 la gi?` -> IC 6 cong NOT
- `74LS00 la gi?` -> IC 4 cong NAND

## 18. Neu toi la ban, toi se lap theo thu tu nay trong phong lab

### Bai XOR

1. Dat 3 IC len breadboard
2. Noi nguon cho ca 3 IC
3. Tao 2 input A va B bang day jumper truoc
4. Lap phan dao `A'`, `B'`
5. Lap 2 nhanh AND
6. Lap 1 nhanh OR cuoi
7. Thu 4 truong hop input
8. Dung roi moi doi sang nut nhan

### Bai full adder

1. Dat 3 IC len breadboard
2. Noi nguon cho ca 3 IC
3. Tao 3 input A, B, Cin
4. Lap `X = A XOR B`
5. Lap `S = X XOR Cin`
6. Lap `C1 = AB`
7. Lap `C2 = X.Cin`
8. Lap `Cout = C1 OR C2`
9. Thu 8 truong hop

## 19. 3 y cuoi cung can hoc thuoc

1. `XOR cho bit tong`
2. `AND tao carry`
3. `OR gop cac nhanh carry`

Neu ban nho duoc 3 y nay, ban se khong bi lac duong khi thay hoi.
