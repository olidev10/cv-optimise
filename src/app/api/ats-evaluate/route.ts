import { NextRequest, NextResponse } from "next/server";
import { ResumeData } from "@/lib/types";

export interface ATSRequest {
  resume: ResumeData;
  jobDescription: string;
}

export interface ATSResult {
  originalScore: number;
  originalFeedback: string[];
  optimizedResume: ResumeData;
  optimizedScore: number;
  improvements: string[];
}

const SYSTEM_PROMPT = `You are an expert ATS (Applicant Tracking System) analyst and professional CV writer.
Your job is to:
1. Score a given resume against a job description (0–100 ATS compatibility score).
2. Return an optimised version of the resume JSON that improves the ATS score by:
   - Adding or reinforcing missing keywords from the job description (inside bullets, summary, skill items)
   - Strengthening bullet points with measurable impact where possible
   - Adjusting the job title / subtitle to better match the role
   - Never inventing fake companies, schools, dates, or credentials
   - Keeping the exact same JSON structure as the input

Always respond with a single valid JSON object — no markdown, no prose, no code fences.`;

const USER_PROMPT = (resume: ResumeData, jobDescription: string) => `
## Job Description
${jobDescription}

## Current Resume (JSON)
${JSON.stringify(resume, null, 2)}

## Task
Return ONLY a JSON object with this exact shape:
{
  "originalScore": <number 0-100>,
  "originalFeedback": [<string>, ...],   // 3-5 reasons the current resume falls short
  "optimizedResume": { ...same structure as input resume, optimised },
  "optimizedScore": <number 0-100>,
  "improvements": [<string>, ...]         // 3-6 specific changes made
}
`;

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey || apiKey === "your_openai_api_key_here") {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not configured in .env.local" },
      { status: 500 }
    );
  }

  let body: ATSRequest;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { resume, jobDescription } = body;
  if (!resume || !jobDescription?.trim()) {
    return NextResponse.json(
      { error: "Both resume and jobDescription are required" },
      { status: 400 }
    );
  }

  const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o",
      response_format: { type: "json_object" },
      temperature: 0.3,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: USER_PROMPT(resume, jobDescription) },
      ],
    }),
  });

  if (!openaiRes.ok) {
    const err = await openaiRes.text();
    return NextResponse.json(
      { error: `OpenAI error ${openaiRes.status}: ${err}` },
      { status: 502 }
    );
  }

  const openaiData = await openaiRes.json();
  const content = openaiData.choices?.[0]?.message?.content;

  if (!content) {
    return NextResponse.json(
      { error: "Empty response from OpenAI" },
      { status: 502 }
    );
  }

  let result: ATSResult;
  try {
    result = JSON.parse(content);
  } catch {
    return NextResponse.json(
      { error: "OpenAI returned non-JSON content", raw: content },
      { status: 502 }
    );
  }

  // Preserve original id/meta so the optimised resume slots into the app correctly
  result.optimizedResume.id = resume.id;
  result.optimizedResume.meta = {
    ...resume.meta,
    title: `${resume.meta.title} (ATS optimisé)`,
    updatedAt: new Date().toISOString(),
  };

  return NextResponse.json(result);
}
