import { LitElement, html } from 'lit';
import { Router } from '@vaadin/router';
import './pages/home-page';
import './pages/admin-page';
import './pages/login-page';
import './pages/movement-page';
import './pages/register-page';

export class MyRouter extends LitElement {

    firstUpdated() {
        const outlet = this.renderRoot.querySelector('#outlet');
        const router = new Router(outlet);

        router.setRoutes([
            { path: '/', component: 'login-page' },
            {
                path: '/admin', component: 'admin-page',
                children: [
                    { path: 'home', component: 'home-page' },
                    { path: 'movement', component: 'movement-page' },
                    { path: 'register', component: 'register-page' }
                ]
            },
            { path: '(.*)', component: 'not-found-page' }
        ]);
    }

    render() {
        return html`<div id="outlet"></div>`;
    }
}
customElements.define('my-router', MyRouter);
