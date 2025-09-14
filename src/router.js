import { LitElement, html } from 'lit';
import './pages/login-page';
import './pages/home-page';
import './pages/movements-page';
import './pages/register-page';

export class MyRouter extends LitElement {
    constructor() {
        super();
        this.currentRoute = window.location.pathname;

        window.onpopstate = () => {
            this.currentRoute = window.location.pathname;
            this.requestUpdate();
        };
    }

    navigate(path) {
        window.history.pushState({}, '', path);
        this.currentRoute = path;
        this.requestUpdate();
    }

    render() {
        switch (this.currentRoute) {
            case '/':
            case '/login': return html`<login-page></login-page>`;
            case '/home': return html`<home-page></home-page>`;
            case '/movimientos': return html`<movement-page></movement-page>`;
            case '/registro': return html`<register-page></register-page>`;
            default: return html`<h1>404 Not Found</h1>`;
        }
    }
}
customElements.define('my-router', MyRouter);
