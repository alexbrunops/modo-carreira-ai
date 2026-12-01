import React, { useState } from 'react';
import Event from './Event';
import DynamicForm from '../components/DynamicForm';
import { getTeamPlayers, teamPlayersKey } from '../utils/storage';

class Transfer extends Event {
    constructor(config) {
        super(config);
    }

    render(props) {
        const {
            selectedEvent,
            addEvents,
        } = props;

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
        const {
            user
        } = props;

        const { 
            player,
            transferType,
            salary,
            contractYears,
            toTeam,
            playerForTrade
        } = this.data;
        const fileName = teamPlayersKey(user);
        let teamPlayers = getTeamPlayers(user);

        if (transferType === 'Venda') {
            teamPlayers = teamPlayers.filter((p) => p.name !== player);

            if (playerForTrade) {
                const newPlayer = {
                    name: playerForTrade
                };
                teamPlayers.push(newPlayer);
            }

            localStorage.setItem(fileName, JSON.stringify(teamPlayers));
        }

        if (transferType === 'Compra') {
            const newPlayer = {
                name: player,
                function: this.data.function,
                salary: salary,
                contractYears: contractYears,
                team: toTeam
            };

            if (playerForTrade) {
                teamPlayers = teamPlayers.filter((p) => p.name !== playerForTrade);
            }

            teamPlayers.push(newPlayer);
            localStorage.setItem(fileName, JSON.stringify(teamPlayers));
        }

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

export default Transfer;