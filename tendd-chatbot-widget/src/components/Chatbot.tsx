import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, Send, X, Bot, Loader2, Calendar, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import traderData from '../data/trader.json';
import { submitLead, getQuote, getAvailability, createBooking } from '../services/api-service';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'quote' | 'booking' | 'confirmation';
  data?: any;
}

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `Hi! I'm ${traderData.businessName} Assistant. How can I help you today? Are you looking for a quote for a specific job?`,
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [step, setStep] = useState<'initial' | 'service' | 'details' | 'contact' | 'quoted' | 'booking' | 'done'>('initial');
  const [jobDetails, setJobDetails] = useState<any>({});
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [currentLeadId, setCurrentLeadId] = useState<string | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addBotMessage = (text: string, type: 'text' | 'quote' | 'booking' | 'confirmation' = 'text', data?: any) => {
    setMessages((prev) => [...prev, {
      id: Date.now().toString(),
      text,
      sender: 'bot',
      timestamp: new Date(),
      type,
      data
    }]);
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = inputValue;
    setInputValue('');
    setIsTyping(true);

    try {
      if (step === 'initial') {
        addBotMessage(`Great! What kind of service do you need? We offer ${traderData.services.join(', ')}.`);
        setStep('service');
        setIsTyping(false);
      } else if (step === 'service') {
        setJobDetails({ ...jobDetails, service: currentInput });
        addBotMessage("Got it. Could you provide some details? For example, the size of the area or the specific issue.");
        setStep('details');
        setIsTyping(false);
      } else if (step === 'details') {
        setJobDetails({ ...jobDetails, details: currentInput });
        addBotMessage("Thanks! Lastly, what's your name and best phone number so we can send you the quote and book a time?");
        setStep('contact');
        setIsTyping(false);
      } else if (step === 'contact') {
        // Capture Lead
        const contactInfo = currentInput;
        const name = contactInfo.split(' ')[0] || 'Customer';
        const phone = contactInfo.match(/(\+?[0-9\s]{10,})/)?.[0] || 'Unknown';
        
        setJobDetails({ ...jobDetails, contact: contactInfo, name, phone });
        
        try {
            const leadResult = await submitLead({
              traderId: traderData.slug,
              name,
              phone,
              serviceRequired: jobDetails.service,
              description: jobDetails.details,
              source: 'website_chat'
            });
            setCurrentLeadId(leadResult.id);
        } catch (e) {
            console.error("Lead capture failed", e);
        }

        addBotMessage("Generating your estimate... One moment.");
        
        // Call Quote API
        const quoteData = await getQuote(
          { service: jobDetails.service, description: jobDetails.details },
          (traderData as any).pricingRules || {}
        );
        
        setIsTyping(false);
        addBotMessage(quoteData.quote, 'quote');
        addBotMessage("Would you like to see available times to book this in?", 'booking');
        setStep('quoted');
      } else {
        addBotMessage("Thanks! I've shared your message with the team. Anything else?");
        setIsTyping(false);
      }
    } catch (error) {
      console.error("Error in chatbot flow:", error);
      addBotMessage("I'm having a little trouble connecting right now, but I've noted your details and we'll be in touch!");
      setIsTyping(false);
    }
  };

  const handleBookingClick = async (choice: 'yes' | 'no') => {
    if (choice === 'no') {
      addBotMessage("No problem! We'll be in touch if you have any other questions.");
      setStep('done');
      return;
    }

    setIsTyping(true);
    try {
      const slots = await getAvailability(traderData.slug);
      setIsTyping(false);
      if (slots && slots.length > 0) {
        addBotMessage("Here are some available slots over the next few days:", 'booking', slots);
        setStep('booking');
      } else {
        addBotMessage("I couldn't find any open slots right now, but I've asked the team to call you and arrange a time!");
        setStep('done');
      }
    } catch (err) {
      addBotMessage("I couldn't fetch the calendar right now, but we'll call you to arrange a time!");
      setIsTyping(false);
      setStep('done');
    }
  };

  const selectSlot = async (slot: string) => {
    setIsTyping(true);
    try {
      await createBooking({
        traderId: traderData.slug,
        leadId: currentLeadId || 'unknown',
        customerName: jobDetails.name || 'Customer',
        customerPhone: jobDetails.phone || 'Unknown',
        serviceType: jobDetails.service,
        scheduledFor: slot,
        address: 'To be confirmed'
      });
      setIsTyping(false);
      addBotMessage(`Perfect! Your booking for ${new Date(slot).toLocaleString()} is confirmed. We've sent you a confirmation SMS.`, 'confirmation');
      setStep('done');
    } catch (err) {
      addBotMessage("Something went wrong with the booking, but don't worry—we have your details and will call to confirm!");
      setIsTyping(false);
      setStep('done');
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="bg-white rounded-2xl shadow-2xl w-80 sm:w-96 h-[500px] flex flex-col overflow-hidden border border-gray-200"
          >
            {/* Header */}
            <div className="bg-primary p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="bg-white/20 p-2 rounded-full">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{traderData.businessName} Assistant</h3>
                  <p className="text-xs opacity-80">Always active</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 text-gray-800">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                      msg.sender === 'user'
                        ? 'bg-primary text-white rounded-tr-none'
                        : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'
                    }`}>
                    {msg.text}

                    {msg.type === 'booking' && !msg.data && (
                        <div className="mt-3 flex gap-2">
                            <button onClick={() => handleBookingClick('yes')} className="bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold hover:opacity-90 transition-opacity">Yes, show times</button>
                            <button onClick={() => handleBookingClick('no')} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold hover:bg-gray-300 transition-colors">Maybe later</button>
                        </div>
                    )}

                    {msg.type === 'booking' && msg.data && (
                        <div className="mt-3 grid grid-cols-1 gap-2">
                            {msg.data.slice(0, 4).map((slot: string) => (
                                <button key={slot} onClick={() => selectSlot(slot)} className="flex items-center justify-between bg-gray-50 hover:bg-primary/5 border border-gray-200 p-2 rounded-lg transition-colors group text-left w-full">
                                    <span className="text-xs font-medium">{new Date(slot).toLocaleDateString()} at {new Date(slot).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                    <Calendar size={14} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                                </button>
                            ))}
                        </div>
                    )}

                    {msg.type === 'confirmation' && (
                        <div className="mt-2 flex items-center gap-1 text-green-600 font-semibold">
                            <Check size={16} />
                            <span className="text-xs">Confirmed</span>
                        </div>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 rounded-tl-none">
                    <Loader2 className="animate-spin text-primary" size={16} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'enter' && handleSend()}
                  placeholder="Type your message..."
                  className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-gray-800"
                  disabled={step === 'done'}
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!inputValue.trim() || step === 'done'}
                  className="bg-primary text-white p-2 rounded-full hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center"
                >
                  <Send size={18} />
                </button>
              </div>
              <p className="text-[10px] text-center text-gray-400 mt-2">
                Powered by Tendd
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {!isOpen && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="bg-primary text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <MessageCircle size={24} />
          <span className="font-medium">Get a Quote</span>
        </motion.button>
      )}
    </div>
  );
};
