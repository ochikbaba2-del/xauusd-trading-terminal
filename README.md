# XAUUSD Live Trading Terminal

Halaman `index.html` menampilkan widget chart TradingView XAUUSD. File `tradingview/xauusd_signal_indicator.pine` adalah indikator terpisah untuk chart TradingView.

## Fitur indikator

- Mode Scalping, Swing, dan Sniper (aturan sinyal berbeda dan bisa dipilih di input indikator).
- Sinyal BUY/SELL pada candle terkonfirmasi.
- Entry zone, stop loss, TP1, TP2, TP3, alert, progres target parsial, serta total pips berbobot.
- Pivot support/resistance, supply/demand zones, three-candle fair value gaps (FVG), dan break of structure (BOS).
- Dashboard on-chart untuk level aktif, mode, progres TP, hasil pips, dan win rate.

## Pasang indikator di TradingView

1. Buka [file Pine Script](tradingview/xauusd_signal_indicator.pine) dan salin kodenya.
2. Buka chart XAUUSD pada TradingView, lalu buka **Pine Editor**.
3. Tempel kode, klik **Save**, lalu **Add to chart**.
4. Di pengaturan indikator, pilih mode dan sesuaikan **Price value of 1 pip** menurut konvensi broker XAUUSD.
5. Buat alert TradingView. Untuk pesan dinamis pilih **Any alert() function call**; untuk alert kondisi pilih BUY, SELL, atau BOS. Alert berjalan sesuai fitur/batas akun TradingView.

Widget chart di halaman statis terisolasi dalam iframe. Karena itu ia tidak memberikan harga OHLC atau sinyal Pine kepada panel HTML di luar chart. Menampilkan nilai real-time tersinkron di panel luar membutuhkan data feed/API dan backend terpisah. Indikator bukan sistem eksekusi order atau saran finansial. Hasil total pips adalah simulasi candle, dengan sepertiga ukuran posisi dialokasikan ke masing-masing target; bila SL dan target tersentuh pada candle yang sama, SL dihitung lebih dahulu secara konservatif. Definisi pip, spread, slippage, dan spesifikasi kontrak berbeda menurut broker.
