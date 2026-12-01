// Leitura segura do localStorage: devolve o fallback se a chave não existir
// ou se o conteúdo não for um JSON válido.
export function readJSON(key, fallback = null) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
        console.error(`Falha ao ler "${key}" do localStorage:`, e);
        return fallback;
    }
}

export function teamPlayersKey(user) {
    return `${user?.id}_teamPlayers`;
}

export function getTeamPlayers(user) {
    const players = readJSON(teamPlayersKey(user), []);
    return Array.isArray(players) ? players : [];
}

export function getCareerTeamName(user) {
    const career = readJSON(`${user?.id}_career`);
    return career?.team?.teamName;
}

// Partida em andamento (gravada pelo evento "Início da Partida").
// A escalação vem do formulário como texto JSON; aqui ela já sai como objeto.
export function getCurrentMatch() {
    const matchKey = localStorage.getItem('match');
    if (!matchKey) return null;

    const match = readJSON(matchKey);
    if (!match) return null;

    let lineup = match.lineup;
    if (typeof lineup === 'string') {
        try {
            lineup = JSON.parse(lineup);
        } catch {
            lineup = null;
        }
    }

    return {
        ...match,
        lineup: {
            starters: lineup?.starters || [],
            subs: lineup?.subs || []
        }
    };
}

// Times que aparecem no select "Time" dos eventos de partida
export function getMatchTeams(user, match) {
    return [getCareerTeamName(user), match?.opposingTeam?.name].filter(Boolean);
}
