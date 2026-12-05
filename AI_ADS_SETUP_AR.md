# ROAD ENGINEERING PRO v9.3.0 — AI + Ads

## What's added
- AI engineering assistant page in Arabic.
- Conversation with up to 10 recent messages sent to the Supabase Edge Function.
- OpenAI API key stays on the server as `OPENAI_API_KEY`; it is never embedded in the Android/PWA client.
- Authentication required: the user must sign in through the existing Supabase email OTP flow.
- Engineering answer guardrails: no invented acceptance limits or specification clauses; final decisions remain with approved project documents and responsible engineer.
- Optional rewarded-ad button in Android settings. Banner continues to request automatically after consent.

## Activate AI
1. Configure the app's existing Supabase project in `app-config.json` (`supabaseUrl`, `supabaseKey`) or through app Settings.
2. Install Supabase CLI and link the project.
3. Set the secret on the Supabase project:
   `supabase secrets set OPENAI_API_KEY=YOUR_OPENAI_API_KEY`
4. Deploy:
   `supabase functions deploy road-ai-assistant`
5. Ensure Supabase Auth email OTP is configured. Sign in from the app Settings, then open the AI assistant.
6. Never put the OpenAI key in `app-config.json`, `app.js`, GitHub Actions artifacts, or the Android app.

The Edge Function requires a valid Supabase user JWT (`verify_jwt = true`). Add production rate limits and usage/billing monitoring before public launch. The included basic implementation caps request history and per-message size, but is not a full abuse-prevention system.

## Ads
AdMob IDs were already present in the project and are retained:
- App ID: `ca-app-pub-8623220506637200~6023914379`
- Banner: `ca-app-pub-8623220506637200/1383950882`
- Interstitial: `ca-app-pub-8623220506637200/2178157806`
- Rewarded: `ca-app-pub-8623220506637200/6907740300`

Banner is automatically requested on native Android after UMP consent. The rewarded unit is available through the optional button in Settings. Interstitial is configured but intentionally not forced into every workflow to avoid disrupting engineering use. Web/PWA does not show AdMob; a separate compliant web ad integration is needed if desired.

Before production: use Google test ads during development, complete AdMob app review and UMP privacy messages, verify app-ads.txt and Play Console data-safety/ad declarations, and never click your own live ads. Ad delivery is not guaranteed.


## v9.4.0 — AI retrieval from the built-in engineering library
- The app searches its own `library` entries for each new question.
- It selects up to five relevant entries using Arabic/English term matching.
- The matching entry fields (description, execution, tests, equipment, acceptance) are sent to the authenticated Edge Function with the chat request.
- The Edge Function provides these excerpts as a separate reference context to the model.
- The assistant is instructed to treat app-library excerpts as the primary source, distinguish library content from extra explanation, and never invent missing acceptance limits or test frequencies.
- The response includes the titles of library topics used; the app displays them under the answer.
- If no library item matches, the assistant is instructed not to claim it used the library and to label general knowledge clearly.

This is a lightweight retrieval-augmented generation (RAG) implementation over the library bundled in the app. It does not yet index user-uploaded project specifications, drawings, or laboratory reports. For those, add a separate document ingestion and vector-search workflow after confirming supported formats and access permissions.
