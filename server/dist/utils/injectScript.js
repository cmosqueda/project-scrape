"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.injectSelectorScript = injectSelectorScript;
function injectSelectorScript(html) {
    const script = `
    <script>
      document.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();

        const el = e.target;
        el.style.outline = '2px solid orange';

        const data = {
          tag: el.tagName.toLowerCase(),
          text: el.innerText.trim()
        };

        window.parent.postMessage({ type: 'ELEMENT_SELECTED', data }, '*');
      }, true);
    </script>
  `;
    return html.replace("</body>", `${script}</body>`);
}
