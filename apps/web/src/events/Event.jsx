import { Component } from "react";

class Event extends Component {
    constructor(config) {
        super(config);
        this.id = config.commandId || '';
        this.eventId = config.id;
        this.eventLabel = config.label;
        this.eventIcon = config.icon || '📌';
        this.category = config.category || 'outro';
        this.fields = config.fields || [];
        this.isSpecial = config.isSpecial || false;
        this.data = config.data || {};
        this.rules = config.rules || {};
    }

    // Método que será sobrescrito pelos filhos
    render(props) {
        // Por padrão, renderiza o DynamicForm
        return this.renderDynamicForm(props);
    }

    // Renderização padrão (DynamicForm)
    renderDynamicForm({ DynamicForm, selectedEvent, allEvents, addEvents }) {
        return (
            <DynamicForm
                event={this}
                onSubmit={(data) => {
                    addEvents({
                        eventId: selectedEvent,
                        eventLabel: this.eventLabel,
                        eventIcon: this.eventIcon,
                        category: this.category,
                        data: data,
                        rules: this.rules
                    });
                }}
            />
        );
    }

    persistData() {
        return [];
    }

    // Método para validação específica (pode ser sobrescrito)
    validate(data) {
        return { valid: true, errors: [] };
    }

    // Método para processar dados antes de salvar (pode ser sobrescrito)
    processData(data) {
        return data;
    }

    // Método para customizar o header do form
    renderHeader() {
        return (
            <div className="form-header">
                <h2>
                    <span>{this.icon}</span>
                    {this.label}
                </h2>
                <span className="category-badge">{this.category}</span>
            </div>
        );
    }
}

export default Event;