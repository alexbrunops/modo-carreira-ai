import React, { useState } from 'react';
import Event from './Event';
import DynamicForm from '../components/DynamicForm';
import { isTypeReference } from '../utils/formHelpers';
import DragDropInput from '../components/DragDropInput';
// import './InitMatchEvent.css';
import { useEvents } from '../hooks/useEvents';
import { useAsyncError } from 'react-router-dom';
import InitMatchForm from '../components/InitMatchForm';

class InitMatch extends Event {
    constructor(config) {
        super(config);
        this.playerOptions = [];
    }

    renderMatchForm(props) {
        const {
            events,
            selectedEvent,
            addEvents,
            user
        } = props;

        return (
            <InitMatchForm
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

    render(props) {
        return this.renderMatchForm(props);
    }

    persistData(props) {
        const { opposingTeam } = this.data;
        const { name } = opposingTeam;
        const fileName = (this.id + name);

        localStorage.setItem(fileName, JSON.stringify(this.data));
        localStorage.setItem('match', fileName);
    }

    // Sobrescreve o método render
    // render({ DynamicForm, selectedEvent, allEvents, addEvent, onClose }) {
    //     const [matchData, setMatchData] = useState({
    //         homeTeam: '',
    //         awayTeam: '',
    //         competition: 'Liga',
    //         stadium: '',
    //         players: [],
    //         weather: 'ensolarado',
    //         referee: ''
    //     });

    //     // Opções para arrastar
    //     const playerOptions = [
    //         'Cristiano Ronaldo', 'Lionel Messi', 'Neymar Jr',
    //         'Kylian Mbappé', 'Erling Haaland', 'Vinícius Jr',
    //         'Kevin De Bruyne', 'Rodri', 'Virgil van Dijk',
    //         'Alisson Becker', 'Thibaut Courtois'
    //     ];

    //     const handleChange = (e) => {
    //         const { name, value } = e.target;
    //         setMatchData(prev => ({ ...prev, [name]: value }));
    //     };

    //     const handleSubmit = (e) => {
    //         e.preventDefault();

    //         // Validar
    //         if (!matchData.homeTeam || !matchData.awayTeam) {
    //             alert('Preencha os times!');
    //             return;
    //         }

    //         if (matchData.players.length === 0) {
    //             alert('Adicione pelo menos um jogador em campo!');
    //             return;
    //         }

    //         // Processar dados
    //         const processedData = this.processData(matchData);

    //         // Criar evento
    //         addEvent({
    //             eventId: this.id,
    //             eventLabel: this.label,
    //             eventIcon: this.icon,
    //             category: this.category,
    //             data: processedData
    //         });

    //         // Limpar formulário
    //         setMatchData({
    //             homeTeam: '',
    //             awayTeam: '',
    //             competition: 'Liga',
    //             stadium: '',
    //             players: [],
    //             weather: 'ensolarado',
    //             referee: ''
    //         });

    //         // Callback opcional
    //         if (onClose) onClose();
    //     };

    //     const handleReset = () => {
    //         if (window.confirm('Limpar todos os campos?')) {
    //             setMatchData({
    //                 homeTeam: '',
    //                 awayTeam: '',
    //                 competition: 'Liga',
    //                 stadium: '',
    //                 players: [],
    //                 weather: 'ensolarado',
    //                 referee: ''
    //             });
    //         }
    //     };

    //     // ============================================
    //     // RENDER ESPECÍFICO DO INIT MATCH
    //     // ============================================
    //     return (
    //         <div className="init-match-container">
    //             {this.renderHeader()}

    //             <form onSubmit={handleSubmit} className="init-match-form">
    //                 <div className="match-teams-row">
    //                     <div className="field-group">
    //                         <label>Time da Casa *</label>
    //                         <input
    //                             type="text"
    //                             name="homeTeam"
    //                             value={matchData.homeTeam}
    //                             onChange={handleChange}
    //                             placeholder="Ex: Flamengo"
    //                             required
    //                         />
    //                     </div>
    //                     <div className="match-vs">VS</div>
    //                     <div className="field-group">
    //                         <label>Time Visitante *</label>
    //                         <input
    //                             type="text"
    //                             name="awayTeam"
    //                             value={matchData.awayTeam}
    //                             onChange={handleChange}
    //                             placeholder="Ex: Palmeiras"
    //                             required
    //                         />
    //                     </div>
    //                 </div>

    //                 <div className="match-details-row">
    //                     <div className="field-group">
    //                         <label>Competição</label>
    //                         <select
    //                             name="competition"
    //                             value={matchData.competition}
    //                             onChange={handleChange}
    //                         >
    //                             <option value="Liga">🏆 Liga</option>
    //                             <option value="Copa">🏅 Copa</option>
    //                             <option value="Champions">🌟 Champions League</option>
    //                             <option value="Amistoso">🤝 Amistoso</option>
    //                         </select>
    //                     </div>

    //                     <div className="field-group">
    //                         <label>Estádio</label>
    //                         <input
    //                             type="text"
    //                             name="stadium"
    //                             value={matchData.stadium}
    //                             onChange={handleChange}
    //                             placeholder="Ex: Maracanã"
    //                         />
    //                     </div>

    //                     <div className="field-group">
    //                         <label>Clima</label>
    //                         <select
    //                             name="weather"
    //                             value={matchData.weather}
    //                             onChange={handleChange}
    //                         >
    //                             <option value="ensolarado">☀️ Ensolarado</option>
    //                             <option value="nublado">⛅ Nublado</option>
    //                             <option value="chuvoso">🌧️ Chuvoso</option>
    //                             <option value="nevando">❄️ Nevando</option>
    //                         </select>
    //                     </div>
    //                 </div>

    //                 <div className="field-group">
    //                     <label>Árbitro</label>
    //                     <input
    //                         type="text"
    //                         name="referee"
    //                         value={matchData.referee}
    //                         onChange={handleChange}
    //                         placeholder="Nome do árbitro"
    //                     />
    //                 </div>

    //                 {/* Drag & Drop para jogadores */}
    //                 <div className="field-group full-width">
    //                     <DragDropInput
    //                         label="Jogadores em Campo"
    //                         name="players"
    //                         value={matchData.players}
    //                         onChange={(value) => setMatchData(prev => ({ ...prev, players: value }))}
    //                         options={playerOptions}
    //                         placeholder="Arraste os jogadores que estarão em campo"
    //                         required={true}
    //                     />
    //                 </div>

    //                 {/* Preview do time escalado */}
    //                 {matchData.players.length > 0 && (
    //                     <div className="match-lineup-preview">
    //                         <h4>📋 Escalação ({matchData.players.length} jogadores)</h4>
    //                         <div className="lineup-grid">
    //                             {matchData.players.map((player, index) => (
    //                                 <span key={index} className="lineup-player">
    //                                     {index + 1}. {player}
    //                                 </span>
    //                             ))}
    //                         </div>
    //                     </div>
    //                 )}

    //                 <div className="form-actions">
    //                     <button type="button" className="btn-reset" onClick={handleReset}>
    //                         🔄 Limpar
    //                     </button>
    //                     <button type="submit" className="btn-submit">
    //                         ⚽ Iniciar Partida
    //                     </button>
    //                 </div>
    //             </form>
    //         </div>
    //     );
    // }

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

export default InitMatch;