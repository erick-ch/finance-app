import { html, LitElement, unsafeCSS } from "lit";
import tailwind from '../tailwind.generated.css?inline';

import '../components/toggle-switch';
import '../components/input-control';
import '../components/select-control';

export class RegisterPage extends LitElement {

    static styles = [
        unsafeCSS(tailwind)
    ];

    static properties = {
        _options: { type: Array, state: true },
        formData: { type: Object },
    };

    constructor() {
        super();
        this.formData = {
            date: "",
            category: "",
            amount: "",
            description: "",
            type: "spent",
        };

        this._options = [
            {
                value: "food", label: "Alimentos"
            },
            {
                value: "transport", label: "Transporte"
            },
            {
                value: "entertainment", label: "Entretenimiento"
            },
            {
                value: "utilities", label: "Servicios"
            },
            {
                value: "other", label: "Otros"
            }
        ]
    }

    updateForm(property = '', value = '') {
        this.formData = { ...this.formData, [property]: value }
    }

    handleValueChanged(e) {
        const { name, value } = e.detail;
        this.updateForm(name, value);
    }

    handleToggleChanged(e) {
        const { value } = e.detail;
        this.updateForm('type', value);
    }

    dateFormat(date) {
        return date.toLocaleString('es-PE', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
            timeZone: 'America/Lima'
        });
    }

    handleSubmit(e) {
        e.preventDefault();

        const records = JSON.parse(localStorage.getItem("records")) ?? [];

        const newRegister = { ...this.formData, date: this.dateFormat(new Date()) }
        records.unshift(newRegister);

        localStorage.setItem("records", JSON.stringify(records));

        this.formData = {
            date: "",
            category: "",
            amount: "",
            type: "spent",
            description: "",
        };

        alert("Registro guardado!");
    }


    render() {
        return html`
            <form class="mt-6 space-y-4" @submit=${this.handleSubmit}>
            <!-- Toggle Switch -->
            <div class="flex justify-center mb-4">
                <div class="w-full sm:w-1/1 md:w-1/3 lg:w-1/3 flex justify-center">
                <toggle-switch @value-changed=${this.handleToggleChanged}></toggle-switch>
                </div>
            </div>

            <!-- Monto -->
            <div class="flex justify-center mb-4">
                <div class="w-full sm:w-1/2 md:w-full lg:w-1/2">
                <input-control placeholder="0.00" label="monto" type="number" name="amount" .value=${this.formData.amount} @value-changed=${this.handleValueChanged}></input-control>
                </div>
            </div>

            <!-- Categoría -->
            <div class="flex justify-center mb-4">
                <div class="w-full sm:w-1/2 md:w-full lg:w-1/2">
                <select-control label="Categoría" name="category" .value=${this.formData.category} .options=${this._options} @value-changed=${this.handleValueChanged}></select-control>
                </div>
            </div>

            <!-- Descripción -->
            <div class="flex justify-center mb-4">
                <div class="w-full sm:w-1/2 md:w-full lg:w-1/2">
                <input-control placeholder="Nota(Opcional)" label="description" type="text" name="description" .value=${this.formData.description} @value-changed=${this.handleValueChanged}></input-control>
                </div>
            </div>

            <!-- Botón -->
            <div class="flex justify-center mt-4">
                <div class="w-full sm:w-1/2 md:w-1/3 lg:w-1/3">
                <button type="submit" class="w-full cursor-pointer py-3 rounded-full bg-purple-400 text-black font-semibold hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300">
                    Guardar
                </button>
                </div>
            </div>
            </form>
        `;
    }
}

customElements.define('register-page', RegisterPage)