import React, { useState } from 'react';
import Event from './Event';
import DynamicForm from '../components/DynamicForm';
import { getTeamPlayers, teamPlayersKey } from '../utils/storage';

class PlayerStatus extends Event {
    constructor(config) {
        super(config);
        this.playerOptions = [];
        this.state = {};
    }

    render(props) {
        const {
            events,
            selectedEvent,
            addEvents,
            user
        } = props;

        const players = getTeamPlayers(user);
        if (players.length > 0) {
            players.sort((a, b) => a.shirtNumber - b.shirtNumber);
            this.playerOptions = players.map((p) => p.shirtNumber + ' ' + p.name);

            this.fields.forEach((f) => {
                if (f.name === 'playerSelect') {
                    f.options = this.playerOptions;
                }
            })
        }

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
                onChange={(name, value) => {
                    this.handleChange(name, value, user);
                }}
            />
        )
    }

    handleChange(name, value, user) {
        if (name === 'playerSelect') {
            const [shirtNumber, ...nameParts] = value.split(' ');
            const playerName = nameParts.join(' ');
            const player = getTeamPlayers(user).find(p => p.name === playerName);
            if (player) {
                this.data = player;
            }
        }
    }

    persistData(props) {
        const { user } = props;
        const { player } = this.data;
        // Sem nome não há como identificar o jogador no elenco
        if (!player?.name) return;

        const playerName = player.name;
        const fileName = teamPlayersKey(user);
        const teamPlayers = getTeamPlayers(user);

        const existing = teamPlayers.find((p) => p.name === playerName);
        if (existing) {
            Object.assign(existing, player);
        } else {
            teamPlayers.push(player);
        }

        localStorage.setItem(fileName, JSON.stringify(teamPlayers));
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

export default PlayerStatus;