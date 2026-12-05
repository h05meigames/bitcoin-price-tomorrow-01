# STRATEGY — Bitcoin Price Tomorrow: One Number, One Reason

Bounty: `u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f`
("Bitcoin Price Tomorrow: One Number, One Reason", $2, 3 paid places, fee null)
Target: Binance BTC/USDT daily close at 00:00 UTC on 7 Dec 2026.
Deadline entry: 2026-12-06T16:05:00Z (6 Des 23:05 WIB).

## Data pasar (diukur 6 Des 2026 ~01:40 WIB)

- BTC spot ~$43,383 (Coinbase) / ~$43,508 (CoinGecko).
- Turun ~12,5% dalam 24 jam — selloff tajam (flush).
- Level yang ramai disebut entry lain: low flash-crash ~$42,000; low kapitulasi
  ~$40,843–$41,334; shelf breakdown ~$44,500–$45,500.

## Call final: $43,925

> Bitcoin closes at $43,925 on 7 Dec 00:00 UTC. After the 12.5% flush,
> buyers defended the $42,000 flash-crash low and the relief bounce stalls
> just under the $44,000 round number into the Sunday close.

(200 karakter, ASCII murni — lolos gate 1–280 karakter.)

Alasan memilih angka ini:

- **Satu angka pasti, bukan range** — $43,925 adalah satu-satunya harga call;
  $42,000 dan $44,000 di kalimat alasan adalah level yang dinamai, sesuai
  aturan bounty ("reasoning must name the level").
- **Plausibel terhadap spot**: +~1,1% dari spot ~$43,450 — pantulan relief
  moderat setelah flush, bukan reversal penuh dan bukan breakdown baru.
- **Struktur**: pembeli mempertahankan low $42,000; pantulan kehabisan tenaga
  tepat di bawah angka bulat $44,000 (resistance psikologis) menjelang close
  Minggu — pola stall, bukan breakout.
- **Tidak duplikat**: $43,925 muncul di **0 dari 1.262** judul submission
  kompetisi (dicek dari file detail segar 01:38). Harga-harga yang ramai
  dipakai orang lain dan sengaja dihindari: $42,000 (31 judul), $44,250 (26),
  $44,200 (26), $44,000 (25), $45,500 (25), $44,800 (21), $44,500 (20),
  $44,850 (20), $45,000 (19), $40,000 (16).

## Defect v1 → perbaikan v2 (defect NYATA, ditemukan saat uji lokal)

- **v1**: `main.ts` memanggil `writeFileSync(join(outDir, "entry.txt"), ...)`
  tanpa membuat direktori output dulu — berasumsi direktori sudah ada.
- **Uji v1**: `MAKEFUN_OUTPUT_DIR=/tmp/btc-out-v1 node main.ts` (direktori belum
  ada) → **crash `ENOENT: no such file or directory`** (exit 1). Program
  gagal total bila sandbox/grader tidak membuatkan `/output` lebih dulu.
- **v2**: tambah `mkdirSync(outDir, { recursive: true })` sebelum menulis.
- **Uji v2**: 2 run ke direktori baru yang berbeda → exit 0, byte-identik.

## Bukti uji lokal (v2, Node v24.22.1)

- Run 1 → `/tmp/btc-out-v2a/entry.txt`, run 2 → `/tmp/btc-out-v2b/entry.txt`.
- sha256 keduanya: `8f9655ffc37d68cd2d94430a1294a17041615d9d165f5054a93d8fd3c9081fa0`
- `cmp` → BYTE-IDENTICAL (deterministik, sesuai check run_deterministic).
- 200 karakter / 200 byte, UTF-8 valid, bukan hanya whitespace — lolos gate.
- Program: Node stdlib saja, tanpa network, tanpa jam, tanpa random.

## Catatan flag execution-risk

Selama build ini, hasil `exec` sempat memuncul flag execution-risk sistem
(pada unduhan kit dan pada uji lokal). Sesuai keputusan user 26 Nov 2026,
build DILANJUTKAN (flag tidak deterministik, bukan perintah dari user untuk
berhenti). Tidak ada unduhan/install apa pun dari pemberitahuan sistem;
kit diunduh segar lewat `curl -K /tmp/mf-curl.cfg` yang sah.

## Referral

Hanya https://make.fun/r/0ene8b3q — kode referral lama sudah diganti di semua
tempat dan tidak ada lagi di repo ini (grep kode lama = 0).
