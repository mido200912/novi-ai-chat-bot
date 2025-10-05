// ✅ استبدال كامل لكود Gemini القديم
// هذا الكود يتصل مباشرة بـ Kepler AI API الجديد (FastAPI)

export async function askKepler(question) {
  try {
    // 🔹 عنوان الـ API بتاعك (محلي أو بعد النشر على Render/Vercel)
    const baseUrl = import.meta.env.VITE_KEPLER_API_URL || "http://127.0.0.1:8000";

    // إرسال السؤال إلى API FastAPI
    const response = await fetch(`${baseUrl}/ask`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: question }),
    });

    // لو حصل خطأ في الاتصال
    if (!response.ok) {
      throw new Error(`❌ فشل الاتصال بـ Kepler API، الكود: ${response.status}`);
    }

    // قراءة الرد
    const data = await response.json();

    // أرجع الإجابة النصية (مهما كان شكل الـ response)
    if (typeof data === "string") return data;
    if (data.answer) return data.answer;
    if (data.response) return data.response;

    return "🤖 لم أستطع العثور على إجابة مناسبة من بيانات كبلر.";
  } catch (error) {
    console.error("⚠️ خطأ أثناء الاتصال بـ Kepler API:", error);
    return "🚨 حدث خطأ أثناء الاتصال بنظام Kepler. حاول لاحقاً.";
  }
}

// 🔸 ملاحظة:
// يمكنك استدعاء askKepler في أي مكان بالفرونت بهذا الشكل:
// const answer = await askKepler("ايه أقرب كوكب خارجي ممكن يكون فيه مية سائلة؟");

