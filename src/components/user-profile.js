import { LitElement, html, unsafeCSS } from 'lit';
import tailwind from '../tailwind.generated.css?inline';

class UserProfile extends LitElement {
    static properties = {
        _isMenuOpen: { type: Boolean, state: true },
        username: { type: String },
    };

    static styles = [
        unsafeCSS(tailwind),
    ];

    constructor() {
        super();
        this.isMenuOpen = false;
        this.username = 'Erick';
    }

    _toggleMenu() {
        this._isMenuOpen = !this._isMenuOpen;
    }

    render() {
        return html`
        <div class="relative w-35">
                <button 
                    @click="${this._toggleMenu}"
                    class="flex items-center w-full px-4 py-2 text-white bg-[#2C2C2C] rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-50"
                >
                    <div class="w-8 h-8 mr-4 bg-gray-400 rounded-full"></div>
                    <span class="text-lg font-semibold">${this.username}</span>
                </button>

                ${this._isMenuOpen ? html`
                    <div class="absolute z-10 w-full mt-2 overflow-hidden bg-[#2C2C2C] rounded-xl shadow-lg ring-1 ring-black ring-opacity-5 text-left">
                        <ul class="py-1" role="menu" aria-orientation="vertical" aria-labelledby="user-options-menu">
                            <li>
                                <a href="#" class="block px-4 py-2 text-lg text-white hover:bg-gray-600" role="menuitem">Perfil</a>
                            </li>
                            <li>
                                <a href="/" class="block px-4 py-2 text-lg text-white hover:bg-gray-600" role="menuitem">Salir</a>
                            </li>
                        </ul>
                    </div>
                ` : ''}
            </div>
        `;
    }

}

customElements.define('user-profile', UserProfile);