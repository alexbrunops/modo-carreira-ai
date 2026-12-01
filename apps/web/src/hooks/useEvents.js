import { useState, useEffect } from 'react';
import { EVENT_CONFIG } from '../config/event-config';
import { useAuth } from '../contexts/AuthContext';
import EventFactory from '../events/EventFactory';


export function useEvents() {
    const { user } = useAuth();
    const [events, setEvents] = useState([]);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [eventsToBeCopied, setEventsToBeCopied] = useState([]);
    // const [customE]

    useEffect(() => {
        const saved = localStorage.getItem('mc3_events');
        if (saved) {
            try {
                setEvents(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to parse saved events from localStorage:', e);
            }
        }
    }, []);

    const saveEvents = (newEvents) => {
        localStorage.setItem('mc3_events', JSON.stringify(newEvents));
        setEvents(newEvents);
    };

    const addEvents = (eventData) => {
        const newEvent = {
            id: Date.now(),
            ...eventData,
            timestamp: new Date().toISOString()
        };
        // Grava o estado derivado (partida atual, elenco, carreira...) no
        // momento do registro, para que os próximos formulários já o vejam
        persistEvent(newEvent);
        const newEvents = [newEvent, ...events];
        saveEvents(newEvents);
        return newEvent;
    };

    const removeEvent = (id) => {
        const newEvents = events.filter(event => event.id !== id);
        saveEvents(newEvents);
    };

    const clearAll = () => {
        if (window.confirm('Tem certeza que deseja limpar todos os eventos?')) {
            saveEvents([]);
        }
    };

    const exportJSON = () => {
        if (events.length === 0) {
            alert('Não há eventos para exportar.');
            return;
        }

        const data = {
            totalEvents: events.length,
            events: events
        };

        return data;
    };

    const copyToClipboard = () => {
        const json = JSON.stringify(events);

        navigator.clipboard.writeText(json).then(() => {
            alert('✅ JSON copiado para a área de transferência!');
        }).catch(err => {
            console.error('Erro ao copiar JSON:', err);
            alert('❌ Falha ao copiar JSON!');
        });
    };

    const persistEvent = (event) => {
        const baseConfig = EVENT_CONFIG[event.eventId];
        if (!baseConfig) return;

        try {
            // Cópia da configuração: o EVENT_CONFIG global não pode ser alterado
            const eventInstance = EventFactory.createEvent({
                ...baseConfig,
                data: event.data,
                commandId: event.id
            });
            eventInstance.persistData({ user, e: event });
        } catch (err) {
            // Um evento com dados incompletos não deve impedir o registro
            console.error(`Erro ao gravar os dados do evento "${event.eventId}":`, err);
        }
    };

    return {
        events,
        selectedEvent,
        setSelectedEvent,
        addEvents,
        removeEvent,
        clearAll,
        exportJSON,
        copyToClipboard,
        eventConfig: EVENT_CONFIG
    };
}