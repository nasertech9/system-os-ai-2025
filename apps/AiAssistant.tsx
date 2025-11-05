
import React, { useState, useRef, useEffect } from 'react';
import type { AppProps } from '../types';
import { getAiResponse } from '../services/geminiService';

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

const AiAssistant: React.FC<AppProps> = ({ onClose, executeCommand, settings }) => {
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'ai', text: 'Hello! I am Aura, your OS assistant. How can I help you?' },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  useEffect(() => {
    // FIX: Cast window to `any` to access non-standard SpeechRecognition APIs and prevent TypeScript errors.
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.lang = 'en-US';
      recognitionRef.current.interimResults = false;
      recognitionRef.current.maxAlternatives = 1;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        handleSubmit(transcript);
      };

      recognitionRef.current.onspeechend = () => {
        setIsListening(false);
      };
      
      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };
    }
  }, []);

  const handleVoiceInput = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else if (recognitionRef.current) {
      recognitionRef.current.start();
      setIsListening(true);
    } else {
        alert("Speech recognition is not supported in your browser.");
    }
  };

  const speak = (text: string) => {
    if (settings.aiVoice && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSubmit = async (prompt: string) => {
    if (!prompt.trim() || isLoading) return;

    const userMessage: Message = { sender: 'user', text: prompt };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const lowerCasePrompt = prompt.toLowerCase();
    
    // Command parsing
    if (lowerCasePrompt.includes('open terminal')) {
        executeCommand('open', 'terminal');
        const aiResponse = "Opening Terminal.";
        setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
        speak(aiResponse);
    } else if (lowerCasePrompt.includes('open file') || lowerCasePrompt.includes('show my files')) {
        executeCommand('open', 'file-explorer');
        const aiResponse = "Sure, opening the File Explorer now.";
        setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
        speak(aiResponse);
    } else if (lowerCasePrompt.includes('change wallpaper')) {
        executeCommand('change-wallpaper');
        const aiResponse = "Wallpaper has been changed. A fresh look!";
        setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
        speak(aiResponse);
    } else if (lowerCasePrompt.includes('open settings')) {
        executeCommand('open', 'settings');
        const aiResponse = "Opening system settings.";
        setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
        speak(aiResponse);
    } else {
        const aiResponse = await getAiResponse(prompt);
        setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
        speak(aiResponse);
    }

    setIsLoading(false);
  };

  return (
    <div className="h-full flex flex-col bg-gray-900/50 text-white p-2">
      <div className="flex-grow overflow-y-auto pr-2 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-lg ${msg.sender === 'user' ? 'bg-cyan-700' : 'bg-gray-700'}`}>
              <p className="text-sm">{msg.text}</p>
            </div>
          </div>
        ))}
         {isLoading && <div className="flex justify-start"><div className="p-3 rounded-lg bg-gray-700"><div className="flex space-x-1"><div className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse"></div><div className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse delay-75"></div><div className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse delay-150"></div></div></div></div>}
        <div ref={chatEndRef} />
      </div>
      <div className="mt-4 flex items-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSubmit(input)}
          className="flex-grow bg-gray-800 border border-cyan-700 rounded-l-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
          placeholder="Ask Aura anything..."
          disabled={isLoading}
        />
        <button
          onClick={handleVoiceInput}
          className={`px-4 py-2 border-y border-cyan-700 transition-colors ${isListening ? 'bg-red-500' : 'bg-gray-700 hover:bg-gray-600'}`}
        >
         🎤
        </button>
        <button
          onClick={() => handleSubmit(input)}
          className="bg-cyan-600 hover:bg-cyan-500 text-black font-bold py-2 px-4 rounded-r-md transition-colors"
          disabled={isLoading}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default AiAssistant;
