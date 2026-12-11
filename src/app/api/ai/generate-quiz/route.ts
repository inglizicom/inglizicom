import { NextResponse } from 'next/server'
import { isStaffRequest } from '@/lib/staff-auth'

/* Generates a multiple-choice quiz + a short practice exercise for a lesson.
   Source material is the lesson title + optional pasted source text (e.g. the
   relevant section of the A0/A1 PDF). Used by the CRM course builder. */

const SYSTEM = `You are an expert English-as-a-foreign-language teacher creating practice material for ARABIC-SPEAKING beginners.

Respond ONLY with a valid JSON object. No markdown, no code fences, no extra text.

Required JSON shape:
{
  "questions": [
    {
      "q": "نص السؤال بالعربية",
      "choices": ["English choice A", "English choice B", "English choice C", "English choice D"],
      "answer": 0,
      "explain": "شرح قصير بالعربية لماذا هذه الإجابة صحيحة"
    }
  ],
  "exercise": {
    "prompt": "تعليمات تمرين قصير بالعربية لتطبيق الدرس (كتابة أو محادثة)",
    "sample_answer": "a short model answer in English"
  }
}

Rules:
- Make 7 to 8 questions unless told otherwise.
- The QUESTION text ("q") MUST be written in ARABIC (you may include an English word/term between quotes when needed). The CHOICES must stay in ENGLISH only — do NOT translate the choices.
- Each question has 3 or 4 English choices; "answer" is the 0-based index of the correct choice. Vary the correct index — do not always put it first.
- Make the quiz a bit challenging so the student must think: include at least ONE spelling question (correct vs near-miss misspellings, e.g. Forty vs Fourty), and at least ONE word-order question ("رتّب الكلمات لتكوين الجملة الصحيحة" with full English sentences as choices). Use believable distractors based on common Arabic-speaker mistakes.
- Questions test the ACTUAL lesson content/source provided. Keep English at A0/A1 level.
- "explain" and the exercise "prompt" MUST be in Arabic.
- Never invent content unrelated to the lesson topic/source.`

export async function POST(req: Request) {
  // staff only: the CRM course builder; each call spends OpenAI credit
  if (!(await isStaffRequest(req))) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) return NextResponse.json({ error: 'AI not configured' }, { status: 500 })

  let body: { title?: string; level?: string; source?: string; count?: number }
  try { body = await req.json() } catch { return NextResponse.json({ error: 'bad request' }, { status: 400 }) }
  const title = (body.title ?? '').trim()
  if (!title) return NextResponse.json({ error: 'title required' }, { status: 400 })
  const count = Math.min(Math.max(body.count ?? 7, 5), 12)

  const userMsg =
    `Lesson title: "${title}"\n` +
    (body.level ? `CEFR level: ${body.level}\n` : '') +
    (body.source?.trim() ? `\nLesson source content:\n"""\n${body.source.trim().slice(0, 6000)}\n"""` : '\n(No source text provided — base the quiz on the lesson title/topic.)') +
    `\n\nCreate ${count} questions.`

  let raw = ''
  try {
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.4,
        max_tokens: 1600,
        response_format: { type: 'json_object' },
        messages: [{ role: 'system', content: SYSTEM }, { role: 'user', content: userMsg }],
      }),
    })
    const data = await r.json()
    if (!r.ok) { console.error('[generate-quiz] OpenAI error', data); return NextResponse.json({ error: 'ai failed' }, { status: 502 }) }
    raw = data.choices?.[0]?.message?.content ?? ''
  } catch (e) {
    console.error('[generate-quiz] network', e); return NextResponse.json({ error: 'network' }, { status: 502 })
  }

  let parsed: any
  try { parsed = JSON.parse(raw) } catch { return NextResponse.json({ error: 'parse' }, { status: 502 }) }

  // normalise — guarantee shape so the client never crashes
  const questions = Array.isArray(parsed.questions) ? parsed.questions
    .map((q: any) => ({
      q: String(q?.q ?? '').trim(),
      choices: Array.isArray(q?.choices) ? q.choices.map((c: any) => String(c)).filter(Boolean).slice(0, 4) : [],
      answer: Number.isInteger(q?.answer) ? q.answer : 0,
      explain: q?.explain ? String(q.explain) : '',
    }))
    .filter((q: any) => q.q && q.choices.length >= 2 && q.answer < q.choices.length)
    : []

  const ex = parsed.exercise && typeof parsed.exercise === 'object'
    ? { prompt: String(parsed.exercise.prompt ?? '').trim(), sample_answer: parsed.exercise.sample_answer ? String(parsed.exercise.sample_answer) : '' }
    : null

  if (questions.length === 0) return NextResponse.json({ error: 'empty' }, { status: 502 })
  return NextResponse.json({ questions, exercise: ex })
}
