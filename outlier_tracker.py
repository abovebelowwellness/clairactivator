import os
import smtplib
import logging
from datetime import date
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

import anthropic
import requests
from dotenv import load_dotenv

load_dotenv()

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger(__name__)

YOUTUBE_API_KEY = os.environ["YOUTUBE_API_KEY"]
ANTHROPIC_API_KEY = os.environ["ANTHROPIC_API_KEY"]
EMAIL_FROM = os.environ["EMAIL_FROM"]
EMAIL_TO = os.environ["EMAIL_TO"]
EMAIL_APP_PASSWORD = os.environ["EMAIL_APP_PASSWORD"]
SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))

YT_BASE = "https://www.googleapis.com/youtube/v3"


def load_channel_ids(path="channels.txt"):
    with open(path) as f:
        return [line.strip() for line in f if line.strip()]


def fetch_recent_videos(channel_id, max_results=20):
    """Return list of {video_id, title, views} for the most recent videos."""
    # Step 1: get upload playlist id
    resp = requests.get(
        f"{YT_BASE}/channels",
        params={"part": "contentDetails,snippet", "id": channel_id, "key": YOUTUBE_API_KEY},
        timeout=15,
    )
    resp.raise_for_status()
    items = resp.json().get("items", [])
    if not items:
        raise ValueError(f"No channel found for id={channel_id}")

    channel_name = items[0]["snippet"]["title"]
    uploads_playlist = items[0]["contentDetails"]["relatedPlaylists"]["uploads"]

    # Step 2: list playlist items
    video_ids = []
    page_token = None
    while len(video_ids) < max_results:
        params = {
            "part": "contentDetails",
            "playlistId": uploads_playlist,
            "maxResults": min(50, max_results - len(video_ids)),
            "key": YOUTUBE_API_KEY,
        }
        if page_token:
            params["pageToken"] = page_token
        resp = requests.get(f"{YT_BASE}/playlistItems", params=params, timeout=15)
        resp.raise_for_status()
        data = resp.json()
        for item in data.get("items", []):
            video_ids.append(item["contentDetails"]["videoId"])
        page_token = data.get("nextPageToken")
        if not page_token:
            break

    if not video_ids:
        raise ValueError(f"No videos found for channel {channel_name}")

    # Step 3: batch fetch video stats and titles
    videos = []
    for i in range(0, len(video_ids), 50):
        batch = video_ids[i : i + 50]
        resp = requests.get(
            f"{YT_BASE}/videos",
            params={
                "part": "snippet,statistics",
                "id": ",".join(batch),
                "key": YOUTUBE_API_KEY,
            },
            timeout=15,
        )
        resp.raise_for_status()
        for item in resp.json().get("items", []):
            views = int(item["statistics"].get("viewCount", 0))
            videos.append(
                {
                    "video_id": item["id"],
                    "title": item["snippet"]["title"],
                    "views": views,
                }
            )

    return channel_name, videos


def compute_outliers(channel_name, channel_id, videos, threshold=150):
    if not videos:
        return []
    avg = sum(v["views"] for v in videos) / len(videos)
    outliers = []
    for v in videos:
        score = (v["views"] / avg * 100) if avg > 0 else 0
        if score > threshold:
            outliers.append(
                {
                    "channel_name": channel_name,
                    "channel_id": channel_id,
                    "video_id": v["video_id"],
                    "title": v["title"],
                    "views": v["views"],
                    "avg": avg,
                    "score": score,
                }
            )
    return outliers


def get_claude_explanation(outlier):
    client = anthropic.Anthropic(api_key=ANTHROPIC_API_KEY)
    prompt = (
        f"This YouTube video titled '{outlier['title']}' from the channel "
        f"'{outlier['channel_name']}' received {outlier['views']:,} views. "
        f"The channel averages {outlier['avg']:,.0f} views per video, giving it an outlier "
        f"score of {outlier['score']:.0f}. "
        "In 2 sentences, explain why this video likely outperformed based on its title and topic alone. "
        "Be specific — mention the emotional hook, the audience desire it targets, or the curiosity gap it creates."
    )
    message = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=200,
        messages=[{"role": "user", "content": prompt}],
    )
    return message.content[0].text.strip()


def build_html(outliers_with_explanations, report_date):
    cards_html = ""
    for o in outliers_with_explanations:
        url = f"https://www.youtube.com/watch?v={o['video_id']}"
        cards_html += f"""
        <div style="background:#ffffff;border-radius:8px;padding:24px;margin-bottom:20px;
                    box-shadow:0 2px 6px rgba(0,0,0,0.08);">
          <div style="font-size:12px;color:#888;text-transform:uppercase;letter-spacing:1px;
                      margin-bottom:6px;">{o['channel_name']}</div>
          <a href="{url}" style="font-size:18px;font-weight:700;color:#1a1a1a;text-decoration:none;
                                  line-height:1.4;display:block;margin-bottom:12px;">{o['title']}</a>
          <div style="display:flex;gap:24px;margin-bottom:16px;flex-wrap:wrap;">
            <span style="background:#fff3cd;color:#856404;border-radius:20px;padding:4px 12px;
                         font-size:13px;font-weight:600;">
              Score: {o['score']:.0f}
            </span>
            <span style="background:#d1ecf1;color:#0c5460;border-radius:20px;padding:4px 12px;
                         font-size:13px;font-weight:600;">
              {o['views']:,} views
            </span>
            <span style="background:#e2e3e5;color:#383d41;border-radius:20px;padding:4px 12px;
                         font-size:13px;">
              Avg: {o['avg']:,.0f} views
            </span>
          </div>
          <p style="font-size:14px;color:#444;line-height:1.6;margin:0 0 16px 0;">{o['explanation']}</p>
          <a href="{url}" style="display:inline-block;background:#ff0000;color:#ffffff;
                                  border-radius:4px;padding:8px 16px;text-decoration:none;
                                  font-size:13px;font-weight:600;">Watch on YouTube &rarr;</a>
        </div>
        """

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Daily Outlier Report — {report_date}</title>
</head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:-apple-system,BlinkMacSystemFont,
             'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f5;">
    <tr>
      <td align="center" style="padding:30px 16px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
          <!-- Header -->
          <tr>
            <td style="background:#1a1a2e;border-radius:8px 8px 0 0;padding:32px 32px 24px;">
              <div style="font-size:12px;color:#a0a0c0;text-transform:uppercase;
                          letter-spacing:2px;margin-bottom:8px;">YouTube Analytics</div>
              <div style="font-size:26px;font-weight:800;color:#ffffff;line-height:1.2;">
                Daily Outlier Report
              </div>
              <div style="font-size:14px;color:#a0a0c0;margin-top:8px;">{report_date}</div>
              <div style="font-size:13px;color:#7070a0;margin-top:16px;">
                Top {len(outliers_with_explanations)} videos that significantly outperformed their channel average
              </div>
            </td>
          </tr>
          <!-- Cards -->
          <tr>
            <td style="background:#f5f5f5;padding:24px 0;">
              {cards_html}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:#1a1a2e;border-radius:0 0 8px 8px;padding:20px 32px;
                       text-align:center;">
              <div style="font-size:12px;color:#6060a0;">
                Generated by outlier_tracker.py &bull; Outlier score = (video views / channel avg) &times; 100
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>"""


def send_email(subject, html_body):
    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"] = EMAIL_FROM
    msg["To"] = EMAIL_TO
    msg.attach(MIMEText(html_body, "html"))

    with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
        server.ehlo()
        server.starttls()
        server.login(EMAIL_FROM, EMAIL_APP_PASSWORD)
        server.sendmail(EMAIL_FROM, EMAIL_TO, msg.as_string())
    log.info("Email sent to %s", EMAIL_TO)


def main():
    channel_ids = load_channel_ids()
    log.info("Loaded %d channels", len(channel_ids))

    all_outliers = []

    for channel_id in channel_ids:
        try:
            channel_name, videos = fetch_recent_videos(channel_id)
            log.info("Fetched %d videos for %s", len(videos), channel_name)
            outliers = compute_outliers(channel_name, channel_id, videos)
            log.info("Found %d outliers in %s", len(outliers), channel_name)
            all_outliers.extend(outliers)
        except Exception as exc:
            log.error("Failed to process channel %s: %s", channel_id, exc)

    # Top 5 by score
    top5 = sorted(all_outliers, key=lambda x: x["score"], reverse=True)[:5]

    if not top5:
        log.warning("No outlier videos found — no email sent.")
        return

    log.info("Getting Claude explanations for %d videos...", len(top5))
    enriched = []
    for o in top5:
        try:
            explanation = get_claude_explanation(o)
            enriched.append({**o, "explanation": explanation})
            log.info("Got explanation for: %s", o["title"])
        except Exception as exc:
            log.error("Claude API failed for '%s': %s", o["title"], exc)
            enriched.append({**o, "explanation": "(Explanation unavailable)"})

    report_date = date.today().strftime("%B %d, %Y")
    subject = f"Daily Outlier Report — {report_date}"
    html = build_html(enriched, report_date)
    send_email(subject, html)
    log.info("Done.")


if __name__ == "__main__":
    main()
