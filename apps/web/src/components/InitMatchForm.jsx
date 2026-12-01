import React, { useState } from 'react';
import DragDropInput from '../components/DragDropInput';
import { TYPES } from '../config/types';
import { isTypeReference, extractNestedData, extractTableRowsData } from '../utils/formHelpers';
import { ToggleSection } from '../components/ToogleSection';
import DragDropLineup from '../components/DragDropLineup';
import { useAuth } from '../contexts/AuthContext';
import { getTeamPlayers } from '../utils/storage';
// import './InitMatchEvent.css';

function InitMatchForm({event, onSubmit}) {
    const { user } = useAuth();
    const [formData, setFormData] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    let starters = [];
    let subs = [];
    
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        const form = e.target;
        const formDataObj = new FormData(form);
        const data = {};

        // Processar cada campo
        event.fields.forEach(field => {
            if (field.type === 'tableRows') {
                const prefix = field.name || 'rows';
                data[prefix] = extractTableRowsData(formDataObj, prefix);
            } else if (isTypeReference(field)) {
                const typeDef = TYPES[field.type];
                const nestedData = {};
                const prefix = field.name || field.type;
                
                typeDef.fields.forEach(nf => {
                    const fieldName = `${prefix}_${nf.name}`;
                    const value = formDataObj.get(fieldName);
                    if (value !== null && value !== '') {
                        nestedData[nf.name] = nf.type === 'number' ? parseFloat(value) : value;
                    }
                });
                
                if (Object.keys(nestedData).length > 0) {
                    data[prefix] = nestedData;
                }
            } else {
                const value = formDataObj.get(field.name);
                if (value !== null && value !== '') {
                    data[field.name] = field.type === 'number' ? parseFloat(value) : value;
                }
            }
        });

        // Validar se a tabela tem dados
        const rowsField = event.fields.find(f => f.type === 'tableRows');
        if (rowsField) {
            const prefix = rowsField.name || 'rows';
            if (!data[prefix] || data[prefix].length === 0) {
                alert('Adicione pelo menos uma linha na tabela!');
                setIsSubmitting(false);
                return;
            }
        }

        console.log(data);

        onSubmit(data);
        form.reset();
        setFormData({});
        setIsSubmitting(false);
    }

    const handleChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));

        if (name === 'clubOrNationalTeam') {
            // console.log(event);
            event.fields.map(field => {
                if (field.name === 'clubOrNationalTeam') {
                    console.log(`Campo ${field.name} alterado para: ${value}`);
                    return;
                }
                console.log(`Campo ${field.name} não é clubOrNationalTeam, mas é do tipo ${field.type}`);
                if (isTypeReference(field)) {
                    return renderTypeSection(field);
                } else {
                    return renderField(field);
                }
            });
        }
    };

    const renderField = (field, prefix) => {
        const fieldName = prefix ? `${prefix}_${field.name}` : field.name;
        let value = formData[fieldName] || '';
        // const careerJson = localStorage.getItem('1' + '_career');
        // if (careerJson) {
        //     const career = JSON.parse(careerJson);
        //     const teamName = career.team.teamName;
        //     const fileName = localStorage.getItem('match');
        // }
        const handleFieldChange = (e) => {
            handleChange(fieldName, e.target.value);
        };

        
        if (field.name !== 'clubOrNationalTeam') {
            if (field.type === 'date') {
                return (
                    <div key={fieldName} className="field-group">
                        <label>{field.label}{field.required && <span className="required">*</span>}</label>
                        <input 
                            type="date" 
                            name={fieldName} 
                            value={value} 
                            onChange={handleFieldChange}
                            required={field.required}
                        />
                    </div>
                );
            }
    
            if (field.type === 'select') {
                return (
                    <div key={fieldName} className="field-group">
                        <label>{field.label}{field.required && <span className="required">*</span>}</label>
                        <select 
                            name={fieldName} 
                            value={value} 
                            onChange={handleFieldChange}
                            required={field.required}
                        >
                            <option value="">Selecione...</option>
                            {field.options.map(opt => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>
                );
            }
    
            if (field.type === 'dragdroplineup') {
                const players = getTeamPlayers(user);
                if (players.length > 0) {
                    players.sort((a, b) => a.shirtNumber - b.shirtNumber);
                    event.playerOptions = players.map((p) => p.shirtNumber + ' ' + p.name);
                }
    
                return (
                <div className="content-body">
                    <DragDropLineup
                        label="Escalação do Time"
                        name="lineup"
                        value={value}
                        onChange={(value) => {
                            setFormData(prev => ({ ...prev, lineup: value }))
                        }}
                        options={event.playerOptions}
                        placeholder="Monte sua escalação"
                        maxStarters={11}
                        maxSubs={7}
                        required={false}
                    />
                </div>
                );
            }
    
            if (field.type === 'textarea') {
                return (
                    <div key={fieldName} className="field-group">
                        <label>{field.label}{field.required && <span className="required">*</span>}</label>
                        <textarea 
                            name={fieldName} 
                            value={value} 
                            onChange={handleFieldChange}
                            placeholder={field.placeholder}
                            required={field.required}
                            rows={4}
                        />
                    </div>
                );
            }
    
            return (
                <div key={fieldName} className="field-group">
                    <label>{field.label}{field.required && <span className="required">*</span>}</label>
                    <input 
                        type={field.type} 
                        name={fieldName} 
                        value={value} 
                        onChange={handleFieldChange}
                        placeholder={field.placeholder}
                        required={field.required}
                        min={field.min}
                        max={field.max}
                    />
                </div>
            );
        } else {
            if (field.type === 'select' && field.name === 'clubOrNationalTeam') {
                return (
                    <div key={fieldName} className="field-group">
                        <label>{field.label}{field.required && <span className="required">*</span>}</label>
                        <select 
                            name={fieldName} 
                            value={value} 
                            onChange={handleFieldChange}
                            required={field.required}
                        >
                            <option value="">Selecione...</option>
                            {field.options.map(opt => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>
                );
            }
        }



    }

    const renderTypeSection = (field) => {
        const typeDef = TYPES[field.type];
        const prefix = field.name || field.type;
        const sectionLabel = field.label || typeDef.label;
        const sectionId = `section_${prefix}_${Date.now()}`;

        return (
            <ToggleSection
                key={field.type}
                sectionId={sectionId}
                title={sectionLabel}
                badge={typeDef.label}
                defaultOpen={true}
            >
                {typeDef.fields.map(nestedField =>
                    renderField(nestedField, prefix)
                )}
            </ToggleSection>
        );
    };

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
                    if (isTypeReference(field)) {
                        return renderTypeSection(field);
                    } else {
                        return renderField(field);
                    }
                })}
                
                <button type="submit" className="btn-submit" disabled={isSubmitting}>
                    {isSubmitting ? '⏳ Registrando...' : '✅ Registrar Evento'}
                </button>
            </form>
        </div>
    );
}

export default InitMatchForm;