import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { Sparkles, Copy, Download, Image as ImageIcon, FileText, Check, AlertCircle, Loader2, Send, Bot, Moon, Sun, Monitor, Trash2 } from 'lucide-react';
import './generatepage.css';

const GeneratePage = () => {
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [messages, setMessages] = useState([]); // Array of { type, content, image, timestamp }
    const [error, setError] = useState(null);
    const [copiedContent, setCopiedContent] = useState(null); // Track copied state per item if needed, simplistic for now
    const [theme, setTheme] = useState('light');

    // Auto-scroll to bottom of chat
    const chatContainerRef = useRef(null);
    const textareaRef = useRef(null);

    // Load state from localStorage on mount
    useEffect(() => {
        const savedMessages = localStorage.getItem('chat_history');
        const savedTheme = localStorage.getItem('app_theme');

        if (savedMessages) {
            try {
                // Need to parse date strings back to Date objects
                const parsed = JSON.parse(savedMessages).map(msg => ({
                    ...msg,
                    timestamp: new Date(msg.timestamp)
                }));
                setMessages(parsed);
            } catch (e) {
                console.error("Failed to parse chat history", e);
            }
        }

        if (savedTheme) {
            setTheme(savedTheme);
        }
    }, []);

    // Save messages to localStorage
    useEffect(() => {
        localStorage.setItem('chat_history', JSON.stringify(messages));
    }, [messages]);

    // Save and apply theme
    useEffect(() => {
        localStorage.setItem('app_theme', theme);
        // Apply theme to the container or body. 
        // We'll apply it to the container in the render method via data-theme attribute
    }, [theme]);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages, loading]);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto'; // Reset height
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
        }
    }, [prompt]);

    const handleGenerate = async () => {
        if (!prompt.trim()) return;

        const currentPrompt = prompt;
        setPrompt(''); // Clear input immediately
        if (textareaRef.current) textareaRef.current.style.height = 'auto'; // Reset height

        // Add User Message
        const userMsg = {
            id: Date.now(),
            type: 'user',
            content: currentPrompt,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMsg]);

        setLoading(true);
        setError(null);

        try {
            const response = await fetch('http://localhost:8000/v1/generate?prompt=' + encodeURIComponent(currentPrompt), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`Error: ${response.statusText}`);
            }

            const data = await response.json();

            let newContent = '';
            let newImage = '';

            if (data.error) {
                throw new Error(data.error);
            }

            if (Array.isArray(data)) {
                newContent = data[0] || '';
                let imgPath = data[1];
                if (imgPath) {
                    imgPath = imgPath.replace(/\\/g, '/');
                    newImage = imgPath.startsWith('http') ? imgPath : `http://localhost:8000/${imgPath}`;
                }
            } else if (typeof data === 'object') {
                newContent = data.content || data[0] || '';
                let imgPath = data.image || data[1];
                if (imgPath) {
                    imgPath = imgPath.replace(/\\/g, '/');
                    newImage = imgPath.startsWith('http') ? imgPath : `http://localhost:8000/${imgPath}`;
                }
            } else {
                throw new Error("Unexpected response format");
            }

            // Add Assistant Message
            const assistantMsg = {
                id: Date.now() + 1,
                type: 'assistant',
                content: newContent,
                image: newImage,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, assistantMsg]);

        } catch (err) {
            console.error("Generation failed:", err);
            setError(err.message || "Failed to generate content. Please try again.");
            // Add Error Message to chat
            setMessages(prev => [...prev, {
                id: Date.now(),
                type: 'error',
                content: err.message || "Something went wrong.",
                timestamp: new Date()
            }]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleGenerate();
        }
    };

    const handleCopy = async (text, id) => {
        if (!text) return;
        try {
            await navigator.clipboard.writeText(text);
            setCopiedContent(id);
            setTimeout(() => setCopiedContent(null), 2000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    };

    const handleDownloadImage = async (imgUrl) => {
        if (!imgUrl) return;
        try {
            const response = await fetch(imgUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'generated-image.png';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (err) {
            console.error('Failed to download image:', err);
        }
    };

    const clearHistory = () => {
        if (window.confirm("Are you sure you want to clear your conversation history?")) {
            setMessages([]);
            localStorage.removeItem('chat_history');
        }
    };

    return (
        <div className="generate-page" data-theme={theme}>
            <header className="header">
                <div className="logo-section">
                    <Sparkles size={24} className="header-icon" />
                    <h1>Agentic Creator</h1>
                </div>
                <div className="header-controls">
                    <button
                        className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
                        onClick={() => setTheme('light')}
                        title="Light Mode"
                    >
                        <Sun size={18} />
                    </button>
                    <button
                        className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
                        onClick={() => setTheme('dark')}
                        title="Dark Mode"
                    >
                        <Moon size={18} />
                    </button>
                    <button
                        className={`theme-btn ${theme === 'midnight' ? 'active' : ''}`}
                        onClick={() => setTheme('midnight')}
                        title="Nebula Mode"
                    >
                        <Monitor size={18} />
                    </button>
                    {messages.length > 0 && (
                        <button
                            className="clear-btn"
                            onClick={clearHistory}
                            title="Clear History"
                        >
                            <Trash2 size={18} />
                        </button>
                    )}
                </div>
            </header>

            <div className="chat-container" ref={chatContainerRef}>
                {messages.length === 0 && (
                    <div className="empty-chat">
                        <Bot size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                        <h2>What would you like to create today?</h2>
                        <p>Type your idea below to generate content and visuals.</p>
                    </div>
                )}

                {messages.map((msg) => (
                    <div key={msg.id} className={`message-wrapper ${msg.type}`}>
                        {msg.type === 'user' ? (
                            <>
                                <div className="user-message">
                                    {msg.content}
                                </div>
                                <span className="timestamp">{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </>
                        ) : msg.type === 'error' ? (
                            <div className="error-message">
                                <AlertCircle size={20} />
                                <span>{msg.content}</span>
                            </div>
                        ) : (
                            <div className="result-block">
                                <div className="parallel-layout">
                                    {/* Content Card */}
                                    <div className="result-card">
                                        <div className="card-header">
                                            <div className="header-title">
                                                <FileText size={18} />
                                                <span>Content</span>
                                            </div>
                                            <button className="action-btn" onClick={() => handleCopy(msg.content, msg.id)} title="Copy">
                                                {copiedContent === msg.id ? <Check size={16} color="#10b981" /> : <Copy size={16} />}
                                            </button>
                                        </div>
                                        <div className="card-content">
                                            <div className="markdown-content">
                                                <ReactMarkdown>{msg.content}</ReactMarkdown>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Image Card */}
                                    <div className="result-card">
                                        <div className="card-header">
                                            <div className="header-title">
                                                <ImageIcon size={18} />
                                                <span>Visual</span>
                                            </div>
                                            {msg.image && (
                                                <button className="action-btn" onClick={() => handleDownloadImage(msg.image)} title="Download">
                                                    <Download size={16} />
                                                </button>
                                            )}
                                        </div>
                                        <div className="card-content image-container">
                                            {msg.image ? (
                                                <img src={msg.image} alt="Generated result" className="generated-image" />
                                            ) : (
                                                <div className="empty-state">No image generated</div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ))}

                {loading && (
                    <div className="loading-indicator">
                        <Loader2 className="spinner" size={20} />
                        <span>Generating magic...</span>
                    </div>
                )}
            </div>

            <div className="input-area">
                <div className="input-container">
                    <textarea
                        ref={textareaRef}
                        className="chat-input"
                        placeholder="Describe your vision..."
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={handleKeyDown}
                        disabled={loading}
                        rows={1}
                    />
                    <button
                        className="send-btn"
                        onClick={handleGenerate}
                        disabled={loading || !prompt.trim()}
                    >
                        {loading ? <div className="spinner" style={{ width: 20, height: 20, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }}></div> : <Send size={20} />}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GeneratePage;
