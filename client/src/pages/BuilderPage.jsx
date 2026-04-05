import { useState, useEffect, useContext, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ToastContext } from '../context/ToastContext.jsx';
import { AuthContext } from '../context/AuthContext.jsx';
import ChatMessage from '../components/ChatMessage.jsx';
import ChatInput from '../components/ChatInput.jsx';
import CodeEditor from '../components/CodeEditor.jsx';
import LivePreview from '../components/LivePreview.jsx';
import { getProject, updateProject, publishProject } from '../services/projectService.js';
import { generateCode } from '../services/generationService.js';
import '../styles/builder.css';

const EXAMPLE_PROMPTS = [
  'A personal portfolio website with a dark theme',
  'A simple calculator app',
  'A weather dashboard with cards',
  'A landing page for a coffee shop',
  'A to-do list app',
  'A countdown timer for New Year',
];

function BuilderPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { showToast } = useContext(ToastContext);
  const { user } = useContext(AuthContext);
  const messagesEndRef = useRef(null);

  const [project, setProject] = useState(null);
  const [messages, setMessages] = useState([]);
  const [code, setCode] = useState('');
  const [activeTab, setActiveTab] = useState('preview');
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [previewSize, setPreviewSize] = useState('100%');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  useEffect(() => {
    const loadProject = async () => {
      try {
        const data = await getProject(projectId);
        setProject(data);
        setMessages(data.messages || []);
        setCode(data.generatedCode || '');
        setEditTitle(data.title || 'Untitled Project');
      } catch (err) {
        showToast('Project not found.', 'error');
        navigate('/dashboard');
      } finally {
        setPageLoading(false);
      }
    };
    loadProject();
  }, [projectId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (prompt) => {
    if (loading) return;
    const userMessage = { role: 'user', content: prompt, timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);
    try {
      const result = await generateCode(projectId, prompt);
      setMessages((prev) => [...prev, result.message]);
      if (result.generatedCode) {
        setCode(result.generatedCode);
        setActiveTab('preview');
      }
      if (project.title === 'Untitled Project') {
        const newTitle = prompt.length > 50 ? prompt.substring(0, 50) + '...' : prompt;
        setProject((prev) => ({ ...prev, title: newTitle }));
        setEditTitle(newTitle);
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Generation failed. Please try again.';
      showToast(message, 'error');
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  const handleTitleSave = async () => {
    setIsEditingTitle(false);
    if (editTitle.trim() && editTitle !== project.title) {
      try {
        await updateProject(projectId, { title: editTitle.trim() });
        setProject((prev) => ({ ...prev, title: editTitle.trim() }));
      } catch {
        showToast('Failed to rename project.', 'error');
      }
    }
  };

  const handlePublish = async () => {
    if (!project) return;
    setIsPublishing(true);
    try {
      await publishProject(projectId, true, user?.name || 'Anonymous');
      setProject(prev => ({ ...prev, isPublic: true }));
      showToast('Project published to community!', 'success');
    } catch {
      showToast('Failed to publish', 'error');
    } finally {
      setIsPublishing(false);
    }
  };

  const handleDownload = () => {
    if (!code) return;
    const blob = new Blob([code], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project?.title || 'my-app'}.html`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Code downloaded!', 'success');
  };

  if (pageLoading) {
    return (
      <div className="builder-loading">
        <div className="spinner" />
        <p>Loading project...</p>
      </div>
    );
  }

  return (
    <div className="builder">
      {/* Top Toolbar */}
      <header className="builder-toolbar">
        <div className="builder-toolbar-left">
          {isEditingTitle ? (
            <input
              className="builder-title-input"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={handleTitleSave}
              onKeyDown={(e) => { if (e.key === 'Enter') handleTitleSave(); }}
              autoFocus
            />
          ) : (
            <h1 className="builder-toolbar-title" onClick={() => setIsEditingTitle(true)} title="Click to rename">
              {project?.title || 'Untitled Project'}
            </h1>
          )}
        </div>
        <div className="builder-toolbar-tabs">
          <button className={`builder-tab ${activeTab === 'preview' ? 'active' : ''}`} onClick={() => setActiveTab('preview')}>Preview</button>
          <button className={`builder-tab ${activeTab === 'code' ? 'active' : ''}`} onClick={() => setActiveTab('code')}>Code</button>
          {activeTab === 'preview' && (
            <div className="builder-preview-controls">
              <button 
                className={`builder-icon-btn ${previewSize === '100%' ? 'active' : ''}`} 
                onClick={() => setPreviewSize('100%')} 
                title="Desktop"
              >💻</button>
              <button 
                className={`builder-icon-btn ${previewSize === '768px' ? 'active' : ''}`} 
                onClick={() => setPreviewSize('768px')} 
                title="Tablet"
              >📱</button>
              <button 
                className={`builder-icon-btn ${previewSize === '375px' ? 'active' : ''}`} 
                onClick={() => setPreviewSize('375px')} 
                title="Mobile"
              >📱</button>
              <button 
                className="builder-icon-btn" 
                onClick={() => setIsFullscreen(true)} 
                title="Fullscreen"
              >⛶</button>
            </div>
          )}
        </div>
        <div className="builder-toolbar-right">
          <button 
            className="toolbar-btn toolbar-btn-outline" 
            onClick={handleDownload}
            disabled={!code}
            style={{ opacity: code ? 1 : 0.4, cursor: code ? 'pointer' : 'not-allowed' }}
          >⬇ Download</button>
          <button 
            className="toolbar-btn toolbar-btn-primary" 
            onClick={handlePublish} 
            disabled={isPublishing || project?.isPublic}
          >
            {project?.isPublic ? '✓ Published' : (isPublishing ? 'Publishing...' : '✦ Publish')}
          </button>
        </div>
      </header>

      <div className="builder-body">
        {/* Left Chat Panel */}
        <aside className="builder-chat">
          <div className="builder-messages" ref={messagesEndRef}>
            {messages.length === 0 ? (
              <div className="builder-empty-chat">
                <p className="builder-empty-icon">✦</p>
                <p className="builder-empty-title">What would you like to build?</p>
                <p className="builder-empty-subtitle">Describe your idea and AI will generate production-quality code instantly.</p>
                <div className="builder-examples">
                  {EXAMPLE_PROMPTS.map((prompt, index) => (
                    <button key={index} className="builder-example-chip" onClick={() => handleSend(prompt)}>
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="builder-messages-list">
                {messages.map((msg, index) => (
                  <ChatMessage key={index} message={msg} />
                ))}
                {loading && (
                  <div className="builder-typing">
                    <div className="builder-typing-dots">
                      <span /><span /><span />
                    </div>
                    <span className="builder-typing-text">Generating code... This might take 30-60s</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
          <ChatInput onSend={handleSend} loading={loading} disabled={false} />
        </aside>

        {/* Right Preview Panel */}
        <main className="builder-preview">
          {activeTab === 'preview' ? (
            <div className="preview-size-wrapper" style={{ 
              width: previewSize, 
              margin: '0 auto', 
              height: '100%', 
              transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)', 
              borderLeft: previewSize !== '100%' ? '1px solid rgba(255,255,255,0.1)' : 'none', 
              borderRight: previewSize !== '100%' ? '1px solid rgba(255,255,255,0.1)' : 'none' 
            }}>
              <LivePreview code={code} />
            </div>
          ) : (
            <CodeEditor code={code} onChange={setCode} readOnly={false} />
          )}
        </main>
      </div>

      {isFullscreen && activeTab === 'preview' && (
        <div className="builder-fullscreen-overlay">
          <button className="builder-fullscreen-close" onClick={() => setIsFullscreen(false)}>✕ Exit Fullscreen</button>
          <LivePreview code={code} />
        </div>
      )}
    </div>
  );
}

export default BuilderPage;