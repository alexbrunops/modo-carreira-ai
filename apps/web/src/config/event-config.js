import { TYPES } from './types';


export const EVENT_CONFIG = {
    // Eventos do Jogo
    initCareerMode: {
        id: 'initCareerMode',
        label: 'Iniciar Modo Carreira',
        category: 'jogo',
        fields: [
            { name: 'game', label: 'Jogo', type: 'text', placeholder: 'FIFA, EAFC, PES...', required: true },
            { name: 'gameVersion', label: 'Versão do Jogo', type: 'text', required: true },
            { name: 'mode', label: 'Modo de Jogo', type: 'select', options: ['Treinador', 'Jogador'], required: true },
            { name: 'playerName', label: 'Nome', type: 'text', placeholder: 'Nome do Jogador/Treinador', required: true },
            { name: 'country', label: 'País de Origem', type: 'text' },
            { name: 'team', label: 'Time', type: 'team' },
            { name: 'currency', label: 'Moeda', type: 'select', options: ['Dólar', 'Euro', 'Reais', 'Libras'], required: true },
            { name: 'financialTakeover', label: 'Incorporação Financeira', type: 'text' },
            { name: 'realData', label: 'Usar dados reais?', type: 'checkbox' },
            { name: 'background', label: 'Histórico', type: 'textarea', placeholder: 'Digite um breve histórico do treinador/jogador ...' }
        ]
    },

    initSeason: {
        id: 'initSeason',
        label: 'Iniciar Temporada',
        category: 'jogo',
        fields: [
            { name: 'season', label: 'Temporada', type: 'text', required: true },
            { name: 'team', label: 'Time', type: 'team', required: true },
            { name: 'competitions', label: 'Competições', type: 'text', required: true },
            { name: 'comment', label: 'Comentários', type: 'textarea', placeholder: 'Escreva algo relevante para o começo de temporada ...' }
        ],
        rules: [
            '1. Utilize o contexto para fazer um overview dá última temporada, destacando o desempenho do time',
            '2. Apresente os objetivos da nova temporada, incluindo metas de desempenho, expectativas da diretoria e desafios a serem enfrentados',
            '3. Crie uma narrativa que envolva o jogador/técnico, destacando sua importância para o sucesso da equipe e como ele pode contribuir para alcançar os objetivos estabelecidos',
            '4. Ao final faça uma entrevista com o jogador/técnico, explorando suas expectativas para o início da temporada',
            '5. Ao final da entrevista mostre a reação e impressões da diretoria, da imprensa, dos setoristas e torcedores'
        ]
    },
    endSeason: {
        id: 'endSeason',
        label: 'Finalizar Temporada',
        category: 'jogo',
        fields: [
            { name: 'season', label: 'Temporada', type: 'text', required: true },
            { name: 'comment', label: 'Comentários', type: 'textarea', placeholder: 'Escreva algo relevante para o fim de temporada ...' }
        ],
        rules: [
            '1. Utilize todo o contexto da temporada para fazer um resumo do desempenho do time, das conquistas e das dificuldades enfrentadas',
            '2. Crie a reação da diretoria, da imprensa, dos setoristas e torcedores em relação ao desempenho do time e do jogador/técnico, se os objetivos foram alcançados ou não',
            '3. Mostre um termometro de como o torcedor está se sentindo em relação ao desempenho do time e do jogador/técnico, destacando os pontos positivos e negativos'
        ]
    },

    initPreSeason: {
        id: 'initPreSeason',
        label: 'Início de Campeonato de Pré-Temporada',
        category: 'jogo',
        fields: [
            { name: 'name', label: 'Nome', type: 'text', required: true },
            { name: 'teams', label: 'Times Participantes', type: 'text', required: true },
            { name: 'prize', label: 'Valor do Prémio', type: 'text' },
            { name: 'comment', label: 'Comentários', type: 'textarea', placeholder: 'Escreva algo relevante para o começo de pré temporada ...' }
        ]
    },

    // Eventos de Partida
    initMatch: {
        id: 'initMatch',
        label: 'Início da Partida',
        category: 'match',
        icon: '🏁',
        fields: [
            { name: 'clubOrNationalTeam', label: 'Qual o time?', type: 'select', options: ['Clube', 'Seleção'], required: true },
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'homeOrAway', label: 'Local do jogo', type: 'select', options: ['Em Casa', 'Estádio Adversário'], required: true },
            { name: 'opposingTeam', label: 'Time Adversário', type: 'teamStatus', required: true },
            { name: 'hour', label: 'Hora', type: 'text' },
            { name: 'weather', label: 'Tempo', type: 'select', options: ['Limpo', 'Parcialmente Limpo', 'Nublado', 'Chuva', 'Neve'] },
            { name: 'competition', label: 'Competição', type: 'text', required: true },
            { name: 'round', label: 'Rodada', type: 'text' },
            { name: 'formation', label: 'Formação', type: 'text', placeholder: 'Ex: 4-3-3, 4-2-3-1, 4-4-2 ...' },
            { name: 'lineup', label: 'Escalação', type: 'dragdroplineup' },
            { name: 'style', label: 'Estilo de Jogo', type: 'select', options: ['Ofensivo', 'Defensivo', 'Equilibrado'] },
            { name: 'strategy', label: 'Estratégia', type: 'textarea', placeholder: 'Descreva a estratégia da equipe...' },
            { name: 'comments', label: 'Comentários', type: 'textarea', placeholder: 'Detalhes relevantes para a partida ...' }
        ],
        rules: [
            '1. Utilize o contexto da temporada para criar uma narrativa sobre o próximo jogo, destacando a importância da partida, os adversários, as expectativas da diretoria e dos torcedores;',
            '2. Exibição das informações: Time A x Time B, data, hora, nome do estádio de acordo com a informação se o jogo é em casa ou na casa do adversário, clima, competição e rodada;',
            '3. Fazer uma análise da escalação e formação, quando fornecidos;',
            '4. Entrevista com o treinador de 1 pergunta, esperar a resposta do usuário;',
            '5. Apresentar as impressões da imprensa, setoristas e torcedores sobre a partida, destacando as expectativas e opiniões sobre o desempenho do time e do jogador/técnico;'
        ]
    }, 
    halfTime: {
        id: 'halfTime',
        label: 'Intervalo',
        category: 'match',
        fields: [
            { name: 'homeScore', label: 'Placar Time da Casa', type: 'number', required: true, min: 0 },
            { name: 'awayScore', label: 'Placar Time Visitante', type: 'number', required: true, min: 0 },
            { name: 'homePossesion', label: 'Posse de Bola da Casa', type: 'number' },
            { name: 'awayPossesion', label: 'Posse de Bola Visitante', type: 'number' },
            { name: 'homeShots', label: 'Chutes a Gol da Casa', type: 'number' },
            { name: 'awayShots', label: 'Chutes a Gol Visitante', type: 'number' },
            { name: 'homePass', label: 'Tentativas de Passe da Casa', type: 'number' },
            { name: 'awayPass', label: 'Tentativas de Passe Visitante', type: 'number' },
            { name: 'summary', label: 'Resumo do Primeiro Tempo', type: 'textarea', placeholder: 'Descreva brevemente como foi o primeiro tempo...' }
        ],
        rules: [
            '1. Análise das estatísticas e dos eventos do primeiro tempo',
            '2. Reunião da comissão técnica para avaliar o que fazer no segundo tempo',
            '3. Simule uma entrevista com 1 jogador'
        ]
    },
    endMatch: {
        id: 'endMatch',
        label: 'Fim da Partida',
        category: 'match',
        icon: '🏁',
        fields: [
            { name: 'homeScore', label: 'Placar Time da Casa', type: 'number', required: true, min: 0 },
            { name: 'awayScore', label: 'Placar Time Visitante', type: 'number', required: true, min: 0 },
            { name: 'manOfTheMatch', label: 'Melhor Jogador (MVP)', type: 'text' },
            { name: 'homePossesion', label: 'Posse de Bola da Casa', type: 'number' },
            { name: 'awayPossesion', label: 'Posse de Bola Visitante', type: 'number' },
            { name: 'homeShots', label: 'Chutes a Gol da Casa', type: 'number' },
            { name: 'awayShots', label: 'Chutes a Gol Visitante', type: 'number' },
            { name: 'homePass', label: 'Tentativas de Passe da Casa', type: 'number' },
            { name: 'awayPass', label: 'Tentativas de Passe Visitante', type: 'number' },
            { name: 'summary', label: 'Resumo da partida', type: 'textarea', placeholder: 'Descreva brevemente como foi o jogo...' },
        ],
        rules: [
            '1. Utilize o contexto do jogo e as informações oferecidas pelos eventos de category = "match"',
            '2. Faça um resumo da partida, utilize o contexto para definir a atuação dos times',
            '3. Faça uma análise do desempenho do jogador/técnico, destacando os pontos positivos e negativos',
            '4. Entrevista coletiva com 3 perguntas, espere o usuário responder cada uma separadamente',
            '5. Apresente as reações da imprensa, setoristas, torcedores e diretoria sobre o desempenho do time e do jogador/técnico, destacando as expectativas e opiniões sobre a partida'
        ]
    },
    goal: {
        id: 'goal',
        label: 'Gol',
        category: 'match',
        icon: '⚽',
        fields: [
            { name: 'minute', label: 'Minuto', type: 'number', required: true, min: 0, max: 120 },
            { name: 'playerText', label: 'Jogador', type: 'text', placeholder: 'Nome do jogador' },
            { name: 'playerSelect', label: 'Jogador', type: 'select', options: [] },
            { name: 'team', label: 'Time', type: 'select', options: [], required: true },
            { name: 'assist', label: 'Assistência', type: 'select', options: [] },
            { name: 'goalType', label: 'Tipo de Gol', type: 'select', options: ['Cabeça', 'Chute', 'Falta', 'Pênalti', 'Bicicleta', 'Voleio', 'Gol Contra', 'Outro'] },
            // { name: 'context', label: 'Contexto', type: 'dragdrop', options:['Cruzamento', 'Invadiu a área', 'Passe em profundidade', ''], placeholder: 'Descreva o momento do jogo...' }
            { name: 'context', label: 'Contexto', type: 'textarea' }
        ]
    },
    substitution: {
        id: 'substitution',
        label: 'Substituição',
        category: 'match',
        icon: '🔄',
        fields: [
            { name: 'minute', label: 'Minuto', type: 'number', required: true, min: 0, max: 120 },
            { name: 'playerOut', label: 'Jogador Saiu', type: 'text' },
            { name: 'playerIn', label: 'Jogador Entrou', type: 'text' },
            { name: 'playerOutSelect', label: 'Jogador Saiu', type: 'select', options: [] },
            { name: 'playerInSelect', label: 'Jogador Entrou', type: 'select', options: [] },
            { name: 'team', label: 'Time', type: 'select', options: [], required: true },
            { name: 'reason', label: 'Motivo', type: 'select', options: ['Rotação', 'Tática', 'Lesão', 'Físico', 'Técnico', 'Outro'] }
        ]
    },
    card: {
        id: 'card',
        label: 'Cartão',
        category: 'match',
        fields: [
            { name: 'minute', label: 'Minuto', type: 'number', required: true, min: 0, max: 120 },
            { name: 'collor', label: 'Cor do Cartão', type: 'select', options: ['Amarelo', 'Vermelho'], required: true },
            { name: 'player', label: 'Jogador', type: 'text' },
            { name: 'playerSelect', label: 'Jogador', type: 'select', options: [] },
            { name: 'team', label: 'Time', type: 'select', options: [], required: true },
            { name: 'reason', label: 'Motivo', type: 'text', placeholder: 'Por que recebeu o cartão?' }
        ]
    },
    penalty: {
        id: 'penalty',
        label: 'Pênalti',
        category: 'match',
        fields: [
            { name: 'minute', label: 'Minuto', type: 'number', required: true, min: 0, max: 120 },
            { name: 'player', label: 'Jogador que sofreu', type: 'text', required: true },
            { name: 'team', label: 'Time que sofreu', type: 'select', options: [], required: true },
            { name: 'scored', label: 'Gol marcado?', type: 'select', options: ['Sim', 'Não'] },
            { name: 'goalkeeper', label: 'Goleiro', type: 'text', placeholder: 'Goleiro que defendeu (se aplicável)' }
        ]
    },
    highlight: {
        id: 'highlight',
        label: 'Lance Importante',
        category: 'match',
        icon: '🎯',
        fields: [
            { name: 'minute', label: 'Minuto', type: 'number', required: true, min: 0, max: 120 },
            { name: 'description', label: 'Descrição do Lance', type: 'textarea', required: true, placeholder: 'Descreva o lance importante...' },
            { name: 'team', label: 'Time Envolvido', type: 'select', options: [] },
            { name: 'player', label: 'Jogador Envolvido', type: 'text' }
        ]
    },
    

    // Eventos Externos
    injury: {
        id: 'injury',
        label: 'Lesão',
        category: 'lesao',
        icon: '🏥',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'player', label: 'Jogador', type: 'text', required: true },
            { name: 'bodyPart', label: 'Parte do Corpo', type: 'select', options: ['Joelho', 'Tornozelo', 'Coxa', 'Pé', 'Dedo do Pé', 'Ombro', 'Cabeça', 'Costas', 'Cotovelo', 'Outro'] },
            { name: 'severity', label: 'Gravidade', type: 'select', options: ['Leve (1-2 semanas)', 'Moderada (3-6 semanas)', 'Grave (2-3 meses)', 'Longa (6+ meses)'] },
            { name: 'context', label: 'Contexto', type: 'textarea', placeholder: 'Como ocorreu a lesão?' }
        ]
    },
    playerStatus: {
        id: 'playerStatus',
        label: 'Status do Jogador',
        category: 'jogador',
        icon: '🧍',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'playerSelect', label: 'Selecione o Jogador', type: 'select', options: [] },
            { name: 'player', label: 'Jogador', type: 'player' },
            { name: 'statistics', label: 'Estatisticas', type: 'playerStatistics' },
            { name: 'reason', label: 'Motivo/Descrição', type: 'textarea', placeholder: 'Descreva o que foi alterado no jogador...' }
        ],
        rules: [
            '1. Este evento é destinado a atualizar ou criar contexto para o agente sobre um determinado jogador;',
            '2. Guarde as informações passadas e utilize como contexto em outras interações caso o nome desde jogador apareça;'
        ]
    },
    playerAnalysis: {
        id: 'playerAnalysis',
        label: 'Análise do Jogador',
        category: 'jogador',
        icon: '📊',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'player', label: 'Jogador', type: 'player' },
            { name: 'source', label: 'Origem', type: 'select', options: ['Plantel', 'Base', 'Passe Livre', 'Outro Time'] },
            { name: 'estimate', label: 'Estimativa', type: 'text', placeholder: 'Valor estimado a fechar negócio' },
            { name: 'analysis', label: 'Análise Detalhada', type: 'textarea', placeholder: 'Descreva outras informações relevantes do jogador...' }
        ],
        rules: [
            '1. Este evento é destinado a analisar uma possível contratação ou promoção de jogador da base;',
            '2. Crie uma narrativa dos departamentos e diretorias que fizerem sentido com o contexto. Se for um jogador de outro time, pode ser um possível reforço, se for um jogador do plantel, mostrar a evolução ou queda de rendimento, se for jogador da base fazer uma análise de como o jogador pode ser útil ao time;'
        ]
    },
    movePlayerToProfissional: {
        id: 'movePlayerToProfissional',
        label: 'Promover Jogador',
        category: 'jogador',
        icon: '⬆️',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'player', label: 'Jogador', type: 'player' },
            { name: 'reason', label: 'Motivo', type: 'textarea', placeholder: 'Por que o jogador foi promovido?' }
        ]
    },
    clubStatus: {
        id: 'clubStatus',
        label: 'Status do Time',
        category: 'time',
        icon: '🏟️',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'team', label: 'Time', type: 'text', required: true },
            { name: 'description', label: 'Descrição', type: 'textarea', placeholder: 'Descreva a informação do time que você acha relevante...' }
        ],
        rules: [
            '1. Este evento é destinado a atualizar ou criar contexto para o agente sobre um determinado time;',
            '2. Guarde as informações passadas para utilizar em narrativas futuras;'
        ]
    },
    transferProposal: {
        id: 'transferProposal',
        label: 'Proposta de Transferência',
        category: 'transferencia',
        icon: '📄',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'player', label: 'Jogador', type: 'player', required: true },
            { name: 'fromTeam', label: 'Time de Origem', type: 'text' },
            { name: 'toTeam', label: 'Time Interessado', type: 'text', required: true },
            { name: 'value', label: 'Valor da proposta', type: 'text' },
            { name: 'playerForTrade', label: 'Jogador Para Troca', type: 'text' },
            { name: 'salesClause', label: 'Cláusula de Venda (%)', type: 'number', min: 0, max: 100 },
            { name: 'transferType', label: 'Tipo de Transferência', type: 'select', options: ['Compra', 'Venda', 'Empréstimo', 'Empréstimo com Opção de Compra'] },
            { name: 'contractYears', label: 'Duração do Contrato (anos)', type: 'number', min: 0, max: 2 },
            { name: 'others', label: 'Outros detalhes', type: 'textarea', placeholder: 'Outros detalhes que você julgue relevante...' }
        ],
        rules: [
            '1. Este evento é destinado a análise de uma proposta de transferência de algum jogador;',
            '2. Verifique se é uma venda, uma compra, ou um emprestimo',
            '3. Analise as informações passadas, contextualize com as informações prévias que você já conhece do jogador',
            '4. Mostre a opinião do departamento de scounting, do financeiro e da diretoria se a proposta é válida ou não, quais os pontos de atenção e qual seria a proposta ideal para este jogador',
            '5. Proposta é composta por valor da transferência, duração de contrato, função, salário, bônus e sua condição (opcional), luvas (opcional) e multa (opcional)'
        ]  },
    transfer: {
        id: 'transfer',
        label: 'Transferência',
        category: 'transferencia',
        icon: '💸',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'player', label: 'Jogador', type: 'text', required: true },
            { name: 'fromTeam', label: 'Time de Origem', type: 'text' },
            { name: 'toTeam', label: 'Time de Destino', type: 'text', required: true },
            { name: 'value', label: 'Valor da transferência', type: 'text' },
            { name: 'playerForTrade', label: 'Jogador Para Troca', type: 'text' },
            { name: 'transferType', label: 'Tipo', type: 'select', options: ['Compra', 'Venda', 'Empréstimo', 'Empréstimo c/ Opção de Compra', 'Transferência Livre', 'Renovação'] },
            { name: 'contractYears', label: 'Duração do Contrato (anos)', type: 'number', min: 0, max: 5 },
            { name: 'function', label: 'Função', type: 'select', options: ['Crucial', 'Importante', 'Rodízio', 'Esporádico', 'Promessa'] },
            { name: 'releaseClause', label: 'Multa de Rescição', type: 'text' },
            { name: 'salesClause', label: 'Cláusula de Venda (%)', type: 'number', min: 0, max: 100 },
            { name: 'salary', label: 'Salário', type: 'text' },
            { name: 'gloves', label: 'Luvas', type: 'text' },
            { name: 'bonus', label: 'Bônus', type: 'text' },
            { name: 'bonusCondition', label: 'Condição do Bônus', type: 'text', placeholder: 'Ex: Número de gols, partidas, títulos...' },
            { name: 'transferGrade', label: 'Nota da Transferência', type: 'select', options: ['A', 'B', 'C', 'D', 'E', 'F'] },
            { name: 'gradeReason', label: 'Motivo para a nota', type: 'text' },
            { name: 'others', label: 'Outros detalhes', type: 'textarea', placeholder: 'Outros detalhes que você julgue relevante...' }
        ],
        rules: [
            '1. Evento destinado a comunicar uma transferência realizada',
            '2. Utilize as informações passadas e o contexto atual para criar reações da torcida, imprensa, setoristas e da diretoria'
        ]
    },
    retirement: {
        id: 'retirement',
        label: 'Aposentadoria',
        category: 'carreira',
        icon: '👋',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'player', label: 'Jogador', type: 'text', required: true },
            { name: 'age', label: 'Idade', type: 'number', required: true },
            { name: 'when', label: 'Quando?', type: 'text' },
            { name: 'legacy', label: 'Legado', type: 'textarea', placeholder: 'Descreva a carreira do jogador...' }
        ]
    },
    clubChange: {
        id: 'clubChange',
        label: 'Mudança de time',
        category: 'carreira',
        icon: '🏛️',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'manager', label: 'Treinador', type: 'text', required: true },
            { name: 'fromTeam', label: 'Time Anterior', type: 'text', required: true },
            { name: 'toTeam', label: 'Novo Time', type: 'text', required: true },
            { name: 'salary', label: 'Salário', type: 'text' },
            { name: 'reason', label: 'Motivo', type: 'select', options: ['Projeto', 'Financeiro', 'Familiar', 'Desafio', 'Outro'] },
            { name: 'accept', label: 'Aceitou?', type: 'select', options: ['Sim', 'Não', 'Avaliar Proposta'] },
            { name: 'others', label: 'Outros detalhes', type: 'textarea', placeholder: 'Outros detalhes que você julgue relevante...' }
        ],
        rules: [
            '1. Evento destinado a informar uma proposta de mudança de clube',
            '2. Faça um resumo das conquistas do treinador no clube anterior',
            '3. Faça um breve resumo do time proposto, quais os desafios e pontos positivos para esta mudança',
            '4. Crie a reação da imprensa, setoristas e torcedores'
        ]
    },
    leagueStatus: {
        id: 'leagueStatus',
        label: 'Status da Liga',
        category: 'liga',
        icon: '🏆',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'league', label: 'Liga', type: 'text', required: true, placeholder: 'Ex: Premier League' },
            { name: 'leader', label: 'Líder', type: 'text', required: true },
            { name: 'position', label: 'Posição do Jogador/Time', type: 'number', required: true, min: 1, max: 20 },
            { name: 'points', label: 'Pontos', type: 'number', required: true, min: 0 },
            { name: 'gamesPlayed', label: 'Jogos Disputados', type: 'number', min: 0 },
            { name: 'note', label: 'Observação', type: 'textarea', placeholder: 'Ex: Ainda faltam 5 rodadas...' }
        ]
    },
    finance: {
        id: 'finance',
        label: 'Finanças do time',
        category: 'financeiro',
        icon: '💰',
        fields: [
            { name: 'income', label: 'Receita', type: 'text', required: true },
            { name: 'expenses', label: 'Despesas', type: 'text', required: true }
        ]
    },
    talk: {
        id: 'talk',
        label: 'Conversa',
        category: 'comunicacao',
        icon: '💬',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'sender', label: 'Remetente', type: 'text', required: true },
            { name: 'recipient', label: 'Destinatário', type: 'text', required: true },
            { name: 'content', label: 'Conteúdo da Mensagem', type: 'textarea', required: true, placeholder: 'Escreva sua mensagem...' },
            { name: 'answer', label: 'Resposta', type: 'textarea', placeholder: 'Escreva sua resposta...' }
        ]
    },
    nationalTeamProposal: {
        id: 'nationalTeamProposal',
        label: 'Proposta Seleção',
        category: 'treinador',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'country', label: 'País', type: 'text', required: true },
            { name: 'goals', label: 'Objetivos', type: 'textarea', placeholder: 'Quais são os objetivos do time?' },
            { name: 'accept', label: 'Aceitou?', type: 'select', options: ['Sim', 'Não', 'Avaliar Proposta'] }
        ]
    },
    leagueTable: {
        id: 'leagueTable',
        label: 'Tabela de Classificação',
        category: 'liga',
        icon: '📊',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'competition', label: 'Competição', type: 'text', required: true },
            { name: 'rows', label: 'Linhas da Tabela', type: 'tableRows' }
        ]
    },
    award: {
        id: 'award',
        label: 'Premiação',
        category: 'liga',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'award', label: 'Premiação', type: 'text', required: true }
        ],
        rules: [
            '1. Evento destinado a registrar uma premiação',
            '2. Crie notícias da imprensa e reação dos torcedores'
        ]
    },
    news: {
        id: 'news',
        label: 'Notícias',
        category: 'liga',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'news', label: 'Notícia', type: 'textarea', required: true }
        ]
    },
    endOfContract: {
        id: 'endOfContract',
        label: 'Fim de Contrato',
        category: 'jogador',
        fields: [
            { name: 'playerName', label: 'Nome do Jogador', type: 'text', required: true },
            { name: 'playerAge', label: 'Idade do Jogador', type: 'number', min: 15, max: 99 },
            { name: 'playerOVR', label: 'OVR do Jogador', type: 'number', min: 0, max: 99 },
            { name: 'playerMarketValue', label: 'Valor de Mercado', type: 'text' },
            { name: 'playerSalary', label: 'Salário', type: 'text' },
            { name: 'monthOfContract', label: 'Duração do contrato', type: 'number', min: 1, max: 12, required: true },
            { name: 'observation', label: 'Observações', type: 'textarea' }
        ],
        rules: [
            '1. Evento destinado a informar que o jogador está em fim de contrato',
            '2. Analise se o jogador continua sendo valioso para o time',
            '3. Crie análises da diretoria, do departamento financeiro e scouting',
            '4. Caso a análise seja em favor de uma renovação de contrato, crie uma proposta de renovação com salário, duração do contrato, luva, bônus e função'
        ]
    },
    nationalSquadList: {
        id: 'nationalSquadList',
        label: 'Convocação para Seleção',
        category: 'seleção',
        fields: [
            { name: 'date', label: 'Data', type: 'date' },
            { name: 'squad', label: 'Elenco', type: 'textarea' }
        ],
        rules: [
            '1. Evento destinado a informar a convocação de jogadores para a seleção nacional',
            '2. Analise a lista de convocados, destacando os jogadores que se destacaram',
            '3. Crie análises da imprensa, setoristas e torcedores sobre a convocação'
        ]
    }
};