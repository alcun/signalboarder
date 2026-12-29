/**
 * Old tablets make good boards. The build lowers syntax (see astro.config.mjs)
 * but not DOM methods, and `replaceChildren` needs Chrome 86 or Safari 14.
 * Imported first, because board.ts calls it while starting up.
 */
if (!Element.prototype.replaceChildren) {
  Element.prototype.replaceChildren = function (...nodes: (Node | string)[]) {
    this.textContent = "";
    this.append(...nodes);
  };
}

export {};
