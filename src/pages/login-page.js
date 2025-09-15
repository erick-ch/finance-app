import { html, LitElement, css, unsafeCSS } from "lit";
import tailwind from '../tailwind.generated.css?inline';
import { Router } from '@vaadin/router';
import '../components/input-control';

export class LoginPage extends LitElement {

    static styles = [
        unsafeCSS(tailwind),
    ];

    login() {
        Router.go('/admin/home');
        /* window.history.pushState({}, '', '/admin');
        window.dispatchEvent(new PopStateEvent('popstate')); */
    }

    render() {
        return html`                
            <div class="min-h-screen flex items-center justify-center bg-black text-white">
        <div class="w-full max-w-sm p-6">
          <!-- Título -->
          <h1 class="text-3xl font-extrabold">Eiba</h1>
          <p class="mt-2 text-sm text-gray-300">
            Empieza ahora a tener el control de tus finanzas
          </p>

          <!-- Formulario -->
          <form class="mt-6 space-y-4">
            <div>
              <input-control placeholder="Usuario" label="user" type="text" name="user"></input-control>
            </div>
            <div>
              <input-control placeholder="Contraseña" label="password" type="password" name="password"></input-control>              
            </div>
            <button @click=${this.login}
              type="submit"
              class="w-full cursor-pointer py-3 rounded-full bg-purple-400 text-black font-semibold hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
            >
              Ingresar
            </button>
          </form>
        </div>
      </div>  
        `
    }
}

customElements.define('login-page', LoginPage);