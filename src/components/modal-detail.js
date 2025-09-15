import { LitElement, html, unsafeCSS } from 'lit';
import tailwind from '../tailwind.generated.css?inline';
import { formatThousands } from "../Utils/format";

class ModalDetail extends LitElement {
    static properties = {
        _isMenuOpen: { type: Boolean, state: true },
        type: { type: String },
        amount: { type: Number },
        currency: { type: String },
        category: { type: String },
        date: { type: String },
        description: { type: String }
    };

    static styles = [
        unsafeCSS(tailwind),
    ];

    constructor() {
        super();
        this.isMenuOpen = false;
        this.type = '';
        this.amount = 0;
        this.currency = '';
        this.category = '';
        this.date = '';
        this.description = '';
    }

    _toggleMenu() {
        this._isMenuOpen = !this._isMenuOpen;
    }

    closeModal() {
        this.dispatchEvent(new CustomEvent('close-detail', {
            detail: {},
            bubbles: true,
            composed: true
        }))
    }

    render() {
        return html`
            <div class="fixed inset-0 bg-black/70 bg-opacity-70 flex items-center justify-center z-50 p-4"
                @click=${this.closeModal}>
                <div class="bg-[#2d2d2d] rounded-2xl shadow-xl max-w-sm w-full p-6 text-white text-base font-sans" @click=${e => e.stopPropagation()}>
                    <div class="flex items-center justify-between mb-8">
                    <h1 class="text-xl font-medium">Monto</h1>
                    <span
                        class="${this.type === 'income' ? 'text-[#B0D2C2]' : 'text-[#FAD3D2]'} text-2xl font-semibold">
                        ${this.type === 'income' ? '+ ' : '- '}${this.currency}
                        ${formatThousands(this.amount)}
                    </span>
                    </div>

                    <div class="space-y-6">
                    <div class="grid grid-cols-2">
                        <span class="text-gray-400">Categoría</span>
                        <span class="text-right text-lg">${this.category}</span>
                    </div>
                    <div class="grid grid-cols-2">
                        <span class="text-gray-400">Fecha</span>
                        <span class="text-right text-lg">${this.date}</span>
                    </div>
                    <div class="grid grid-cols-2">
                        <span class="text-gray-400">Descripción</span>
                        <span class="text-right text-lg">${this.description}</span>
                    </div>
                    </div>

                    <div class="mt-8 text-center">
                    <button
                        class="text-pink-300 cursor-pointer font-medium py-2 w-full rounded-full transition-colors duration-300 hover:text-pink-200"
                        @click=${this.closeModal}>
                        Cerrar
                    </button>
                    </div>
                </div>
            </div> 
        `;
    }

}

customElements.define('modal-detail', ModalDetail);