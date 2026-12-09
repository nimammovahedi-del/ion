# Why Ion missed clear answers in Nima's voice call (2026-12-08)

Call: flow agent v1.7 on Claude 5.5 Haiku, web call, 3 min 8 s, $0.259, end-to-end latency 2654 ms (the Nov 23 calls on the old agent were 1.4 to 3.7 s). Settings at the time: Remove noise, Transcription mode "Optimize for speed", General vocabulary, boosted keywords Ion, I-on, pills, response wait 1.5 s (dynamic), interruption sensitivity 0.2.

## What went wrong, turn by turn

| Time | Caller (as transcribed) | Ion | Cause |
|---|---|---|---|
| 0:22 | "I'm feeling fine. I'm about a two." | took 2 of 10 without a check | possible mishearing; "fine" and "two" don't match, and Ion should confirm a surprising number |
| 1:08 | "This water." (likely "Just water") | asked about drinks again | speech-to-text slip, then Ion re-asked instead of checking "Just water?" |
| 1:33 | "Nothing. Worth of noting." | moved on | small speech-to-text slip, harmless |
| 1:56 | "I almost lost my balance." | asked the same either/or question again | Ion's question was the problem: "Did you catch yourself, or did you almost lose your balance?" has no wrong answer |
| 2:47 | "No." | "I think that came through by mistake, so I'll check in simply" | Ion's instructions: Haiku treats a bare short reply as suspicious (same pattern as round 11). Not a transcription error |
| 3:01 | (unintelligible audio) | asked again, call ended | real speech-to-text miss |

Also heard: "Oh, that's a short night", "a restless night", "Chinese food, nice and easy", which are comments the instructions ban.

Count: of 5 answers Ion did not take, 1 was a pure transcription miss, 2 were transcription slips that Ion handled badly, and 2 were Ion's instructions. Most of the problem is how Ion reacts, not what it hears.

## Fixes inside Retell (no extra charge listed on Retell's pricing page)

1. Instructions: any clear yes, no or short answer counts; never say a message came "by mistake" or talk about messages or instructions; when a word sounds odd, check it back in her words ("Just water?") instead of asking the question again; confirm a number that doesn't match her words ("You said about a two out of ten, did I hear that right?"); fall follow-up is only "Were you hurt?".
2. Transcription mode: "Optimize for accuracy", or Custom Settings with AssemblyAI (universal-3-6-pro or assemblyai-stt-3-7-realtime-agent) or Deepgram nova-3 and a longer endpointing, so slow speakers aren't cut off. Retell says accuracy mode adds no fixed delay. Can be set per step (for example only on Core Check-in).
3. Boosted keywords (up to 100, can use dynamic variables): her family's names, her pill labels, foods and places she mentions often, filled per family from {{...}} variables.
4. Denoising: keep "Remove noise" for phone calls; Retell's own guide says to try "No denoising" if short replies like "yes" go missing in a quiet room. Advanced denoising is +$0.005/min.

## Outside Retell (for the own pipeline later)

Artificial Analysis streaming benchmark (June 2026), final word error rate: ElevenLabs Scribe v2 Realtime 3.64% (about $0.0065/min), Cartesia Ink-2 3.66% (about $0.004/min), OpenAI GPT Realtime Whisper 5.1%, Deepgram Nova-3 6.7%, Deepgram Flux 7.36%, Soniox 11.9% (about $0.002/min). Retell's custom list today has AssemblyAI, Azure, Deepgram and Soniox only, so Scribe and Ink-2 would need the own pipeline. No benchmark found that measures older voices specifically; the Common Voice older-speaker listening test from the research shortlist is still the way to check.

Sources: docs.retellai.com/build/transcription-mode, /build/asr-providers, /reliability/wrong-transcript; retellai.com/pricing; artificialanalysis.ai streaming STT benchmark; community.retellai.com thread 2707.
