import { html, LitElement, unsafeCSS } from "lit";
import tailwind from '../tailwind.generated.css?inline';
import '../components/card-movement';
import '../components/input-control';
import { formatThousands } from "../Utils/format";

export class MovementPage extends LitElement {

    static styles = [
        unsafeCSS(tailwind)
    ];

    static properties = {
        _allItems: { type: Array, state: true },
        _items: { type: Array, state: true },
        _movementDetail: { type: Object, state: true },
    }

    constructor() {
        super();
        const stored = JSON.parse(localStorage.getItem('records')) ?? [];
        this._allItems = stored;
        this._items = stored;
    }

    handleMovementClick(e) {
        this._movementDetail = e.detail;
    }

    closeModal() {
        this._movementDetail = null;
    }

    searchValueChanged(e) {
        const { value } = e.detail;

        const query = value.toLowerCase();

        if (!query) {
            this._items = this._allItems;
            return;
        }

        this._items = this._allItems.filter((item) =>
            Object.values(item).some((val) => String(val).toLowerCase().includes(query))
        );
    }

    render() {
        const items = this._items.length === 0 ? html`<p class="text-white text-center">No se encontraron movimientos</p>` :
            this._items.map(
                (item) => html`
                  <card-movement
                    @detail-click=${this.handleMovementClick}
                    category=${item.category}
                    amount=${item.amount}
                    date=${item.date}
                    description=${item.description}
                    type=${item.type}
                  ></card-movement>
                `);

        return html`
           <div class="flex justify-center mb-2">
            <div class="w-full md:w-1/2 lg:w-1/2 text-left">
                <h3 class="text-lg font-semibold text-white">Movimientos</h3>
            </div>
            </div>

            <div class="flex justify-center mb-3">
            <div class="w-full md:w-1/2 lg:w-1/2 my-3">
                <input-control placeholder="Buscar" label="search" type="text" name="search"
                @value-changed=${this.searchValueChanged}></input-control>
            </div>
            </div>

            <div class="flex justify-center">
            <div class="w-full md:w-1/2 lg:w-1/2">
                ${items}
            </div>
            </div>

            ${this._movementDetail
                ? html`
            <div class="fixed inset-0 bg-black/70 bg-opacity-70 flex items-center justify-center z-50 p-4"
            @click=${this.closeModal}>
            <div class="bg-[#2d2d2d] rounded-2xl shadow-xl max-w-sm w-full p-6 text-white text-base font-sans" @click=${e =>
                        e.stopPropagation()}
                >
                <div class="flex items-center justify-between mb-8">
                <h1 class="text-xl font-medium">Monto</h1>
                <span
                    class="${this._movementDetail.type === 'income' ? 'text-[#B0D2C2]' : 'text-[#FAD3D2]'} text-2xl font-semibold">
                    ${this._movementDetail.type === 'income' ? '+ ' : '- '}${this._movementDetail.currency}
                    ${formatThousands(this._movementDetail.amount)}
                </span>
                </div>

                <div class="space-y-6">
                <div class="grid grid-cols-2">
                    <span class="text-gray-400">Categoría</span>
                    <span class="text-right text-lg">${this._movementDetail.category}</span>
                </div>
                <div class="grid grid-cols-2">
                    <span class="text-gray-400">Fecha</span>
                    <span class="text-right text-lg">${this._movementDetail.date}</span>
                </div>
                <div class="grid grid-cols-2">
                    <span class="text-gray-400">Descripción</span>
                    <span class="text-right text-lg">${this._movementDetail.description}</span>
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
          `
                : ''}
        `;
    }
}

customElements.define('movement-page', MovementPage)