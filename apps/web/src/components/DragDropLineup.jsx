import React, { useState, useRef, useEffect } from 'react';
import '../styles/DragDropLineup.css';

function DragDropLineup({
    label,
    name,
    value = { starters: [], subs: [], captain: null },
    onChange,
    options = [],
    placeholder = 'Arraste os jogadores para as posições',
    required = false,
    disabled = false,
    className = '',
    maxStarters = 11,
    maxSubs = 7,
    allowCaptainInSubs = false // Permite capitão entre os reservas?
}) {
    const [starters, setStarters] = useState(value.starters || []);
    const [subs, setSubs] = useState(value.subs || []);
    const [captain, setCaptain] = useState(value.captain || null);
    const [dragOver, setDragOver] = useState({ starters: false, subs: false });
    const [isDragging, setIsDragging] = useState(false);
    const dragItemRef = useRef(null);

    // Atualizar quando value mudar externamente
    useEffect(() => {
        if (JSON.stringify(value) !== JSON.stringify({ starters, subs, captain })) {
            setStarters(value.starters || []);
            setSubs(value.subs || []);
            setCaptain(value.captain || null);
        }
    }, [value]);

    // Notificar mudanças
    const updateItems = (newStarters, newSubs, newCaptain = captain) => {
        setStarters(newStarters);
        setSubs(newSubs);
        setCaptain(newCaptain);
        if (onChange) {
            onChange({ starters: newStarters, subs: newSubs, captain: newCaptain }, name);
        }
    };

    // ============================================
    // DRAG FROM OPTIONS
    // ============================================

    const handleDragStart = (e, item) => {
        e.dataTransfer.setData('text/plain', item);
        e.dataTransfer.effectAllowed = 'copy';
        setIsDragging(true);
        dragItemRef.current = item;
    };

    const handleDragEnd = () => {
        setIsDragging(false);
        dragItemRef.current = null;
    };

    const handleDragOver = (e, target) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
        setDragOver(prev => ({ ...prev, [target]: true }));
    };

    const handleDragLeave = (e, target) => {
        e.preventDefault();
        setDragOver(prev => ({ ...prev, [target]: false }));
    };

    const handleDrop = (e, target) => {
        e.preventDefault();
        setDragOver(prev => ({ ...prev, [target]: false }));
        setIsDragging(false);

        const droppedItem = e.dataTransfer.getData('text/plain');
        if (!droppedItem) return;

        // Verificar se o item já está em algum lugar
        const allItems = [...starters, ...subs];
        if (allItems.includes(droppedItem)) {
            alert(`"${droppedItem}" já está na escalação!`);
            return;
        }

        // Adicionar ao target
        if (target === 'starters') {
            if (starters.length >= maxStarters) {
                alert(`Máximo de ${maxStarters} titulares!`);
                return;
            }
            const newStarters = [...starters, droppedItem];
            // Se for o primeiro titular e não tiver capitão, define como capitão
            // const newCaptain = !captain && newStarters.length === 1 ? droppedItem : captain;
            updateItems(newStarters, subs, captain);
        } else if (target === 'subs') {
            if (subs.length >= maxSubs) {
                alert(`Máximo de ${maxSubs} reservas!`);
                return;
            }
            const newSubs = [...subs, droppedItem];
            // Se permitir capitão nos reservas e não tiver capitão
            let newCaptain = captain;
            if (allowCaptainInSubs && !captain && newSubs.length === 1) {
                newCaptain = droppedItem;
            }
            updateItems(starters, newSubs, newCaptain);
        }
    };

    // ============================================
    // REORDER (Drag dentro das áreas)
    // ============================================

    const handleItemDragStart = (e, item, source) => {
        e.dataTransfer.setData('text/plain', JSON.stringify({ item, source }));
        e.dataTransfer.effectAllowed = 'move';
        setIsDragging(true);
        dragItemRef.current = { item, source };
    };

    const handleItemDragOver = (e, item, target) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        
        const draggedData = e.dataTransfer.getData('text/plain');
        if (!draggedData) return;
        
        const { item: draggedItem, source: draggedSource } = JSON.parse(draggedData);
        
        if (draggedItem === item) return;
        
        if (draggedSource === target) {
            const list = target === 'starters' ? [...starters] : [...subs];
            const fromIndex = list.indexOf(draggedItem);
            const toIndex = list.indexOf(item);
            
            if (fromIndex !== -1 && toIndex !== -1) {
                const [removed] = list.splice(fromIndex, 1);
                list.splice(toIndex, 0, removed);
                
                if (target === 'starters') {
                    updateItems(list, subs);
                } else {
                    updateItems(starters, list);
                }
            }
        }
    };

    // ============================================
    // MOVER ENTRE LISTAS
    // ============================================

    const moveItem = (item, from, to) => {
        if (from === to) return;

        const fromList = from === 'starters' ? starters : subs;
        const toList = to === 'starters' ? starters : subs;

        // Verificar limite
        if (to === 'starters' && toList.length >= maxStarters) {
            alert(`Máximo de ${maxStarters} titulares!`);
            return;
        }
        if (to === 'subs' && toList.length >= maxSubs) {
            alert(`Máximo de ${maxSubs} reservas!`);
            return;
        }

        const newFromList = fromList.filter(i => i !== item);
        const newToList = [...toList, item];

        // Se o capitão está sendo movido
        let newCaptain = captain;
        if (captain === item) {
            // Se está saindo dos titulares, só mantém capitão se allowCaptainInSubs
            if (from === 'starters' && !allowCaptainInSubs) {
                // Remove o capitão
                newCaptain = null;
            }
            // Se está indo para os titulares, mantém capitão
            if (to === 'starters') {
                newCaptain = item;
            }
        }

        if (from === 'starters') {
            updateItems(newFromList, newToList, newCaptain);
        } else {
            updateItems(newToList, newFromList, newCaptain);
        }
    };

    // ============================================
    // REMOVER ITEM
    // ============================================

    const removeItem = (item, list) => {
        // Se o capitão está sendo removido
        let newCaptain = captain;
        if (captain === item) {
            newCaptain = null;
        }

        if (list === 'starters') {
            const newStarters = starters.filter(i => i !== item);
            // Se removeu o capitão e ainda tem titulares, o primeiro vira capitão
            if (newCaptain === null && newStarters.length > 0) {
                newCaptain = newStarters[0];
            }
            updateItems(newStarters, subs, newCaptain);
        } else {
            const newSubs = subs.filter(i => i !== item);
            // Se removeu o capitão dos reservas e allowCaptainInSubs
            if (newCaptain === null && allowCaptainInSubs && newSubs.length > 0) {
                newCaptain = newSubs[0];
            }
            updateItems(starters, newSubs, newCaptain);
        }
    };

    // ============================================
    // SET CAPTAIN
    // ============================================

    const setCaptainHandler = (item, list) => {
        // Verificar se o item está na lista correta
        if (list === 'starters' && !starters.includes(item)) {
            alert('Jogador não está entre os titulares!');
            return;
        }
        if (list === 'subs' && !allowCaptainInSubs) {
            alert('Reservas não podem ser capitães!');
            return;
        }
        if (list === 'subs' && !subs.includes(item)) {
            alert('Jogador não está entre os reservas!');
            return;
        }

        updateItems(starters, subs, item);
    };

    // ============================================
    // RENDER
    // ============================================

    const renderDropZone = (zoneType, items, label, max) => {
        const isStarters = zoneType === 'starters';
        const isOver = dragOver[zoneType];
        const icon = isStarters ? '👤' : '🔄';
        const zoneLabel = isStarters ? 'Titulares' : 'Reservas';
        const emptyText = isStarters ? 'Arraste jogadores para serem titulares' : 'Arraste jogadores para o banco';
        const canBeCaptain = isStarters || allowCaptainInSubs;

        return (
            <div className="drop-zone-wrapper">
                <div className="drop-zone-header">
                    <span className="zone-icon">{icon}</span>
                    <span className="zone-label">{zoneLabel}</span>
                    <span className="zone-count">{items.length} / {max}</span>
                    {isStarters && captain && starters.includes(captain) && (
                        <span className="captain-badge">🏅 Capitão</span>
                    )}
                    {!isStarters && captain && subs.includes(captain) && allowCaptainInSubs && (
                        <span className="captain-badge">🏅 Capitão</span>
                    )}
                </div>
                <div
                    className={`drop-zone ${isOver ? 'drag-over' : ''} ${disabled ? 'disabled' : ''}`}
                    onDragOver={(e) => handleDragOver(e, zoneType)}
                    onDragLeave={(e) => handleDragLeave(e, zoneType)}
                    onDrop={(e) => handleDrop(e, zoneType)}
                >
                    {items.length === 0 ? (
                        <div className="drop-placeholder">
                            <span className="drop-icon">📥</span>
                            <p>{emptyText}</p>
                            <small>Arraste da lista de opções</small>
                        </div>
                    ) : (
                        <div className="drop-items">
                            {items.map((item, index) => {
                                const isCaptain = captain === item;
                                return (
                                    <div
                                        key={`${item}-${index}`}
                                        className={`drop-item ${isDragging ? 'dragging' : ''} ${isCaptain ? 'captain' : ''}`}
                                        draggable={!disabled}
                                        onDragStart={(e) => handleItemDragStart(e, item, zoneType)}
                                        onDragOver={(e) => handleItemDragOver(e, item, zoneType)}
                                        onDragEnd={handleDragEnd}
                                    >
                                        <span className="drag-handle">⠿</span>
                                        <span className="item-number">{index + 1}</span>
                                        {isCaptain && <span className="captain-icon">🏅</span>}
                                        <span className="item-text">{item}</span>
                                        <div className="item-actions">
                                            {canBeCaptain && !isCaptain && (
                                                <button
                                                    type="button"
                                                    className="btn-set-captain"
                                                    onClick={() => setCaptainHandler(item, zoneType)}
                                                    title="Tornar capitão"
                                                >
                                                    👑
                                                </button>
                                            )}
                                            {isCaptain && (
                                                <button
                                                    type="button"
                                                    className="btn-remove-captain"
                                                    onClick={() => {
                                                        const newCaptain = null;
                                                        updateItems(starters, subs, newCaptain);
                                                    }}
                                                    title="Remover capitão"
                                                >
                                                    ❌
                                                </button>
                                            )}
                                            {isStarters && subs.length < maxSubs && (
                                                <button
                                                    type="button"
                                                    className="btn-move-to-subs"
                                                    onClick={() => moveItem(item, 'starters', 'subs')}
                                                    title="Mover para reservas"
                                                >
                                                    ⬇️
                                                </button>
                                            )}
                                            {!isStarters && starters.length < maxStarters && (
                                                <button
                                                    type="button"
                                                    className="btn-move-to-starters"
                                                    onClick={() => moveItem(item, 'subs', 'starters')}
                                                    title="Mover para titulares"
                                                >
                                                    ⬆️
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                className="btn-remove-item"
                                                onClick={() => removeItem(item, zoneType)}
                                                disabled={disabled}
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        );
    };

    // Opções disponíveis
    const availableOptions = options.filter(opt => 
        !starters.includes(opt) && !subs.includes(opt)
    );

    return (
        <div className={`drag-drop-lineup ${className}`}>
            <div className="drag-drop-header">
                <label>
                    {label}
                    {required && <span className="required">*</span>}
                </label>
                <div className="drag-drop-actions">
                    <span className="item-counter">
                        {starters.length + subs.length} / {maxStarters + maxSubs} jogadores
                    </span>
                    {captain && (
                        <span className="captain-indicator">
                            🏅 Capitão: <strong>{captain}</strong>
                        </span>
                    )}
                </div>
            </div>

            {/* Opções para arrastar */}
            {options.length > 0 && (
                <div className="drag-options">
                    <div className="drag-options-label">📦 Jogadores Disponíveis:</div>
                    <div className="drag-options-grid">
                        {availableOptions.map((option, index) => (
                            <div
                                key={`${option}-${index}`}
                                className={`drag-option ${isDragging ? 'dragging' : ''}`}
                                draggable={!disabled}
                                onDragStart={(e) => handleDragStart(e, option)}
                                onDragEnd={handleDragEnd}
                            >
                                {option}
                            </div>
                        ))}
                        {availableOptions.length === 0 && (
                            <span className="no-options">✅ Todos os jogadores foram escalados</span>
                        )}
                    </div>
                </div>
            )}

            {/* Drop Zones */}
            <div className="drop-zones-container">
                {renderDropZone('starters', starters, 'Titulares', maxStarters)}
                {renderDropZone('subs', subs, 'Reservas', maxSubs)}
            </div>

            {/* Input hidden para o valor */}
            <input 
                type="hidden" 
                name={name} 
                value={JSON.stringify({ starters, subs, captain })} 
            />

            <div className="drag-drop-footer">
                <small>Arraste jogadores entre as áreas ou da lista de opções</small>
                <div className="lineup-summary">
                    <span>👤 {starters.length} titulares</span>
                    <span>🔄 {subs.length} reservas</span>
                    {captain && <span>🏅 Capitão: {captain}</span>}
                </div>
            </div>
        </div>
    );
}

export default DragDropLineup;