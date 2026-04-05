import { useState, useRef } from 'react';

function ChatInput({ onSend, loading, disabled }) {
  const [input, setInput] = useState('');
  const textareaRef = useRef(null);

  const handleSubmit = () => {
    if (!input.trim() || loading || disabled) return;
    onSend(input.trim());
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = '44px';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleInput = (e) => {
    setInput(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = '44px';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  };

  return (
    <div className="chat-input-container">
      <div className="chat-input-wrapper">
        <textarea
          ref={textareaRef}
          className="chat-input-textarea"
          placeholder="Describe what you want to build..."
          value={input}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          disabled={loading || disabled}
          rows={1}
        />
        <button
          className={`chat-send-btn ${loading ? 'generating' : ''}`}
          onClick={handleSubmit}
          disabled={!input.trim() || loading || disabled}
        >
          {loading ? (
            <>
              <span className="spinner-small"></span> Generating
            </>
          ) : (
            <>
              Generate ✨
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default ChatInput;