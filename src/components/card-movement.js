import { html, LitElement, unsafeCSS } from "lit";
import tailwind from '../tailwind.generated.css?inline';
import { formatThousands } from '../Utils/format';

export class CardMovement extends LitElement {

    static properties = {
        category: { type: String },
        currency: { type: String },
        amount: { type: Number },
        date: { type: String },
        description: { type: String },
        type: { type: String }
    };

    static styles = [
        unsafeCSS(tailwind),
    ];

    constructor() {
        super();
        this.currency = 'S/'
        this.category = '';
        this.amount = 0;
        this.date = '';
        this.description = '';
        this.type = 'spent';
    }

    formatAmount() {
        const sign = this.type === 'income' ? '+' : '-';
        return `${sign} ${formatThousands(this.amount)}`;
    }
    getAmountColor() {
        return this.type === 'income' ? 'text-[#B0D2C2]' : 'text-[#FAD3D2]';
    }

    handleClick() {
        const transactionData = {
            category: this.category,
            amount: this.amount,
            date: this.date,
            description: this.description,
            type: this.type
        };

        this.dispatchEvent(new CustomEvent('detail-click', {
            detail: transactionData,
            bubbles: true,
            composed: true
        }));
    }

    render() {
        return html`
        <div 
                class="bg-[#2C2C2C] rounded-lg p-4 mb-3 cursor-pointer hover:bg-[#474747] transition-colors duration-200 flex justify-between items-center"
                @click=${this.handleClick}
            >
                <div class="flex-1 text-left">
                <h3 class="text-white font-medium text-base mb-1">
                    ${this.category}
                </h3>
                <p class="text-gray-400 text-sm">
                    ${this.date}
                </p>
                </div>
                
                <div class="text-right">
                <span class="font-semibold text-lg ${this.getAmountColor()}">
                    ${this.formatAmount()}
                </span>
                </div>
            </div>
        `
    }
}

customElements.define('card-movement', CardMovement);