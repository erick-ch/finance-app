import { LitElement, html, unsafeCSS } from 'lit';
import tailwind from '../tailwind.generated.css?inline';

class MenuFloat extends LitElement {
    static properties = {
        _currentIcon: { type: String, state: true },
    };

    static styles = [
        unsafeCSS(tailwind),
    ];

    constructor() {
        super();
        this._currentIcon = 'home';
    }

    _setActiveIcon(icon) {
        this._currentIcon = icon;
    }

    render() {
        return html`
            <div class="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-80 h-16 bg-gray-800 rounded-full shadow-lg flex items-center justify-around px-4">
                <button 
                    @click="${() => this._setActiveIcon('home')}"
                    class="p-2 ${this._currentIcon === 'home' ? 'text-purple-400' : 'text-gray-400'}"
                    aria-label="Home"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-10v10a1 1 0 01-1 1h-3m-6 0h6m-6 0v-2a1 1 0 011-1h2a1 1 0 011 1v2m-6 0h6" />
                    </svg>
                </button>

                <button 
                    @click="${() => this._setActiveIcon('chart')}"
                    class="p-2 ${this._currentIcon === 'chart' ? 'text-purple-400' : 'text-gray-400'}"
                    aria-label="Chart"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M16 8v8m-4-8v8m-4-8v8M4 16h16" />
                    </svg>
                </button>

                <button 
                    @click="${() => this._setActiveIcon('add')}"
                    class="p-2 ${this._currentIcon === 'add' ? 'text-purple-400' : 'text-gray-400'}"
                    aria-label="Add"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                </button>
            </div>
        `;
    }
}
customElements.define('menu-float', MenuFloat);