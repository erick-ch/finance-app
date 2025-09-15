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
        this._isIncome = false; // Por defecto, 'Ingreso' está activo
    }

    _toggleState(isIncome) {
        this._isIncome = isIncome;

        this.dispatchEvent(new CustomEvent("value-changed", {
            detail: { value: isIncome ? 'income' : 'spent' },
            bubbles: true,
            composed: true
        }))
    }

    render() {
        const incomeClasses = this._isIncome
            ? 'bg-[#B0D2C2] text-black font-bold'
            : 'bg-[#2C2C2C]';
        const expenseClasses = !this._isIncome
            ? 'bg-[#FAD3D2] text-black font-bold'
            : 'bg-[#2C2C2C]';

        return html`
            <div class="flex rounded-full overflow-hidden w-64 h-12 bg-[#2C2C2C] shadow-inner">
                <button
                    @click="${() => this._toggleState(true)}"
                    class="flex-1 cursor-pointer rounded-full transition-colors duration-300 ease-in-out ${incomeClasses}"
                >
                    Ingreso
                </button>
                <button
                    @click="${() => this._toggleState(false)}"
                    class="flex-1 cursor-pointer rounded-full transition-colors duration-300 ease-in-out ${expenseClasses}"
                >
                    Gasto
                </button>
            </div>
        `;
    }
}

customElements.define('toggle-switch', ToggleSwitch);