import { html, LitElement, css, unsafeCSS } from "lit";
import tailwind from '../tailwind.generated.css?inline';
import '../components/card-amount';
import '../components/card-movement';
import '../components/user-profile';
import '../components/menu-sidebar';
import '../components/menu-float';
import '../components/toggle-switch';
import '../components/modal-detail';
import { formatThousands } from '../Utils/format';

export class HomePage extends LitElement {

  static styles = [
    unsafeCSS(tailwind),
    css`
            .container {
            display: flex;
            height: 100vh;
            }
            .content {
            flex: 1;
            padding: 1rem;
            }
            `
  ];

  static properties = {
    _items: { type: Array, state: true },
    _availableAmount: { type: Number, state: true },
    _totalIncome: { type: Number, state: true },
    _totalSpent: { type: Number, state: true },
    _movementDetail: { type: Object, state: true },
  }

  constructor() {
    super();
    this._items = JSON.parse(localStorage.getItem('records')) ?? [];
    this._availableAmount = 0;
    this._totalIncome = 0;
    this._totalSpent = 0;
  }

  firstUpdated() {
    this.calculateTotals();
  }
  calculateTotals() {
    if (this._items.length === 0) return;

    this._totalIncome = this._items.filter(x => x.type === 'income').map(x => Number(x.amount)).reduce((acc, val) => acc + val, 0)
    this._totalSpent = this._items.filter(x => x.type === 'spent').map(x => Number(x.amount)).reduce((acc, val) => acc + val, 0)

    this._availableAmount = this._totalIncome - this._totalSpent;
  }
  handleMovementClick(e) {
    this._movementDetail = e.detail;
  }
  closeModal() {
    this._movementDetail = null;
  }

  render() {

    const items = this._items.length === 0 ? html`<p class="text-white text-center">No se encontraron movimientos</p>` :
      this._items.map(item => html`
            <card-movement @detail-click=${this.handleMovementClick} category="${item.category}" amount="${item.amount}"
              date="${item.date}" description="${item.description}" type="${item.type}">
            </card-movement>
            `);

    return html`
      <div class="flex flex-wrap -mx-2 mt-4">
        <div class="w-full md:w-1/2 px-2 mb-4 md:mb-0">
          <div class="mb-4">
            <h1 class="text-2xl font-semibold">Hola de nuevo Erick</h1>
            <h3 class="text-lg font-semibold text-[#949494]">Disponible</h3>
            <p class="font-bold text-2xl mb-3">${formatThousands(this._availableAmount)}</p>
          </div>

          <div class="flex flex-wrap -mx-2">
            <div class="w-full md:w-1/2 px-2 mb-3">
              <card-amount amount=${this._totalIncome} type="income"></card-amount>
            </div>
            <div class="w-full md:w-1/2 px-2 mb-3">
              <card-amount amount=${this._totalSpent} type="spent"></card-amount>
            </div>
          </div>
        </div>

        <div class="w-full md:w-1/2 px-2">
          <div class="">
            ${items}
          </div>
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
        `
  }
}

customElements.define('home-page', HomePage);