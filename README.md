# XFER Social Publisher

A private scheduling dashboard for planning one video and one poster per platform at different Bangladesh-local times.

## Current build
- Per-platform schedule planner (YouTube, TikTok, Facebook, Instagram, X)
- Video/poster content type and caption fields
- Browser-local draft queue
- Vercel cron endpoint scaffold, protected by CRON_SECRET
- No passwords or API secrets stored in the browser

## Important
This first build is a scheduling UI scaffold, not an active auto-publisher. Automatic posting needs:
1. Approved developer apps and OAuth credentials for each platform.
2. Server-side token storage and refresh handling.
3. Durable queue/database and media storage.
4. Platform-specific publishing adapters and account permissions.

Do not put API secrets in the frontend or commit them to GitHub. Add secrets through Vercel Project Settings > Environment Variables. TikTok/Instagram publishing eligibility and permissions depend on platform review and account type.
