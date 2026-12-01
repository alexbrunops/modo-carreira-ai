import React, { useState } from 'react';
import { arrayMoveImmutable } from 'array-move';
import { TYPES } from '../config/types';

const MIN_ROWS = 2;
const MAX_ROWS = 30;
const DEFAULT_ROWS = 5;

let rowKeySeq = 0;
const newRowKey = () => `row_${Date.now()}_${rowKeySeq++}`;

// Cada linha guarda os valores dos campos + uma chave estável para o React
const createRow = (values = {}) => ({ ...values, _key: newRowKey() });

const clampRowCount = (count) =>
    Math.max(MIN_ROWS, Math.min(MAX_ROWS, parseInt(count, 10) || DEFAULT_ROWS));

function buildInitialRows(savedRows) {
    if (Array.isArray(savedRows) && savedRows.length > 0) {
        return savedRows.map(row => createRow(row));
    }
    return Array.from({ length: DEFAULT_ROWS }, () => createRow());
}

function LeagueTableForm({ event, onSubmit }) {
    const tableField = event.fields.find(f => f.type === 'tableRows');
    const tablePrefix = tableField?.name || 'rows';
    const rowFields = TYPES.tableRow.fields;

    const savedData = event.data || {};
    const [formData, setFormData] = useState(() => {
        const { [tablePrefix]: _rows, ...rest } = savedData;
        return rest;
    });
    const [rows, setRows] = useState(() => buildInitialRows(savedData[tablePrefix]));
    const [rowCount, setRowCount] = useState(() => Math.max(rows.length, MIN_ROWS));
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleRowChange = (index, name, value) => {
        setRows(prev => prev.map((row, i) => (i === index ? { ...row, [name]: value } : row)));
    };

    const resizeRows = (count) => {
        const target = clampRowCount(count);
        setRows(prev => {
            if (prev.length >= target) return prev.slice(0, target);
            const extra = Array.from({ length: target - prev.length }, () => createRow());
            return [...prev, ...extra];
        });
        setRowCount(target);
    };

    const addRow = () => {
        if (rows.length >= MAX_ROWS) {
            alert(`A tabela pode ter no máximo ${MAX_ROWS} times!`);
            return;
        }
        setRows(prev => [...prev, createRow()]);
        setRowCount(rows.length + 1);
    };

    const removeRow = (index) => {
        if (rows.length <= MIN_ROWS) {
            alert(`A tabela deve ter pelo menos ${MIN_ROWS} times!`);
            return;
        }
        setRows(prev => prev.filter((_, i) => i !== index));
        setRowCount(rows.length - 1);
    };

    const moveRow = (index, to) => {
        const target = to === 'up' ? index - 1 : index + 1;
        if (target < 0 || target >= rows.length) return;
        setRows(prev => arrayMoveImmutable(prev, index, target));
    };

    const parseValue = (field, value) => {
        if (value === undefined || value === null || value === '') return undefined;
        return field.type === 'number' ? parseFloat(value) : value;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const data = {};

        event.fields.forEach(field => {
            if (field.type === 'tableRows') return;
            const value = parseValue(field, formData[field.name]);
            if (value !== undefined) {
                data[field.name] = value;
            }
        });

        // Só entram as linhas com algum valor preenchido
        const filledRows = rows
            .map(row => {
                const clean = {};
                rowFields.forEach(f => {
                    const value = parseValue(f, row[f.name]);
                    if (value !== undefined) clean[f.name] = value;
                });
                return clean;
            })
            .filter(row => Object.keys(row).length > 0);

        if (filledRows.length === 0) {
            alert('Adicione pelo menos uma linha na tabela!');
            setIsSubmitting(false);
            return;
        }

        data[tablePrefix] = filledRows;

        onSubmit(data);
        // A tabela continua preenchida: na próxima rodada basta atualizar os números
        setIsSubmitting(false);
    };

    const renderInput = (field, name, value, onValueChange, showLabel = true) => (
        <div key={name} className="field-group" style={showLabel ? undefined : { margin: '2px 0' }}>
            {showLabel && (
                <label>{field.label}{field.required && <span className="required">*</span>}</label>
            )}
            <input
                type={field.type}
                name={name}
                value={value ?? ''}
                onChange={(e) => onValueChange(e.target.value)}
                placeholder={field.placeholder}
                required={showLabel ? field.required : false}
                min={field.min}
                max={field.max}
                aria-label={showLabel ? undefined : field.label}
            />
        </div>
    );

    const renderTableRows = () => (
        <div key={tablePrefix} className="table-rows-container">
            <div className="table-rows-header">
                <div className="table-rows-controls">
                    <label>Quantidade de times:</label>
                    <input
                        type="number"
                        value={rowCount}
                        onChange={(e) => setRowCount(e.target.value)}
                        min={MIN_ROWS}
                        max={MAX_ROWS}
                    />
                    <button
                        type="button"
                        className="btn-refresh-table"
                        onClick={() => resizeRows(rowCount)}
                    >
                        🔄 Atualizar Tabela
                    </button>
                </div>
            </div>
            <div className="table-rows-scroll">
                <table className="table-rows-grid">
                    <thead>
                        <tr>
                            <th>#</th>
                            {rowFields.map(f => <th key={f.name}>{f.label}</th>)}
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, index) => (
                            <tr key={row._key} className="table-row">
                                <td className="row-index">{index + 1}</td>
                                {rowFields.map(f => (
                                    <td key={f.name}>
                                        {renderInput(
                                            f,
                                            `${tablePrefix}_${index}_${f.name}`,
                                            row[f.name],
                                            (value) => handleRowChange(index, f.name, value),
                                            false
                                        )}
                                    </td>
                                ))}
                                <td className="row-actions">
                                    <button
                                        type="button"
                                        className="btn-move-up"
                                        onClick={() => moveRow(index, 'up')}
                                        disabled={index === 0}
                                        title="Mover para cima"
                                    >
                                        ⬆️
                                    </button>
                                    <button
                                        type="button"
                                        className="btn-move-down"
                                        onClick={() => moveRow(index, 'down')}
                                        disabled={index === rows.length - 1}
                                        title="Mover para baixo"
                                    >
                                        ⬇️
                                    </button>
                                    <button
                                        type="button"
                                        className="btn-remove-row"
                                        onClick={() => removeRow(index)}
                                        title="Remover"
                                    >
                                        ✕
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="table-rows-footer">
                <span className="row-counter">{rows.length} times</span>
                <button type="button" className="btn-add-row" onClick={addRow}>
                    ➕ Adicionar linha
                </button>
                <button
                    type="button"
                    className="btn-remove-last-row"
                    onClick={() => removeRow(rows.length - 1)}
                >
                    ➖ Remover última
                </button>
            </div>
        </div>
    );

    return (
        <div className="dynamic-form">
            <div className="form-header">
                <h2>
                    <span>{event.icon || '📌'}</span>
                    {event.label}
                </h2>
                <span className="category-badge">{event.category}</span>
            </div>

            <form id="eventForm" onSubmit={handleSubmit}>
                {event.fields.map(field => {
                    if (field.type === 'tableRows') {
                        return renderTableRows();
                    }
                    return renderInput(
                        field,
                        field.name,
                        formData[field.name],
                        (value) => handleChange(field.name, value)
                    );
                })}

                <button type="submit" className="btn-submit" disabled={isSubmitting}>
                    {isSubmitting ? '⏳ Registrando...' : '✅ Registrar Evento'}
                </button>
            </form>
        </div>
    );
}

export default LeagueTableForm;
