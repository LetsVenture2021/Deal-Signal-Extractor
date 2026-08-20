# iOS Shortcut Assembly (tap-by-tap)

## Option A — Share Sheet (manual one-tap, lowest risk)
1. Open **Shortcuts** → **+** → **New Shortcut**.
2. Tap title → rename to `Send to Deal Signal Extractor`.
3. Tap **i** (details) → enable **Show in Share Sheet**.
4. Set accepted input: **Text** and **Images**.
5. Add action: **If** (`Shortcut Input` is `Image`).
6. In Image branch: add **Base64 Encode** (`Shortcut Input`) and store as `image_base64`.
7. In Otherwise branch: set `thread_text` = `Shortcut Input`.
8. Add **Dictionary** action with keys:
   - `mode` (`screenshot_image` or `thread_text`)
   - `thread_text`
   - `image_base64`
   - `source_thread_id` (manual entry or contact/thread alias)
   - `client_timestamp` (Current Date ISO8601)
9. Add **Get Contents of URL**:
   - URL: your self-hosted n8n webhook endpoint
   - Method: `POST`
   - Request Body: `JSON`
   - JSON: Dictionary from step 8
10. Add **Show Result** with response status.

## Option B — Personal Automation Trigger (only if iOS exposes trigger + run settings on device)
1. Shortcuts → **Automation** → **+** → **Create Personal Automation**.
2. Select communication trigger (Message) if present for device/iOS build.
3. Configure sender/content constraints.
4. Set action chain to call the same webhook payload as Option A.
5. Disable **Ask Before Running** only if iOS permits for that trigger class.

Verified constraint to preserve in ops docs: iOS automation capabilities vary by release/trigger class; background message handling must be validated on the target device before relying on unattended mode.
