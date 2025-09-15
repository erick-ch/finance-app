import { html, LitElement, unsafeCSS } from "lit";
import tailwind from '../tailwind.generated.css?inline';
import '../components/card-movement';
import '../components/input-control';
import '../components/modal-detail';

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

            ${this._movementDetail ? 
                html`
                 <modal-detail @close-detail=${this.closeModal}
                    type=${this._movementDetail.type}
                    amount=${this._movementDetail.amount}
                    currency=${this._movementDetail.currency}
                    category=${this._movementDetail.category}
                    date=${this._movementDetail.date}
                    description=${this._movementDetail.description}
                 ></modal-detail>
                `
                : ''}
        `;
    }
}

customElements.define('movement-page', MovementPage)