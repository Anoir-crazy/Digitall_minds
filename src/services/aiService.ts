import { supabase } from '../lib/supabase';
import { platformRepository } from './platformRepository';

export interface AiReply {
  answer: string;
  intent: 'creative' | 'tech' | 'business' | 'learning' | 'marketplace' | 'support';
  confidence: number;
}

const edgeFunctionName = import.meta.env.VITE_AI_EDGE_FUNCTION || 'ai-router';

const localAnalyze = (prompt: string, lang: 'ar' | 'en'): AiReply => {
  const text = prompt.toLowerCase();
  const isAr = lang === 'ar';

  if (text.includes('شعار') || text.includes('هوية') || text.includes('تصميم') || text.includes('content') || text.includes('logo')) {
    return {
      intent: 'creative',
      confidence: 0.91,
      answer: isAr
        ? 'تحليلي: تحتاج إلى Creative & Media Hub. أنصحك بباقة الهوية البصرية ثم خطة محتوى شهرية وربطها بحملة إعلانية. يمكنني أيضاً تجهيز Brief واضح للمصمم.'
        : 'Analysis: you need Creative & Media Hub. I recommend brand identity first, then a monthly content plan connected to ads. I can also prepare a design brief.'
    };
  }

  if (text.includes('موقع') || text.includes('تطبيق') || text.includes('متجر') || text.includes('app') || text.includes('website') || text.includes('erp')) {
    return {
      intent: 'tech',
      confidence: 0.93,
      answer: isAr
        ? 'تحليلي: أنت تحتاج Tech & Development Hub. أفضل مسار هو تحديد المتطلبات، تصميم واجهة UX، ثم بناء MVP قابل للتوسع مع لوحة إدارة وقاعدة بيانات.'
        : 'Analysis: you need Tech & Development Hub. Best path: requirements, UX design, then scalable MVP with admin dashboard and database.'
    };
  }

  if (text.includes('استثمار') || text.includes('تمويل') || text.includes('مستثمر') || text.includes('invest')) {
    return {
      intent: 'business',
      confidence: 0.88,
      answer: isAr
        ? 'تحليلي: أنت في Business & Growth Hub. نحتاج Pitch Deck، نموذج مالي، تقييم المخاطر، ثم مطابقة ذكية مع مستثمرين مناسبين.'
        : 'Analysis: you are in Business & Growth Hub. You need a pitch deck, financial model, risk analysis, then investor matching.'
    };
  }

  if (text.includes('دورة') || text.includes('تعلم') || text.includes('تكوين') || text.includes('course') || text.includes('learn')) {
    return {
      intent: 'learning',
      confidence: 0.86,
      answer: isAr
        ? 'تحليلي: أنسب قسم لك هو Learning & Community Hub. ابدأ بمسار تدريبي عملي ثم طبق على مشروع حقيقي داخل المنصة.'
        : 'Analysis: Learning & Community Hub is best for you. Start with a practical path then apply it on a real project inside the platform.'
    };
  }

  if (text.includes('تأجير') || text.includes('شراء') || text.includes('كاميرا') || text.includes('سيارة') || text.includes('rent') || text.includes('buy')) {
    return {
      intent: 'marketplace',
      confidence: 0.89,
      answer: isAr
        ? 'تحليلي: طلبك مناسب لمتجر Tajeer Dz التابع للمنصة. يمكنك البحث عن المنتج، تحديد مدة التأجير، ثم توليد فاتورة وعقد عند الدفع.'
        : 'Analysis: your request fits Tajeer Dz store. Search the item, select rental duration, then generate invoice and contract at checkout.'
    };
  }

  return {
    intent: 'support',
    confidence: 0.74,
    answer: isAr
      ? 'فهمت طلبك. يمكنني توجيهك إلى الخدمة المناسبة أو اقتراح خطة تنفيذ. أخبرني هل تريد خدمة، متجر، استثمار، أم تعلم؟'
      : 'I understand. I can route you to the right service or suggest an execution plan. Tell me: service, store, investment, or learning?'
  };
};

export const aiService = {
  async ask(prompt: string, lang: 'ar' | 'en'): Promise<AiReply> {
    if (supabase) {
      try {
        const { data, error } = await supabase.functions.invoke(edgeFunctionName, {
          body: { prompt, lang, platform: 'Digital Mind Hub', store: 'Tajeer Dz' }
        });
        if (!error && data?.answer) {
          const reply = {
            answer: data.answer,
            intent: data.intent || 'support',
            confidence: data.confidence || 0.9
          } as AiReply;
          await platformRepository.logAiRequest({ prompt, intent: reply.intent, recommendedHub: reply.intent, confidenceScore: reply.confidence });
          return reply;
        }
      } catch {
        // Fallback silently keeps the product smooth in demo mode.
      }
    }

    const reply = localAnalyze(prompt, lang);
    await platformRepository.logAiRequest({ prompt, intent: reply.intent, recommendedHub: reply.intent, confidenceScore: reply.confidence });
    return reply;
  }
};
