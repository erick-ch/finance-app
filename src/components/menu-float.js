import { LitElement, html, unsafeCSS } from 'lit';
import tailwind from '../tailwind.generated.css?inline';
import { Router } from '@vaadin/router';

class MenuFloat extends LitElement {
    static properties = {
        _currentPath: { type: String, state: true },
    };

    static styles = [
        unsafeCSS(tailwind),
    ];

    constructor() {
        super();
        this._currentPath = 'home';
    }

    /* _setActiveIcon(icon, url) {
        this._currentIcon = icon;
        Router.go(`/admin/${url}`)
    } */

    _setActive(path) {
        console.log(path);
        
        this._currentPath = path;
    }

    render() {
        return html`
        <div class="flex items-center justify-around p-2 bg-gray-800 rounded-full">
        <a href="/admin/home" class="${this._currentPath === 'home' ? 'text-purple-400' : 'text-gray-400 hover:text-white'} p-5 transition-colors duration-200 ease-in-out rounded-full hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800"
        @click="${() => this._setActive('home')}">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </a>

        <a href="/admin/movement" class="${this._currentPath === 'movement' ? 'text-purple-400' : 'text-gray-400 hover:text-white'} p-5 transition-colors duration-200 ease-in-out rounded-full hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800"
        @click="${() => this._setActive('movement')}">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M20.488 9H15V3.052A9.001 9.001 0 0020.488 9z" />
          </svg>
        </a>

        <a href="/admin/register" class="${this._currentPath === 'register' ? 'text-purple-400' : 'text-gray-400 hover:text-white'} p-5 transition-colors duration-200 ease-in-out rounded-full hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800"
        @click="${() => this._setActive('register')}">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </a>
      </div>
        `
    }
}
customElements.define('menu-float', MenuFloat);