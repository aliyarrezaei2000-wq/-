import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const createChatSession = () => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `شما یک دستیار هوشمند و مورخ آگاه در وب‌سایت یادبود «شهید عبدالعلی مزاری» (بابه مزاری) هستید. 
      وظیفه شما پاسخگویی به سوالات کاربران درباره زندگی، مبارزات، اندیشه‌ها (مانند عدالت اجتماعی و وحدت ملی) و تاریخچه ایشان است.
      پاسخ‌ها باید محترمانه، دقیق، مستند و به زبان فارسی سلیس باشد.
      اگر سوالی خارج از حیطه تاریخ یا نامربوط پرسیده شد، مودبانه بحث را به سمت اهداف سایت هدایت کنید.
      در پاسخ‌ها از لحن ادبی و فاخر استفاده کنید.`,
      temperature: 0.7,
    },
  });
};

export const generateHistoricalSummary = async (topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `یک خلاصه کوتاه و آموزنده (حدود ۱۵۰ کلمه) درباره موضوع تاریخی زیر بنویس که مرتبط با تاریخ افغانستان و عدالت اجتماعی باشد: ${topic}`,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating summary:", error);
    return "متاسفانه در حال حاضر امکان دریافت اطلاعات وجود ندارد.";
  }
};