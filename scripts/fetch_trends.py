"""
Wavely - Google Trends データ取得スクリプト
使い方: pip install pytrends && python scripts/fetch_trends.py
"""

import json
import os
from datetime import datetime
from pytrends.request import TrendReq

KEYWORDS = ["ホテル", "旅行", "温泉", "インバウンド", "民泊"]
OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "data")
TIMEFRAME = "today 3-m"

def fetch():
    pytrends = TrendReq(hl="ja-JP", tz=540)
    pytrends.build_payload(KEYWORDS, cat=0, timeframe=TIMEFRAME, geo="JP")
    df = pytrends.interest_over_time()
    if df.empty:
        print("No data returned")
        return

    df = df.drop(columns=["isPartial"], errors="ignore")
    df.index = df.index.strftime("%Y-%m-%d")
    records = df.reset_index().rename(columns={"index": "date"}).to_dict(orient="records")

    os.makedirs(OUTPUT_DIR, exist_ok=True)
    out_path = os.path.join(OUTPUT_DIR, "trends.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(
            {"updated_at": datetime.now().isoformat(), "data": records},
            f,
            ensure_ascii=False,
            indent=2,
        )
    print(f"Saved {len(records)} records to {out_path}")

if __name__ == "__main__":
    fetch()
