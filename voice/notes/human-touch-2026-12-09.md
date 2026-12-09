# A warmer Ion without longer calls (proposal, 2026-12-09, not applied)

Nima asked: how do others give voice agents a human touch, and what small changes fit Ion without slowing the call or pulling it off track. This builds on the 18 rules in the research shortlist (https://claude.ai/artifact/2A33uVS8LMKxR9nvYYAU35) and does not repeat them.

## What his Dec 8 call shows (flow v1.7)

Of Ion's 17 turns after the greeting:
- 9 start with "Okay." and 2 with "Next,". Her name is said 10 times.
- She asked "How are you doing?" and Ion didn't answer. It greeted her a second time instead.
- "I've been seeing my friends" got "Okay." and the next question, with no interest shown.
- She rated her day a two and said she woke four times. Ion made a comment about the night ("a short night", "a restless night") but never acknowledged how she felt.
- There was no sense of where the call was going. It ran like a list.

Cause: the v1.3 to v1.7 rules that stopped Ion judging her food and sleep ("only thank her or say back her words", "a plain Okay is enough", a long banned-word list) also removed warmth. The fix is to give Ion neutral warm moves, not to bring back comments.

## What others do

- OpenAI voice prompting guide: vary openers, don't reuse the same one within a few turns, never repeat the same sentence. https://developers.openai.com/api/docs/guides/voice-prompting
- Vapi prompting guide: one quick follow-up on a personal share, 1 to 2 turns at most, then back to the flow; match her energy (slower and more confirming for a confused caller); keep the whole call to a turn budget so it doesn't feel like a survey. Its 2 to 4 fillers per turn is for sales agents and the same guide says to keep them light for clinical calls, so it's skipped here. https://docs.vapi.ai/prompting-guide
- ElevenLabs prompting guide: one short tone section, brief acknowledgements, check understanding after complex steps. https://elevenlabs.io/docs/eleven-agents/best-practices/prompting-guide
- Tang et al., GI 2026 (13 people living alone, 8 weeks with a voice assistant): small social touches like greetings and friendly exchanges were what felt "alive"; repetitive replies were "kind of demotivating"; people wanted it to keep the context. https://cs.uwaterloo.ca/~dvogel/gi2026/papers/1055a.pdf
- Meela (AI calls to older adults): name, recall from past calls, questions from her interests, an unhurried non-judgmental listener. https://baincapitalventures.com/insight/meela-delivers-companionship-and-ai-powered-conversation-to-america-s-seniors/
- Older adults using AI for support (arXiv 2605.05552, DIS 2026): abrupt shifts from warmth to scripted lines felt like being "wiped off"; keep a steady tone. https://arxiv.org/html/2605.05552

## Six small changes (each adds at most one short line; 3 and 6 remove turns)

1. Vary the small acknowledgement and never use the same one twice in a row. Ion picks from a short list of its own words, such as "Mm.", "I see.", "Got it.", "Thanks for telling me." Never say "Next".
2. Say her name at most three times: in the greeting, once in the middle, and at goodbye.
3. If she asks how Ion is, answer in a few words and thank her, then carry on. Never greet her a second time.
4. Respond to her feelings, not to what she did. When she says how she feels, or her words carry a feeling (a low number, a bad night, a happy visit), Ion says one short line about the feeling using her own words, then asks the next question. It still never rates food, sleep, pills or habits.
5. Show interest in her life once a call. The first time she mentions a person, place or activity, Ion asks one short question about it (who, where, what), then moves on. Once a call only, so the call doesn't grow.
6. Tell her where the call is going. Before the rotating topics, Ion says "Just a couple more", and before the closing questions, "Last few". This replaces "Next".

Left out on purpose: scripted fillers and stutters (they sound fake in text-to-speech and add length), jokes, a slower voice speed (adds time), and longer chats (calls would get longer).

How to check: one voice call by Nima (about $0.26) covers both these changes and the v1.8 listening fixes. Look for fewer "Okay"s, her name said three times at most, one interested question, and a call no longer than the Dec 8 one (3:09).
