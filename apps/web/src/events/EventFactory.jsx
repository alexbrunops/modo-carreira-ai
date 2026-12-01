import Event from './Event';
import InitMatch from './InitMatch';
import InitCareerMode from './InitCareerMode';
import EndMatch from './EndMatch';
import Goal from './Goal';
import Substitution from './Substitution';
import Card from './Card';
import Transfer from './Transfer';
import PlayerStatus from './PlayerStatus';
import LeagueTable from './LeagueTable';

// Registro de eventos especiais
const eventRegistry = {
    'initMatch': InitMatch,
    'initCareerMode': InitCareerMode,
    'endMatch': EndMatch,
    'goal': Goal,
    'substitution': Substitution,
    'card': Card,
    'transfer': Transfer,
    'playerStatus': PlayerStatus,
    'leagueTable': LeagueTable,
    // Outros eventos especiais seriam registrados aqui
    // 'careers': CareersEvent,
    // 'tags': TagsEvent,
};

class EventFactory {
    // Criar um evento a partir da configuração
    static createEvent(config) {
        // Se for um evento especial registrado
        if (eventRegistry[config.id]) {
            const EventClass = eventRegistry[config.id];
            return new EventClass(config);
        }

        // Caso contrário, cria um evento padrão
        return new Event(config);
    }

    // Registrar novos eventos
    static registerEvent(id, EventClass) {
        eventRegistry[id] = EventClass;
    }

    // Verificar se é um evento especial
    static isSpecialEvent(eventId) {
        return !!eventRegistry[eventId];
    }
}

export default EventFactory;