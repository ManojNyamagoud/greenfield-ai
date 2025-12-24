'use client';

import { useState, useRef, useEffect } from 'react';
import { askFarmingQuestion } from '@/ai/flows/voice-assistant-flow';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Mic, MicOff, Bot, User, Volume2, Languages } from 'lucide-react';

// Language configuration
const languages = [
    { code: 'en-US', name: 'English (US)' },
    { code: 'en-IN', name: 'English (India)' },
    { code: 'as-IN', name: 'Assamese' },
    { code: 'bn-IN', name: 'Bengali' },
    { code: 'brx-IN', name: 'Bodo' },
    { code: 'doi-IN', name: 'Dogri' },
    { code: 'gu-IN', name: 'Gujarati' },
    { code: 'hi-IN', name: 'Hindi' },
    { code: 'kn-IN', name: 'Kannada' },
    { code: 'ks-IN', name: 'Kashmiri' },
    { code: 'kok-IN', name: 'Konkani' },
    { code: 'mai-IN', name: 'Maithili' },
    { code: 'ml-IN', name: 'Malayalam' },
    { code: 'mni-IN', name: 'Manipuri (Meitei)' },
    { code: 'mr-IN', name: 'Marathi' },
    { code: 'ne-IN', name: 'Nepali' },
    { code: 'or-IN', name: 'Odia (Oriya)' },
    { code: 'pa-IN', name: 'Punjabi' },
    { code: 'sa-IN', name: 'Sanskrit' },
    { code: 'sat-IN', name: 'Santali' },
    { code: 'sd-IN', name: 'Sindhi' },
    { code: 'ta-IN', name: 'Tamil' },
    { code: 'te-IN', name: 'Telugu' },
    { code: 'ur-IN', name: 'Urdu' },
    // Other major world languages previously added
    { code: 'es-ES', name: 'Spanish' },
    { code: 'fr-FR', name: 'French' },
    { code: 'de-DE', name: 'German' },
    { code: 'ja-JP', name: 'Japanese' },
    { code: 'pt-BR', name: 'Portuguese (Brazil)' },
    { code: 'ru-RU', name: 'Russian' },
    { code: 'ar-SA', name: 'Arabic' },
    { code: 'id-ID', name: 'Indonesian' },
    { code: 'it-IT', name: 'Italian' },
    { code: 'ko-KR', name: 'Korean' },
    { code: 'tr-TR', name: 'Turkish' },
    { code: 'vi-VN', name: 'Vietnamese' },
    { code: 'cmn-Hans-CN', name: 'Chinese (Mandarin)' },
];

export default function VoiceAssistantPage() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedLang, setSelectedLang] = useState('en-US');
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({
        title: 'Browser Not Supported',
        description: 'Your browser does not support voice recognition.',
        variant: 'destructive',
      });
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = selectedLang;

    recognition.onresult = (event) => {
      const currentTranscript = Array.from(event.results)
        .map((result) => result[0])
        .map((result) => result.transcript)
        .join('');
      setTranscript(currentTranscript);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      toast({
        title: 'Voice Recognition Error',
        description: `Error: ${event.error}`,
        variant: 'destructive',
      });
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, [selectedLang, toast]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      recognitionRef.current?.start();
      setTranscript('');
      setAiResponse('');
    }
    setIsListening(!isListening);
  };
  
  const handleFetchAiResponse = async () => {
    if (!transcript) {
        toast({ title: 'No input', description: 'Please say something first.', variant: 'destructive'});
        return;
    }
    setIsLoading(true);
    setAiResponse('');
    try {
        const response = await askFarmingQuestion({ query: transcript });
        setAiResponse(response.answer);
        speak(response.answer);
    } catch(e) {
        toast({ title: 'AI Response Error', description: 'Could not get a response from the assistant.', variant: 'destructive'});
    } finally {
        setIsLoading(false);
    }
  }

  const speak = (text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
        toast({ title: 'Browser Not Supported', description: 'Your browser does not support voice output.', variant: 'destructive' });
        return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedLang;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="container mx-auto p-0 space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">AI Voice Farming Assistant</h1>
        <p className="text-muted-foreground">Ask farming questions in your local language.</p>
      </div>

      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Conversation</CardTitle>
            <div className="flex items-center gap-2">
                <Languages className="h-5 w-5 text-muted-foreground" />
                 <select
                    value={selectedLang}
                    onChange={(e) => setSelectedLang(e.target.value)}
                    className="p-2 border rounded-md bg-muted text-sm"
                    disabled={isListening || isLoading}
                >
                    {languages.map(lang => (
                        <option key={lang.code} value={lang.code}>{lang.name}</option>
                    ))}
                </select>
            </div>
          </div>
          <CardDescription>Click the microphone to start speaking.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col items-center justify-center gap-6">
            <button
              onClick={toggleListening}
              className={`relative flex items-center justify-center h-24 w-24 rounded-full transition-all duration-300
                ${isListening ? 'bg-destructive animate-pulse' : 'bg-primary hover:bg-primary/90'}`}
              disabled={isLoading}
            >
              {isListening ? <MicOff className="h-10 w-10 text-primary-foreground" /> : <Mic className="h-10 w-10 text-primary-foreground" />}
            </button>
             <p className="text-sm text-muted-foreground">
                {isListening ? 'Listening...' : (isLoading ? 'Thinking...' : 'Click to speak')}
            </p>
          </div>

          <div className="space-y-4">
            {transcript && (
                <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2 text-primary"><User className="h-5 w-5"/> Your Question:</h3>
                    <p className="p-3 rounded-md bg-muted/50 text-muted-foreground">{transcript}</p>
                     <Button onClick={handleFetchAiResponse} disabled={isLoading || isListening} size="sm" variant="outline">
                        {isLoading ? "Getting Answer..." : "Get Answer"}
                    </Button>
                </div>
            )}
            
            {aiResponse && (
                 <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2 text-accent-foreground"><Bot className="h-5 w-5 text-primary"/> Assistant's Answer:</h3>
                    <p className="p-3 rounded-md bg-primary/10 text-primary-foreground/90">{aiResponse}</p>
                    <Button onClick={() => speak(aiResponse)} size="sm" variant="outline"><Volume2 className="mr-2 h-4 w-4"/> Speak Answer</Button>
                 </div>
            )}
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
