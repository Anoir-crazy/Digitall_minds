// Supabase Edge Function (Deno) - deploy with: supabase functions deploy ai-router
// Set secret: supabase secrets set OPENAI_API_KEY=your_key

import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type'
};

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const { prompt, lang, platform, store } = await req.json();
    const apiKey = Deno.env.get('OPENAI_API_KEY');
    if (!apiKey) throw new Error('OPENAI_API_KEY is not configured');

    const system = lang === 'ar'
      ? `أنت مساعد ذكي لمنصة ${platform}. المتجر التابع اسمه ${store}. أجب باحتراف، اختصر، ووجّه المستخدم إلى القسم الأنسب: creative, tech, business, learning, marketplace, support.`
      : `You are the AI assistant for ${platform}. The official store is ${store}. Answer professionally and route to: creative, tech, business, learning, marketplace, support.`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: prompt }
        ],
        temperature: 0.4
      })
    });

    const json = await response.json();
    const answer = json.choices?.[0]?.message?.content || 'No answer generated.';

    return new Response(JSON.stringify({ answer, intent: 'support', confidence: 0.92 }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
