import React, { useState } from 'react';
import Event from './Event';
import DynamicForm from '../components/DynamicForm';

class Substitution extends Event {
    constructor(config) {
        super(config);
    }

    render(props) {
        const {
            selectedEvent,
            addEvents,
            user,
        } = props;
        let teamName;

        const carreerData = localStorage.getItem(user.id + '_career');
        if (carreerData) {
            const carreer = JSON.parse(carreerData);
            teamName = carreer.team.teamName;
        }
        const matchId = localStorage.getItem('match');
        const matchData = localStorage.getItem(matchId);
        if (matchData) {
            const {lineup, opposingTeam} = JSON.parse(matchData);
            const lineupData = JSON.parse(lineup);
            const playerOptions = [...lineupData.starters, ...lineupData.subs];
            
            this.fields.forEach((f) => {
                if (f.name === 'playerOutSelect') {
                    f.options = lineupData.starters;
                }

                if (f.name === 'playerInSelect') {
                    f.options = lineupData.subs;
                }
    
                if (f.name === 'team') {
                    f.options = [teamName, opposingTeam.name];
                }
            })
        }

        // let fieldPlayer = this.fields.playerSelect;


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
        // Unecessary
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

export default Substitution;