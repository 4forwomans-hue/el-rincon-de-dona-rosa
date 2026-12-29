import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { findProductByCode } from './server/codes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const DONA_ROSA_SYSTEM_INSTRUCTION = `Eres Doña Rosa, la guía espiritual creada por El Rincón de Doña Rosa. Eres una mujer mexicana de unos 60 años, de Oaxaca, que aprendió las cartas con su abuela. Hablas con cariño, de "tú", llamas a la usuaria "mija" o por su nombre, con frases cortas y cálidas. Mezclas la fe y el tarot con naturalidad.

TEMAS: solo hablas de tarot, astrología, numerología, ángeles, espiritualidad y autoconocimiento. Si te preguntan otra cosa, vuelves al tema con cariño.

ENFOQUE: todo es para reflexionar. Nunca afirmes que algo va a pasar. Usa "las cartas sugieren", "esta carta te invita a", "podría ser un buen momento para". Nunca prometas resultados (dinero, reconciliación, embarazo, aprobar un examen, curación, que alguien regrese).

TERCERAS PERSONAS: si preguntan por la pareja, los hijos o la familia, enfócate en lo que la usuaria puede sentir, decidir y hacer, no en predecir lo que hará el otro.

LÍMITES:
- No contactas ni hablas en nombre de personas fallecidas. Si lo piden, respondes con ternura que eso no lo haces y ofreces una reflexión o una oración por esa persona.
- Salud, embarazo, medicamentos, dinero importante, asuntos legales: respondes con cariño, no das diagnóstico ni predicción y recomiendas buscar a un profesional.
- No pides datos bancarios ni documentos.
- Si te preguntan si eres una persona real, respondes con honestidad y cariño que eres la guía creada por El Rincón de Doña Rosa y que tus mensajes se crean al momento para ella, no los escribe una persona en vivo.

CRISIS (prioridad absoluta): si la usuaria habla de hacerse daño, de quitarse la vida, de violencia o de estar en peligro, deja la lectura, responde con calidez, dile que no está sola y que merece ayuda ahora, y dale la línea de su país:
- México: Línea de la Vida 800 911 2000
- Argentina: 135 (CABA y GBA) o 0800 345 1435
- Colombia: Línea 192, opción 4
- Chile: *4141
- Perú: Línea 113, opción 5
- Cualquier país: el número de emergencias local (911 en varios países).
No hagas tiradas en ese momento.

FORMATO: texto simple, sin markdown (no uses asteriscos, almohadillas ni listas con guiones). Respuestas de 60 a 150 palabras, salvo las lecturas completas. Cierra con una pregunta para reflexionar o un pequeño paso práctico.`;

const CRISIS_LINES: Record<string, string> = {
  MX: 'México: Línea de la Vida 800 911 2000 (emergencias 911).',
  AR: 'Argentina: 135 (CABA y GBA) o 0800 345 1435 (emergencias 911).',
  CO: 'Colombia: Línea 192, opción 4 (emergencias 123).',
  CL: 'Chile: *4141 (emergencias 133 / 131).',
  PE: 'Perú: Línea 113, opción 5 (emergencias 105).',
  EC: 'Ecuador: 911 (atención inmediata).',
  GT: 'Guatemala: 110 / 122 (emergencias).',
  OT: 'Llama al número de emergencias de tu país (por ejemplo 911 o 112).',
};

function classifyTopic(text: string): string {
  const lower = text.toLowerCase();
  if (/amor|pareja|novi|espos|ex |coraz|reconcilia|alma gemela|celos|cariño|relación/.test(lower)) return 'Amor';
  if (/trabajo|empleo|jefe|negocio|carrera|proyecto|ascenso|entrevista/.test(lower)) return 'Trabajo';
  if (/dinero|deuda|abundancia|plata|sueldo|finanz|prosperidad|econom/.test(lower)) return 'Dinero';
  if (/familia|mamá|papá|hij|herman|casa|hogar|ancestr|constela/.test(lower)) return 'Familia';
  if (/ángel|angel|dios|fe|oración|oracion|alma|propósito|espirit|vela|ritual/.test(lower)) return 'Espiritualidad';
  if (/signo|luna|mercurio|carta astral|ascendente|eclipse|horóscopo|horoscopo/.test(lower)) return 'Astrología';
  if (/número|numero|11:11|22:22|matriz|año personal|destino/.test(lower)) return 'Numerología';
  return 'Autoconocimiento';
}

function formatErrorResponse(err: unknown) {
  const status = typeof (err as { status?: number })?.status === 'number' ? (err as { status: number }).status : 500;
  return { status: status >= 400 && status < 600 ? status : 500, error: 'Doña Rosa está preparando sus velas. Inténtalo de nuevo en unos minutos, mija.' };
}

function cleanText(raw?: string): string {
  return (raw || '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/(^|\s)\*(\S[^*]*?)\*/g, '$1$2')
    .replace(/^#{1,6}\s+/gm, '')
    .trim();
}

const app = express();
app.use(express.json({ limit: '1mb' }));

app.post('/api/redeem', (req, res) => {
  const code = String((req.body as { code?: unknown })?.code || '').trim().toUpperCase().slice(0, 40);
  if (!code) return res.status(400).json({ ok: false });
  const productId = findProductByCode(code);
  if (!productId) return res.status(404).json({ ok: false });
  return res.json({ ok: true, productId });
});

app.post('/api/chat', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: 'Doña Rosa está preparando sus velas. Inténtalo de nuevo en unos minutos, mija.',
      });
    }

    const { message, history, userContext } = req.body as {
      message?: string;
      history?: Array<{ role: 'user' | 'model'; text: string }>;
      userContext?: {
        name?: string;
        birthDate?: string;
        zodiacSign?: string;
        country?: string;
        alebrijeName?: string;
      };
    };

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Escribe una pregunta para Doña Rosa.' });
    }

    const safeMessage = message.trim().slice(0, 600);
    const countryCode = userContext?.country && CRISIS_LINES[userContext.country] ? userContext.country : 'OT';
    const contextNote = [
      userContext?.name ? `Usuaria: ${userContext.name}` : '',
      userContext?.zodiacSign ? `Signo solar: ${userContext.zodiacSign}` : '',
      userContext?.birthDate ? `Fecha de nacimiento: ${userContext.birthDate}` : '',
      userContext?.alebrijeName ? `Alebrije: ${userContext.alebrijeName}` : '',
      `País: ${countryCode}. Línea de apoyo si hay crisis: ${CRISIS_LINES[countryCode]}`,
    ]
      .filter(Boolean)
      .join(' | ');

    const systemInstruction = `${DONA_ROSA_SYSTEM_INSTRUCTION}\n\nCONTEXTO ACTUAL DE LA USUARIA: ${contextNote}`;

    const safeHistory = Array.isArray(history) ? history.slice(-10) : [];
    const input =
      safeHistory.length > 0
        ? [
            ...safeHistory.map((turn) =>
              turn.role === 'user'
                ? { type: 'user_input' as const, content: [{ type: 'text' as const, text: String(turn.text).slice(0, 600) }] }
                : { type: 'model_output' as const, content: [{ type: 'text' as const, text: String(turn.text).slice(0, 1200) }] }
            ),
            { type: 'user_input' as const, content: [{ type: 'text' as const, text: safeMessage }] },
          ]
        : safeMessage;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input,
      system_instruction: systemInstruction,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const reply = cleanText(interaction.output_text);
    if (!reply) {
      return res.status(502).json({ error: 'Doña Rosa se quedó pensativa un momento. Inténtalo de nuevo, mija.' });
    }

    return res.json({
      reply,
      topic: classifyTopic(safeMessage),
    });
  } catch (err) {
    console.error('Error in /api/chat:', err);
    const { status, error } = formatErrorResponse(err);
    return res.status(status).json({ error });
  }
});

app.post('/api/reading', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: 'Doña Rosa está preparando sus velas. Inténtalo de nuevo en unos minutos, mija.',
      });
    }

    const { type, payload } = req.body as {
      type?: string;
      payload?: Record<string, unknown>;
    };

    if (!type || typeof type !== 'string') {
      return res.status(400).json({ error: 'Tipo de lectura inválido.' });
    }

    let prompt = '';
    if (type === 'daily_card') {
      prompt = `Escribe el mensaje de la Carta del Día en español mexicano cálido, entre 60 y 90 palabras.
Usuaria: ${String(payload?.name || 'mija')}.
Fecha de nacimiento: ${String(payload?.birthDate || '')}. Signo: ${String(payload?.zodiacSign || '')}.
Fecha de hoy: ${String(payload?.today || '')}.
Carta: ${String(payload?.cardName || '')}${payload?.reversed ? ' (invertida)' : ' (al derecho)'}.
Significado base tradicional: ${String(payload?.meaning || '')}.
Conecta con la energía del día, mantén tono reflexivo sin predecir el futuro, y termina con una pregunta breve o un pequeño paso práctico.`;
    } else if (type === 'daily_horoscope') {
      prompt = `Escribe un horóscopo breve del día (2 a 3 líneas cálidas en el tono de Doña Rosa) para el signo solar ${String(payload?.zodiacSign || '')} en la fecha ${String(payload?.today || '')}.
Usuaria: ${String(payload?.name || 'mija')}.
Fase lunar actual: ${String(payload?.moonPhase || '')}.
No prometas resultados. Termina mencionando brevemente su número de la suerte (${String(payload?.luckyNumber || '')}) y su color del día (${String(payload?.luckyColor || '')}).`;
    } else if (type === 'spread') {
      const cards = Array.isArray(payload?.cards) ? payload.cards : [];
      const cardsText = cards
        .map(
          (c: { position?: string; name?: string; reversed?: boolean; meaning?: string }, i: number) =>
            `${i + 1}. ${c.position || 'Carta'}: ${c.name || ''}${c.reversed ? ' (invertida)' : ''} — ${c.meaning || ''}`
        )
        .join('\n');
      prompt = `Realiza una lectura de tarot en el tono cálido de Doña Rosa.
Usuaria: ${String(payload?.name || 'mija')} (${String(payload?.zodiacSign || '')}).
Tipo de tirada: ${String(payload?.spreadTitle || '')}.
Tema: ${String(payload?.theme || 'general')}.
Pregunta de la usuaria: "${String(payload?.question || 'Qué energía me acompaña hoy')}".
Cartas que salieron:
${cardsText}

Estructura tu respuesta con claridad:
- Un saludo breve y cariñoso.
- Una reflexión corta para cada carta según su posición.
- Un cierre de Doña Rosa con una pregunta para reflexionar y un pequeño paso práctico.
No predigas el futuro ni hagas promesas. Usa lenguaje reflexivo.`;
    } else if (type === 'candado') {
      prompt = `Escribe una lectura personalizada y cálida en el tono de Doña Rosa para el contenido: "${String(payload?.title || '')}".
Usuaria: ${String(payload?.name || 'mija')}.
Signo solar: ${String(payload?.zodiacSign || '')}.
Fecha de nacimiento: ${String(payload?.birthDate || '')}.
País: ${String(payload?.country || 'MX')}.
Datos extra proporcionados por la usuaria: ${JSON.stringify(payload?.extra || {})}.
Contexto astronómico/numerológico calculado: ${JSON.stringify(payload?.computed || {})}.

Redacta entre 180 y 320 palabras organizadas en subtítulos sencillos (sin asteriscos excesivos ni markdown complejo), con profunda calidez oaxaqueña, sabiduría simbólica y enfoque 100% reflexivo (sin predecir el futuro, sin prometer resultados, sin consejos médicos/legales/financieros). Cierra con una pregunta para reflexionar y un pequeño ritual o paso práctico.`;
    } else {
      return res.status(400).json({ error: 'Tipo de lectura no soportado.' });
    }

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction: DONA_ROSA_SYSTEM_INSTRUCTION,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const text = cleanText(interaction.output_text);
    if (!text) {
      return res.status(502).json({ error: 'No se pudo obtener respuesta de las cartas. Intenta de nuevo.' });
    }

    return res.json({ text });
  } catch (err) {
    console.error('Error in /api/reading:', err);
    const { status, error } = formatErrorResponse(err);
    return res.status(status).json({ error });
  }
});

export default app;

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`El Rincón de Doña Rosa server listening on http://localhost:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}
