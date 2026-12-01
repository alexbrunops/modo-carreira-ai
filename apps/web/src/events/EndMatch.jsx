import React, { useState } from 'react';
import Event from './Event';
import DynamicForm from '../components/DynamicForm';

class EndMatch extends Event {
    constructor(config) {
        super(config);
    }

    render(props) {
        const {
            selectedEvent,
            addEvents,
        } = props;

        console.log(this);

        return (
            <DynamicForm
                event={this}
                onSubmit={(data) => {
                    addEvents({
                        eventId: selectedEvent,
                        eventLabel: this.label,
                        eventIcon: this.icon,
                        category: this.category,
                        data: data,
                        rules: this.rules
                    });
                }}
            />
        )
    }

    persistData(props) {
        const fileName = localStorage.getItem('match');
        localStorage.removeItem(fileName);
        localStorage.setItem('match', '');
    }

    // Sobrescreve validação
    
    validate(data) {
        const errors = [];
        if (!data.homeTeam) errors.push('Time da casa é obrigatório');
        if (!data.awayTeam) errors.push('Time visitante é obrigatório');
        if (data.players.length === 0) errors.push('Adicione pelo menos um jogador');
        return {
            valid: errors.length === 0,
            errors
        };
    }

    // Processa dados antes de salvar
    processData(data) {
        return {
            ...data,
            timestamp: new Date().toISOString(),
            playersCount: data.players.length,
            matchId: `match_${Date.now()}`,
            status: 'iniciada'
        };
    }

    // Sobrescreve header
    renderHeader() {
        return (
            <div className="init-match-header">
                <div className="header-left">
                    <span className="header-icon">⚽</span>
                    <div>
                        <h2>Iniciar Partida</h2>
                        <p>Configure os detalhes da partida antes de começar</p>
                    </div>
                </div>
                <div className="header-right">
                    <span className="match-status-badge">🔴 AO VIVO</span>
                </div>
            </div>
        );
    }
}

export default EndMatch;