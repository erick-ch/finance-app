import { html, LitElement, unsafeCSS } from "lit";
import tailwind from '../tailwind.generated.css?inline';
import flexboxgridStyles from 'flexboxgrid/css/flexboxgrid.min.css?inline';
import '../components/card-amount';
import '../components/card-movement';
import '../components/user-profile';
import '../components/menu-sidebar';
import '../components/menu-float';
import '../components/toggle-switch';

export class HomePage extends LitElement {

    static styles = [
        unsafeCSS(flexboxgridStyles),
        unsafeCSS(tailwind),
    ];

    static properties = {
        _items: { type: Array, state: true }
    }

    constructor() {
        super();
        this.items = [
            {
                category: "Entretenimiento",
                amount: 30,
                date: "15 Sep 2024",
                description: "Salida al cine con amigos",
                type: "spent"
            },
            {
                category: "Servicios Hogar",
                amount: 150,
                date: "14 Sep 2024",
                description: "Pago de electricidad mensual",
                type: "spent"
            },
            {
                category: "Servicios Hogar",
                amount: 75,
                date: "13 Sep 2024",
                description: "Pago de agua mensual",
                type: "spent"
            },
            {
                category: "Freelance",
                amount: 700,
                date: "12 Sep 2024",
                description: "Proyecto de desarrollo web",
                type: "income"
            }
        ]
    }

    handleMovementClick(e) {
        console.log('Movimento 1 clickeado:', e.detail);
    }

    render() {
        return html`
        <div class="row">
            <div class="col-xs-12 col-lg-12">
                <user-profile></user-profile>
            </div>
            <div class="col-xs-12 col-lg-12">
            <h1 class="text-2xl font-semibold">Hola de nuevo Erick</h1>  
            <h3 class="text-lg font-semibold text-[#949494]">Disponible</h3>
            <p class="font-bold text-2xl mb-3">S/ 1,410.00</p>
            </div>
            <div class="col-xs-6">
            <card-amount amount="1800" type="income"></card-amount>
            </div>
            <div class="col-xs-6">
            <card-amount amount="500" type="spent"></card-amount>
            </div>
            
            <div class="col-xs-12 col-lg-12 mt-4">
                
                ${this.items.map(item => {
            return html`
                    <card-movement @transaction-click=${this.handleMovementClick}
                    category="${item.category}"
                    amount="${item.amount}"
                    date="${item.date}"
                    description="${item.description}"
                    type="${item.type}">
                    </card-movement>
                    `
        })}
            </div>
        </div>
        `
    }
}

customElements.define('home-page', HomePage);