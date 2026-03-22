import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

const PERPLEXITY_API_KEY = "ВСТАВЬ_СЮДА_API_КЛЮЧ"

export async function POST(request: NextRequest) {
  try {
    const { message, history = [] } = await request.json()
    
    if (!message) {
      return NextResponse.json({ error: 'Напишите вопрос' }, { status: 400 })
    }

    const zai = await ZAI.create()
    
    const systemPrompt = `Ты — душевный AI-помощник. Отвечай на русском, будь тёплым и понятным. Отвечай кратко (2-4 абзаца).`

    const completion = await zai.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        ...history,
        { role: 'user', content: message }
      ],
      temperature: 0.7,
      max_tokens: 500,
    })

    return NextResponse.json({ 
      response: completion.choices[0]?.message?.content || 'Ошибка',
      success: true 
    })
  } catch (error) {
    return NextResponse.json({ error: 'Попробуйте ещё раз', success: false }, { status: 500 })
  }
}
