import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
// import { CareerProvider, useCareer } from './contexts/CareerContext';
import Login from './pages/Login';
import Profile from './pages/Profile';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { useEvents } from './hooks/useEvents';
import DynamicForm from './components/DynamicForm';
import ProfileManager from './components/auth/ProfileManager';
import './App.css';
import LoginForm from './components/auth/LoginForm';
import EventFactory from './events/EventFactory';
import { EVENT_CONFIG } from './config/event-config';

function AppContent() {
    const { user, isAuthenticated, logout } = useAuth();
    const [showProfile, setShowProfile] = useState(false);
    const {
        events, 
        selectedEvent, 
        setSelectedEvent,
        eventConfig,
        addEvents,
        removeEvent,
        clearAll,
        exportJSON,
        copyToClipboard
    } = useEvents();

    const renderContent = () => {
        // Se não tiver evento selecionado, mostrar empty state
        if (!selectedEvent) {
            return (
                <div className="empty-state">
                    <div className="empty-icon">🎮</div>
                    <h2>Selecione um evento</h2>
                    <p>Escolha um tipo de evento no menu lateral para registrar</p>
                </div>
            );
        }

        // Buscar a configuração do evento
        const config = eventConfig[selectedEvent];
        if (!config) {
            return (
                <div className="empty-state">
                    <div className="empty-icon">❓</div>
                    <h2>Evento não encontrado</h2>
                </div>
            );
        }

        // ============================================
        // CRIAR O EVENTO VIA FACTORY
        // ============================================
        const eventInstance = EventFactory.createEvent({
            ...config
        });

        // Renderizar o evento (cada evento sabe como se renderizar).
        // A key recria o formulário ao trocar de evento, para que valores
        // digitados em um evento não apareçam no próximo.
        return (
            <React.Fragment key={selectedEvent}>
                {eventInstance.render({
                    DynamicForm,
                    selectedEvent,
                    allEvents,
                    addEvents,
                    // Propriedades adicionais que podem ser passadas
                    user,
                    events
                })}
            </React.Fragment>
        );
    };

    // Se não estiver autenticado, mostrar login
    if (!isAuthenticated) {
        return <Login onLoginSuccess={() => {}} />;
    }

    // Se mostrar perfil, renderizar o ProfileManager
    if (showProfile) {
        return (
            <div className="app">
                <ProfileManager onClose={() => setShowProfile(false)} />
            </div>
        );
    }

    // ============================================
    // CONFIGURAÇÃO DOS EVENTOS
    // ============================================
    const allEvents = { ...eventConfig };
    const groupedEvents = {};

    Object.values(allEvents).forEach(event => {
        const category = event.category || 'outro';
        if (!groupedEvents[category]) {
            groupedEvents[category] = [];
        }
        groupedEvents[category].push(event);
    });

    return (
        <div className="app">
            <header>
                <div className="header-content">
                    <h1>⚽ Agente de Imersão</h1>
                    <span className="badge">Modo Carreira</span>
                </div>
                <div className="header-actions">
                    <span className="counter">{events.length} eventos</span>
                    <button onClick={copyToClipboard} className="btn-export">📥 Copiar</button>
                    <button onClick={clearAll} className="btn-clear">🗑️ Limpar</button>
                    
                    {/* Botão de perfil do usuário */}
                    <div className="user-menu">
                        <button 
                            className="btn-profile" 
                            onClick={() => setShowProfile(true)}
                            title={user?.name || 'Perfil'}
                        >
                            <span className="profile-avatar">
                                {user?.name || '👤'}
                            </span>
                        </button>
                        <button onClick={logout} className="btn-logout" title="Sair">
                            🚪
                        </button>
                    </div>
                </div>
            </header>

            <div className="main-layout">
                <nav className="sidebar">
                    {Object.entries(groupedEvents).map(([category, events]) => (
                        <div key={category} className="sidebar-section">
                            <h3>{getCategoryLabel(category)}</h3>
                            {events.map(event => (
                                <button
                                    key={event.id}
                                    className={`event-btn ${selectedEvent === event.id ? 'active' : ''}`}
                                    onClick={() => setSelectedEvent(event.id)}
                                >
                                    <span className="icon">{event.icon || '📌'}</span>
                                    {event.label}
                                </button>
                            ))}
                        </div>
                    ))}
                </nav>

                <main className="content">
                    {renderContent()}
                </main>

                <aside className="history">
                    <h3>📜 Histórico</h3>
                    <div id="historyList">
                        {events.length === 0 ? (
                            <p className="empty-history">Nenhum evento registrado</p>
                        ) : (
                            events.map(event => (
                                <div key={event.id} className="history-item">
                                    <span className="h-time">
                                        {new Date(event.timestamp).toLocaleString('pt-BR')}
                                    </span>
                                    <span className="h-title">
                                        {getEventIcon(event)} {getEventLabel(event)}
                                    </span>
                                    <span className="h-details">
                                        {Object.entries(event.data || {})
                                            .map(([key, value]) => `${key}: ${formatHistoryValue(value)}`)
                                            .join(' | ')}
                                    </span>
                                    <button 
                                        className="h-delete" 
                                        onClick={() => removeEvent(event.id)}
                                        title="Remover"
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </aside>
            </div>
        </div>
    );
}

// Eventos antigos foram salvos sem título/ícone; busca na configuração
function getEventLabel(event) {
    return event.eventLabel || EVENT_CONFIG[event.eventId]?.label || event.eventId;
}

function getEventIcon(event) {
    return event.eventIcon || EVENT_CONFIG[event.eventId]?.icon || '📌';
}

function formatHistoryValue(value) {
    if (value !== null && typeof value === 'object') {
        return JSON.stringify(value);
    }
    return value;
}

function getCategoryLabel(category) {
    const labels = {
        'jogo': '🎮 Jogo',
        'match': '📊 Eventos de Partida',
        'partida': '📊 Eventos de Partida',
        'financeiro': '💰 Financeiro',
        'comunicacao': '💬 Comunicação',
        'treinador': '🧑‍💼 Treinador',
        'seleção': '🌎 Seleção',
        'jogador': '👤 Jogador',
        'time': '🏛️ Time',
        'transferencia': '💸 Transferências',
        'lesao': '🏥 Lesões',
        'carreira': '👋 Carreira',
        'liga': '🏆 Liga',
        'outro': '📌 Outros'
    };
    return labels[category] || category;
}

// Componente Principal
function App() {
    return (
        <AuthProvider>
            <Routes>
                <Route path="/login" element={<LoginForm />} />
                <Route path="/" element={<AppContent />} />
                <Route path="/profile" element={<Profile />} />
            </Routes>
        </AuthProvider>
    );
}

export default App;