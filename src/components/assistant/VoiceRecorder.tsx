'use client';

import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';
import Button from '../common/Button';

interface VoiceRecorderProps {
  onRecordingComplete: (transcript: string) => void;
  language: string;
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ onRecordingComplete, language }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setTimer((t) => t + 1);
      }, 1000);
    } else {
      setTimer(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleToggleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      // Simulate transcription success
      const simulatedTranscript = 
        language === 'hi' ? "मुझे दो दिन से सूखी खांसी है" :
        language === 'te' ? "నాకు రెండు రోజులుగా పొడి దగ్గు ఉంది" :
        "I have a dry cough for the last two days";
      onRecordingComplete(simulatedTranscript);
    } else {
      setIsRecording(true);
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="flex flex-col items-center justify-center p-5 border border-brand-border bg-brand-surface-low rounded-default text-center gap-3">
      {isRecording ? (
        <div className="flex flex-col items-center gap-2">
          {/* Simulated Waveform Animation */}
          <div className="flex items-center gap-1.5 h-10 px-6">
            <span className="w-1.5 h-6 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
            <span className="w-1.5 h-10 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            <span className="w-1.5 h-4 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
            <span className="w-1.5 h-8 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
            <span className="w-1.5 h-5 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0.5s' }} />
          </div>
          <span className="text-xs font-bold text-brand-error animate-pulse font-technical">
            RECORDING: {formatTimer(timer)}
          </span>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-1">
          <span className="text-xs font-bold text-brand-text-main font-sans">
            Voice Assistant Portal
          </span>
          <span className="text-[10px] text-brand-text-muted">
            Tap mic to speak your medical query in your language.
          </span>
        </div>
      )}

      <Button
        onClick={handleToggleRecord}
        variant={isRecording ? 'danger' : 'primary'}
        size="md"
        className="rounded-full h-12 w-12 p-0 flex items-center justify-center shadow-md shrink-0"
        icon={isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
      />
    </div>
  );
};
export default VoiceRecorder;
