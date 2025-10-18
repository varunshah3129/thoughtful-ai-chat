import React, { useState, useRef } from 'react';
import {
  MainContainer,
  ChatContainer,
  MessageList,
  Message,
  MessageInput,
  TypingIndicator,
  Avatar,
  ConversationHeader
} from '@chatscope/chat-ui-kit-react';
import { ThoughtfulAIAgent } from './agent';
import '@chatscope/chat-ui-kit-styles/dist/default/styles.min.css';
import './App.css';

interface ChatMessage {
  id: string;
  message: string;
  sentTime: string;
  sender: string;
  direction: 'incoming' | 'outgoing';
  source?: 'hardcoded' | 'fallback';
}

const App: React.FC = () => {
  // Initialize with a welcome message
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      message: 'Hi! I\'m here to help you with questions about Thoughtful AI\'s automation agents. Ask me about EVA, CAM, PHIL, or any other services!',
      sentTime: new Date().toISOString(),
      sender: 'Thoughtful AI Agent',
      direction: 'incoming'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  
  // Create agent instance once and reuse it
  const agent = useRef(new ThoughtfulAIAgent());

  const handleSend = async (message: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      message: message,
      sentTime: new Date().toISOString(),
      sender: 'You',
      direction: 'outgoing'
    };

    setMessages(prev => [...prev, newMessage]);
    setIsTyping(true);

    // Add a small delay to make it feel more natural
    setTimeout(() => {
      const response = agent.current.processQuery(message);
      
      const agentMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        message: response.answer,
        sentTime: new Date().toISOString(),
        sender: 'Thoughtful AI Agent',
        direction: 'incoming',
        source: response.source
      };

      setMessages(prev => [...prev, agentMessage]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="App">
      <div style={{ height: '100vh', width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
        <MainContainer>
          <ChatContainer>
            <ConversationHeader>
              <Avatar name="Thoughtful AI" />
              <ConversationHeader.Content userName="Thoughtful AI Support" info="Customer Support Assistant" />
            </ConversationHeader>
            
            <MessageList
              typingIndicator={isTyping ? <TypingIndicator content="AI is typing" /> : null}
            >
              {messages.map((msg) => (
                <Message
                  key={msg.id}
                  model={{
                    message: msg.message,
                    sentTime: msg.sentTime,
                    sender: msg.sender,
                    direction: msg.direction,
                    position: 'single'
                  }}
                >
                  {msg.source && (
                    <Message.Footer>
                      <small style={{ opacity: 0.7, fontStyle: 'italic' }}>
                        Source: {msg.source}
                      </small>
                    </Message.Footer>
                  )}
                </Message>
              ))}
            </MessageList>
            
            <MessageInput
              placeholder="Ask about EVA, CAM, PHIL..."
              onSend={handleSend}
              disabled={isTyping}
            />
          </ChatContainer>
        </MainContainer>
      </div>
    </div>
  );
};

export default App;