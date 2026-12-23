const ENDPOINT = "https://query1.finance.yahoo.com/v8/finance/chart/GC=F";

const INTERVALS = {
  "1m": { interval: "1m", range: "5d", seconds: 60 },
  "5m": { interval: "5m", range: "5d", seconds: 300 },
  "15m": { interval: "15m", range: "1mo", seconds: 900 },
  "30m": { interval: "30m", range: "1mo", seconds: 1800 },
  "60m": { interval: "60m", range: "3mo", seconds: 3600 },
  "240m": { interval: "60m", range: "3mo", seconds: 14400, aggregate: true }
};

exports.handler = async (event) => {
  const interval = INTERVALS[event.queryStringParameters?.interval] ? event.queryStringParameters.interval : "15m";
  const options = INTERVALS[interval];
  const url = `${ENDPOINT}?interval=${options.interval}&range=${options.range}`;

  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0", "Accept": "application/json" },
      signal: AbortSignal.timeout(12000)
    });

    if (!response.ok) throw new Error(`Market feed returned ${response.status}`);
    const json = await response.json();
    const result = json.chart?.result?.[0];
    if (!result) throw new Error(json.chart?.error?.description || "Market data unavailable");

    const timestamps = result.timestamp || [];
    const quote = result.indicators?.quote?.[0] || {};
    let candles = timestamps.map((timestamp, index) => ({
      timestamp,
      open: quote.open?.[index],
      high: quote.high?.[index],
      low: quote.low?.[index],
      close: quote.close?.[index],
      volume: quote.volume?.[index] || 0
    })).filter((candle) =>
      Number.isFinite(candle.open) &&
      Number.isFinite(candle.high) &&
      Number.isFinite(candle.low) &&
      Number.isFinite(candle.close)
    );

    if (options.aggregate) {
      const groups = new Map();
      for (const candle of candles) {
        const bucket = Math.floor(candle.timestamp / options.seconds) * options.seconds;
        const group = groups.get(bucket) || { timestamp: bucket, open: candle.open, high: candle.high, low: candle.low, close: candle.close, volume: 0, count: 0 };
        group.high = Math.max(group.high, candle.high);
        group.low = Math.min(group.low, candle.low);
        group.close = candle.close;
        group.volume += candle.volume;
        group.count += 1;
        groups.set(bucket, group);
      }
      const now = Math.floor(Date.now() / 1000);
      candles = [...groups.values()]
        .filter((candle) => candle.count >= 3 && candle.timestamp + options.seconds <= now)
        .map(({ count, ...candle }) => candle);
    } else {
      const now = Math.floor(Date.now() / 1000);
      candles = candles.filter((candle) => candle.timestamp + options.seconds <= now);
    }

    if (candles.length < 30) throw new Error("Not enough market candles");

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=20",
        "Access-Control-Allow-Origin": "*"
      },
      body: JSON.stringify({
        symbol: "GC=F",
        name: "Gold Futures",
        interval,
        currency: result.meta?.currency || "USD",
        timezone: result.meta?.exchangeTimezoneName || "UTC",
        candles
      })
    };
  } catch (error) {
    return {
      statusCode: 502,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ error: error.message || "Market feed unavailable" })
    };
  }
};
