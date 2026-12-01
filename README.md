# XAUUSD Live Trading Terminal

Terminal chart live menggunakan widget TradingView pada `index.html`. Sinyal, entry zone, SL/TP, dan penghitung total pips tersedia sebagai Pine Script terpisah:

- `tradingview/xauusd_signal_indicator.pine`

## Pasang indikator sinyal di TradingView

1. Buka chart TradingView untuk simbol XAUUSD yang Anda gunakan (contoh `OANDA:XAUUSD`).
2. Buka **Pine Editor**.
3. Buka file `tradingview/xauusd_signal_indicator.pine` di repository, salin isinya, lalu tempel di Pine Editor.
4. Klik **Save**, lalu **Add to chart**.
5. Sesuaikan definisi pip melalui input **Price value of 1 pip** mengikuti spesifikasi broker Anda.
6. Untuk alert, klik **Alert** dan pilih kondisi indikator **Any alert() function call**. Notifikasi TradingView memerlukan alert yang aktif; ketersediaan dan batasnya bergantung pada akun TradingView.

Indikator memakai EMA crossover dengan filter RSI opsional, SL berbasis ATR, TP1/TP2 berbasis risk/reward, zona entry berbasis ATR, dan total pips hasil simulasi berdasarkan candle yang terlihat. Jika dalam candle yang sama SL dan TP2 tersentuh, indikator menghitung SL terlebih dahulu secara konservatif. Hasil masa lalu bukan jaminan hasil mendatang; ini bukan saran finansial.

Widget chart di halaman web hanya menampilkan chart. Indikator Pine Script harus ditambahkan terpisah di TradingView; indikator dan alert tidak otomatis berjalan di halaman GitHub Pages.
