class headerDivider extends HTMLElement {
  connectedCallback() {
    const content = this.innerHTML;
    this.innerHTML = `<h4 style="position: relative; padding-top: 16px;">
      <span class="tail-hr">${content}</span>
    </h4>`;
  }
}

customElements.define("header-divider", headerDivider);
