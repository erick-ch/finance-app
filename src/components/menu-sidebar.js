import { LitElement, html, unsafeCSS } from 'lit';
import tailwind from '../tailwind.generated.css?inline';

class MenuSidebar extends LitElement {
    static properties = {
        _currentPath: { type: String, state: true },
    };

    static styles = [
        unsafeCSS(tailwind),
    ];

    constructor() {
        super();
        // Simula la ruta actual, podrías obtenerla de la URL
        this._currentPath = 'Home';
    }

    _setActive(path) {
        this._currentPath = path;
    }

    render() {
        return html`
            <div class="w-64 h-screen bg-gray-800 p-6 flex flex-col items-center">
                <div class="text-white text-3xl font-bold mb-12">Eiba</div>

                <ul class="space-y-4 w-full">
                    <li>
                        <a 
                            href="#" 
                            @click="${() => this._setActive('Home')}"
                            class="block text-lg font-medium ${this._currentPath === 'Home' ? 'text-purple-400' : 'text-gray-400 hover:text-white'}"
                        >
                            Home
                        </a>
                    </li>
                    <li>
                        <a 
                            href="#" 
                            @click="${() => this._setActive('Movimientos')}"
                            class="block text-lg font-medium ${this._currentPath === 'Movimientos' ? 'text-purple-400' : 'text-gray-400 hover:text-white'}"
                        >
                            Movimientos
                        </a>
                    </li>
                </ul>
            </div>
        `;
    }
}
customElements.define('menu-sidebar', MenuSidebar);