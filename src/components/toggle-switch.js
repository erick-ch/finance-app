import { LitElement, html, unsafeCSS } from 'lit';
import tailwind from '../tailwind.generated.css?inline';

class ToggleSwitch extends LitElement {
    static properties = {
        _isIncome: { type: Boolean, state: true },
    };

    static styles = [
        unsafeCSS(tailwind),
    ];

    constructor() {
        super();
        this._isIncome = true; // Por defecto, 'Ingreso' está activo
    }

    _toggleState(isIncome) {
        this._isIncome = isIncome;
    }

    render() {
        const incomeClasses = this._isIncome
            ? 'bg-green-600 text-white font-bold'
            : 'text-gray-400';
        const expenseClasses = !this._isIncome
            ? 'bg-red-600 text-white font-bold'
            : 'text-gray-400';

        return html`
            <div class="flex rounded-full overflow-hidden w-64 h-12 bg-gray-700 shadow-inner">
                <button
                    @click="${() => this._toggleState(true)}"
                    class="flex-1 rounded-full transition-colors duration-300 ease-in-out ${incomeClasses}"
                >
                    Ingreso
                </button>
                <button
                    @click="${() => this._toggleState(false)}"
                    class="flex-1 rounded-full transition-colors duration-300 ease-in-out ${expenseClasses}"
                >
                    Gasto
                </button>
            </div>
        `;
    }
}

customElements.define('toggle-switch', ToggleSwitch);