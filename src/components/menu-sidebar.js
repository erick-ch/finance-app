import { LitElement, html, unsafeCSS } from 'lit';
import tailwind from '../tailwind.generated.css?inline';

class MenuSidebar extends LitElement {
    static properties = {
        _currentPath: { type: String, state: true }
    };

    static styles = [
        unsafeCSS(tailwind),
    ];

    constructor() {
        super();
        this.isMobile = window.innerWidth <= 768;
        this._currentPath = 'Home';

        window.addEventListener('resize', () => {
            this.isMobile = window.innerWidth <= 768;
        });
    }

    _setActive(path) {
        this._currentPath = path;
    }

    render() {
        return html`
            <div class="w-64 h-9/10 bg-[#2C2C2C] flex flex-col items-start rounded-3xl py-6 px-6 mt-6">
                 
                <div class="text-white text-3xl font-bold mb-12">Eiba</div>

                <ul class="space-y-6 w-full">
                    <li>
                        <a 
                            href="/admin/home"
                            @click="${() => this._setActive('Home')}"
                            class="flex items-center space-x-4 text-lg font-medium ${this._currentPath === 'Home' ? 'text-purple-400' : 'text-gray-400 hover:text-white'}"
                        >
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 pr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-10v10a1 1 0 01-1 1h-3m-6 0h6m-6 0v-2a1 1 0 011-1h2a1 1 0 011 1v2m-6 0h6" />
                            </svg>
                            Home
                        </a>
                    </li>
                    <li>
                        <a 
                            href="/admin/register"
                            @click="${() => this._setActive('Register')}"
                            class="flex items-center space-x-4 text-lg font-medium ${this._currentPath === 'Register' ? 'text-purple-400' : 'text-gray-400 hover:text-white'}"
                        >
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 pr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                            Nuevo registro
                        </a>
                    </li>
                    <li>
                        <a 
                            href="/admin/movement" 
                            @click="${() => this._setActive('Movimientos')}"
                            class="flex items-center space-x-4 text-lg font-medium ${this._currentPath === 'Movimientos' ? 'text-purple-400' : 'text-gray-400 hover:text-white'}"
                        >
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 pr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M16 8v8m-4-8v8m-4-8v8M4 16h16" />
                        </svg>
                            Movimientos
                        </a>
                    </li>
                </ul>

                

            </div>
        `;
    }
}
customElements.define('menu-sidebar', MenuSidebar);