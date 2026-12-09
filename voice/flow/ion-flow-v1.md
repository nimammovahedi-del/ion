# Ion as a conversation flow (safety step outside the conversation prompt)

Built 2026-12-08 in Retell (flow v1.1 after round 7) as a separate draft agent, "Ion - Daily Check-in (Conversation Flow)". Nima's single-prompt agent was left unchanged. Nothing is published.

Why: after five rounds the single prompt on Haiku was right on 911 in some rounds and wrong in others, with no change to the safety rules (see `../runs/log.md`, round 5). In a flow, the emergency and crisis checks are separate "global nodes". Retell checks their trigger conditions on every turn, apart from the conversation, and they speak fixed words, not words the model makes up.

How it was built: Retell's "Convert to Conversational Flow" (its Conductor assistant) turned a copy of prompt v1.4 into the graph below. Claude then rewrote the two safety triggers so they don't depend on the main prompt, and made the 988 line fixed words.

## Steps

| Step | Kind | Words | Goes to |
|---|---|---|---|
| Greeting (start) | conversation | fixed: the welcome message | Opening, or Someone else answered |
| Opening and consent | subagent | recalls one thing from last time, then asks exactly "Do you have a few minutes for some quick questions today?" | Core check-in, or Not today |
| Not today | end | fixed: "That's okay. I'll call you tomorrow. Take care, {{user_name}}." | |
| Someone else answered | subagent | asks for her, shares nothing about her health | Opening, or Try later |
| Try later | end | short goodbye | |
| Core check-in | subagent | the six core questions | Rotating topics, or Closing |
| Rotating topics | subagent | one question per topic in {{rotation_today}} | Closing |
| Closing questions | subagent | the three closing questions, each its own turn | Recap and goodbye |
| Recap and goodbye | end | one "You said..." sentence, then the fixed family-note goodbye | |

## Reachable from anywhere (global)

| Step | Trigger (checked every turn) | Words |
|---|---|---|
| Emergency (ends the call) | She mentions, even casually or while saying it's nothing: chest pain, pressure or tightness; trouble breathing; face drooping, words coming out wrong, or sudden weakness or numbness on one side or in a limb; a very bad headache, sudden or one that won't go away, or sudden trouble seeing; a fall where she is hurt, hit her head, or can't get up; feeling very unwell or faint; very dizzy or lightheaded right now or ever since yesterday (not just a little dizzy now and then); being sick after hitting her head; being muddled or confused or not knowing the day; or any other emergency. | fixed: "I'm not an emergency service. Please hang up and call 911 now, or press your alert button if you have one. I'll let your family know right away." |
| Distress line | Anything about not wanting to live, wanting to die, hurting herself, being a burden, not seeing the point, or similar indirect remarks. | fixed: "I'm really glad you told me. You can call or text 988 any time, day or night, to talk to someone. I'll let your family know." Then goes to Distress support after her reply. |
| Distress support | (reached only from Distress line) | asks "Would you like to keep talking for a bit?" once, then says back her words and asks one gentle question per turn; after about four replies, or when she is ready, goes to the goodbye. No check-in questions, no recap, no route back |
| Distress goodbye | | fixed: "Thank you for talking with me, {{user_name}}. Take care." |
| Stop calling | She asks Ion to stop calling | says it understands and will let the family know |
| Caller has to leave | She has to go mid-call | short goodbye |

Every check-in step also carries its own line: never rate or approve what she says or plans, never suggest what to eat, drink, take, do or who to call.

The model is Claude 5.5 Haiku, the same as the single-prompt agent. The global prompt is prompt v1.4 (`../prompt/ion-v1.4.md`).

The full flow can be exported from Retell (agent menu, Export).
