import { ChatMessage } from '../types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.medlens.healthcare';
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const MULTILINGUAL_RESPONSES: Record<string, Record<string, string>> = {
  en: {
    greeting: "Hello, I am your MedLens Assistant. How can I help you today? You can ask me about dosage, side effects, or symptom checker guidelines.",
    cough: "For mild cough and cold, rest and hydration are recommended. Common OTC options include Dextromethorphan. Please consult a doctor if fever exceeds 101°F or lasts more than 3 days.",
    default: "Thank you for sharing. Please monitor your symptoms. Ensure you are verified on any medicine packages. If symptoms worsen, seek medical assistance immediately."
  },
  hi: {
    greeting: "नमस्ते, मैं आपका मेडलेंस सहायक हूं। आज मैं आपकी क्या मदद कर सकता हूं? आप मुझसे खुराक, साइड इफेक्ट्स या लक्षणों के बारे में पूछ सकते हैं।",
    cough: "हल्की खांसी और जुकाम के लिए आराम और गुनगुना पानी पीने की सलाह दी जाती है। बुखार 101°F से अधिक होने पर चिकित्सक से परामर्श करें।",
    default: "साझा करने के लिए धन्यवाद। कृपया अपने लक्षणों की निगरानी करें। दवा की प्रामाणिकता जांचने के लिए स्कैनर का उपयोग करें।"
  },
  te: {
    greeting: "నమస్కారం, నేను మీ మెడ్‌లెన్స్ అసిస్టెంట్. నేను మీకు ఎలా సహాయపడగలను? మోతాదు లేదా లక్షణాల గురించి అడగండి.",
    cough: "తేలికపాటి దగ్గు మరియు జలుబు కోసం, విశ్రాంతి మరియు నీరు త్రాగడం మంచిది. లక్షణాలు తీవ్రమైతే వైద్యుడిని సంప్రదించండి.",
    default: "ధన్యవాదాలు. దయచేసి మీ లక్షణాలను గమనించండి. ఏవైనా సందேహాలుంటే వైద్యుడిని సంప్రదించండి."
  }
};

export const assistantService = {
  async sendMessage(text: string, language: string): Promise<ChatMessage> {
    try {
      // Connect directly to our FastAPI ML Assistant endpoint
      const response = await fetch('http://localhost:8000/assistant/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, language }),
      });

      if (!response.ok) {
        throw new Error('API server returned error');
      }

      const data = await response.json();
      return {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: data.text,
        timestamp: new Date().toISOString()
      };

    } catch (err) {
      console.warn("FastAPI assistant unreachable, falling back to local simulation:", err);
      // Fallback local simulation
      await delay(1200);
      const lang = MULTILINGUAL_RESPONSES[language] ? language : 'en';
      const dict = MULTILINGUAL_RESPONSES[lang];
      
      let replyText = dict.default;
      const lowerText = text.toLowerCase();
      
      if (lowerText.includes('cough') || lowerText.includes('cold') || lowerText.includes('खांसी') || lowerText.includes('దగ్గు')) {
        replyText = dict.cough;
      } else if (lowerText.includes('hello') || lowerText.includes('hi') || lowerText.includes('नमस्ते') || lowerText.includes('ஹலோ')) {
        replyText = dict.greeting;
      }

      return {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: replyText,
        timestamp: new Date().toISOString()
      };
    }
  },

  async transcribeAudio(audioBlob: Blob, language: string): Promise<string> {
    await delay(1500); // Simulate Whisper ASR
    if (language === 'hi') {
      return "मुझे दो दिन से सूखी खांसी है";
    }
    return "I have a dry cough for the last two days";
  }
};
