import { LitElement, html, css, unsafeCSS } from 'lit';
import tailwind from './tailwind.generated.css?inline';
import './router'

export class AppRoot extends LitElement {

  static styles = [
    unsafeCSS(tailwind)
  ];

  render() {
    return html`
      <main>
        <div class="w-full px-4 mx-auto"> 
         <my-router></my-router>     
        </div>   
      </main>
    `;
  }
}
customElements.define('app-root', AppRoot);
