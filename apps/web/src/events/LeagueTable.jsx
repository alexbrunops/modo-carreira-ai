import React, { useState } from 'react';
import Event from './Event';
import LeagueTableForm from '../components/LeagueTableForm';

class LeagueTable extends Event {
    constructor(config) {
        super(config);
        this.state = {};
    }

    render(props) {
        const {
            events,
            selectedEvent,
            addEvents,
            user
        } = props;

        // const playersJson = localStorage.getItem('1' + '_teamPlayers');
        // if (playersJson) {
        //     const players = JSON.parse(playersJson);
        //     players.sort((a, b) => a.shirtNumber - b.shirtNumber);
        //     this.playerOptions = players.map((p) => p.shirtNumber + ' ' + p.name);

        //     this.fields.forEach((f) => {
        //         if (f.name === 'playerSelect') {
        //             f.options = this.playerOptions;
        //         }
        //     })
        // }

        const leagueTableJson = localStorage.getItem(user.id + '_leagueTable');
        if (leagueTableJson) {
            this.data = JSON.parse(leagueTableJson);
        }

        return (
            <LeagueTableForm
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
                    this.handleChange(name, value);
                }}
            />
        )
    }

    handleChange(name, value) {}

    persistData(props) {
        const { user } = props;
        const fileName = user.id + '_leagueTable';
        const leagueTableJson = localStorage.getItem(fileName);

        // if (leagueTableJson) {
        //     const leagueTable = JSON.parse(leagueTableJson);

        // }

        // if (!players) {
        //     localStorage.setItem(fileName, teamPlayers);
        // } else {
        //     teamPlayers = JSON.parse(players);
        // }

        // if (player.position !== '') {
        //     player.position = player.position.split('/');
        //     console.log(player.position);
        // }

        // const p = teamPlayers.filter((p) => p.name === playerName);
        // if (p.length === 0) {
        //     teamPlayers.push(player);
        // } else {
        //     teamPlayers.filter((p) => {
        //         if (p.name === playerName) {
        //             Object.assign(p, player);
        //         }
        //     });
        // }
        
        localStorage.setItem(fileName, JSON.stringify(this.data));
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

export default LeagueTable;