# OmniSight

OmniSight analyses a website’s domain data from the Shodan API and uses Google Gemini to show a threat score with a plain-English explanation.

## Core Features

- Detects the active tab’s domain when a scan is started
- Retrieves subdomains, DNS records and tags from Shodan
- Shows a 0–100 threat score (Low, Medium or High)
- Summarises the main concerns and next steps
- Saves scan history for each signed-in user

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Chrome extension and web dashboard) |
| Styling | Tailwind CSS |
| Backend | Node.js, Express |
| Database | MongoDB Atlas |
| Authentication | JWT (email and password) |
| AI | Google Gemini API |
| Data source | Shodan API |
| Deployment | Vercel (dashboard), Render (backend) |

## Project Structure

```
omnisight/
├── frontend/
├── backend/
├── .gitignore
└── README.md
```

## Setup — coming soon
