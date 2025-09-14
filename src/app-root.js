import { LitElement, html, css, unsafeCSS } from 'lit';
import flexboxgridStyles from 'flexboxgrid/css/flexboxgrid.min.css?inline';
import './router'

export class AppRoot extends LitElement {

  static styles = [
    unsafeCSS(flexboxgridStyles)
  ];

  /* static styles = css`
  :host {
    display: block;
    font-family: sans-serif;
  }
  .layout {
    display: flex;
  }
  .content {
    flex: 1;
    padding: 1rem;
  }
`; */

  render() {
    return html`
      <main>
        <div class="container-fluid"> 
         <my-router></my-router>     
        </div>   
      </main>
    `;
  }
}
customElements.define('app-root', AppRoot);
