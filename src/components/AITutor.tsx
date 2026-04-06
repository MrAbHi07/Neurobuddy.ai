'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { Bot, Send, User, Mic, Volume2, VolumeX } from 'lucide-react';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};

export default function AITutor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I am NeuroBuddy, your AI Tutor. Ask me any questions about cognitive training, learning, or how our tasks help improve your brain!'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const endRef = useRef<HTMLDivElement>(null);
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const handleListen = () => {
    if (isListening) return;
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    
    recognition.start();
  };

  const speak = (text: string) => {
    if (!voiceEnabled || !window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  const toggleVoice = () => {
    if (voiceEnabled) {
      window.speechSynthesis?.cancel();
    }
    setVoiceEnabled(!voiceEnabled);
  };

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: userMsg }]);
    setInput('');
    setIsTyping(true);

    try {
        // Attempt to call the new API Route (if it exists)
        const response = await fetch('/api/tutor', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: userMsg })
        });
        
        if (response.ok) {
            const data = await response.json();
            const aiResponse = data.response || data.reply || "I didn't quite catch that.";
            setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: aiResponse }]);
            setIsTyping(false);
            speak(aiResponse);
            return;
        } else {
            console.error("Failed to fetch from /api/tutor", response.status);
        }
    } catch(err) {
        // Fallback to local heuristic if API fails or doesn't exist
        console.error("API error:", err);
    }

    // Mock AI response delay fallback
    setTimeout(() => {
      let aiResponse = "That's an interesting point! Cognitive training involves consistent practice to see neuroplastic results.";
      const lowerInput = userMsg.toLowerCase();

      if (lowerInput.includes('memory')) {
        aiResponse = "Memory games test your working memory and visual recall. By forcing your brain to temporarily hold spatial information, you strengthen neural pathways in your hippocampus.";
      } else if (lowerInput.includes('reaction') || lowerInput.includes('speed')) {
        aiResponse = "Reaction time measures the speed at which your brain crosses the threshold between visual perception and motor execution. It's crucial for attention.";
      } else if (lowerInput.includes('pattern')) {
        aiResponse = "Pattern recognition tasks challenge your fluid intelligence and cognitive flexibility. Identifying sequences is deeply tied to logical reasoning.";
      } else if (lowerInput.includes('reading')) {
        aiResponse = "Reading assessments measure your language comprehension structures and logical extraction abilities.";
      }

      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: aiResponse }]);
      setIsTyping(false);
      speak(aiResponse);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12 max-w-4xl flex flex-col h-[calc(100vh-64px)]">
        <div className="mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl">
                    <Bot className="w-8 h-8" />
                </div>
                <div>
                    <h1 className="text-3xl font-extrabold text-primary">AI Tutor</h1>
                    <p className="text-muted-foreground text-sm">Ask questions and get explanations.</p>
                </div>
            </div>
            <Button 
                variant="outline"
                onClick={toggleVoice}
                className={voiceEnabled ? 'bg-primary/5 text-primary border-primary/20' : ''}
            >
                {voiceEnabled ? <Volume2 className="w-4 h-4 mr-2" /> : <VolumeX className="w-4 h-4 mr-2" />}
                {voiceEnabled ? 'Voice ON' : 'Voice OFF'}
            </Button>
        </div>

        <Card className="flex-grow flex flex-col shadow-sm border border-border overflow-hidden">
          <CardContent className="flex-grow flex flex-col p-4 md:p-6 overflow-hidden">
             
             {/* Chat History */}
             <div className="flex-grow overflow-y-auto space-y-6 pr-4 mb-4 pb-4">
                {messages.map(msg => (
                  <div key={msg.id} className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted border text-muted-foreground'}`}>
                        {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    <div className={`p-4 rounded-2xl ${msg.role === 'user' ? 'bg-primary text-primary-foreground rounded-tr-none' : 'bg-muted/50 border rounded-tl-none'}`}>
                        <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-3 max-w-[85%]">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-muted border text-muted-foreground">
                        <Bot className="w-4 h-4" />
                    </div>
                    <div className="p-4 rounded-2xl bg-muted/50 border rounded-tl-none flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce delay-75"></span>
                        <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce delay-150"></span>
                        <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce delay-300"></span>
                    </div>
                  </div>
                )}
                <div ref={endRef} />
             </div>

             {/* Input Area */}
             <form onSubmit={handleSend} className="relative mt-auto border-t pt-4">
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="w-full bg-muted/30 border border-input rounded-full pl-6 pr-28 py-4 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 mt-2 flex gap-1 items-center">
                    <Button 
                        type="button" 
                        onClick={handleListen}
                        variant={isListening ? "default" : "ghost"}
                        size="icon" 
                        className={`rounded-full w-10 h-10 ${isListening ? 'animate-pulse bg-red-500 hover:bg-red-600' : ''}`}
                        title="Voice Input"
                    >
                        <Mic className="w-4 h-4" />
                    </Button>
                    <Button 
                       type="submit" 
                       disabled={!input.trim() || isTyping} 
                       size="icon" 
                       className="rounded-full w-10 h-10"
                    >
                        <Send className="w-4 h-4" />
                    </Button>
                </div>
             </form>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
