import { html, LitElement, css, unsafeCSS } from "lit";
import tailwind from '../tailwind.generated.css?inline';
import '../components/card-amount';
import '../components/card-movement';
import '../components/user-profile';
import '../components/menu-sidebar';
import '../components/menu-float';
import '../components/toggle-switch';

export class AdminPage extends LitElement {

    static properties = {
        _isMobile: { type: Boolean, state: true },
    };

    static styles = [
        unsafeCSS(tailwind),
        css`
            .container-main {
            display: flex;
            height: 100vh;
            }
            .content {
            flex: 1;
            padding: 2rem;
            width: 100%;
            }
            `
    ];


    constructor() {
        super();
        this._isMobile = window.innerWidth <= 768;

        window.addEventListener('resize', () => {
            this._isMobile = window.innerWidth <= 768;
        });
    }

    handleMovementClick(e) {
        console.log('Movimento 1 clickeado:', e.detail);
    }

    render() {
        const showSidebar = !this._isMobile ? html`<menu-sidebar></menu-sidebar>` : html``;
        const showMenuFloat = this._isMobile ? html`<menu-float></menu-float>` : html``;

        return html`
        <div class="container-main">
            ${showSidebar}
            <div class="content">
                    <div class="flex justify-end">
                        <user-profile></user-profile>
                    </div>
                    <slot></slot>
                    <div class="fixed inset-x-0 bottom-4 flex justify-center z-50">
                      ${showMenuFloat}
                     </div>
                    
            </div>
        </div>
    `;
    }

}

customElements.define('admin-page', AdminPage);