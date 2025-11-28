import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { SeoResult } from "../types";

// Note: Using environment variable as per instructions.
// In a real deployment, ensure process.env.API_KEY is set.
const apiKey = process.env.API_KEY || ''; 

// Helper to check if API key is present
export const hasApiKey = (): boolean => !!apiKey;

const ai = new GoogleGenAI({ apiKey });

export const generateSeoOptimization = async (content: string, topic: string): Promise<SeoResult> => {
  if (!apiKey) throw new Error("API Key missing");

  const prompt = `
    Analyze the following website content or topic and generate high-quality SEO metadata in Arabic.
    
    Topic: ${topic}
    Content Context: ${content}

    Please provide:
    1. An optimized Title (max 60 chars).
    2. A compelling Meta Description (max 160 chars).
    3. A list of 5-8 strategic Keywords.
    4. 3 brief suggestions to improve the content ranking.

    Output must be valid JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            metaDescription: { type: Type.STRING },
            keywords: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            suggestions: { type: Type.STRING }
          },
          required: ["title", "metaDescription", "keywords", "suggestions"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as SeoResult;
  } catch (error) {
    console.error("SEO Generation Error:", error);
    throw error;
  }
};

export const sendChatMessage = async (history: {role: string, parts: {text: string}[]}[], message: string): Promise<string> => {
  if (!apiKey) return "عذراً، لم يتم إعداد مفتاح API الخاص بالذكاء الاصطناعي.";

  try {
    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      history: history,
      config: {
        systemInstruction: `
          أنت 'MaxiBot'، المساعد الذكي لمنصة MaxiPres.com.
          
          عن المنصة:
          MaxiPres هي منصة متطورة لإنشاء واستضافة مواقع ووردبرس (WordPress).
          قيمنا الأساسية:
          1. السرعة (Speed): سيرفرات صاروخية وتقنيات كاش متقدمة.
          2. الجاهزية (Readiness): مواقع جاهزة بضغطة زر مع قوالب احترافية.
          3. الذكاء (Intelligence): أدوات ذكاء اصطناعي مدمجة لتحسين المحتوى والـ SEO.
          4. الملكية (Ownership): العميل يملك موقعه وبياناته 100% بدون قيود المنصات المغلقة.

          دورك:
          مساعدة العملاء في اختيار الخطة المناسبة، شرح الميزات التقنية، وتقديم نصائح حول تحسين مواقعهم.
          تحدث بلهجة عربية عصرية، احترافية، وودودة. اجعل إجاباتك مختصرة ومباشرة.
        `,
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text || "عذراً، حدث خطأ غير متوقع.";
  } catch (error) {
    console.error("Chat Error:", error);
    return "واجهت مشكلة في الاتصال بالخادم. يرجى المحاولة لاحقاً.";
  }
};