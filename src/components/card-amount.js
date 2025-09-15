import { html, LitElement, unsafeCSS } from "lit";
import tailwind from '../tailwind.generated.css?inline';
import { formatThousands } from '../Utils/format';

export class CardAmount extends LitElement {

    static properties = {
        currency: { type: String },
        type: { type: String },
        amount: { type: Number }
    }

    static styles = [
        unsafeCSS(tailwind),
    ];

    constructor() {
        super();
        this.currency = 'S/'
        this.type = 'spent';
        this.amount = 0;
    }

    render() {
        const bgColor = this.type === 'income' ? 'bg-[#B0D2C2]' : 'bg-[#FAD3D2]'
        const title = this.type === 'income' ? `Ingresos` : `Gastos`

        return html`
        <div class="${bgColor} p-6 rounded-3xl shadow-lg relative w-full">
        <div class="text-gray-800 text-lg font-semibold text-black">
            ${title}
        </div>
        <div class="text-2xl font-bold mt-2 text-black mb-3">
            ${formatThousands(this.amount)}
        </div>
        <svg class="absolute bottom-4 right-4 text-gray-800 w-8 h-8 rotate-12" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 18l-6-6-4 4-2-2"></path>
            <path d="M12 22v-4h-4"></path>
        </svg>
        </div>
        `
    }
}

customElements.define('card-amount', CardAmount);