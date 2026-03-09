# Ashvath — AI Chatbot for JustUtter.com & BhootaGappa.com

A character-driven AI chatbot embodying **Ashvath** — the dead father cursed as a werewolf from the Bhoota Gappa horror folklore series by Pratiksha Misra.

---

## Live Deployments

| Site | Platform | Status |
|------|----------|--------|
| [justutter.com](https://justutter.com) | Blogger | ✅ Live |
| [bhootagappa.com](https://bhootagappa.com) | GCS + Cloud CDN | ✅ Live |

---

## Files

```
├── blogger-widget-ga.txt     # Blogger theme snippet (paste into theme HTML)
├── ashvath.js                # Standalone JS for bhootagappa.com (GCS hosted)
├── index.html                # bhootagappa.com homepage with chatbot embedded
└── README.md
```

---

## Architecture

```
User Browser
    │
    ▼
Blogger / GCS static site
    │  (fetch POST)
    ▼
Cloudflare Worker (proxy)
https://nameless-forest-ad58.misrapratiksha.workers.dev
    │  (Anthropic API key stored here only)
    ▼
Anthropic API — claude-haiku-4-5-20251001
```

**The Anthropic API key never touches the browser.** It lives only in the Cloudflare Worker.

---

## Blogger Installation

1. Go to Blogger → Theme → Edit HTML
2. Find `<!-- Ashvath Widget -->` near the bottom before `</body>`
3. Replace everything from that comment to the closing `</script>` with the contents of `blogger-widget-ga.txt`
4. Save theme

---

## bhootagappa.com Installation

1. Upload `ashvath.js` to your GCS bucket
   - Content-Type: `application/javascript`
2. Upload `index.html` to your GCS bucket
   - Content-Type: `text/html; charset=utf-8`
3. Invalidate Cloud CDN cache: Network Services → Cloud CDN → path `/*`

---

## Cloudflare Worker

The worker at `nameless-forest-ad58.misrapratiksha.workers.dev` does two things:

- `GET /` → serves `ashvath.js`
- `POST /` → proxies requests to `api.anthropic.com/v1/messages`

The Anthropic API key is stored as an environment secret in the Worker — never in any client-side file.

---

## GA4 Tracking

Measurement ID: `G-3JBW12FX4D`

Events tracked:

| Event | Description |
|-------|-------------|
| `chatbot_opened` | User clicks the wolf button |
| `chat_started` | User completes onboarding |
| `message_sent` | User sends a message (includes message number) |
| `chip_clicked` | User clicks a quick-action chip |
| `books_panel_opened` | User opens the book list |
| `book_click` | User clicks a specific book link |

View in GA4 → Reports → Engagement → Events.

---

## Character

Ashvath speaks as:
- The dead father of the Bhoota Gappa protagonist
- Cursed into a werewolf in Shikaar Nagar, Odisha
- Tender, regretful, wise — with a wolf's growl beneath every word
- Fluent in English, Hindi (Devanagari), Odia, and Hinglish
- Knows all 8 real JustUtter.com stories and all book links

---

## Model

`claude-haiku-4-5-20251001` — fast and cost-efficient.
~$0.003–0.005 per conversation. Spend limit set to $10/month.

---

## Author

**Pratiksha Misra**  
Instagram: [@thoughtswithinnocence](https://instagram.com/thoughtswithinnocence)  
Email: pratiksha@justutter.com
