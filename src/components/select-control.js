import { LitElement, html, unsafeCSS } from 'lit';
import tailwind from '../tailwind.generated.css?inline';

class SelectControl extends LitElement {
    static properties = {
        label: { type: String },
        name: { type: String },
        options: { type: Array },
        value: { type: String },
    };

    static styles = [
        unsafeCSS(tailwind),
    ];

    constructor() {
        super();
        this.label = "";
        this.name = "";
        this.options = [];
        this.value = "";
    }

    _onChange(e) {
        this.value = e.target.value;
        this.dispatchEvent(new CustomEvent("value-changed", {
            detail: { name: this.name, value: this.value },
            bubbles: true,
            composed: true
        })
        )
    }

    render() {
        return html`
            <select class="w-full bg-[#212121] text-gray-400 py-2 px-5 rounded-full text-white border-none focus:outline-none"
                   .name=${this.name} @change=${this._onChange}>
                   <option value="">Selecciona</option>
                   ${this.options.map(
                        opt => html`<option value=${opt.value} ?selected=${this.value === opt.value}>${opt.label}</option>`
                    )}
               </select>
        `;
    }
}

customElements.define('select-control', SelectControl);