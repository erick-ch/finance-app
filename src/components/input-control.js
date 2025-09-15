import { LitElement, html, unsafeCSS } from 'lit';
import tailwind from '../tailwind.generated.css?inline';

class InputControl extends LitElement {
    static properties = {
        label: { type: String },
        name: { type: String },
        type: { type: String },
        value: { type: String },
        placeholder: { type: String },
    };

    static styles = [
        unsafeCSS(tailwind),
    ];

    constructor() {
        super();
        this.label = "";
        this.name = "";
        this.type = "text";
        this.value = "";
    }

    _onInput(e) {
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
                <input .type=${this.type} .name=${this.name} .value=${this.value} @input=${this._onInput}
                 .placeholder="${this.placeholder}"
                    class="w-full bg-[#212121] text-gray-400 py-2 px-5 rounded-full text-white border-none focus:outline-none"
                />
        `;
    }
}

customElements.define('input-control', InputControl);