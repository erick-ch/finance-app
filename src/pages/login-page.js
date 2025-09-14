import { html, LitElement, css, unsafeCSS } from "lit";
import flexboxgridStyles from 'flexboxgrid/css/flexboxgrid.min.css?inline';
import tailwind from '../tailwind.generated.css?inline';

export class LoginPage extends LitElement {

    static styles = [
        unsafeCSS(flexboxgridStyles),
        unsafeCSS(tailwind),
    ];

    login() {
        window.history.pushState({}, '', '/home');
        window.dispatchEvent(new PopStateEvent('popstate'));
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
              <input
                type="text"
                placeholder="Usuario"
                class="w-full p-2 mb-3 border border-gray-600 rounded-md bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Contraseña"
                class="w-full p-2 mb-3 border border-gray-600 rounded-md bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
            </div>
            <button @click=${this.login}
              type="submit"
              class="w-full py-3 rounded-full bg-purple-400 text-black font-semibold hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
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