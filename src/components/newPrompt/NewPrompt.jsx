import { useEffect, useRef, useState } from "react";
import "./newPrompt.css";
import { IKImage } from "imagekitio-react";
import Markdown from "react-markdown";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// 🚀 دالة بسيطة تتصل بـ Kepler API مباشرة
async function askKepler(question) {
  try {
    const baseUrl = import.meta.env.VITE_KEPLER_API_URL || "http://127.0.0.1:8000";
    const res = await fetch(`${baseUrl}/ask`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: question }),
    });

    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const data = await res.json();

    if (typeof data === "string") return data;
    return data.answer || data.response || "🤖 لم أجد إجابة من بيانات كبلر.";
  } catch (err) {
    console.error("⚠️ خطأ أثناء الاتصال بـ Kepler API:", err);
    return "🚨 حدث خطأ أثناء الاتصال بـ Kepler AI.";
  }
}

const NewPrompt = ({ data }) => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [img, setImg] = useState({
    isLoading: false,
    error: "",
    dbData: {},
    aiData: {},
  });

  const endRef = useRef(null);
  const formRef = useRef(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    endRef.current.scrollIntoView({ behavior: "smooth" });
  }, [question, answer, img.dbData]);

  // 🧠 حفظ المحادثة في الـ backend بعد كل إجابة
  const mutation = useMutation({
    mutationFn: () => {
      return fetch(`${import.meta.env.VITE_API_URL}/api/chats/${data._id}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: question.length ? question : undefined,
          answer,
          img: img.dbData?.filePath || undefined,
        }),
      }).then((res) => res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chat", data._id] });
      formRef.current.reset();
      setQuestion("");
      setImg({ isLoading: false, error: "", dbData: {}, aiData: {} });
    },
    onError: (err) => console.log(err),
  });

  // 🔹 دالة الإرسال لـ Kepler API
  const add = async (text, isInitial) => {
    if (!isInitial) setQuestion(text);

    try {
      // استدعاء الـ API
      setAnswer("⏳ جاري تحليل سؤالك من بيانات كبلر...");
      const keplerAnswer = await askKepler(text);
      setAnswer(keplerAnswer);

      // حفظ في الـ backend
      mutation.mutate();
    } catch (err) {
      console.log(err);
      setAnswer("⚠️ حدث خطأ أثناء تحليل السؤال.");
    }
  };

  // إرسال النموذج
  const handleSubmit = (e) => {
    e.preventDefault();
    const text = e.target.text.value.trim();
    if (!text) return;
    add(text, false);
  };

  // أول رسالة (من الـ history) تتنفذ تلقائيًا
  const hasRun = useRef(false);
  useEffect(() => {
    if (!hasRun.current && data?.history?.length === 1) {
      add(data.history[0].parts[0].text, true);
    }
    hasRun.current = true;
  }, []);

  return (
    <>
      {img.isLoading && <div>Loading...</div>}
      {img.dbData?.filePath && (
        <IKImage
          urlEndpoint={import.meta.env.VITE_IMAGE_KIT_ENDPOINT}
          path={img.dbData.filePath}
          width="380"
          transformation={[{ width: 380 }]}
        />
      )}

      {/* عرض الإجابة */}
      {answer && (
        <div className="message">
          <Markdown>{answer}</Markdown>
        </div>
      )}

      <div ref={endRef}></div>

      {/* نموذج الكتابة */}
      <form className="newForm" onSubmit={handleSubmit} ref={formRef}>
        <input type="text" name="text" placeholder="اسأل عن أي كوكب أو ظاهرة فلكية..." />
        <button type="submit">
          <img src="/arrow.png" alt="send" />
        </button>
      </form>
    </>
  );
};

export default NewPrompt;
