import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader } from 'lucide-react';

interface ChatbotProps {
  darkMode: boolean;
}


interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const Chatbot: React.FC<ChatbotProps> = ({ darkMode }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI Health Assistant. I can help you understand symptoms, suggest possible causes, and recommend appropriate actions. What health concern would you like to discuss today?",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Simple symptom analysis logic
    if (lowerMessage.includes('headache') || lowerMessage.includes('head pain')) {
      return "I understand you're experiencing headaches. Common causes include:\n\n• Tension or stress\n• Dehydration\n• Eye strain\n• Lack of sleep\n\nRecommendations:\n• Stay hydrated\n• Get adequate rest\n• Consider stress management\n• If severe or persistent, consult a doctor\n\nWould you like to tell me more about your symptoms?";
    }
    
    if (lowerMessage.includes('fever') || lowerMessage.includes('temperature')) {
      return "Fever can indicate your body is fighting an infection. Here's what I recommend:\n\n• Monitor your temperature regularly\n• Stay hydrated with water and clear fluids\n• Get plenty of rest\n• Consider over-the-counter fever reducers if needed\n\nSeek immediate medical attention if:\n• Fever exceeds 103°F (39.4°C)\n• Accompanied by severe symptoms\n• Lasts more than 3 days\n\nAre you experiencing any other symptoms?";
    }
    
    if (lowerMessage.includes('cough') || lowerMessage.includes('cold')) {
      return "For cough and cold symptoms, consider:\n\n• Warm liquids like tea with honey\n• Throat lozenges\n• Humidifier or steam inhalation\n• Adequate rest\n\nContact a healthcare provider if:\n• Cough persists over 2 weeks\n• Fever accompanies symptoms\n• Difficulty breathing\n• Chest pain\n\nWhat type of cough are you experiencing - dry or with phlegm?";
    }
    
    if (lowerMessage.includes('stomach') || lowerMessage.includes('nausea') || lowerMessage.includes('vomit')) {
      return "For stomach issues and nausea:\n\n• Try the BRAT diet (Bananas, Rice, Applesauce, Toast)\n• Stay hydrated with small sips of water\n• Avoid dairy, caffeine, and spicy foods\n• Consider ginger tea\n\nSeek medical care if:\n• Severe dehydration\n• Blood in vomit\n• Persistent symptoms over 24 hours\n• Severe abdominal pain\n\nHow long have you been experiencing these symptoms?";
    }
    
    if (lowerMessage.includes('pain') || lowerMessage.includes('hurt')) {
      return "I understand you're experiencing pain. For general pain management:\n\n• Apply ice for acute injuries\n• Use heat for muscle tension\n• Consider over-the-counter pain relievers\n• Gentle stretching if appropriate\n\nSeek medical attention if:\n• Pain is severe or worsening\n• Accompanied by other concerning symptoms\n• Interferes with daily activities\n• Doesn't improve with basic care\n\nCan you describe the location and nature of your pain?";
    }
    
    // Default response
    return "Thank you for sharing that with me. While I can provide general health information, I recommend:\n\n• Consulting with a healthcare professional for proper diagnosis\n• Monitoring your symptoms\n• Seeking immediate care if symptoms worsen\n\nI can help you find qualified doctors in our network. Would you like me to show you specialists who might be able to help with your specific concern?";
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateResponse(inputText),
        isUser: false,
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <section id="chatbot" className={`py-16 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            AI Health Assistant
          </h2>
          <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Get instant medical advice and symptom analysis
          </p>
        </div>

        <div className={`rounded-2xl shadow-2xl ${
          darkMode ? 'bg-gray-900 border border-gray-700' : 'bg-white border border-gray-200'
        } overflow-hidden`}>
          {/* Chat Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs md:max-w-md p-4 rounded-2xl ${
                  message.isUser
                    ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white'
                    : darkMode
                    ? 'bg-gray-800 text-white border border-gray-700'
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  <div className="flex items-start space-x-3">
                    <div className={`flex-shrink-0 ${message.isUser ? 'order-2' : 'order-1'}`}>
                      {message.isUser ? (
                        <User className="h-5 w-5" />
                      ) : (
                        <Bot className="h-5 w-5" />
                      )}
                    </div>
                    <div className={`${message.isUser ? 'order-1' : 'order-2'} whitespace-pre-wrap`}>
                      {message.text}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className={`max-w-xs md:max-w-md p-4 rounded-2xl ${
                  darkMode ? 'bg-gray-800 text-white border border-gray-700' : 'bg-gray-100 text-gray-900'
                }`}>
                  <div className="flex items-center space-x-3">
                    <Bot className="h-5 w-5" />
                    <div className="flex space-x-1">
                      <Loader className="h-4 w-4 animate-spin" />
                      <span>Analyzing...</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className={`p-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="flex space-x-4">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Describe your symptoms or health concern..."
                className={`flex-1 resize-none rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  darkMode 
                    ? 'bg-gray-800 text-white border border-gray-700 placeholder-gray-400' 
                    : 'bg-gray-50 text-gray-900 border border-gray-200 placeholder-gray-500'
                }`}
                rows={3}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isTyping}
                className="bg-gradient-to-r from-blue-500 to-green-500 text-white p-3 rounded-xl hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex-shrink-0"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chatbot;