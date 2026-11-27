function isNumber(str) {
  if (typeof str != "string") return false;
  return !isNaN(str) && !isNaN(parseFloat(str));
}

// Ref: https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements
class ExampleFigure extends HTMLElement {
  connectedCallback() {
    const src = this.getAttribute("src");
    if (!src) {
      throw new Error("missing src attribute");
    }

    const caption = this.getAttribute("caption");
    if (!caption) {
      throw new Error("missing caption attribute");
    }

    this.innerHTML = `<br />
<figure>
  <center>
    <img src="${src}" />
  </center>
  <figcaption>${caption}</figcaption>
</figure>`;
  }
}

class Sidenote extends HTMLElement {
  connectedCallback() {
    const message = this.getAttribute("message");
    if (!message) {
      throw new Error("missing `message` attribute");
    }

    this.innerHTML = `<label for="sn-${null}" class="sidenote-toggle sidenote-number"></label>
<input type="checkbox" id="sn-${null}" class="sidenote-toggle" />
<span class="sidenote">${message}</span>`;
  }
}

customElements.define("example-figure", ExampleFigure);
customElements.define("side-note", Sidenote);
