'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Bot, MessageCircle, AlertTriangle } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { assistantService } from '@/services/assistant.service';
import { ChatMessage } from '@/types';
import ChatWindow from '@/components/assistant/ChatWindow';
import VoiceRecorder from '@/components/assistant/VoiceRecorder';
import Loader from '@/components/common/Loader';
import Card from '@/components/common/Card';

export default function AssistantPage() {
  const router = useRouter();
  const { user, settings } = useAppStore();
  
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  const handleSendMessage = async (text: string) => {
    // Add user message
    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsAiLoading(true);

    try {
      const reply = await assistantService.sendMessage(text, settings.language);
      setMessages((prev) => [...prev, reply]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleVoiceTranscript = (transcript: string) => {
    handleSendMessage(transcript);
  };

  if (!user) {
    return <Loader fullscreen label="Authenticating session..." />;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 select-none">
      {/* Disclaimer warning banner */}
      <Card className="flex items-start gap-3 bg-amber-55/35 border-amber-100 shadow-premium" padded={true}>
        <AlertTriangle className="h-5 w-5 text-brand-warning shrink-0 mt-0.5" />
        <div className="text-xs text-brand-text-muted leading-relaxed">
          <span className="font-bold text-brand-text-main block">AI Clinical Disclaimer:</span>
          MedLens AI Triage does not diagnose conditions. OTC recommendations are guidelines. For acute chest pain, breathing difficulties, or severe conditions, seek local emergency medical help immediately.
        </div>
      </Card>

      {/* Main chat window layout */}
      <ChatWindow
        messages={messages}
        onSendMessage={handleSendMessage}
        inputValue={inputValue}
        setInputValue={setInputValue}
        isAiLoading={isAiLoading}
      />

      {/* Voice Recorder simulation portal */}
      <VoiceRecorder 
        onRecordingComplete={handleVoiceTranscript} 
        language={settings.language} 
      />
    </div>
  );
}
