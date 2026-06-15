import React from 'react';
import { createRoot } from 'react-dom/client';
import { Chatbot } from './components/Chatbot';
import './index.css';

const initChatbot = () => {
  const container = document.createElement('div');
  container.className = 'tendd-chatbot-container';
  document.body.appendChild(container);

  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <Chatbot />
    </React.StrictMode>
  );
};

if (document.readyState === 'complete') {
  initChatbot();
} else {
  window.addEventListener('load', initChatbot);
}
