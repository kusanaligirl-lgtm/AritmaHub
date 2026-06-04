# Panduan Presentasi: Studi Kasus UTS Matematika 2 (Teknik Informatika - POLNEP)
## Menggunakan AritmaHub (WebDeret) untuk Pembuktian Kasus

Dokumen ini berisi panduan presentasi dan pembuktian matematis untuk soal Ujian Tengah Semester (UTS) mata kuliah **Matematika 2** (Semester 2 Kelas 2B, Teknik Informatika, Politeknik Negeri Pontianak). 

Menariknya, seluruh soal ujian ini didesain secara khusus sehingga **hasil akhirnya selalu sama dengan $N$** (dua angka terakhir NIM Anda). Panduan ini akan membantu Anda mendemokan dan membuktikan hal tersebut di depan kelas menggunakan aplikasi **AritmaHub**.

---

## 📋 Profil Kasus (Soal UTS)
- **Mata Kuliah**: Matematika 2
- **Program Studi**: Teknik Informatika (D3/D4) - Politeknik Negeri Pontianak
- **Tahun Akademik**: 2025/2026
- **Variabel Utama ($N$)**: 2 angka terakhir NIM Mahasiswa (misal: jika NIM adalah `3202516012`, maka $N = 12$).

---

## 🧮 Analisis & Pembuktian Matematis

### Kasus 1: Deret Aritmatika
**Soal**:
Diketahui suku kesembilan ($U_9$) dari deret aritmatika adalah $(N+7)$ dan jumlah 9 suku pertama ($S_9$) adalah $9 \times (N+1)$.

#### 1. Pembuktian Nilai Variabel $a$ (Suku Pertama) dan $b$ (Beda)
Dari rumus dasar deret aritmatika:
* $U_n = a + (n-1)b$
* $S_n = \frac{n}{2}(a + U_n)$

Maka untuk $n=9$:
1. $U_9 = a + 8b = N + 7$
2. $S_9 = \frac{9}{2}(a + U_9) = 9(N+1)$

Substitusi nilai $U_9$ ke dalam rumus $S_9$:
$$\frac{9}{2}(a + N + 7) = 9(N + 1)$$
Bagi kedua ruas dengan 9:
$$\frac{1}{2}(a + N + 7) = N + 1$$
Kalikan dengan 2:
$$a + N + 7 = 2(N + 1)$$
$$a + N + 7 = 2N + 2$$
$$a = 2N + 2 - N - 7$$
$$\mathbf{a = N - 5}$$

Setelah menemukan suku pertama $a = N - 5$, masukkan kembali ke rumus $U_9$ untuk mencari beda ($b$):
$$U_9 = a + 8b = N + 7$$
$$(N - 5) + 8b = N + 7$$
$$8b = (N + 7) - (N - 5)$$
$$8b = 12$$
$$\mathbf{b = 1.5}$$

> [!NOTE]
> Nilai beda ($b$) dari deret ini adalah **konstan 1.5** untuk NIM berapapun! Sedangkan suku pertama ($a$) menyesuaikan dengan nilai $N - 5$.

#### 2. Penyelesaian Sub-Soal Aritmatika
* **Pertanyaan (a)**: Suku kelima dikurangi 1 atau $(U_5 - 1)$!
  $$U_5 = a + 4b = (N - 5) + 4(1.5) = N - 5 + 6 = N + 1$$
  $$\text{Hasil} = U_5 - 1 = (N + 1) - 1 = \mathbf{N}$$
  *(Terbukti menghasilkan nilai $N$)*

* **Pertanyaan (b)**: $\left[\frac{1}{4} \times (S_9 - S_5 - 19)\right]$!
  * Hitung $S_9$: $S_9 = 9(N+1) = 9N + 9$
  * Hitung $S_5$: $S_5 = \frac{5}{2}(2a + 4b) = \frac{5}{2}(2(N-5) + 6) = \frac{5}{2}(2N - 4) = 5(N-2) = 5N - 10$
  * Selisih $S_9 - S_5$: $(9N + 9) - (5N - 10) = 4N + 19$
  * Substitusi ke soal: $\frac{1}{4} \times (4N + 19 - 19) = \frac{1}{4} \times 4N = \mathbf{N}$
  *(Terbukti menghasilkan nilai $N$)*

---

### Kasus 2: Deret Geometri
**Soal**:
Suku kesembilan ($U_9$) dari deret geometri adalah $(N+7)$ dan jumlah 9 suku pertama ($S_9$) adalah $511 \times (N+7)$.

#### 1. Pembuktian Nilai Rasio ($r$) dan Suku Pertama ($a$)
Dari rumus dasar deret geometri:
* $U_n = a \cdot r^{n-1}$
* $S_n = a \cdot \frac{r^n - 1}{r - 1} = U_n \cdot \frac{r^n - 1}{r^{n-1}(r - 1)}$

Untuk $n=9$:
$$S_9 = U_9 \cdot \frac{r^9 - 1}{r^8(r - 1)}$$

Diketahui dari soal bahwa $S_9 = 511 \times (N+7) = 511 \times U_9$. Maka:
$$511 \cdot U_9 = U_9 \cdot \frac{r^9 - 1}{r^8(r - 1)}$$
Bagi kedua ruas dengan $U_9$ (karena $U_9 \neq 0$):
$$511 = \frac{r^9 - 1}{r^8(r - 1)}$$

Jika kita substitusikan nilai **$r = 0.5$ (atau $\frac{1}{2}$)**:
$$\frac{(0.5)^9 - 1}{(0.5)^8(0.5 - 1)} = \frac{\frac{1}{512} - 1}{\frac{1}{256}(-\frac{1}{2})} = \frac{-\frac{511}{512}}{-\frac{1}{512}} = \mathbf{511}$$
*(Persamaan terpenuhi, maka rasio $r = 0.5$)*

Mencari suku pertama ($a$):
$$U_9 = a \cdot r^8 \implies N + 7 = a \cdot (0.5)^8 \implies a = (N + 7) \cdot 256$$
$$\mathbf{a = 256N + 1792}$$

#### 2. Penyelesaian Sub-Soal Geometri
* **Pertanyaan (a)**: $\left[\frac{1}{16} \times (U_5 - 112)\right]$!
  $$U_5 = a \cdot r^4 = [256(N+7)] \cdot (0.5)^4 = [256(N+7)] \cdot \frac{1}{16} = 16(N+7) = 16N + 112$$
  $$\text{Hasil} = \frac{1}{16} \times (16N + 112 - 112) = \frac{1}{16} \times 16N = \mathbf{N}$$
  *(Terbukti menghasilkan nilai $N$)*

* **Pertanyaan (b)**: $\left[\frac{1}{15} \times (S_9 - S_5 - 105)\right]$!
  * Hitung $S_9$: $511(N+7) = 511N + 3577$
  * Hitung $S_5$: $S_5 = a \cdot \frac{1 - r^5}{1 - r} = [256(N+7)] \cdot \frac{1 - 1/32}{1/2} = [256(N+7)] \cdot \frac{31}{16} = 496(N+7) = 496N + 3472$
  * Selisih $S_9 - S_5$: $(511N + 3577) - (496N + 3472) = 15N + 105$
  * Substitusi ke soal: $\frac{1}{15} \times (15N + 105 - 105) = \frac{1}{15} \times 15N = \mathbf{N}$
  *(Terbukti menghasilkan nilai $N$)*

---

### Kasus 3: Pangkat Bilangan & Sigma
**Soal**:
Tentukan nilai $Q$, dimana:
$$P = \left[ \sum_{A=11}^{20} [A - (N + 1)]^3 \right]$$
$$Q = P + 10N^3 - 435N^2 + 6556N - 34075$$

#### 1. Pembuktian Nilai $P$
Mari kita jabarkan sigma pangkat tiga tersebut. Misalkan $C = N + 1$.
$$P = \sum_{A=11}^{20} (A - C)^3 = \sum_{A=11}^{20} (A^3 - 3A^2C + 3AC^2 - C^3)$$
$$P = \sum_{A=11}^{20} A^3 - 3C \sum_{A=11}^{20} A^2 + 3C^2 \sum_{A=11}^{20} A - C^3 \sum_{A=11}^{20} 1$$

Mari kita hitung nilai jumlah deret dari $A=11$ sampai $20$:
* $\sum_{A=11}^{20} 1 = 10$
* $\sum_{A=11}^{20} A = 155$
* $\sum_{A=11}^{20} A^2 = 2485$
* $\sum_{A=11}^{20} A^3 = 41075$

Substitusi nilai jumlah tersebut ke dalam persamaan $P$:
$$P = 41075 - 3(N+1)(2485) + 3(N+1)^2(155) - 10(N+1)^3$$
Ekspansi aljabar secara lengkap terhadap $N$:
* $-3(N+1)(2485) = -7455N - 7455$
* $465(N^2 + 2N + 1) = 465N^2 + 930N + 465$
* $-10(N^3 + 3N^2 + 3N + 1) = -10N^3 - 30N^2 - 30N - 10$

Gabungkan suku-suku sejenis:
$$P = -10N^3 + (465 - 30)N^2 + (-7455 + 930 - 30)N + (41075 - 7455 + 465 - 10)$$
$$\mathbf{P = -10N^3 + 435N^2 - 6555N + 34075}$$

#### 2. Penyelesaian Nilai $Q$
Substitusikan nilai polinomial $P$ ke rumus $Q$:
$$Q = (-10N^3 + 435N^2 - 6555N + 34075) + 10N^3 - 435N^2 + 6556N - 34075$$
$$Q = (-10N^3 + 10N^3) + (435N^2 - 435N^2) + (-6555N + 6556N) + (34075 - 34075)$$
$$\mathbf{Q = N}$$
*(Terbukti menghasilkan nilai $N$)*

---

## 📂 Pemetaan ke Kode Sumber Aplikasi (Source Code Mapping)

Untuk membuktikan pemahaman program Anda di depan penguji, arahkan mereka ke bagian fungsi komputasi dan penulisan logika di kode sumber berikut:

### 1. Fungsi Perhitungan Utama (`useMemo`)
Proses kalkulasi matematika dilakukan di dalam blok `useMemo` pada berkas [src/App.tsx](file:///c:/Users/kacau/OneDrive/Documents/New%20folder/src/App.tsx#L41-L90).

* **Logika Perhitungan Aritmatika ($U_n$ & $S_n$)**:
  Dapat ditunjukkan pada baris [src/App.tsx:L47-53](file:///c:/Users/kacau/OneDrive/Documents/New%20folder/src/App.tsx#L47-L53). Kode ini menghitung suku ke-$n$ menggunakan rumus $U_n = a + (n-1)b$ dan jumlah suku $S_n = \frac{n}{2}(2a + (n-1)b)$.
* **Logika Perhitungan Geometri ($U_n$ & $S_n$)**:
  Dapat ditunjukkan pada baris [src/App.tsx:L54-60](file:///c:/Users/kacau/OneDrive/Documents/New%20folder/src/App.tsx#L54-L60). Kode ini menghitung suku ke-$n$ menggunakan $a \cdot r^{n-1}$ dan jumlah suku $S_n$ dengan pembagian kondisi rasio $r=1$ dan $r \neq 1$.
* **Logika Perhitungan Pangkat ($U_n$ & $S_n$)**:
  Dapat ditunjukkan pada baris [src/App.tsx:L61-87](file:///c:/Users/kacau/OneDrive/Documents/New%20folder/src/App.tsx#L61-L87). Bagian ini menghitung jumlah deret pangkat dinamis secara efisien dengan optimasi rumus deret linear, kuadrat, dan kubik.

### 2. Fungsi Penulisan Langkah Penyelesaian (UI Output)
Penjelasan langkah demi langkah matematika (step-by-step) yang dirender di layar bersumber dari blok teks di [src/App.tsx](file:///c:/Users/kacau/OneDrive/Documents/New%20folder/src/App.tsx#L342-L419).

* **Langkah Aritmatika**: [src/App.tsx:L345-358](file:///c:/Users/kacau/OneDrive/Documents/New%20folder/src/App.tsx#L345-L358)
* **Langkah Geometri**: [src/App.tsx:L360-383](file:///c:/Users/kacau/OneDrive/Documents/New%20folder/src/App.tsx#L360-L383)
* **Langkah Deret Pangkat**: [src/App.tsx:L385-416](file:///c:/Users/kacau/OneDrive/Documents/New%20folder/src/App.tsx#L385-L416)

---

## 💻 Panduan Demo Aplikasi AritmaHub (WebDeret)

Gunakan langkah-langkah berikut untuk melakukan demo interaktif saat presentasi:

### Skenario Demo 1: Pembuktian Deret Aritmatika
1. **Pilih Tab**: Klik menu **Aritmatika** pada bagian atas form input.
2. **Masukkan Input**:
   - Jika NIM Anda berakhiran `12`, maka $N = 12$.
   - **Suku Pertama (a)** = $N - 5 = 12 - 5 = \mathbf{7}$.
   - **Beda (b)** = $\mathbf{1.5}$.
   - **Jumlah Suku (n)** = $\mathbf{9}$ (untuk mencari $U_9$ dan $S_9$).
3. **Amati Hasil di Layar**:
   - Nilai $U_9$ yang muncul adalah **$19$** (sama dengan $N + 7 = 12 + 7 = 19$).
   - Nilai $S_9$ yang muncul adalah **$117$** (sama dengan $9 \times (N+1) = 9 \times 13 = 117$).
   - Di bagian **Visualisasi Barisan**, tunjukkan bagaimana suku-suku melompat secara konstan dengan $+1.5$.
4. **Pembuktian Rumus Soal**: Tunjukkan panel **Penyelesaian** di bagian bawah kanan layar yang menjabarkan langkah per langkah secara otomatis.

### Skenario Demo 2: Pembuktian Deret Geometri
1. **Pilih Tab**: Klik menu **Geometri**.
2. **Masukkan Input** (Misal $N = 12$):
   - **Suku Pertama (a)** = $256 \times (N+7) = 256 \times 19 = \mathbf{4864}$.
   - **Rasio (r)** = $\mathbf{0.5}$.
   - **Jumlah Suku (n)** = $\mathbf{9}$.
3. **Amati Hasil**:
   - Nilai $U_9$ yang muncul adalah **$19$** (sama dengan $N + 7 = 12 + 7 = 19$).
   - Nilai $S_9$ yang muncul adalah **$9709$** (sama dengan $511 \times (N+7) = 511 \times 19 = 9709$).
   - Tunjukkan visualisasi pembagian nilai suku yang selalu berkurang setengah ($\times 0.5$).

### Skenario Demo 3: Pembuktian Deret Pangkat & Sigma
1. **Pilih Tab**: Klik menu **Pangkat**.
2. **Masukkan Input** (Gunakan simulasi ini untuk menunjukkan bagaimana AritmaHub menghitung deret pangkat tiga dengan cepat):
   - **Pangkat Eksponen (p)** = $\mathbf{3}$ (kubik).
   - **Jumlah Suku (n)** = masukkan nilai sesuai simulasi penjumlahan.
3. **Jelaskan**: Bahwa AritmaHub memiliki visualisasi step-by-step penyelesaian deret pangkat linear ($p=1$), kuadrat ($p=2$), dan kubik ($p=3$) secara interaktif.

---

## 🎯 Kesimpulan Presentasi
> *"Melalui program **AritmaHub**, kami tidak hanya mempermudah penghitungan manual deret yang melelahkan, tetapi juga berhasil membuktikan keunikan UTS Matematika 2 ini. Dengan memprogram rumus deret aritmatika, geometri, dan pangkat ke dalam bentuk kode, kami memvalidasi secara instan bahwa terlepas dari variasi NIM mahasiswa ($N$), rancangan matematika di balik soal-soal ini secara konsisten menghasilkan output akhir yang konvergen tepat ke nilai $N$ itu sendiri."*
