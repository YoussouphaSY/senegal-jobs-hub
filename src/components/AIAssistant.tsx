import { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, User } from 'lucide-react';
import chatbotData from '../data/chatbot-data.json';

interface Message {
  text: string;
  sender: 'user' | 'bot';
}

// Search function fine-tuned with JSON data
const findAnswer = (question: string): string => {
  const lowerCaseQuestion = question.toLowerCase();
  const searchTerms = lowerCaseQuestion.split(/\s+/).filter(term => term.length > 2);

  let bestMatch = { score: 0, answer: chatbotData.default.answer };

  // Iterate over the structured chatbot data
  for (const key in chatbotData) {
    if (key === 'default') continue;

    const entry = chatbotData[key as keyof typeof chatbotData];
    if (entry && Array.isArray(entry.keywords)) {
      let currentScore = 0;
      searchTerms.forEach(term => {
        if (entry.keywords.includes(term)) {
          currentScore++;
        }
      });

      if (currentScore > bestMatch.score) {
        bestMatch = { score: currentScore, answer: entry.answer };
      }
    }
  }

  // A special check for greetings
  if (bestMatch.score === 0) {
      const isGreeting = searchTerms.some(term => chatbotData.greetings.keywords.includes(term));
      if(isGreeting) {
          return chatbotData.greetings.answer;
      }
  }

  return bestMatch.answer;
};

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      setMessages([
        {
          sender: 'bot',
          text: chatbotData.greetings.answer,
        },
      ]);
    }
  }, [isOpen]);

  const handleToggle = () => {
    setIsOpen(prev => !prev);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: Message = { text: inputValue, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Bot response logic
    setTimeout(() => {
      const answer = findAnswer(userMessage.text);
      const botResponse: Message = {
        sender: 'bot',
        text: answer,
      };
      setMessages(prev => [...prev, botResponse]);
    }, 500);
  };

  return (
    <div className='fixed bottom-5 right-5 z-50'>
      {isOpen && (
        <div className='bg-white w-80 sm:w-96 h-[450px] sm:h-[500px] rounded-2xl shadow-2xl flex flex-col border border-gray-200 dark:bg-gray-800 dark:border-gray-700 animate-in fade-in-5 slide-in-from-bottom-5 duration-300'>
          <div className='p-4 border-b dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-700 rounded-t-2xl'>
            <h3 className='font-bold text-lg text-gray-800 dark:text-white flex items-center'>
              <Bot className='mr-2 text-orange-500' /> KaziBot Assistant
            </h3>
            <button onClick={handleToggle} className='text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white'>
              <X size={20} />
            </button>
          </div>

          <div className='flex-1 p-4 overflow-y-auto space-y-4'>
            {messages.map((msg, index) => (
              <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                {msg.sender === 'bot' && (
                  <div className='w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white flex-shrink-0'>
                    <Bot size={20} />
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-3 rounded-lg shadow-sm ${msg.sender === 'user'
                      ? 'bg-orange-500 text-white rounded-br-none'
                      : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200 rounded-bl-none'
                    }`}>
                  <p className='text-sm leading-relaxed'>{msg.text}</p>
                </div>
                 {msg.sender === 'user' && (
                  <div className='w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-gray-600 dark:text-gray-300 flex-shrink-0'>
                    <User size={20} />
                  </div>
                )}
              </div>
            ))}
             <div ref={messagesEndRef} />
          </div>

          <div className='p-3 border-t dark:border-gray-700 bg-white dark:bg-gray-800 rounded-b-2xl'>
            <form onSubmit={handleSendMessage} className='flex items-center space-x-2'>
              <input
                type='text'
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder='Posez une question...'
                className='flex-1 p-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none dark:bg-gray-600 dark:border-gray-500 dark:text-white transition'
              />
              <button
                type='submit'
                className='p-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:bg-orange-300 disabled:cursor-not-allowed flex items-center justify-center transition-colors'
                disabled={!inputValue.trim()}>
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      )}
      
      {!isOpen && (
         <button
            onClick={handleToggle}
            className='bg-orange-500 text-white w-16 h-16 rounded-full shadow-xl hover:bg-orange-600 flex items-center justify-center transition-transform hover:scale-110 animate-in fade-in-5 zoom-in-95'>
            <Bot size={32} />
          </button>
      )}
    </div>
  );
}
