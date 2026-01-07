import OpenAI from "openai";
import { NextResponse } from "next/server";
import { FEEDBACK_PROMPT } from "@/services/Constants"; // use import instead of require

export async function POST(req) {
  try {
    const { conversation } = await req.json();

    if (!conversation) {
      console.warn("⚠️ No conversation received.");
      return NextResponse.json({ content: '' }, { status: 400 });
    }

    const FINAL_PROMPT = FEEDBACK_PROMPT.replace('{{conversation}}', JSON.stringify(conversation));

    const openai = new OpenAI({
      baseURL: 'https://openrouter.ai/api/v1',
      apiKey: process.env.OPENROUTER_API_KEY,
    });

    const completion = await openai.chat.completions.create({
      model: "mistralai/mistral-7b-instruct",
      messages: [{ role: 'user', 
         content: `
You are an interview evaluator.
Return ONLY valid JSON.
Do NOT include markdown, backticks, or explanations.
If you break this rule, the response is invalid.
      `.trim()
    },
    {
      role: "user",
      content: FINAL_PROMPT
    }
       ],
    });

    const content = completion.choices?.[0]?.message?.content;

    if (!content) {
      console.warn("⚠️ No content in OpenAI response:", completion);
      return NextResponse.json({ content: '' }, { status: 502 });
    }

    return NextResponse.json({ content });
  } catch (error) {
    console.error("❌ Feedback API Error:", error);
    return NextResponse.json({ content: '' }, { status: 500 });
  }
}





// import OpenAI from "openai";
// import { NextResponse } from "next/server";
// import { FEEDBACK_PROMPT } from "@/services/Constants";

// export async function POST(req) {
//   try {
//     const { conversation } = await req.json();

//     console.log("🔥 RECEIVED CONVERSATION:", conversation);

//     if (!conversation) {
//       console.warn("⚠️ No conversation received.");
//       return NextResponse.json({ content: '' }, { status: 400 });
//     }

//     const openai = new OpenAI({
//       baseURL: 'https://openrouter.ai/api/v1',
//       apiKey: process.env.OPENROUTER_API_KEY,
//     });

//     const completion = await openai.chat.completions.create({
//       model: 'mistralai/devstral-2512:free',
//       messages: [{ role: 'user', content: FEEDBACK_PROMPT + JSON.stringify(conversation) }],
//     });

//     const content =
//       completion?.choices?.[0]?.message?.content ||
//       completion?.choices?.[0]?.delta?.content ||
//       "";

//     console.log("📤 MODEL RAW CONTENT:", content);
//     console.log("📦 FULL MODEL RESPONSE:", completion);

//     if (!content) {
//       console.warn("⚠️ No content in OpenAI response:", completion);
//       return NextResponse.json({ content: '' }, { status: 502 });
//     }

//     console.log("📤 SENDING CONTENT TO FRONTEND:", content);
//     return NextResponse.json({ content });

//   } catch (error) {
//     console.log("🔥🔥 SERVER CRASH ERROR BELOW 🔥🔥");
//     console.dir(error, { depth: null });
//     return NextResponse.json({ content: "", error: error.message }, { status: 500 });
//   }
// }
