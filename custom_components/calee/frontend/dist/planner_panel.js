/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$4 = globalThis, e$5 = t$4.ShadowRoot && (void 0 === t$4.ShadyCSS || t$4.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, s$3 = Symbol(), o$4 = /* @__PURE__ */ new WeakMap();
let n$3 = class n {
  constructor(t2, e2, o2) {
    if (this._$cssResult$ = true, o2 !== s$3) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t2, this.t = e2;
  }
  get styleSheet() {
    let t2 = this.o;
    const s2 = this.t;
    if (e$5 && void 0 === t2) {
      const e2 = void 0 !== s2 && 1 === s2.length;
      e2 && (t2 = o$4.get(s2)), void 0 === t2 && ((this.o = t2 = new CSSStyleSheet()).replaceSync(this.cssText), e2 && o$4.set(s2, t2));
    }
    return t2;
  }
  toString() {
    return this.cssText;
  }
};
const r$4 = (t2) => new n$3("string" == typeof t2 ? t2 : t2 + "", void 0, s$3), i$6 = (t2, ...e2) => {
  const o2 = 1 === t2.length ? t2[0] : e2.reduce((e3, s2, o3) => e3 + ((t3) => {
    if (true === t3._$cssResult$) return t3.cssText;
    if ("number" == typeof t3) return t3;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t3 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s2) + t2[o3 + 1], t2[0]);
  return new n$3(o2, t2, s$3);
}, S$1 = (s2, o2) => {
  if (e$5) s2.adoptedStyleSheets = o2.map((t2) => t2 instanceof CSSStyleSheet ? t2 : t2.styleSheet);
  else for (const e2 of o2) {
    const o3 = document.createElement("style"), n3 = t$4.litNonce;
    void 0 !== n3 && o3.setAttribute("nonce", n3), o3.textContent = e2.cssText, s2.appendChild(o3);
  }
}, c$3 = e$5 ? (t2) => t2 : (t2) => t2 instanceof CSSStyleSheet ? ((t3) => {
  let e2 = "";
  for (const s2 of t3.cssRules) e2 += s2.cssText;
  return r$4(e2);
})(t2) : t2;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: i$5, defineProperty: e$4, getOwnPropertyDescriptor: h$2, getOwnPropertyNames: r$3, getOwnPropertySymbols: o$3, getPrototypeOf: n$2 } = Object, a$1 = globalThis, c$2 = a$1.trustedTypes, l$1 = c$2 ? c$2.emptyScript : "", p$2 = a$1.reactiveElementPolyfillSupport, d$1 = (t2, s2) => t2, u$3 = { toAttribute(t2, s2) {
  switch (s2) {
    case Boolean:
      t2 = t2 ? l$1 : null;
      break;
    case Object:
    case Array:
      t2 = null == t2 ? t2 : JSON.stringify(t2);
  }
  return t2;
}, fromAttribute(t2, s2) {
  let i4 = t2;
  switch (s2) {
    case Boolean:
      i4 = null !== t2;
      break;
    case Number:
      i4 = null === t2 ? null : Number(t2);
      break;
    case Object:
    case Array:
      try {
        i4 = JSON.parse(t2);
      } catch (t3) {
        i4 = null;
      }
  }
  return i4;
} }, f$1 = (t2, s2) => !i$5(t2, s2), b$1 = { attribute: true, type: String, converter: u$3, reflect: false, useDefault: false, hasChanged: f$1 };
Symbol.metadata ??= Symbol("metadata"), a$1.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let y$1 = class y extends HTMLElement {
  static addInitializer(t2) {
    this._$Ei(), (this.l ??= []).push(t2);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t2, s2 = b$1) {
    if (s2.state && (s2.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t2) && ((s2 = Object.create(s2)).wrapped = true), this.elementProperties.set(t2, s2), !s2.noAccessor) {
      const i4 = Symbol(), h2 = this.getPropertyDescriptor(t2, i4, s2);
      void 0 !== h2 && e$4(this.prototype, t2, h2);
    }
  }
  static getPropertyDescriptor(t2, s2, i4) {
    const { get: e2, set: r2 } = h$2(this.prototype, t2) ?? { get() {
      return this[s2];
    }, set(t3) {
      this[s2] = t3;
    } };
    return { get: e2, set(s3) {
      const h2 = e2?.call(this);
      r2?.call(this, s3), this.requestUpdate(t2, h2, i4);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t2) {
    return this.elementProperties.get(t2) ?? b$1;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d$1("elementProperties"))) return;
    const t2 = n$2(this);
    t2.finalize(), void 0 !== t2.l && (this.l = [...t2.l]), this.elementProperties = new Map(t2.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d$1("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d$1("properties"))) {
      const t3 = this.properties, s2 = [...r$3(t3), ...o$3(t3)];
      for (const i4 of s2) this.createProperty(i4, t3[i4]);
    }
    const t2 = this[Symbol.metadata];
    if (null !== t2) {
      const s2 = litPropertyMetadata.get(t2);
      if (void 0 !== s2) for (const [t3, i4] of s2) this.elementProperties.set(t3, i4);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t3, s2] of this.elementProperties) {
      const i4 = this._$Eu(t3, s2);
      void 0 !== i4 && this._$Eh.set(i4, t3);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s2) {
    const i4 = [];
    if (Array.isArray(s2)) {
      const e2 = new Set(s2.flat(1 / 0).reverse());
      for (const s3 of e2) i4.unshift(c$3(s3));
    } else void 0 !== s2 && i4.push(c$3(s2));
    return i4;
  }
  static _$Eu(t2, s2) {
    const i4 = s2.attribute;
    return false === i4 ? void 0 : "string" == typeof i4 ? i4 : "string" == typeof t2 ? t2.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t2) => this.enableUpdating = t2), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t2) => t2(this));
  }
  addController(t2) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t2), void 0 !== this.renderRoot && this.isConnected && t2.hostConnected?.();
  }
  removeController(t2) {
    this._$EO?.delete(t2);
  }
  _$E_() {
    const t2 = /* @__PURE__ */ new Map(), s2 = this.constructor.elementProperties;
    for (const i4 of s2.keys()) this.hasOwnProperty(i4) && (t2.set(i4, this[i4]), delete this[i4]);
    t2.size > 0 && (this._$Ep = t2);
  }
  createRenderRoot() {
    const t2 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S$1(t2, this.constructor.elementStyles), t2;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(true), this._$EO?.forEach((t2) => t2.hostConnected?.());
  }
  enableUpdating(t2) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t2) => t2.hostDisconnected?.());
  }
  attributeChangedCallback(t2, s2, i4) {
    this._$AK(t2, i4);
  }
  _$ET(t2, s2) {
    const i4 = this.constructor.elementProperties.get(t2), e2 = this.constructor._$Eu(t2, i4);
    if (void 0 !== e2 && true === i4.reflect) {
      const h2 = (void 0 !== i4.converter?.toAttribute ? i4.converter : u$3).toAttribute(s2, i4.type);
      this._$Em = t2, null == h2 ? this.removeAttribute(e2) : this.setAttribute(e2, h2), this._$Em = null;
    }
  }
  _$AK(t2, s2) {
    const i4 = this.constructor, e2 = i4._$Eh.get(t2);
    if (void 0 !== e2 && this._$Em !== e2) {
      const t3 = i4.getPropertyOptions(e2), h2 = "function" == typeof t3.converter ? { fromAttribute: t3.converter } : void 0 !== t3.converter?.fromAttribute ? t3.converter : u$3;
      this._$Em = e2;
      const r2 = h2.fromAttribute(s2, t3.type);
      this[e2] = r2 ?? this._$Ej?.get(e2) ?? r2, this._$Em = null;
    }
  }
  requestUpdate(t2, s2, i4, e2 = false, h2) {
    if (void 0 !== t2) {
      const r2 = this.constructor;
      if (false === e2 && (h2 = this[t2]), i4 ??= r2.getPropertyOptions(t2), !((i4.hasChanged ?? f$1)(h2, s2) || i4.useDefault && i4.reflect && h2 === this._$Ej?.get(t2) && !this.hasAttribute(r2._$Eu(t2, i4)))) return;
      this.C(t2, s2, i4);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t2, s2, { useDefault: i4, reflect: e2, wrapped: h2 }, r2) {
    i4 && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t2) && (this._$Ej.set(t2, r2 ?? s2 ?? this[t2]), true !== h2 || void 0 !== r2) || (this._$AL.has(t2) || (this.hasUpdated || i4 || (s2 = void 0), this._$AL.set(t2, s2)), true === e2 && this._$Em !== t2 && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t2));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t3) {
      Promise.reject(t3);
    }
    const t2 = this.scheduleUpdate();
    return null != t2 && await t2, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [t4, s3] of this._$Ep) this[t4] = s3;
        this._$Ep = void 0;
      }
      const t3 = this.constructor.elementProperties;
      if (t3.size > 0) for (const [s3, i4] of t3) {
        const { wrapped: t4 } = i4, e2 = this[s3];
        true !== t4 || this._$AL.has(s3) || void 0 === e2 || this.C(s3, void 0, i4, e2);
      }
    }
    let t2 = false;
    const s2 = this._$AL;
    try {
      t2 = this.shouldUpdate(s2), t2 ? (this.willUpdate(s2), this._$EO?.forEach((t3) => t3.hostUpdate?.()), this.update(s2)) : this._$EM();
    } catch (s3) {
      throw t2 = false, this._$EM(), s3;
    }
    t2 && this._$AE(s2);
  }
  willUpdate(t2) {
  }
  _$AE(t2) {
    this._$EO?.forEach((t3) => t3.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t2)), this.updated(t2);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t2) {
    return true;
  }
  update(t2) {
    this._$Eq &&= this._$Eq.forEach((t3) => this._$ET(t3, this[t3])), this._$EM();
  }
  updated(t2) {
  }
  firstUpdated(t2) {
  }
};
y$1.elementStyles = [], y$1.shadowRootOptions = { mode: "open" }, y$1[d$1("elementProperties")] = /* @__PURE__ */ new Map(), y$1[d$1("finalized")] = /* @__PURE__ */ new Map(), p$2?.({ ReactiveElement: y$1 }), (a$1.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$3 = globalThis, i$4 = (t2) => t2, s$2 = t$3.trustedTypes, e$3 = s$2 ? s$2.createPolicy("lit-html", { createHTML: (t2) => t2 }) : void 0, h$1 = "$lit$", o$2 = `lit$${Math.random().toFixed(9).slice(2)}$`, n$1 = "?" + o$2, r$2 = `<${n$1}>`, l = document, c$1 = () => l.createComment(""), a = (t2) => null === t2 || "object" != typeof t2 && "function" != typeof t2, u$2 = Array.isArray, d = (t2) => u$2(t2) || "function" == typeof t2?.[Symbol.iterator], f = "[ 	\n\f\r]", v$1 = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, _ = /-->/g, m$1 = />/g, p$1 = RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), g = /'/g, $ = /"/g, y2 = /^(?:script|style|textarea|title)$/i, x = (t2) => (i4, ...s2) => ({ _$litType$: t2, strings: i4, values: s2 }), b = x(1), E = Symbol.for("lit-noChange"), A = Symbol.for("lit-nothing"), C = /* @__PURE__ */ new WeakMap(), P = l.createTreeWalker(l, 129);
function V(t2, i4) {
  if (!u$2(t2) || !t2.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e$3 ? e$3.createHTML(i4) : i4;
}
const N = (t2, i4) => {
  const s2 = t2.length - 1, e2 = [];
  let n3, l2 = 2 === i4 ? "<svg>" : 3 === i4 ? "<math>" : "", c2 = v$1;
  for (let i5 = 0; i5 < s2; i5++) {
    const s3 = t2[i5];
    let a2, u2, d2 = -1, f2 = 0;
    for (; f2 < s3.length && (c2.lastIndex = f2, u2 = c2.exec(s3), null !== u2); ) f2 = c2.lastIndex, c2 === v$1 ? "!--" === u2[1] ? c2 = _ : void 0 !== u2[1] ? c2 = m$1 : void 0 !== u2[2] ? (y2.test(u2[2]) && (n3 = RegExp("</" + u2[2], "g")), c2 = p$1) : void 0 !== u2[3] && (c2 = p$1) : c2 === p$1 ? ">" === u2[0] ? (c2 = n3 ?? v$1, d2 = -1) : void 0 === u2[1] ? d2 = -2 : (d2 = c2.lastIndex - u2[2].length, a2 = u2[1], c2 = void 0 === u2[3] ? p$1 : '"' === u2[3] ? $ : g) : c2 === $ || c2 === g ? c2 = p$1 : c2 === _ || c2 === m$1 ? c2 = v$1 : (c2 = p$1, n3 = void 0);
    const x2 = c2 === p$1 && t2[i5 + 1].startsWith("/>") ? " " : "";
    l2 += c2 === v$1 ? s3 + r$2 : d2 >= 0 ? (e2.push(a2), s3.slice(0, d2) + h$1 + s3.slice(d2) + o$2 + x2) : s3 + o$2 + (-2 === d2 ? i5 : x2);
  }
  return [V(t2, l2 + (t2[s2] || "<?>") + (2 === i4 ? "</svg>" : 3 === i4 ? "</math>" : "")), e2];
};
class S {
  constructor({ strings: t2, _$litType$: i4 }, e2) {
    let r2;
    this.parts = [];
    let l2 = 0, a2 = 0;
    const u2 = t2.length - 1, d2 = this.parts, [f2, v2] = N(t2, i4);
    if (this.el = S.createElement(f2, e2), P.currentNode = this.el.content, 2 === i4 || 3 === i4) {
      const t3 = this.el.content.firstChild;
      t3.replaceWith(...t3.childNodes);
    }
    for (; null !== (r2 = P.nextNode()) && d2.length < u2; ) {
      if (1 === r2.nodeType) {
        if (r2.hasAttributes()) for (const t3 of r2.getAttributeNames()) if (t3.endsWith(h$1)) {
          const i5 = v2[a2++], s2 = r2.getAttribute(t3).split(o$2), e3 = /([.?@])?(.*)/.exec(i5);
          d2.push({ type: 1, index: l2, name: e3[2], strings: s2, ctor: "." === e3[1] ? I : "?" === e3[1] ? L : "@" === e3[1] ? z : H }), r2.removeAttribute(t3);
        } else t3.startsWith(o$2) && (d2.push({ type: 6, index: l2 }), r2.removeAttribute(t3));
        if (y2.test(r2.tagName)) {
          const t3 = r2.textContent.split(o$2), i5 = t3.length - 1;
          if (i5 > 0) {
            r2.textContent = s$2 ? s$2.emptyScript : "";
            for (let s2 = 0; s2 < i5; s2++) r2.append(t3[s2], c$1()), P.nextNode(), d2.push({ type: 2, index: ++l2 });
            r2.append(t3[i5], c$1());
          }
        }
      } else if (8 === r2.nodeType) if (r2.data === n$1) d2.push({ type: 2, index: l2 });
      else {
        let t3 = -1;
        for (; -1 !== (t3 = r2.data.indexOf(o$2, t3 + 1)); ) d2.push({ type: 7, index: l2 }), t3 += o$2.length - 1;
      }
      l2++;
    }
  }
  static createElement(t2, i4) {
    const s2 = l.createElement("template");
    return s2.innerHTML = t2, s2;
  }
}
function M$1(t2, i4, s2 = t2, e2) {
  if (i4 === E) return i4;
  let h2 = void 0 !== e2 ? s2._$Co?.[e2] : s2._$Cl;
  const o2 = a(i4) ? void 0 : i4._$litDirective$;
  return h2?.constructor !== o2 && (h2?._$AO?.(false), void 0 === o2 ? h2 = void 0 : (h2 = new o2(t2), h2._$AT(t2, s2, e2)), void 0 !== e2 ? (s2._$Co ??= [])[e2] = h2 : s2._$Cl = h2), void 0 !== h2 && (i4 = M$1(t2, h2._$AS(t2, i4.values), h2, e2)), i4;
}
class R {
  constructor(t2, i4) {
    this._$AV = [], this._$AN = void 0, this._$AD = t2, this._$AM = i4;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t2) {
    const { el: { content: i4 }, parts: s2 } = this._$AD, e2 = (t2?.creationScope ?? l).importNode(i4, true);
    P.currentNode = e2;
    let h2 = P.nextNode(), o2 = 0, n3 = 0, r2 = s2[0];
    for (; void 0 !== r2; ) {
      if (o2 === r2.index) {
        let i5;
        2 === r2.type ? i5 = new k(h2, h2.nextSibling, this, t2) : 1 === r2.type ? i5 = new r2.ctor(h2, r2.name, r2.strings, this, t2) : 6 === r2.type && (i5 = new Z(h2, this, t2)), this._$AV.push(i5), r2 = s2[++n3];
      }
      o2 !== r2?.index && (h2 = P.nextNode(), o2++);
    }
    return P.currentNode = l, e2;
  }
  p(t2) {
    let i4 = 0;
    for (const s2 of this._$AV) void 0 !== s2 && (void 0 !== s2.strings ? (s2._$AI(t2, s2, i4), i4 += s2.strings.length - 2) : s2._$AI(t2[i4])), i4++;
  }
}
class k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t2, i4, s2, e2) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t2, this._$AB = i4, this._$AM = s2, this.options = e2, this._$Cv = e2?.isConnected ?? true;
  }
  get parentNode() {
    let t2 = this._$AA.parentNode;
    const i4 = this._$AM;
    return void 0 !== i4 && 11 === t2?.nodeType && (t2 = i4.parentNode), t2;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t2, i4 = this) {
    t2 = M$1(this, t2, i4), a(t2) ? t2 === A || null == t2 || "" === t2 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t2 !== this._$AH && t2 !== E && this._(t2) : void 0 !== t2._$litType$ ? this.$(t2) : void 0 !== t2.nodeType ? this.T(t2) : d(t2) ? this.k(t2) : this._(t2);
  }
  O(t2) {
    return this._$AA.parentNode.insertBefore(t2, this._$AB);
  }
  T(t2) {
    this._$AH !== t2 && (this._$AR(), this._$AH = this.O(t2));
  }
  _(t2) {
    this._$AH !== A && a(this._$AH) ? this._$AA.nextSibling.data = t2 : this.T(l.createTextNode(t2)), this._$AH = t2;
  }
  $(t2) {
    const { values: i4, _$litType$: s2 } = t2, e2 = "number" == typeof s2 ? this._$AC(t2) : (void 0 === s2.el && (s2.el = S.createElement(V(s2.h, s2.h[0]), this.options)), s2);
    if (this._$AH?._$AD === e2) this._$AH.p(i4);
    else {
      const t3 = new R(e2, this), s3 = t3.u(this.options);
      t3.p(i4), this.T(s3), this._$AH = t3;
    }
  }
  _$AC(t2) {
    let i4 = C.get(t2.strings);
    return void 0 === i4 && C.set(t2.strings, i4 = new S(t2)), i4;
  }
  k(t2) {
    u$2(this._$AH) || (this._$AH = [], this._$AR());
    const i4 = this._$AH;
    let s2, e2 = 0;
    for (const h2 of t2) e2 === i4.length ? i4.push(s2 = new k(this.O(c$1()), this.O(c$1()), this, this.options)) : s2 = i4[e2], s2._$AI(h2), e2++;
    e2 < i4.length && (this._$AR(s2 && s2._$AB.nextSibling, e2), i4.length = e2);
  }
  _$AR(t2 = this._$AA.nextSibling, s2) {
    for (this._$AP?.(false, true, s2); t2 !== this._$AB; ) {
      const s3 = i$4(t2).nextSibling;
      i$4(t2).remove(), t2 = s3;
    }
  }
  setConnected(t2) {
    void 0 === this._$AM && (this._$Cv = t2, this._$AP?.(t2));
  }
}
class H {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t2, i4, s2, e2, h2) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t2, this.name = i4, this._$AM = e2, this.options = h2, s2.length > 2 || "" !== s2[0] || "" !== s2[1] ? (this._$AH = Array(s2.length - 1).fill(new String()), this.strings = s2) : this._$AH = A;
  }
  _$AI(t2, i4 = this, s2, e2) {
    const h2 = this.strings;
    let o2 = false;
    if (void 0 === h2) t2 = M$1(this, t2, i4, 0), o2 = !a(t2) || t2 !== this._$AH && t2 !== E, o2 && (this._$AH = t2);
    else {
      const e3 = t2;
      let n3, r2;
      for (t2 = h2[0], n3 = 0; n3 < h2.length - 1; n3++) r2 = M$1(this, e3[s2 + n3], i4, n3), r2 === E && (r2 = this._$AH[n3]), o2 ||= !a(r2) || r2 !== this._$AH[n3], r2 === A ? t2 = A : t2 !== A && (t2 += (r2 ?? "") + h2[n3 + 1]), this._$AH[n3] = r2;
    }
    o2 && !e2 && this.j(t2);
  }
  j(t2) {
    t2 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t2 ?? "");
  }
}
class I extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t2) {
    this.element[this.name] = t2 === A ? void 0 : t2;
  }
}
class L extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t2) {
    this.element.toggleAttribute(this.name, !!t2 && t2 !== A);
  }
}
class z extends H {
  constructor(t2, i4, s2, e2, h2) {
    super(t2, i4, s2, e2, h2), this.type = 5;
  }
  _$AI(t2, i4 = this) {
    if ((t2 = M$1(this, t2, i4, 0) ?? A) === E) return;
    const s2 = this._$AH, e2 = t2 === A && s2 !== A || t2.capture !== s2.capture || t2.once !== s2.once || t2.passive !== s2.passive, h2 = t2 !== A && (s2 === A || e2);
    e2 && this.element.removeEventListener(this.name, this, s2), h2 && this.element.addEventListener(this.name, this, t2), this._$AH = t2;
  }
  handleEvent(t2) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t2) : this._$AH.handleEvent(t2);
  }
}
class Z {
  constructor(t2, i4, s2) {
    this.element = t2, this.type = 6, this._$AN = void 0, this._$AM = i4, this.options = s2;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t2) {
    M$1(this, t2);
  }
}
const j = { I: k }, B = t$3.litHtmlPolyfillSupport;
B?.(S, k), (t$3.litHtmlVersions ??= []).push("3.3.2");
const D = (t2, i4, s2) => {
  const e2 = s2?.renderBefore ?? i4;
  let h2 = e2._$litPart$;
  if (void 0 === h2) {
    const t3 = s2?.renderBefore ?? null;
    e2._$litPart$ = h2 = new k(i4.insertBefore(c$1(), t3), t3, void 0, s2 ?? {});
  }
  return h2._$AI(t2), h2;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const s$1 = globalThis;
let i$3 = class i extends y$1 {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t2 = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t2.firstChild, t2;
  }
  update(t2) {
    const r2 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t2), this._$Do = D(r2, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i$3._$litElement$ = true, i$3["finalized"] = true, s$1.litElementHydrateSupport?.({ LitElement: i$3 });
const o$1 = s$1.litElementPolyfillSupport;
o$1?.({ LitElement: i$3 });
(s$1.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$2 = (t2) => (e2, o2) => {
  void 0 !== o2 ? o2.addInitializer(() => {
    customElements.define(t2, e2);
  }) : customElements.define(t2, e2);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const o = { attribute: true, type: String, converter: u$3, reflect: false, hasChanged: f$1 }, r$1 = (t2 = o, e2, r2) => {
  const { kind: n3, metadata: i4 } = r2;
  let s2 = globalThis.litPropertyMetadata.get(i4);
  if (void 0 === s2 && globalThis.litPropertyMetadata.set(i4, s2 = /* @__PURE__ */ new Map()), "setter" === n3 && ((t2 = Object.create(t2)).wrapped = true), s2.set(r2.name, t2), "accessor" === n3) {
    const { name: o2 } = r2;
    return { set(r3) {
      const n4 = e2.get.call(this);
      e2.set.call(this, r3), this.requestUpdate(o2, n4, t2, true, r3);
    }, init(e3) {
      return void 0 !== e3 && this.C(o2, void 0, t2, e3), e3;
    } };
  }
  if ("setter" === n3) {
    const { name: o2 } = r2;
    return function(r3) {
      const n4 = this[o2];
      e2.call(this, r3), this.requestUpdate(o2, n4, t2, true, r3);
    };
  }
  throw Error("Unsupported decorator location: " + n3);
};
function n2(t2) {
  return (e2, o2) => "object" == typeof o2 ? r$1(t2, e2, o2) : ((t3, e3, o3) => {
    const r2 = e3.hasOwnProperty(o3);
    return e3.constructor.createProperty(o3, t3), r2 ? Object.getOwnPropertyDescriptor(e3, o3) : void 0;
  })(t2, e2, o2);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function r(r2) {
  return n2({ ...r2, state: true, attribute: false });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e$2 = (e2, t2, c2) => (c2.configurable = true, c2.enumerable = true, Reflect.decorate && "object" != typeof t2 && Object.defineProperty(e2, t2, c2), c2);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function e$1(e2, r2) {
  return (n3, s2, i4) => {
    const o2 = (t2) => t2.renderRoot?.querySelector(e2) ?? null;
    return e$2(n3, s2, { get() {
      return o2(this);
    } });
  };
}
const iconMotionStyles = i$6`
  :where([data-motion-icon]) {
    display: inline-block;
    transform-origin: center;
  }

  @media (prefers-reduced-motion: no-preference) {
    :where(svg, ha-icon, [data-motion-icon]) {
      --icon-energy: 5px;
      --icon-glow: var(--primary-color, #03a9f4);
      transform-origin: center;
      transition:
        translate 200ms cubic-bezier(.2, .75, .3, 1.3),
        rotate 210ms cubic-bezier(.2, .75, .3, 1.3),
        scale 180ms cubic-bezier(.2, .75, .3, 1.3),
        filter 180ms ease-out;
    }

    :where([data-motion-icon="cart"], [data-motion-icon="saved"]) {
      --icon-x: 2px;
      --icon-angle: -9deg;
      --icon-glow: var(--success-color, #1cb98e);
    }

    [data-motion-icon="calendar"] {
      --icon-angle: 10deg;
      --icon-glow: #9276f1;
    }

    [data-motion-icon="plus"] {
      --icon-angle: 18deg;
    }

    [data-motion-icon="turn"] {
      --icon-angle: 28deg;
    }

    [data-motion-icon="back"] { --icon-x: -2px; }
    [data-motion-icon="forward"] { --icon-x: 2px; }
    [data-motion-icon="check"] { --icon-glow: var(--success-color, #1cb98e); }

    :where(button, summary, [role="button"], [data-motion-trigger]):focus-visible :where(svg, ha-icon, [data-motion-icon]) {
      translate: var(--icon-x, 0px) -2px;
      rotate: var(--icon-angle, 0deg);
      filter: drop-shadow(0 0 4px var(--icon-glow));
    }

    @media (hover: hover) {
      :where(button:not(:disabled), summary, [role="button"], [data-motion-trigger]):hover :where(svg, ha-icon, [data-motion-icon]) {
        translate: var(--icon-x, 0px) -2px;
        rotate: var(--icon-angle, -4deg);
        filter: drop-shadow(0 0 4px var(--icon-glow));
      }
    }

    :where(button:not(:disabled), summary, [role="button"], [data-motion-trigger]):active :where(svg, ha-icon, [data-motion-icon]) {
      scale: .86;
      translate: 0;
      filter: drop-shadow(0 0 5px var(--icon-glow));
    }

    button[aria-expanded="true"] > [data-motion-icon="plus"] {
      rotate: 45deg;
      filter: drop-shadow(0 0 4px var(--icon-glow));
    }

    .swiping :where(.swipe-action-complete, .swipe-action-delete) > [data-motion-icon] {
      scale: 1.1;
      filter: drop-shadow(0 0 4px var(--icon-glow));
    }

    button[active] > [data-motion-icon],
    [data-motion-enter] {
      animation: calee-icon-arrive 360ms cubic-bezier(.2, .65, .3, 1) both;
    }

    [data-motion-icon="saved"] {
      animation: calee-icon-roll 410ms cubic-bezier(.2, .65, .3, 1) both;
    }

    :where(.checked, [aria-pressed="true"]) > [data-motion-icon="check"],
    [data-motion-icon="check"][data-motion-enter] {
      animation: calee-icon-arrive 340ms cubic-bezier(.2, .65, .3, 1) both;
    }

    :where(.checked, [aria-pressed="true"]) > [data-motion-icon="check"] [pathLength],
    button:active > [data-motion-icon="check"] [pathLength],
    [data-motion-icon="check"][data-motion-enter] [pathLength] {
      stroke-dasharray: 1;
      animation: calee-tick-draw 230ms ease-out both;
    }

    [data-motion-backdrop] {
      animation: calee-backdrop-arrive 160ms ease-out both;
    }

    [data-motion-surface] {
      animation: calee-surface-arrive 210ms cubic-bezier(.2, .65, .3, 1) both;
    }

    @keyframes calee-icon-arrive {
      0% { scale: .82; }
      50% {
        scale: 1.14;
        translate: var(--icon-x, 0px) -3px;
        rotate: var(--icon-angle, -4deg);
        filter: drop-shadow(0 0 var(--icon-energy) var(--icon-glow))
          drop-shadow(0 0 8px color-mix(in srgb, var(--icon-glow) 45%, transparent));
      }
    }

    @keyframes calee-icon-roll {
      0% { scale: .85; }
      48% {
        translate: 6px -2px;
        rotate: -12deg;
        scale: 1.1;
        filter: drop-shadow(0 0 6px var(--icon-glow))
          drop-shadow(0 0 10px color-mix(in srgb, var(--icon-glow) 45%, transparent));
      }
      75% { translate: -1px 0; rotate: 3deg; }
    }

    @keyframes calee-tick-draw {
      from { stroke-dashoffset: 1; }
      to { stroke-dashoffset: 0; }
    }

    @keyframes calee-backdrop-arrive {
      from { opacity: 0; }
    }

    @keyframes calee-surface-arrive {
      from { opacity: 0; translate: 0 6px; }
      to { opacity: 1; translate: 0; }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    :is(svg, ha-icon, [data-motion-icon], [data-motion-surface], [data-motion-backdrop]) {
      animation: none !important;
      transition: none !important;
    }
  }
`;
var __defProp$A = Object.defineProperty;
var __getOwnPropDesc$A = Object.getOwnPropertyDescriptor;
var __decorateClass$A = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$A(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$A(target, key, result);
  return result;
};
function parseISO$3(iso) {
  return new Date(iso);
}
function dateKey$4(d2) {
  const y3 = d2.getFullYear();
  const m2 = String(d2.getMonth() + 1).padStart(2, "0");
  const day = String(d2.getDate()).padStart(2, "0");
  return `${y3}-${m2}-${day}`;
}
function sameDay$2(a2, b2) {
  return a2.getFullYear() === b2.getFullYear() && a2.getMonth() === b2.getMonth() && a2.getDate() === b2.getDate();
}
function fmtTime$2(d2) {
  const h2 = d2.getHours();
  const m2 = d2.getMinutes();
  const ampm = h2 >= 12 ? "PM" : "AM";
  const h12 = h2 % 12 || 12;
  return m2 === 0 ? `${h12} ${ampm}` : `${h12}:${String(m2).padStart(2, "0")} ${ampm}`;
}
function buildMonthGrid$1(year, month, weekStartsMonday) {
  const first = new Date(year, month, 1);
  let startDow = first.getDay();
  if (weekStartsMonday) {
    startDow = (startDow + 6) % 7;
  }
  const days = [];
  for (let i4 = startDow - 1; i4 >= 0; i4--) {
    const d2 = new Date(year, month, -i4);
    days.push({ date: d2, key: dateKey$4(d2), inMonth: false });
  }
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let i4 = 1; i4 <= daysInMonth; i4++) {
    const d2 = new Date(year, month, i4);
    days.push({ date: d2, key: dateKey$4(d2), inMonth: true });
  }
  while (days.length % 7 !== 0) {
    const last = days[days.length - 1].date;
    const d2 = new Date(last.getFullYear(), last.getMonth(), last.getDate() + 1);
    days.push({ date: d2, key: dateKey$4(d2), inMonth: false });
  }
  return days;
}
const MAX_VISIBLE_EVENTS = 3;
let CaleeMonthView = class extends i$3 {
  constructor() {
    super(...arguments);
    this.events = [];
    this.calendars = /* @__PURE__ */ new Map();
    this.enabledCalendarIds = /* @__PURE__ */ new Set();
    this.selectedDate = /* @__PURE__ */ new Date();
    this.templates = [];
    this.tasks = [];
    this.conflicts = [];
    this.weekStartsMonday = true;
    this.narrow = false;
    this._grid = [];
    this._eventsByDay = /* @__PURE__ */ new Map();
    this._taskCountByDay = /* @__PURE__ */ new Map();
    this._conflictDays = /* @__PURE__ */ new Set();
    this._today = dateKey$4(/* @__PURE__ */ new Date());
  }
  // ── Lifecycle ────────────────────────────────────────────────────────
  willUpdate(changed) {
    if (changed.has("selectedDate") || changed.has("weekStartsMonday")) {
      this._grid = buildMonthGrid$1(
        this.selectedDate.getFullYear(),
        this.selectedDate.getMonth(),
        this.weekStartsMonday
      );
    }
    if (changed.has("events") || changed.has("enabledCalendarIds") || changed.has("selectedDate") || changed.has("weekStartsMonday")) {
      this._buildEventMap();
    }
    if (changed.has("tasks")) {
      this._buildTaskCountMap();
    }
    if (changed.has("conflicts")) {
      this._buildConflictDays();
    }
  }
  _buildEventMap() {
    const map = /* @__PURE__ */ new Map();
    const visible = this.events.filter(
      (e2) => !e2.deleted_at && this.enabledCalendarIds.has(e2.calendar_id)
    );
    for (const ev of visible) {
      const start = parseISO$3(ev.start);
      const end = parseISO$3(ev.end);
      if (ev.all_day) {
        const cursor = new Date(start);
        const endDay = new Date(end.getTime() - 1);
        while (cursor <= endDay) {
          const key = dateKey$4(cursor);
          if (!map.has(key)) map.set(key, []);
          map.get(key).push(ev);
          cursor.setDate(cursor.getDate() + 1);
        }
      } else {
        const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
        const endDay = new Date(end.getFullYear(), end.getMonth(), end.getDate());
        while (cursor <= endDay) {
          const key = dateKey$4(cursor);
          if (!map.has(key)) map.set(key, []);
          map.get(key).push(ev);
          cursor.setDate(cursor.getDate() + 1);
        }
      }
    }
    this._eventsByDay = map;
  }
  /** Precompute task counts per day to avoid O(days x tasks) in render. */
  _buildTaskCountMap() {
    const map = /* @__PURE__ */ new Map();
    for (const t2 of this.tasks) {
      if (t2.due && !t2.completed && !t2.deleted_at) {
        const key = t2.due.slice(0, 10);
        map.set(key, (map.get(key) ?? 0) + 1);
      }
    }
    this._taskCountByDay = map;
  }
  /** Precompute which days have conflicts, handling multi-day event spans. */
  _buildConflictDays() {
    const days = /* @__PURE__ */ new Set();
    for (const c2 of this.conflicts) {
      for (const ev of [c2.eventA, c2.eventB]) {
        const start = parseISO$3(ev.start);
        const end = parseISO$3(ev.end);
        const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
        const endDay = new Date(end.getFullYear(), end.getMonth(), end.getDate());
        while (cursor <= endDay) {
          days.add(dateKey$4(cursor));
          cursor.setDate(cursor.getDate() + 1);
        }
      }
    }
    this._conflictDays = days;
  }
  // ── Event handlers ───────────────────────────────────────────────────
  _onEventClick(ev, eventId) {
    ev.stopPropagation();
    this.dispatchEvent(
      new CustomEvent("event-click", { detail: { eventId }, bubbles: true, composed: true })
    );
  }
  _onCellClick(dayKey) {
    this.dispatchEvent(
      new CustomEvent("cell-click", { detail: { date: dayKey }, bubbles: true, composed: true })
    );
  }
  _onMoreClick(ev, dayKey) {
    ev.stopPropagation();
    this.dispatchEvent(
      new CustomEvent("cell-click", { detail: { date: dayKey }, bubbles: true, composed: true })
    );
  }
  // ── Render ───────────────────────────────────────────────────────────
  _renderDayNames() {
    if (this.narrow) {
      const letters = this.weekStartsMonday ? ["M", "T", "W", "T", "F", "S", "S"] : ["S", "M", "T", "W", "T", "F", "S"];
      return letters.map((n3) => b`<div class="day-name">${n3}</div>`);
    }
    const names = this.weekStartsMonday ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return names.map((n3) => b`<div class="day-name">${n3}</div>`);
  }
  _renderEventChip(ev) {
    const cal = this.calendars.get(ev.calendar_id);
    const color = cal?.color ?? "var(--primary-color)";
    const start = parseISO$3(ev.start);
    const timeStr = ev.all_day ? "" : fmtTime$2(start);
    const tplEmoji = ev.template_id ? this.templates.find((t2) => t2.id === ev.template_id)?.emoji ?? "" : "";
    if (this.narrow) {
      return b`
        <div
          class="event-dot"
          style="background: ${color}"
          title="${ev.title}"
          @click=${(e2) => this._onEventClick(e2, ev.id)}
        ></div>
      `;
    }
    const isRecurring = !!ev.recurrence_rule;
    return b`
      <div
        data-motion-trigger class="event-chip"
        style="--chip-color: ${color}"
        title="${ev.title}"
        @click=${(e2) => this._onEventClick(e2, ev.id)}
      >
        ${tplEmoji ? b`<span data-motion-icon class="chip-emoji">${tplEmoji}</span>` : A}
        ${isRecurring ? b`<span data-motion-icon class="chip-recur" title="Recurring">&#x1F501;</span>` : A}
        ${timeStr ? b`<span class="chip-time">${timeStr}</span>` : A}
        <span class="chip-title">${ev.title}</span>
      </div>
    `;
  }
  _renderCell(day) {
    const isToday2 = day.key === this._today;
    const isSelected = sameDay$2(day.date, this.selectedDate);
    const dayEvents = this._eventsByDay.get(day.key) ?? [];
    const overflow = dayEvents.length - MAX_VISIBLE_EVENTS;
    const taskCount = this._taskCountByDay.get(day.key) ?? 0;
    const dayHasConflict = this._conflictDays.has(day.key);
    const classes = ["cell"];
    if (!day.inMonth) classes.push("outside");
    if (isToday2) classes.push("today");
    if (isSelected) classes.push("selected");
    return b`
      <div class=${classes.join(" ")} @click=${() => this._onCellClick(day.key)}>
        <div style="display:flex;align-items:center;gap:4px;">
          <span class="date-number">${day.date.getDate()}</span>
          ${dayHasConflict ? b`<span class="conflict-badge" data-motion-icon data-motion-enter title="Schedule conflict">!</span>` : A}
        </div>
        <div class="events">
          ${dayEvents.slice(0, MAX_VISIBLE_EVENTS).map((e2) => this._renderEventChip(e2))}
          ${overflow > 0 ? b`<button
                class="more-link"
                @click=${(e2) => this._onMoreClick(e2, day.key)}
              >+${overflow} more</button>` : A}
        </div>
        ${taskCount > 0 ? b`<div class="task-badge">${taskCount} task${taskCount > 1 ? "s" : ""}</div>` : A}
      </div>
    `;
  }
  render() {
    return b`
      <div class="month-grid">
        <div class="header-row">${this._renderDayNames()}</div>
        <div class="body">${this._grid.map((d2) => this._renderCell(d2))}</div>
      </div>
    `;
  }
};
CaleeMonthView.styles = [iconMotionStyles, i$6`
    :host {
      display: block;
      min-width: 0;
      min-height: 0;
      --cell-min-height: 80px;
    }

    .month-grid {
      display: flex;
      flex-direction: column;
      height: 100%;
      width: 100%;
      min-height: 0;
    }

    /* ── Header row ────────────────────────────────────────────────── */

    .header-row {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      width: 100%;
    }

    .day-name {
      text-align: center;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 8px 0;
      color: var(--secondary-text-color, #666);
    }

    /* ── Grid body ─────────────────────────────────────────────────── */

    .body {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      width: 100%;
    }

    /* ── Day cell ──────────────────────────────────────────────────── */

    .cell {
      min-height: var(--cell-min-height);
      border-right: 1px solid var(--divider-color, #e0e0e0);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      padding: 4px;
      cursor: pointer;
      transition: background-color 0.15s ease;
      display: flex;
      flex-direction: column;
    }

    .cell:nth-child(7n) {
      border-right: none;
    }

    .cell:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
    }

    .cell.outside {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.02));
    }

    .cell.outside .date-number {
      color: var(--disabled-text-color, #aaa);
    }

    .cell.today {
      background: color-mix(
        in srgb,
        var(--primary-color, #03a9f4) 8%,
        transparent
      );
    }

    .cell.today .date-number {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      border-radius: 50%;
      width: 26px;
      height: 26px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
    }

    .cell.selected {
      box-shadow: inset 0 0 0 2px var(--primary-color, #03a9f4);
    }

    /* ── Date number ───────────────────────────────────────────────── */

    .date-number {
      font-size: 0.8rem;
      font-weight: 500;
      color: var(--primary-text-color, #212121);
      margin-bottom: 2px;
      line-height: 26px;
    }

    /* ── Events in cell ────────────────────────────────────────────── */

    .events {
      display: flex;
      flex-direction: column;
      gap: 2px;
      flex: 1;
      min-height: 0;
      overflow: hidden;
    }

    .event-chip {
      display: flex;
      align-items: center;
      gap: 4px;
      background: color-mix(in srgb, var(--chip-color) 12%, transparent);
      color: var(--primary-text-color, #212121);
      border-left: 3px solid var(--chip-color);
      border-radius: 4px;
      padding: 1px 6px;
      font-size: 0.7rem;
      line-height: 1.4;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .event-chip:hover {
      background: color-mix(in srgb, var(--chip-color) 20%, transparent);
    }

    .chip-emoji {
      flex-shrink: 0;
      font-size: 0.7rem;
      line-height: 1;
    }

    .chip-recur {
      flex-shrink: 0;
      font-size: 0.55rem;
      line-height: 1;
      opacity: 0.6;
    }

    .chip-time {
      flex-shrink: 0;
      opacity: 0.7;
      font-size: 0.65rem;
      color: var(--secondary-text-color, #666);
    }

    .chip-title {
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .more-link {
      all: unset;
      font-size: 0.7rem;
      color: var(--primary-color, #03a9f4);
      cursor: pointer;
      padding: 1px 4px;
      border-radius: 4px;
    }

    .more-link:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.08));
    }

    .task-badge {
      font-size: 0.6rem;
      color: var(--secondary-text-color, #999);
      padding: 1px 4px;
      margin-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .conflict-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: var(--warning-color, #ff9800);
      color: #fff;
      font-size: 9px;
      font-weight: 700;
      flex-shrink: 0;
      line-height: 1;
    }

    /* ── Event dot (narrow/mobile mode) ────────────────────────────── */

    .event-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      flex-shrink: 0;
      cursor: pointer;
    }

    :host([narrow]) .events {
      flex-direction: row;
      flex-wrap: wrap;
      gap: 3px;
    }

    /* ── Responsive ────────────────────────────────────────────────── */

    :host([narrow]) {
      --cell-min-height: 52px;
    }

    :host([narrow]) .day-name {
      font-size: 0.6rem;
      padding: 4px 0;
    }

    :host([narrow]) .cell {
      padding: 2px;
    }

    :host([narrow]) .date-number {
      font-size: 0.7rem;
      line-height: 20px;
    }

    :host([narrow]) .cell.today .date-number {
      width: 20px;
      height: 20px;
      font-size: 0.65rem;
    }

    :host([narrow]) .more-link {
      font-size: 0.6rem;
      padding: 0 2px;
    }

    @media (max-width: 600px) {
      :host {
        --cell-min-height: 52px;
      }

      .day-name {
        font-size: 0.6rem;
        padding: 4px 0;
      }

      .cell {
        padding: 2px;
      }

      .date-number {
        font-size: 0.7rem;
      }

      .event-chip {
        font-size: 0.6rem;
        padding: 1px 4px;
      }

      .chip-time {
        display: none;
      }
    }
  `];
__decorateClass$A([
  n2({ attribute: false })
], CaleeMonthView.prototype, "events", 2);
__decorateClass$A([
  n2({ attribute: false })
], CaleeMonthView.prototype, "calendars", 2);
__decorateClass$A([
  n2({ attribute: false })
], CaleeMonthView.prototype, "enabledCalendarIds", 2);
__decorateClass$A([
  n2({ attribute: false })
], CaleeMonthView.prototype, "selectedDate", 2);
__decorateClass$A([
  n2({ attribute: false })
], CaleeMonthView.prototype, "templates", 2);
__decorateClass$A([
  n2({ attribute: false })
], CaleeMonthView.prototype, "tasks", 2);
__decorateClass$A([
  n2({ attribute: false })
], CaleeMonthView.prototype, "conflicts", 2);
__decorateClass$A([
  n2({ type: Boolean })
], CaleeMonthView.prototype, "weekStartsMonday", 2);
__decorateClass$A([
  n2({ type: Boolean, reflect: true })
], CaleeMonthView.prototype, "narrow", 2);
__decorateClass$A([
  r()
], CaleeMonthView.prototype, "_grid", 2);
__decorateClass$A([
  r()
], CaleeMonthView.prototype, "_eventsByDay", 2);
__decorateClass$A([
  r()
], CaleeMonthView.prototype, "_taskCountByDay", 2);
__decorateClass$A([
  r()
], CaleeMonthView.prototype, "_conflictDays", 2);
CaleeMonthView = __decorateClass$A([
  t$2("calee-month-view")
], CaleeMonthView);
var __defProp$z = Object.defineProperty;
var __getOwnPropDesc$z = Object.getOwnPropertyDescriptor;
var __decorateClass$z = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$z(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$z(target, key, result);
  return result;
};
const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;
function parseISO$2(iso) {
  const m2 = DATE_ONLY.exec(iso);
  return m2 ? new Date(Number(m2[1]), Number(m2[2]) - 1, Number(m2[3])) : new Date(iso);
}
function isAllDay(ev) {
  return ev.all_day || DATE_ONLY.test(ev.start) && DATE_ONLY.test(ev.end);
}
function dateKey$3(d2) {
  const y3 = d2.getFullYear();
  const m2 = String(d2.getMonth() + 1).padStart(2, "0");
  const day = String(d2.getDate()).padStart(2, "0");
  return `${y3}-${m2}-${day}`;
}
function sameDay$1(a2, b2) {
  return a2.getFullYear() === b2.getFullYear() && a2.getMonth() === b2.getMonth() && a2.getDate() === b2.getDate();
}
function fmtTime$1(d2) {
  const h2 = d2.getHours();
  const m2 = d2.getMinutes();
  const ampm = h2 >= 12 ? "PM" : "AM";
  const h12 = h2 % 12 || 12;
  return m2 === 0 ? `${h12} ${ampm}` : `${h12}:${String(m2).padStart(2, "0")} ${ampm}`;
}
function fmtHour$1(hour) {
  if (hour === 0) return "12 AM";
  if (hour < 12) return `${hour} AM`;
  if (hour === 12) return "12 PM";
  return `${hour - 12} PM`;
}
function fmtDayHeader(d2) {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return `${days[d2.getDay()]} ${d2.getDate()}`;
}
function startOfDay$2(d2) {
  return new Date(d2.getFullYear(), d2.getMonth(), d2.getDate());
}
function minutesInDay$1(d2) {
  return d2.getHours() * 60 + d2.getMinutes();
}
function getWeekDays(selectedDate, weekStartsMonday, maxDays = 7) {
  const d2 = new Date(selectedDate);
  if (maxDays <= 3) {
    const days2 = [];
    for (let i4 = -1; i4 < maxDays - 1; i4++) {
      days2.push(new Date(d2.getFullYear(), d2.getMonth(), d2.getDate() + i4));
    }
    return days2;
  }
  let dow = d2.getDay();
  if (weekStartsMonday) {
    dow = (dow + 6) % 7;
  }
  const start = new Date(d2.getFullYear(), d2.getMonth(), d2.getDate() - dow);
  const days = [];
  for (let i4 = 0; i4 < maxDays; i4++) {
    days.push(new Date(start.getFullYear(), start.getMonth(), start.getDate() + i4));
  }
  return days;
}
function layoutEvents$1(events, dayDate) {
  const dayStart = startOfDay$2(dayDate).getTime();
  const dayEnd = dayStart + 24 * 60 * 60 * 1e3;
  const items = [];
  for (const ev of events) {
    const evStart = parseISO$2(ev.start);
    const evEnd = parseISO$2(ev.end);
    const clampedStart = Math.max(evStart.getTime(), dayStart);
    const clampedEnd = Math.min(evEnd.getTime(), dayEnd);
    if (clampedEnd <= clampedStart) continue;
    const startMin = Math.round((clampedStart - dayStart) / 6e4);
    const endMin = Math.round((clampedEnd - dayStart) / 6e4);
    items.push({ event: ev, startMin, endMin: Math.max(endMin, startMin + 15) });
  }
  items.sort((a2, b2) => a2.startMin - b2.startMin || b2.endMin - b2.startMin - (a2.endMin - a2.startMin));
  const columns = [];
  const positioned = [];
  for (const item of items) {
    let placed = false;
    for (let col = 0; col < columns.length; col++) {
      const lastEnd = columns[col][columns[col].length - 1];
      if (lastEnd <= item.startMin) {
        columns[col].push(item.endMin);
        positioned.push({ ...item, column: col, totalColumns: 0 });
        placed = true;
        break;
      }
    }
    if (!placed) {
      columns.push([item.endMin]);
      positioned.push({ ...item, column: columns.length - 1, totalColumns: 0 });
    }
  }
  const totalCols = columns.length;
  for (const p2 of positioned) {
    p2.totalColumns = totalCols;
  }
  return positioned;
}
const HOURS$1 = Array.from({ length: 24 }, (_2, i4) => i4);
const MAX_PINNED_ALL_DAY_EVENTS = 3;
let CaleeWeekView = class extends i$3 {
  constructor() {
    super(...arguments);
    this.events = [];
    this.calendars = /* @__PURE__ */ new Map();
    this.enabledCalendarIds = /* @__PURE__ */ new Set();
    this.selectedDate = /* @__PURE__ */ new Date();
    this.templates = [];
    this.tasks = [];
    this.weekStartsMonday = true;
    this.narrow = false;
    this._weekDays = [];
    this._allDayByDay = /* @__PURE__ */ new Map();
    this._timedByDay = /* @__PURE__ */ new Map();
    this._taskCountByDay = /* @__PURE__ */ new Map();
    this._now = /* @__PURE__ */ new Date();
    this._todayKey = dateKey$3(/* @__PURE__ */ new Date());
    this._timerHandle = 0;
    this._hasScrolled = false;
    this._hasAlignedSelectedDay = false;
  }
  // ── Lifecycle ────────────────────────────────────────────────────────
  connectedCallback() {
    super.connectedCallback();
    this._timerHandle = window.setInterval(() => {
      this._now = /* @__PURE__ */ new Date();
      this._todayKey = dateKey$3(this._now);
    }, 6e4);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    window.clearInterval(this._timerHandle);
  }
  get _dayCount() {
    return this.narrow ? 3 : 7;
  }
  willUpdate(changed) {
    if (changed.has("selectedDate") || changed.has("weekStartsMonday") || changed.has("narrow")) {
      this._weekDays = getWeekDays(this.selectedDate, this.weekStartsMonday, this._dayCount);
      this._hasAlignedSelectedDay = false;
    }
    if (changed.has("events") || changed.has("enabledCalendarIds") || changed.has("selectedDate") || changed.has("weekStartsMonday") || changed.has("narrow")) {
      this._categoriseEvents();
    }
    if (changed.has("tasks")) {
      this._buildTaskCountMap();
    }
  }
  firstUpdated() {
    this._scrollToCurrentTime();
    this._scrollSelectedDayIntoView();
  }
  updated(changed) {
    if (changed.has("selectedDate") || changed.has("narrow")) {
      this._scrollSelectedDayIntoView();
    }
  }
  _scrollToCurrentTime() {
    if (this._hasScrolled) return;
    this._hasScrolled = true;
    requestAnimationFrame(() => this.scrollToNow(false));
  }
  /**
   * Scroll the timeline so the current time sits in the upper third.
   * Called on first render and by the page's Today button.
   */
  scrollToNow(smooth = true) {
    const scroller = this._scrollContainer;
    const grid = this._timeGrid;
    if (!scroller || !grid) return;
    const pxPerMinute = grid.clientHeight / 1440;
    const gridStart = grid.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
    const top = Math.max(0, gridStart + minutesInDay$1(/* @__PURE__ */ new Date()) * pxPerMinute - scroller.clientHeight / 3);
    scroller.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
  }
  _scrollToAllDay() {
    this._scrollContainer?.scrollTo({ top: 0, behavior: "smooth" });
  }
  /**
   * On desktop, scroll the selected day column into view when the
   * week changes. On narrow, horizontal scroll is disabled (3 columns
   * fill the viewport), so this is a no-op.
   */
  _scrollSelectedDayIntoView() {
    if (this.narrow || this._hasAlignedSelectedDay) return;
    this._hasAlignedSelectedDay = true;
    requestAnimationFrame(() => {
      if (!this._panContainer) return;
      const selectedIndex = this._weekDays.findIndex((day) => sameDay$1(day, this.selectedDate));
      if (selectedIndex < 0) return;
      const dayWidth = this._panContainer.scrollWidth / (this._weekDays.length + 1);
      const labelWidth = dayWidth;
      const targetLeft = labelWidth + Math.max(0, selectedIndex - 1) * dayWidth;
      this._panContainer.scrollLeft = targetLeft;
    });
  }
  _categoriseEvents() {
    const allDay = /* @__PURE__ */ new Map();
    const timed = /* @__PURE__ */ new Map();
    const visible = this.events.filter(
      (e2) => !e2.deleted_at && this.enabledCalendarIds.has(e2.calendar_id)
    );
    for (const ev of visible) {
      if (isAllDay(ev)) {
        const start = parseISO$2(ev.start);
        const end = parseISO$2(ev.end);
        const cursor = new Date(start);
        const endDay = new Date(end.getTime() - 1);
        while (cursor <= endDay) {
          const key = dateKey$3(cursor);
          if (!allDay.has(key)) allDay.set(key, []);
          allDay.get(key).push(ev);
          cursor.setDate(cursor.getDate() + 1);
        }
      } else {
        const start = parseISO$2(ev.start);
        const end = parseISO$2(ev.end);
        const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
        const endDay = new Date(end.getFullYear(), end.getMonth(), end.getDate());
        while (cursor <= endDay) {
          const key = dateKey$3(cursor);
          if (!timed.has(key)) timed.set(key, []);
          timed.get(key).push(ev);
          cursor.setDate(cursor.getDate() + 1);
        }
      }
    }
    this._allDayByDay = allDay;
    this._timedByDay = timed;
  }
  /** Precompute task counts per day to avoid O(days x tasks) in render. */
  _buildTaskCountMap() {
    const map = /* @__PURE__ */ new Map();
    for (const t2 of this.tasks) {
      if (t2.due && !t2.completed && !t2.deleted_at) {
        const key = t2.due.slice(0, 10);
        map.set(key, (map.get(key) ?? 0) + 1);
      }
    }
    this._taskCountByDay = map;
  }
  // ── Event handlers ───────────────────────────────────────────────────
  _onEventClick(e2, eventId) {
    e2.stopPropagation();
    this.dispatchEvent(
      new CustomEvent("event-click", { detail: { eventId }, bubbles: true, composed: true })
    );
  }
  _onCellClick(dayKey, hour) {
    const hh = String(hour).padStart(2, "0");
    this.dispatchEvent(
      new CustomEvent("cell-click", {
        detail: { date: dayKey, time: `${hh}:00` },
        bubbles: true,
        composed: true
      })
    );
  }
  _onAllDayCellClick(dayKey) {
    this.dispatchEvent(
      new CustomEvent("cell-click", { detail: { date: dayKey }, bubbles: true, composed: true })
    );
  }
  // ── Render ───────────────────────────────────────────────────────────
  _renderAllDayRow() {
    const hasAny = this._weekDays.some(
      (d2) => (this._allDayByDay.get(dateKey$3(d2))?.length ?? 0) > 0
    );
    if (!hasAny) return A;
    return b`
      <div class="all-day-row" style="grid-template-columns: var(--grid-cols)">
        <div class="all-day-label">All day</div>
        ${this._weekDays.map((d2) => {
      const key = dateKey$3(d2);
      const evts = this._allDayByDay.get(key) ?? [];
      return b`
            <div class="all-day-cell" @click=${() => this._onAllDayCellClick(key)}>
              ${evts.map((ev) => {
        const cal = this.calendars.get(ev.calendar_id);
        const color = cal?.color ?? "var(--primary-color)";
        const isRecurring = !!ev.recurrence_rule;
        return b`
                  <div
                    data-motion-trigger class="all-day-chip"
                    style="--chip-color: ${color}"
                    @click=${(e2) => this._onEventClick(e2, ev.id)}
                  >${isRecurring ? b`<span data-motion-icon class="te-recur" title="Recurring">&#x1F501; </span>` : A}${ev.title}</div>
                `;
      })}
            </div>
          `;
    })}
      </div>
    `;
  }
  _renderDayHeaders() {
    return this._weekDays.map((d2) => {
      const key = dateKey$3(d2);
      const isToday2 = key === this._todayKey;
      const isSelected = sameDay$1(d2, this.selectedDate);
      const classes = ["day-header"];
      if (isToday2) classes.push("today");
      if (isSelected) classes.push("selected");
      const taskCount = this._taskCountByDay.get(key) ?? 0;
      return b`<div class=${classes.join(" ")}>${fmtDayHeader(d2)}${taskCount > 0 ? b`<span class="day-task-count">${taskCount}</span>` : A}</div>`;
    });
  }
  _renderCurrentTimeLine(dayDate) {
    const key = dateKey$3(dayDate);
    if (key !== this._todayKey) return A;
    const mins = minutesInDay$1(this._now);
    const pct = mins / 1440 * 100;
    return b`<div class="now-line" style="top: ${pct}%"></div>`;
  }
  _renderTimedEvents(dayDate) {
    const key = dateKey$3(dayDate);
    const dayEvents = this._timedByDay.get(key) ?? [];
    const positioned = layoutEvents$1(dayEvents, dayDate);
    return positioned.map((p2) => {
      const cal = this.calendars.get(p2.event.calendar_id);
      const color = cal?.color ?? "var(--primary-color)";
      const topPct = p2.startMin / 1440 * 100;
      const heightPct = (p2.endMin - p2.startMin) / 1440 * 100;
      const widthPct = 100 / p2.totalColumns;
      const leftPct = p2.column * widthPct;
      const startDate = parseISO$2(p2.event.start);
      const endDate = parseISO$2(p2.event.end);
      const tplEmoji = p2.event.template_id ? this.templates.find((t2) => t2.id === p2.event.template_id)?.emoji ?? "" : "";
      const isRecurring = !!p2.event.recurrence_rule;
      return b`
        <div
          data-motion-trigger class="timed-event"
          style="
            top: ${topPct}%;
            height: ${heightPct}%;
            left: ${leftPct}%;
            width: ${widthPct}%;
            --chip-color: ${color};
          "
          title="${p2.event.title}"
          @click=${(e2) => this._onEventClick(e2, p2.event.id)}
        >
          <span class="te-title">${tplEmoji ? b`<span data-motion-icon class="te-emoji">${tplEmoji}</span>` : A}${isRecurring ? b`<span data-motion-icon class="te-recur" title="Recurring">&#x1F501;</span>` : A}${p2.event.title}</span>
          <span class="te-time">${fmtTime$1(startDate)} - ${fmtTime$1(endDate)}</span>
        </div>
      `;
    });
  }
  _renderTimeGrid(allDay) {
    return b`
      <div class="time-grid-scroll">
        ${allDay}
        <div class="time-grid" style="grid-template-columns: var(--grid-cols)">
          <!-- Hour labels column -->
          <div class="hour-labels">
            ${HOURS$1.map(
      (h2) => b`<div class="hour-label"><span>${fmtHour$1(h2)}</span></div>`
    )}
          </div>

          <!-- Day columns -->
          ${this._weekDays.map((d2) => {
      const key = dateKey$3(d2);
      const isToday2 = key === this._todayKey;
      return b`
              <div class="day-column ${isToday2 ? "today-col" : ""}">
                ${HOURS$1.map(
        (h2) => b`
                    <div
                      class="hour-cell"
                      @click=${() => this._onCellClick(key, h2)}
                    ></div>
                  `
      )}
                <div class="events-layer">
                  ${this._renderTimedEvents(d2)}
                  ${this._renderCurrentTimeLine(d2)}
                </div>
              </div>
            `;
    })}
        </div>
      </div>
    `;
  }
  render() {
    const labelW = this.narrow ? "40px" : "56px";
    const dayW = "minmax(0, 1fr)";
    const gridCols = `${labelW} repeat(${this._weekDays.length}, ${dayW})`;
    const allDay = this._renderAllDayRow();
    const crowded = this._weekDays.some(
      (day) => (this._allDayByDay.get(dateKey$3(day))?.length ?? 0) > MAX_PINNED_ALL_DAY_EVENTS
    );
    return b`
      <div class="week-view" style="--grid-cols: ${gridCols}; --day-count: ${this._weekDays.length}">
        <div class="week-pan">
          <div class="week-content">
            <div class="headers" style="grid-template-columns: ${gridCols}">
              <div class="corner"></div>
              ${this._renderDayHeaders()}
            </div>

            ${crowded ? b`<button class="all-day-jump" @click=${this._scrollToAllDay}>View all-day events</button>` : allDay}
            ${this._renderTimeGrid(crowded ? allDay : A)}
          </div>
        </div>
      </div>
    `;
  }
};
CaleeWeekView.styles = [iconMotionStyles, i$6`
    :host {
      display: block;
      --hour-height: 60px;
      --day-count: 7;
      --label-width: 56px;
      height: 100%;
    }

    .week-view {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
      overflow: hidden;
      overflow: clip;
    }

    .week-pan {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
    }

    /* The three-day layout fits its width and needs only the timeline scroller. */
    :host(:not([narrow])) .week-pan {
      overflow-x: auto;
      overflow-y: hidden;
      -webkit-overflow-scrolling: touch;
      touch-action: pan-x;
      overscroll-behavior-x: contain;
    }

    .week-content {
      min-width: 100%;
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
    }

    /* ── Header ────────────────────────────────────────────────────── */

    .headers {
      display: grid;
      grid-template-columns: var(--label-width) repeat(var(--day-count, 7), 1fr);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      flex-shrink: 0;
    }

    .corner {
      /* Empty top-left corner */
    }

    .day-header {
      text-align: center;
      padding: 8px 4px;
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
    }

    .day-header.today {
      color: var(--primary-color, #03a9f4);
    }

    .day-header.selected {
      font-weight: 700;
    }

    .day-task-count {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 14px;
      height: 14px;
      border-radius: 7px;
      background: var(--secondary-text-color, #999);
      color: #fff;
      font-size: 0.55rem;
      font-weight: 600;
      margin-left: 4px;
      padding: 0 3px;
      vertical-align: middle;
    }

    /* ── All-day row ───────────────────────────────────────────────── */

    .all-day-jump {
      flex-shrink: 0;
      align-self: start;
      border: 0;
      padding: 8px 12px;
      min-height: 36px;
      background: transparent;
      color: var(--primary-text-color, #212121);
      font: inherit;
      font-size: 0.75rem;
      text-decoration: underline;
      cursor: pointer;
    }

    .all-day-row {
      display: grid;
      grid-template-columns: var(--label-width) repeat(var(--day-count, 7), 1fr);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      flex-shrink: 0;
      min-height: 28px;
    }

    .all-day-label {
      font-size: 0.65rem;
      color: var(--secondary-text-color, #666);
      padding: 4px;
      display: flex;
      align-items: start;
    }

    .all-day-cell {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 2px;
      border-left: 1px solid var(--divider-color, #e0e0e0);
      cursor: pointer;
    }

    .all-day-chip {
      background: color-mix(in srgb, var(--chip-color) 12%, transparent);
      color: var(--primary-text-color, #212121);
      border-left: 3px solid var(--chip-color);
      font-size: 0.7rem;
      border-radius: 4px;
      padding: 1px 6px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      cursor: pointer;
    }

    .all-day-chip:hover {
      background: color-mix(in srgb, var(--chip-color) 20%, transparent);
    }

    /* ── Time grid (scrollable) ────────────────────────────────────── */

    .time-grid-scroll {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      overflow-x: hidden;
      -webkit-overflow-scrolling: touch;
      touch-action: pan-y;
      overscroll-behavior-y: contain;
    }

    .time-grid {
      display: grid;
      grid-template-columns: var(--label-width) repeat(var(--day-count, 7), 1fr);
      position: relative;
      height: calc(24 * var(--hour-height));
    }

    /* ── Hour labels ───────────────────────────────────────────────── */

    .hour-labels {
      display: flex;
      flex-direction: column;
    }

    .hour-label {
      height: var(--hour-height);
      display: flex;
      align-items: start;
      justify-content: flex-end;
      padding-right: 8px;
      box-sizing: border-box;
    }

    .hour-label span {
      font-size: 0.65rem;
      color: var(--secondary-text-color, #666);
      transform: translateY(-0.4em);
    }

    /* ── Day column ────────────────────────────────────────────────── */

    .day-column {
      position: relative;
      border-left: 1px solid var(--divider-color, #e0e0e0);
    }

    .day-column.today-col {
      background: color-mix(
        in srgb,
        var(--primary-color, #03a9f4) 4%,
        transparent
      );
    }

    .hour-cell {
      height: var(--hour-height);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      box-sizing: border-box;
      cursor: pointer;
    }

    .hour-cell:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
    }

    /* ── Events layer (positioned absolutely over hour cells) ─────── */

    .events-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .timed-event {
      position: absolute;
      left: 0;
      right: 0;
      background: color-mix(in srgb, var(--chip-color) 12%, transparent);
      color: var(--primary-text-color, #212121);
      border-radius: 4px;
      padding: 2px 6px;
      font-size: 0.7rem;
      overflow: hidden;
      cursor: pointer;
      pointer-events: auto;
      box-sizing: border-box;
      border-left: 4px solid var(--chip-color);
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-height: 18px;
      z-index: 1;
      transition: background 0.15s ease;
    }

    .timed-event:hover {
      background: color-mix(in srgb, var(--chip-color) 20%, transparent);
      z-index: 2;
    }

    .te-title {
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      color: var(--primary-text-color, #212121);
    }

    .te-emoji {
      margin-right: 2px;
    }

    .te-recur {
      font-size: 0.55rem;
      opacity: 0.6;
      margin-right: 1px;
    }

    .te-time {
      font-size: 0.6rem;
      opacity: 0.7;
      white-space: nowrap;
      color: var(--secondary-text-color, #666);
    }

    /* ── Current-time line ─────────────────────────────────────────── */

    .now-line {
      position: absolute;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--error-color, #f44336);
      z-index: 3;
      pointer-events: none;
    }

    .now-line::before {
      content: "";
      position: absolute;
      left: -5px;
      top: -4px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--error-color, #f44336);
    }

    /* ── Responsive ────────────────────────────────────────────────── */

    @media (max-width: 600px) {
      :host {
        --hour-height: 48px;
        --label-width: 40px;
      }

      .day-header {
        font-size: 0.75rem;
        padding: 6px 2px;
      }

      .hour-label span {
        font-size: 0.6rem;
      }

      .timed-event {
        font-size: 0.65rem;
        padding: 2px 4px;
      }

      .te-time {
        display: none;
      }
    }
  `];
__decorateClass$z([
  n2({ attribute: false })
], CaleeWeekView.prototype, "events", 2);
__decorateClass$z([
  n2({ attribute: false })
], CaleeWeekView.prototype, "calendars", 2);
__decorateClass$z([
  n2({ attribute: false })
], CaleeWeekView.prototype, "enabledCalendarIds", 2);
__decorateClass$z([
  n2({ attribute: false })
], CaleeWeekView.prototype, "selectedDate", 2);
__decorateClass$z([
  n2({ attribute: false })
], CaleeWeekView.prototype, "templates", 2);
__decorateClass$z([
  n2({ attribute: false })
], CaleeWeekView.prototype, "tasks", 2);
__decorateClass$z([
  n2({ type: Boolean })
], CaleeWeekView.prototype, "weekStartsMonday", 2);
__decorateClass$z([
  n2({ type: Boolean, reflect: true })
], CaleeWeekView.prototype, "narrow", 2);
__decorateClass$z([
  r()
], CaleeWeekView.prototype, "_weekDays", 2);
__decorateClass$z([
  r()
], CaleeWeekView.prototype, "_allDayByDay", 2);
__decorateClass$z([
  r()
], CaleeWeekView.prototype, "_timedByDay", 2);
__decorateClass$z([
  r()
], CaleeWeekView.prototype, "_taskCountByDay", 2);
__decorateClass$z([
  r()
], CaleeWeekView.prototype, "_now", 2);
__decorateClass$z([
  e$1(".time-grid-scroll")
], CaleeWeekView.prototype, "_scrollContainer", 2);
__decorateClass$z([
  e$1(".time-grid")
], CaleeWeekView.prototype, "_timeGrid", 2);
__decorateClass$z([
  e$1(".week-pan")
], CaleeWeekView.prototype, "_panContainer", 2);
CaleeWeekView = __decorateClass$z([
  t$2("calee-week-view")
], CaleeWeekView);
var __defProp$y = Object.defineProperty;
var __getOwnPropDesc$y = Object.getOwnPropertyDescriptor;
var __decorateClass$y = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$y(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$y(target, key, result);
  return result;
};
function parseISO$1(iso) {
  return new Date(iso);
}
function dateKey$2(d2) {
  const y3 = d2.getFullYear();
  const m2 = String(d2.getMonth() + 1).padStart(2, "0");
  const day = String(d2.getDate()).padStart(2, "0");
  return `${y3}-${m2}-${day}`;
}
function fmtTime(d2) {
  const h2 = d2.getHours();
  const m2 = d2.getMinutes();
  const ampm = h2 >= 12 ? "PM" : "AM";
  const h12 = h2 % 12 || 12;
  return m2 === 0 ? `${h12} ${ampm}` : `${h12}:${String(m2).padStart(2, "0")} ${ampm}`;
}
function fmtHour(hour) {
  if (hour === 0) return "12 AM";
  if (hour < 12) return `${hour} AM`;
  if (hour === 12) return "12 PM";
  return `${hour - 12} PM`;
}
function fmtDayTitle(d2) {
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];
  return `${days[d2.getDay()]}, ${months[d2.getMonth()]} ${d2.getDate()}`;
}
function startOfDay$1(d2) {
  return new Date(d2.getFullYear(), d2.getMonth(), d2.getDate());
}
function minutesInDay(d2) {
  return d2.getHours() * 60 + d2.getMinutes();
}
function layoutEvents(events, dayDate) {
  const dayStart = startOfDay$1(dayDate).getTime();
  const dayEnd = dayStart + 24 * 60 * 60 * 1e3;
  const items = [];
  for (const ev of events) {
    const evStart = parseISO$1(ev.start);
    const evEnd = parseISO$1(ev.end);
    const clampedStart = Math.max(evStart.getTime(), dayStart);
    const clampedEnd = Math.min(evEnd.getTime(), dayEnd);
    if (clampedEnd <= clampedStart) continue;
    const startMin = Math.round((clampedStart - dayStart) / 6e4);
    const endMin = Math.round((clampedEnd - dayStart) / 6e4);
    items.push({ event: ev, startMin, endMin: Math.max(endMin, startMin + 15) });
  }
  items.sort(
    (a2, b2) => a2.startMin - b2.startMin || b2.endMin - b2.startMin - (a2.endMin - a2.startMin)
  );
  const columns = [];
  const positioned = [];
  for (const item of items) {
    let placed = false;
    for (let col = 0; col < columns.length; col++) {
      const lastEnd = columns[col][columns[col].length - 1];
      if (lastEnd <= item.startMin) {
        columns[col].push(item.endMin);
        positioned.push({ ...item, column: col, totalColumns: 0 });
        placed = true;
        break;
      }
    }
    if (!placed) {
      columns.push([item.endMin]);
      positioned.push({ ...item, column: columns.length - 1, totalColumns: 0 });
    }
  }
  const totalCols = Math.max(columns.length, 1);
  for (const p2 of positioned) {
    p2.totalColumns = totalCols;
  }
  return positioned;
}
const HOURS = Array.from({ length: 24 }, (_2, i4) => i4);
let CaleeDayView = class extends i$3 {
  constructor() {
    super(...arguments);
    this.events = [];
    this.calendars = /* @__PURE__ */ new Map();
    this.enabledCalendarIds = /* @__PURE__ */ new Set();
    this.selectedDate = /* @__PURE__ */ new Date();
    this._allDayEvents = [];
    this._timedEvents = [];
    this._now = /* @__PURE__ */ new Date();
    this._todayKey = dateKey$2(/* @__PURE__ */ new Date());
    this._timerHandle = 0;
    this._hasScrolled = false;
  }
  // ── Lifecycle ────────────────────────────────────────────────────────
  connectedCallback() {
    super.connectedCallback();
    this._timerHandle = window.setInterval(() => {
      this._now = /* @__PURE__ */ new Date();
      this._todayKey = dateKey$2(this._now);
    }, 6e4);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    window.clearInterval(this._timerHandle);
  }
  willUpdate(changed) {
    if (changed.has("events") || changed.has("enabledCalendarIds") || changed.has("selectedDate")) {
      this._categoriseEvents();
    }
  }
  firstUpdated() {
    this._scrollToCurrentTime();
  }
  updated(_changed) {
  }
  _scrollToCurrentTime() {
    if (this._hasScrolled) return;
    this._hasScrolled = true;
    requestAnimationFrame(() => {
      if (!this._scrollContainer) return;
      const hourPx = 60;
      const now = /* @__PURE__ */ new Date();
      const target = Math.max(0, now.getHours() - 2) * hourPx;
      this._scrollContainer.scrollTop = target;
    });
  }
  _categoriseEvents() {
    const visible = this.events.filter(
      (e2) => !e2.deleted_at && this.enabledCalendarIds.has(e2.calendar_id)
    );
    const dayStart = startOfDay$1(this.selectedDate);
    const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1e3);
    const allDay = [];
    const timed = [];
    for (const ev of visible) {
      const evStart = parseISO$1(ev.start);
      const evEnd = parseISO$1(ev.end);
      if (evEnd.getTime() <= dayStart.getTime() || evStart.getTime() >= dayEnd.getTime()) {
        continue;
      }
      if (ev.all_day) {
        allDay.push(ev);
      } else {
        timed.push(ev);
      }
    }
    this._allDayEvents = allDay;
    this._timedEvents = timed;
  }
  // ── Event handlers ───────────────────────────────────────────────────
  _onEventClick(e2, eventId) {
    e2.stopPropagation();
    this.dispatchEvent(
      new CustomEvent("event-click", { detail: { eventId }, bubbles: true, composed: true })
    );
  }
  _onCellClick(hour) {
    const key = dateKey$2(this.selectedDate);
    const hh = String(hour).padStart(2, "0");
    this.dispatchEvent(
      new CustomEvent("cell-click", {
        detail: { date: key, time: `${hh}:00` },
        bubbles: true,
        composed: true
      })
    );
  }
  _onAllDayClick() {
    const key = dateKey$2(this.selectedDate);
    this.dispatchEvent(
      new CustomEvent("cell-click", { detail: { date: key }, bubbles: true, composed: true })
    );
  }
  // ── Render ───────────────────────────────────────────────────────────
  _renderAllDayBar() {
    if (this._allDayEvents.length === 0) return A;
    return b`
      <div class="all-day-bar" @click=${this._onAllDayClick}>
        <div class="all-day-label">All day</div>
        <div class="all-day-events">
          ${this._allDayEvents.map((ev) => {
      const cal = this.calendars.get(ev.calendar_id);
      const color = cal?.color ?? "var(--primary-color)";
      return b`
              <div
                class="all-day-chip"
                style="--chip-color: ${color}"
                @click=${(e2) => this._onEventClick(e2, ev.id)}
              >${ev.title}</div>
            `;
    })}
        </div>
      </div>
    `;
  }
  _renderCurrentTimeLine() {
    const key = dateKey$2(this.selectedDate);
    if (key !== this._todayKey) return A;
    const mins = minutesInDay(this._now);
    const pct = mins / 1440 * 100;
    return b`<div class="now-line" style="top: ${pct}%"></div>`;
  }
  _renderTimedEvents() {
    const positioned = layoutEvents(this._timedEvents, this.selectedDate);
    return positioned.map((p2) => {
      const cal = this.calendars.get(p2.event.calendar_id);
      const color = cal?.color ?? "var(--primary-color)";
      const topPct = p2.startMin / 1440 * 100;
      const heightPct = (p2.endMin - p2.startMin) / 1440 * 100;
      const widthPct = 100 / p2.totalColumns;
      const leftPct = p2.column * widthPct;
      const evStart = parseISO$1(p2.event.start);
      const evEnd = parseISO$1(p2.event.end);
      const durationMin = p2.endMin - p2.startMin;
      const showDetails = durationMin >= 45;
      const notePreview = p2.event.note.length > 60 ? p2.event.note.slice(0, 60) + "..." : p2.event.note;
      return b`
        <div
          class="timed-event ${durationMin < 30 ? "compact" : ""}"
          style="
            top: ${topPct}%;
            height: ${heightPct}%;
            left: ${leftPct}%;
            width: ${widthPct}%;
            --chip-color: ${color};
          "
          title="${p2.event.title}"
          @click=${(e2) => this._onEventClick(e2, p2.event.id)}
        >
          <div class="te-header">
            <span class="te-title">${p2.event.title}</span>
            <span class="te-time">${fmtTime(evStart)} - ${fmtTime(evEnd)}</span>
          </div>
          ${showDetails && p2.event.note ? b`<div class="te-note">${notePreview}</div>` : A}
        </div>
      `;
    });
  }
  render() {
    const isToday2 = dateKey$2(this.selectedDate) === this._todayKey;
    return b`
      <div class="day-view">
        <div class="day-title ${isToday2 ? "today" : ""}">
          ${fmtDayTitle(this.selectedDate)}
          ${isToday2 ? b`<span class="today-badge">Today</span>` : A}
        </div>

        ${this._renderAllDayBar()}

        <div class="time-grid-scroll">
          <div class="time-grid">
            <div class="hour-labels">
              ${HOURS.map(
      (h2) => b`<div class="hour-label"><span>${fmtHour(h2)}</span></div>`
    )}
            </div>
            <div class="day-column ${isToday2 ? "today-col" : ""}">
              ${HOURS.map(
      (h2) => b`
                  <div class="hour-cell" @click=${() => this._onCellClick(h2)}></div>
                `
    )}
              <div class="events-layer">
                ${this._renderTimedEvents()}
                ${this._renderCurrentTimeLine()}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
CaleeDayView.styles = i$6`
    :host {
      display: block;
      --hour-height: 60px;
      height: 100%;
    }

    .day-view {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
    }

    /* ── Day title header ──────────────────────────────────────────── */

    .day-title {
      padding: 12px 16px 8px;
      font-size: 1rem;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
      flex-shrink: 0;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .day-title.today {
      color: var(--primary-color, #03a9f4);
    }

    .today-badge {
      font-size: 0.7rem;
      font-weight: 600;
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      border-radius: 10px;
      padding: 2px 8px;
    }

    /* ── All-day bar ───────────────────────────────────────────────── */

    .all-day-bar {
      display: flex;
      align-items: start;
      gap: 8px;
      padding: 6px 16px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      flex-shrink: 0;
      cursor: pointer;
    }

    .all-day-label {
      font-size: 0.7rem;
      color: var(--secondary-text-color, #666);
      padding-top: 2px;
      flex-shrink: 0;
    }

    .all-day-events {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }

    .all-day-chip {
      background: var(--chip-color);
      color: #fff;
      font-size: 0.8rem;
      border-radius: 4px;
      padding: 3px 10px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      cursor: pointer;
      transition: filter 0.15s ease;
    }

    .all-day-chip:hover {
      filter: brightness(1.15);
    }

    /* ── Time grid (scrollable) ────────────────────────────────────── */

    .time-grid-scroll {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
    }

    .time-grid {
      display: grid;
      grid-template-columns: 56px 1fr;
      position: relative;
      height: calc(24 * var(--hour-height));
    }

    /* ── Hour labels ───────────────────────────────────────────────── */

    .hour-labels {
      display: flex;
      flex-direction: column;
    }

    .hour-label {
      height: var(--hour-height);
      display: flex;
      align-items: start;
      justify-content: flex-end;
      padding-right: 12px;
      box-sizing: border-box;
    }

    .hour-label span {
      font-size: 0.7rem;
      color: var(--secondary-text-color, #666);
      transform: translateY(-0.4em);
    }

    /* ── Day column ────────────────────────────────────────────────── */

    .day-column {
      position: relative;
      border-left: 1px solid var(--divider-color, #e0e0e0);
    }

    .day-column.today-col {
      background: color-mix(
        in srgb,
        var(--primary-color, #03a9f4) 4%,
        transparent
      );
    }

    .hour-cell {
      height: var(--hour-height);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      box-sizing: border-box;
      cursor: pointer;
    }

    .hour-cell:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
    }

    /* ── Events layer ──────────────────────────────────────────────── */

    .events-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .timed-event {
      position: absolute;
      background: var(--chip-color);
      color: #fff;
      border-radius: 6px;
      padding: 6px 10px;
      font-size: 0.85rem;
      overflow: hidden;
      cursor: pointer;
      pointer-events: auto;
      box-sizing: border-box;
      border-left: 4px solid color-mix(in srgb, var(--chip-color) 65%, #000);
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-height: 22px;
      z-index: 1;
      transition: filter 0.15s ease;
    }

    .timed-event.compact {
      padding: 2px 8px;
      font-size: 0.75rem;
    }

    .timed-event.compact .te-header {
      flex-direction: row;
      gap: 6px;
      align-items: center;
    }

    .timed-event:hover {
      filter: brightness(1.12);
      z-index: 2;
    }

    .te-header {
      display: flex;
      flex-direction: column;
      gap: 1px;
    }

    .te-title {
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .te-time {
      font-size: 0.75rem;
      opacity: 0.85;
      white-space: nowrap;
    }

    .compact .te-time {
      font-size: 0.65rem;
    }

    .te-note {
      font-size: 0.7rem;
      opacity: 0.8;
      line-height: 1.3;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }

    /* ── Current-time line ─────────────────────────────────────────── */

    .now-line {
      position: absolute;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--error-color, #f44336);
      z-index: 3;
      pointer-events: none;
    }

    .now-line::before {
      content: "";
      position: absolute;
      left: -5px;
      top: -4px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--error-color, #f44336);
    }

    /* ── Responsive ────────────────────────────────────────────────── */

    @media (max-width: 600px) {
      :host {
        --hour-height: 48px;
      }

      .day-title {
        font-size: 0.9rem;
        padding: 8px 12px 6px;
      }

      .time-grid {
        grid-template-columns: 40px 1fr;
      }

      .hour-label span {
        font-size: 0.6rem;
      }

      .timed-event {
        font-size: 0.75rem;
        padding: 4px 8px;
      }

      .te-note {
        display: none;
      }
    }
  `;
__decorateClass$y([
  n2({ attribute: false })
], CaleeDayView.prototype, "events", 2);
__decorateClass$y([
  n2({ attribute: false })
], CaleeDayView.prototype, "calendars", 2);
__decorateClass$y([
  n2({ attribute: false })
], CaleeDayView.prototype, "enabledCalendarIds", 2);
__decorateClass$y([
  n2({ attribute: false })
], CaleeDayView.prototype, "selectedDate", 2);
__decorateClass$y([
  r()
], CaleeDayView.prototype, "_allDayEvents", 2);
__decorateClass$y([
  r()
], CaleeDayView.prototype, "_timedEvents", 2);
__decorateClass$y([
  r()
], CaleeDayView.prototype, "_now", 2);
__decorateClass$y([
  e$1(".time-grid-scroll")
], CaleeDayView.prototype, "_scrollContainer", 2);
CaleeDayView = __decorateClass$y([
  t$2("calee-day-view")
], CaleeDayView);
var __defProp$x = Object.defineProperty;
var __getOwnPropDesc$x = Object.getOwnPropertyDescriptor;
var __decorateClass$x = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$x(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$x(target, key, result);
  return result;
};
function parseISO(iso) {
  return new Date(iso);
}
function dateKey$1(d2) {
  const y3 = d2.getFullYear();
  const m2 = String(d2.getMonth() + 1).padStart(2, "0");
  const day = String(d2.getDate()).padStart(2, "0");
  return `${y3}-${m2}-${day}`;
}
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
const DAY_HEADERS = ["M", "T", "W", "T", "F", "S", "S"];
function buildMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  let startDow = firstDay.getDay() - 1;
  if (startDow < 0) startDow = 6;
  const weeks = [];
  let week = new Array(startDow).fill(null);
  for (let d2 = 1; d2 <= daysInMonth; d2++) {
    week.push(d2);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length > 0) {
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }
  return weeks;
}
let CaleeYearView = class extends i$3 {
  constructor() {
    super(...arguments);
    this.events = [];
    this.calendars = /* @__PURE__ */ new Map();
    this.enabledCalendarIds = /* @__PURE__ */ new Set();
    this.selectedDate = /* @__PURE__ */ new Date();
    this._eventsByDay = /* @__PURE__ */ new Map();
    this._todayKey = dateKey$1(/* @__PURE__ */ new Date());
  }
  // ── Lifecycle ────────────────────────────────────────────────────────
  willUpdate(changed) {
    if (changed.has("events") || changed.has("enabledCalendarIds") || changed.has("calendars")) {
      this._buildEventMap();
    }
  }
  _buildEventMap() {
    const map = /* @__PURE__ */ new Map();
    const visible = this.events.filter(
      (e2) => !e2.deleted_at && this.enabledCalendarIds.has(e2.calendar_id)
    );
    for (const ev of visible) {
      const evStart = parseISO(ev.start);
      const evEnd = parseISO(ev.end);
      const d2 = new Date(evStart.getFullYear(), evStart.getMonth(), evStart.getDate());
      const endDay = new Date(evEnd.getFullYear(), evEnd.getMonth(), evEnd.getDate());
      if (evEnd.getHours() === 0 && evEnd.getMinutes() === 0 && evEnd.getTime() > evStart.getTime()) {
        endDay.setDate(endDay.getDate() - 1);
      }
      while (d2 <= endDay) {
        const key = dateKey$1(d2);
        if (!map.has(key)) map.set(key, []);
        const cal = this.calendars.get(ev.calendar_id);
        const color = cal?.color ?? "var(--primary-color)";
        const existing = map.get(key);
        if (!existing.find((e2) => e2.calendarId === ev.calendar_id)) {
          existing.push({ calendarId: ev.calendar_id, color });
        }
        d2.setDate(d2.getDate() + 1);
      }
    }
    this._eventsByDay = map;
  }
  // ── Event handlers ───────────────────────────────────────────────────
  _onDayClick(year, month, day) {
    const m2 = String(month + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    const dateStr = `${year}-${m2}-${dd}`;
    this.dispatchEvent(
      new CustomEvent("day-click", {
        detail: { date: dateStr },
        bubbles: true,
        composed: true
      })
    );
  }
  // ── Render ───────────────────────────────────────────────────────────
  _renderMiniMonth(year, month) {
    const weeks = buildMonthGrid(year, month);
    return b`
      <div class="mini-month">
        <div class="mini-month-title">${MONTH_NAMES[month]}</div>
        <div class="mini-grid">
          ${DAY_HEADERS.map((h2) => b`<div class="day-header">${h2}</div>`)}
          ${weeks.map(
      (week) => week.map((day) => {
        if (day === null) {
          return b`<div class="day-cell empty"></div>`;
        }
        const m2 = String(month + 1).padStart(2, "0");
        const dd = String(day).padStart(2, "0");
        const key = `${year}-${m2}-${dd}`;
        const isToday2 = key === this._todayKey;
        const dots = this._eventsByDay.get(key) ?? [];
        const maxDots = dots.slice(0, 3);
        return b`
                <div
                  class="day-cell ${isToday2 ? "today" : ""}"
                  @click=${() => this._onDayClick(year, month, day)}
                >
                  <span class="day-num">${day}</span>
                  ${maxDots.length > 0 ? b`<div class="dot-row">
                        ${maxDots.map(
          (d2) => b`<span class="dot" style="background:${d2.color}"></span>`
        )}
                      </div>` : A}
                </div>
              `;
      })
    )}
        </div>
      </div>
    `;
  }
  render() {
    const year = this.selectedDate.getFullYear();
    this._todayKey = dateKey$1(/* @__PURE__ */ new Date());
    return b`
      <div class="year-view">
        <div class="months-grid">
          ${Array.from({ length: 12 }, (_2, i4) => this._renderMiniMonth(year, i4))}
        </div>
      </div>
    `;
  }
};
CaleeYearView.styles = i$6`
    :host {
      display: block;
      height: 100%;
      overflow-y: auto;
    }

    .year-view {
      padding: 16px;
    }

    .months-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
      max-width: 1100px;
      margin: 0 auto;
    }

    /* ── Mini month ────────────────────────────────────────────── */

    .mini-month {
      background: var(--card-background-color, #fff);
      border-radius: 12px;
      padding: 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
    }

    .mini-month-title {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
      text-align: center;
      margin-bottom: 8px;
    }

    .mini-grid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 1px;
    }

    .day-header {
      font-size: 0.6rem;
      font-weight: 600;
      color: var(--secondary-text-color, #999);
      text-align: center;
      padding: 2px 0 4px;
      text-transform: uppercase;
    }

    .day-cell {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 28px;
      cursor: pointer;
      border-radius: 6px;
      transition: background 0.12s;
      position: relative;
      padding: 2px 0;
    }

    .day-cell.empty {
      cursor: default;
    }

    .day-cell:not(.empty):hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
    }

    .day-cell.today .day-num {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      border-radius: 50%;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
    }

    .day-num {
      font-size: 0.7rem;
      color: var(--primary-text-color, #212121);
      line-height: 1;
    }

    .dot-row {
      display: flex;
      gap: 2px;
      margin-top: 2px;
      justify-content: center;
    }

    .dot {
      width: 4px;
      height: 4px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    /* ── Responsive ────────────────────────────────────────────── */

    @media (max-width: 900px) {
      .months-grid {
        grid-template-columns: repeat(3, 1fr);
        gap: 16px;
      }
    }

    @media (max-width: 700px) {
      .months-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;
      }

      .year-view {
        padding: 12px;
      }
    }

    @media (max-width: 400px) {
      .months-grid {
        grid-template-columns: 1fr;
        gap: 12px;
      }
    }
  `;
__decorateClass$x([
  n2({ attribute: false })
], CaleeYearView.prototype, "events", 2);
__decorateClass$x([
  n2({ attribute: false })
], CaleeYearView.prototype, "calendars", 2);
__decorateClass$x([
  n2({ attribute: false })
], CaleeYearView.prototype, "enabledCalendarIds", 2);
__decorateClass$x([
  n2({ attribute: false })
], CaleeYearView.prototype, "selectedDate", 2);
__decorateClass$x([
  r()
], CaleeYearView.prototype, "_eventsByDay", 2);
CaleeYearView = __decorateClass$x([
  t$2("calee-year-view")
], CaleeYearView);
var __defProp$w = Object.defineProperty;
var __getOwnPropDesc$w = Object.getOwnPropertyDescriptor;
var __decorateClass$w = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$w(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$w(target, key, result);
  return result;
};
function toLocalDateKey(iso) {
  const d2 = new Date(iso);
  const y3 = d2.getFullYear();
  const m2 = String(d2.getMonth() + 1).padStart(2, "0");
  const day = String(d2.getDate()).padStart(2, "0");
  return `${y3}-${m2}-${day}`;
}
function formatDateHeader(dateKey2, today) {
  const [y3, m2, d2] = dateKey2.split("-").map(Number);
  const target = new Date(y3, m2 - 1, d2);
  const todayKey = toLocalDateKey(today.toISOString());
  const tomorrowDate = new Date(today);
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrowKey = toLocalDateKey(tomorrowDate.toISOString());
  if (dateKey2 === todayKey) return "Today";
  if (dateKey2 === tomorrowKey) return "Tomorrow";
  return target.toLocaleDateString(void 0, {
    weekday: "long",
    month: "short",
    day: "numeric"
  });
}
function formatTime$1(iso) {
  return new Date(iso).toLocaleTimeString(void 0, {
    hour: "numeric",
    minute: "2-digit"
  });
}
let CaleeAgendaView = class extends i$3 {
  constructor() {
    super(...arguments);
    this.events = [];
    this.calendars = /* @__PURE__ */ new Map();
    this._groups = [];
  }
  willUpdate(changed) {
    if (changed.has("events")) {
      this._buildGroups();
    }
  }
  _buildGroups() {
    const now = /* @__PURE__ */ new Date();
    const cutoff = /* @__PURE__ */ new Date();
    cutoff.setDate(cutoff.getDate() + 14);
    const visible = this.events.filter((e2) => {
      if (e2.deleted_at) return false;
      const start = new Date(e2.start);
      return start >= new Date(now.toDateString()) && start <= cutoff;
    }).sort((a2, b2) => new Date(a2.start).getTime() - new Date(b2.start).getTime());
    const map = /* @__PURE__ */ new Map();
    for (const ev of visible) {
      const key = toLocalDateKey(ev.start);
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(ev);
    }
    this._groups = [...map.entries()].map(([dateKey2, events]) => ({
      dateKey: dateKey2,
      label: formatDateHeader(dateKey2, now),
      events
    }));
  }
  _calendarColor(calendarId) {
    return this.calendars.get(calendarId)?.color ?? "#9e9e9e";
  }
  _onEventClick(ev) {
    this.dispatchEvent(
      new CustomEvent("event-select", {
        detail: { event: ev },
        bubbles: true,
        composed: true
      })
    );
  }
  render() {
    if (this._groups.length === 0) {
      return b`<div class="empty">No upcoming events</div>`;
    }
    return b`
      ${this._groups.map(
      (g2) => b`
          <div class="date-group">
            <div class="date-header">${g2.label}</div>
            ${g2.events.map((ev) => this._renderEvent(ev))}
          </div>
        `
    )}
    `;
  }
  _renderEvent(ev) {
    const color = this._calendarColor(ev.calendar_id);
    return b`
      <div class="event-row" @click=${() => this._onEventClick(ev)}>
        <span class="dot" style="background:${color}"></span>
        <div class="event-info">
          <div class="event-title">${ev.title}</div>
          <div class="event-time">
            ${ev.all_day ? b`<span class="all-day-badge">All day</span>` : b`${formatTime$1(ev.start)} &ndash; ${formatTime$1(ev.end)}`}
          </div>
          ${ev.note ? b`<div class="event-note">${ev.note}</div>` : A}
        </div>
      </div>
    `;
  }
};
CaleeAgendaView.styles = i$6`
    :host {
      display: block;
      padding: 16px;
      --agenda-bg: var(--card-background-color, #fff);
      --agenda-border: var(--divider-color, #e0e0e0);
      --agenda-text: var(--primary-text-color, #212121);
      --agenda-secondary: var(--secondary-text-color, #757575);
    }

    .empty {
      text-align: center;
      padding: 48px 16px;
      color: var(--agenda-secondary);
      font-size: 14px;
    }

    .date-group + .date-group {
      margin-top: 24px;
    }

    .date-header {
      font-size: 13px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--agenda-secondary);
      padding: 0 0 8px;
      border-bottom: 1px solid var(--agenda-border);
      margin-bottom: 8px;
    }

    .event-row {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 10px 4px;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.15s ease;
    }
    .event-row:hover {
      background: var(--secondary-background-color, #f5f5f5);
    }

    .dot {
      flex-shrink: 0;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      margin-top: 5px;
    }

    .event-info {
      flex: 1;
      min-width: 0;
    }

    .event-title {
      font-size: 14px;
      font-weight: 500;
      color: var(--agenda-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .event-time {
      font-size: 12px;
      color: var(--agenda-secondary);
      margin-top: 2px;
    }

    .event-note {
      font-size: 12px;
      color: var(--agenda-secondary);
      margin-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      opacity: 0.8;
    }

    .all-day-badge {
      font-size: 11px;
      font-weight: 500;
      background: var(--primary-color, #03a9f4);
      color: #fff;
      padding: 1px 6px;
      border-radius: 4px;
    }
  `;
__decorateClass$w([
  n2({ type: Array })
], CaleeAgendaView.prototype, "events", 2);
__decorateClass$w([
  n2({ attribute: false })
], CaleeAgendaView.prototype, "calendars", 2);
__decorateClass$w([
  r()
], CaleeAgendaView.prototype, "_groups", 2);
CaleeAgendaView = __decorateClass$w([
  t$2("calee-agenda-view")
], CaleeAgendaView);
function todayISO$3() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function tomorrowISO() {
  const d2 = /* @__PURE__ */ new Date();
  d2.setDate(d2.getDate() + 1);
  return d2.toISOString().slice(0, 10);
}
function nextWeekISO() {
  const d2 = /* @__PURE__ */ new Date();
  d2.setDate(d2.getDate() + 7);
  return d2.toISOString().slice(0, 10);
}
function isToday(iso) {
  return iso.slice(0, 10) === todayISO$3();
}
function isTomorrow$1(iso) {
  return iso.slice(0, 10) === tomorrowISO();
}
function isUpcoming(iso) {
  return iso.slice(0, 10) > todayISO$3();
}
function isPast(iso) {
  return iso.slice(0, 10) < todayISO$3();
}
function formatDue(iso) {
  const dateStr = iso.slice(0, 10);
  if (dateStr === todayISO$3()) return "Today";
  if (dateStr === tomorrowISO()) return "Tomorrow";
  const d2 = /* @__PURE__ */ new Date(dateStr + "T00:00:00");
  return d2.toLocaleDateString(void 0, { month: "short", day: "numeric" });
}
const RECURRENCE_LABELS = {
  daily: "Daily",
  weekly: "Weekly",
  biweekly: "Fortnightly",
  monthly: "Monthly",
  weekdays: "Weekdays"
};
function formatRecurrence(rule) {
  return RECURRENCE_LABELS[rule] ?? rule;
}
function resolveDue(pill, customDate) {
  switch (pill) {
    case "today":
      return todayISO$3();
    case "tomorrow":
      return tomorrowISO();
    case "nextweek":
      return nextWeekISO();
    case "custom":
      return customDate || void 0;
    default:
      return void 0;
  }
}
function datePillFromDue(due) {
  if (!due) return { pill: "none", customDate: "" };
  const dateStr = due.slice(0, 10);
  if (dateStr === todayISO$3()) return { pill: "today", customDate: "" };
  if (dateStr === tomorrowISO()) return { pill: "tomorrow", customDate: "" };
  if (dateStr === nextWeekISO()) return { pill: "nextweek", customDate: "" };
  return { pill: "custom", customDate: dateStr };
}
function sortTasks(tasks, sort) {
  const arr = [...tasks];
  switch (sort) {
    case "due":
      return arr.sort((a2, b2) => {
        if (!a2.due && !b2.due) return 0;
        if (!a2.due) return 1;
        if (!b2.due) return -1;
        return a2.due.localeCompare(b2.due);
      });
    case "title":
      return arr.sort((a2, b2) => a2.title.localeCompare(b2.title));
    case "created":
      return arr.sort((a2, b2) => b2.created_at.localeCompare(a2.created_at));
    case "manual":
    default:
      return arr.sort((a2, b2) => {
        const listCmp = a2.list_id.localeCompare(b2.list_id);
        return listCmp !== 0 ? listCmp : a2.position - b2.position;
      });
  }
}
function groupTasks(tasks, groupBy, lists) {
  if (groupBy === "none") {
    return [{ label: "", key: "_all", tasks: [...tasks] }];
  }
  const map = /* @__PURE__ */ new Map();
  for (const t2 of tasks) {
    let key;
    switch (groupBy) {
      case "list":
        key = t2.list_id;
        break;
      case "due": {
        if (!t2.due) key = "No date";
        else if (isPast(t2.due)) key = "Overdue";
        else if (isToday(t2.due)) key = "Today";
        else if (isTomorrow$1(t2.due)) key = "Tomorrow";
        else key = "Upcoming";
        break;
      }
      case "category":
        key = t2.category || "Uncategorised";
        break;
      default:
        key = "_all";
    }
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(t2);
  }
  const listNameMap = /* @__PURE__ */ new Map();
  if (lists) {
    for (const l2 of lists) listNameMap.set(l2.id, l2.name);
  }
  const sections = [];
  for (const [key, groupTasks2] of map.entries()) {
    const label = groupBy === "list" ? listNameMap.get(key) ?? key : key;
    sections.push({ label, key, tasks: groupTasks2 });
  }
  if (groupBy === "due") {
    const order = ["Overdue", "Today", "Tomorrow", "Upcoming", "No date"];
    sections.sort((a2, b2) => order.indexOf(a2.label) - order.indexOf(b2.label));
  } else {
    sections.sort((a2, b2) => a2.label.localeCompare(b2.label));
  }
  return sections;
}
const SWIPE_THRESHOLD = 80;
const swipeStyles = i$6`
  .swipe-row-wrapper {
    position: relative;
    overflow: hidden;
  }

  .swipe-action-complete {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 80px;
    background: #4caf50;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 22px;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.15s;
  }

  .swipe-action-delete {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 80px;
    background: #f44336;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 22px;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.15s;
  }

  .swipe-row-wrapper.swiping .swipe-action-complete,
  .swipe-row-wrapper.swiping .swipe-action-delete {
    opacity: 1;
  }

  .swipe-row-inner {
    position: relative;
    z-index: 1;
    background: var(--card-background-color, #fff);
    transition: transform 0.2s ease;
  }

  .swipe-row-inner.dragging {
    transition: none;
  }
`;
function createSwipeState() {
  return {
    touchStartX: 0,
    touchStartY: 0,
    touchCurrentX: 0,
    swipingId: null,
    directionLocked: false
  };
}
function handleTouchStart(state, e2, itemId) {
  state.touchStartX = e2.touches[0].clientX;
  state.touchStartY = e2.touches[0].clientY;
  state.touchCurrentX = e2.touches[0].clientX;
  state.swipingId = itemId;
  state.directionLocked = false;
}
function handleTouchMove(state, e2) {
  if (!state.swipingId) return 0;
  const currentX = e2.touches[0].clientX;
  const currentY = e2.touches[0].clientY;
  if (!state.directionLocked) {
    const dx = Math.abs(currentX - state.touchStartX);
    const dy = Math.abs(currentY - state.touchStartY);
    if (dx < 8 && dy < 8) return 0;
    if (dy > dx) {
      state.swipingId = null;
      return 0;
    }
    state.directionLocked = true;
  }
  e2.preventDefault();
  state.touchCurrentX = currentX;
  return currentX - state.touchStartX;
}
function handleTouchEnd(state) {
  const id = state.swipingId;
  if (!id) return { action: null, itemId: "" };
  const delta = state.touchCurrentX - state.touchStartX;
  state.swipingId = null;
  state.touchStartX = 0;
  state.touchCurrentX = 0;
  state.directionLocked = false;
  if (delta < -SWIPE_THRESHOLD) {
    return { action: "complete", itemId: id };
  }
  if (delta > SWIPE_THRESHOLD) {
    return { action: "delete", itemId: id };
  }
  return { action: null, itemId: id };
}
function getSwipeDelta(state, itemId) {
  if (state.swipingId !== itemId) return 0;
  return state.touchCurrentX - state.touchStartX;
}
var __defProp$v = Object.defineProperty;
var __getOwnPropDesc$v = Object.getOwnPropertyDescriptor;
var __decorateClass$v = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$v(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$v(target, key, result);
  return result;
};
let CaleeTaskItem = class extends i$3 {
  constructor() {
    super(...arguments);
    this.narrow = false;
    this.draggable = false;
    this._swipe = createSwipeState();
  }
  /* ── Swipe (mobile) ────────────────────────────────────────────────── */
  _onTouchStart(e2) {
    handleTouchStart(this._swipe, e2, this.task.id);
  }
  _onTouchMove(e2) {
    handleTouchMove(this._swipe, e2);
    this.requestUpdate();
  }
  _onTouchEnd() {
    const result = handleTouchEnd(this._swipe);
    this.requestUpdate();
    if (!result.action) return;
    if (result.action === "complete") {
      this._fireComplete();
    } else if (result.action === "delete") {
      this.dispatchEvent(
        new CustomEvent("task-swipe-delete", {
          detail: { taskId: this.task.id },
          bubbles: true,
          composed: true
        })
      );
    }
  }
  /* ── Events ────────────────────────────────────────────────────────── */
  _fireComplete() {
    this.dispatchEvent(
      new CustomEvent("task-complete", {
        detail: { taskId: this.task.id },
        bubbles: true,
        composed: true
      })
    );
  }
  _onCheckClick(e2) {
    e2.stopPropagation();
    this._fireComplete();
  }
  _onClick() {
    this.dispatchEvent(
      new CustomEvent("task-click", {
        detail: { task: this.task },
        bubbles: true,
        composed: true
      })
    );
  }
  _onDragStart(e2) {
    if (!this.draggable) return;
    e2.dataTransfer?.setData("text/plain", this.task.id);
    e2.dataTransfer.effectAllowed = "move";
    this.dispatchEvent(
      new CustomEvent("task-drag-start", {
        detail: { taskId: this.task.id },
        bubbles: true,
        composed: true
      })
    );
  }
  /* ── Render ────────────────────────────────────────────────────────── */
  render() {
    const task = this.task;
    const overdue = task.due ? isPast(task.due) : false;
    const dueIsToday = task.due ? isToday(task.due) : false;
    const delta = getSwipeDelta(this._swipe, task.id);
    const isSwiping = this._swipe.swipingId === task.id;
    return b`
      <div class="swipe-row-wrapper ${isSwiping ? "swiping" : ""}">
        <div class="swipe-action-complete" aria-hidden="true"><span data-motion-icon="check">&#10003;</span></div>
        <div class="swipe-action-delete" aria-hidden="true"><span data-motion-icon>&#128465;</span></div>

        <div
          class="swipe-row-inner task-item ${isSwiping ? "dragging" : ""}"
          style="transform: translateX(${delta}px)"
          @click=${this._onClick}
          @touchstart=${(e2) => this._onTouchStart(e2)}
          @touchmove=${(e2) => this._onTouchMove(e2)}
          @touchend=${() => this._onTouchEnd()}
          draggable=${this.draggable ? "true" : "false"}
          @dragstart=${(e2) => this._onDragStart(e2)}
        >
          ${this.draggable ? b`<span data-motion-icon class="drag-handle" aria-label="Drag to reorder">\u2261</span>` : A}

          <button
            class="task-check"
            aria-label="Complete task"
            @click=${(e2) => this._onCheckClick(e2)}
          >
            <svg data-motion-icon="check" aria-hidden="true" viewBox="0 0 16 16">
              <polyline pathLength="1" points="3.5,8 6.5,11 12.5,5" />
            </svg>
          </button>

          <div class="task-body">
            <div class="task-title">${task.title}</div>
            <div class="task-meta">
              ${task.due ? b`<span class="due-badge ${overdue ? "overdue" : ""} ${dueIsToday && !overdue ? "today" : ""}">
                    ${formatDue(task.due)}
                  </span>` : A}
              ${task.due && task.recurrence_rule ? b`<span class="meta-dot"></span>` : A}
              ${task.recurrence_rule ? b`<span class="recurrence-badge">
                    <span data-motion-icon class="repeat-icon">&#x1f504;</span>
                    ${formatRecurrence(task.recurrence_rule)}
                  </span>` : A}
              ${task.related_event_id ? b`<svg class="linked-icon" viewBox="0 0 24 24">
                    <path
                      d="M17 7h-4v2h4c1.65 0 3 1.35 3 3s-1.35 3-3 3h-4v2h4c2.76 0 5-2.24 5-5s-2.24-5-5-5zm-6 8H7c-1.65 0-3-1.35-3-3s1.35-3 3-3h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-2zm-3-4h8v2H8z"
                    />
                  </svg>` : A}
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
CaleeTaskItem.styles = [iconMotionStyles, swipeStyles, i$6`
    :host {
      display: block;
    }

    .task-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 10px 4px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      transition: background 0.15s;
      cursor: pointer;
    }
    .task-item:last-child {
      border-bottom: none;
    }
    .task-item:hover {
      background: var(--secondary-background-color, #f5f5f5);
    }

    .drag-handle {
      flex-shrink: 0;
      width: 16px;
      height: 20px;
      cursor: grab;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color, #757575);
      opacity: 0.5;
      margin-top: 2px;
      font-size: 14px;
      user-select: none;
      touch-action: none;
    }
    .drag-handle:hover {
      opacity: 1;
    }

    .task-check {
      flex-shrink: 0;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: 2px solid var(--divider-color, #e0e0e0);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: border-color 0.15s, background 0.15s;
      background: transparent;
      padding: 0;
      margin-top: 2px;
    }
    .task-check:hover {
      border-color: var(--primary-color, #03a9f4);
    }
    .task-check svg {
      width: 12px;
      height: 12px;
      fill: none;
      stroke: transparent;
      stroke-width: 2.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .task-check:hover svg {
      stroke: var(--primary-color, #03a9f4);
    }

    .task-body {
      flex: 1;
      min-width: 0;
    }

    .task-title {
      font-size: 14px;
      color: var(--primary-text-color, #212121);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .task-meta {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 3px;
      flex-wrap: wrap;
    }

    .due-badge {
      font-size: 11px;
      font-weight: 500;
      padding: 1px 6px;
      border-radius: 4px;
      background: var(--secondary-background-color, #f0f0f0);
      color: var(--secondary-text-color, #757575);
    }
    .due-badge.overdue {
      background: var(--error-color, #f44336);
      color: #fff;
    }
    .due-badge.today {
      color: var(--primary-color, #03a9f4);
      font-weight: 600;
    }

    .recurrence-badge {
      font-size: 11px;
      font-weight: 500;
      padding: 1px 6px;
      border-radius: 4px;
      color: var(--secondary-text-color, #757575);
      display: inline-flex;
      align-items: center;
      gap: 3px;
    }
    .recurrence-badge .repeat-icon {
      font-size: 11px;
      line-height: 1;
    }

    .meta-dot {
      width: 3px;
      height: 3px;
      border-radius: 50%;
      background: var(--secondary-text-color, #757575);
      opacity: 0.5;
    }

    .linked-icon {
      width: 14px;
      height: 14px;
      fill: var(--secondary-text-color, #757575);
      flex-shrink: 0;
    }
  `];
__decorateClass$v([
  n2({ attribute: false })
], CaleeTaskItem.prototype, "task", 2);
__decorateClass$v([
  n2({ type: Boolean })
], CaleeTaskItem.prototype, "narrow", 2);
__decorateClass$v([
  n2({ type: Boolean })
], CaleeTaskItem.prototype, "draggable", 2);
__decorateClass$v([
  r()
], CaleeTaskItem.prototype, "_swipe", 2);
CaleeTaskItem = __decorateClass$v([
  t$2("calee-task-item")
], CaleeTaskItem);
var __defProp$u = Object.defineProperty;
var __getOwnPropDesc$u = Object.getOwnPropertyDescriptor;
var __decorateClass$u = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$u(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$u(target, key, result);
  return result;
};
let CaleeTaskQuickAdd = class extends i$3 {
  constructor() {
    super(...arguments);
    this.activeView = "inbox";
    this.presets = [];
    this._text = "";
    this._focused = false;
    this._datePill = "none";
    this._recurrence = "none";
    this._customDate = "";
    this._note = "";
    this._showMore = false;
  }
  /* ── Defaults per tab ──────────────────────────────────────────────── */
  get _defaultDatePill() {
    switch (this.activeView) {
      case "today":
        return "today";
      case "upcoming":
        return "tomorrow";
      default:
        return "none";
    }
  }
  updated(changed) {
    if (changed.has("activeView")) {
      this._reset();
    }
  }
  _reset() {
    this._text = "";
    this._datePill = this._defaultDatePill;
    this._recurrence = "none";
    this._customDate = "";
    this._note = "";
    this._showMore = false;
  }
  /* ── Handlers ──────────────────────────────────────────────────────── */
  _onKeydown(e2) {
    if (e2.key === "Enter" && this._text.trim()) {
      const due = resolveDue(this._datePill, this._customDate);
      const recurrence = this._recurrence !== "none" && due ? this._recurrence : void 0;
      const detail = {
        title: this._text.trim(),
        due,
        recurrence_rule: recurrence
      };
      if (this._note.trim()) {
        detail.note = this._note.trim();
      }
      this.dispatchEvent(new CustomEvent("task-quick-add", { detail, bubbles: true, composed: true }));
      this._reset();
      this._input.value = "";
    }
  }
  _onFocus() {
    this._focused = true;
  }
  _onBlur() {
    setTimeout(() => {
      this._focused = false;
    }, 200);
  }
  _onInput(e2) {
    this._text = e2.target.value;
  }
  _onPresetClick(preset) {
    this.dispatchEvent(
      new CustomEvent("preset-add", { detail: { presetId: preset.id }, bubbles: true, composed: true })
    );
  }
  /* ── Render ────────────────────────────────────────────────────────── */
  render() {
    const showPills = this._focused || this._text.length > 0;
    const hasDue = this._datePill !== "none";
    return b`
      <div class="input-row">
        <input
          id="qa-input"
          type="text"
          placeholder="Add a task..."
          .value=${this._text}
          @input=${this._onInput}
          @keydown=${this._onKeydown}
          @focus=${this._onFocus}
          @blur=${this._onBlur}
        />
      </div>

      <div class="pill-container ${showPills ? "visible" : ""}">
        ${this._renderDatePills()}
      </div>

      <div class="pill-container ${showPills && hasDue ? "visible" : ""}">
        ${hasDue ? this._renderRecurrencePills() : A}
      </div>

      ${showPills ? b`
        <button class="more-toggle" @click=${() => {
      this._showMore = !this._showMore;
    }}>
          ${this._showMore ? "Less options" : "More options"}
        </button>
        ${this._showMore ? b`
          <textarea
            class="note-input"
            placeholder="Add a note..."
            .value=${this._note}
            @input=${(e2) => {
      this._note = e2.target.value;
    }}
          ></textarea>
        ` : A}
      ` : A}

      ${this.activeView === "inbox" && this.presets.length > 0 ? b`
        <div class="presets-section">
          <div class="presets-label">Quick add</div>
          <div class="presets-grid">
            ${this.presets.map((p2) => b`
              <button class="preset-chip" @click=${() => this._onPresetClick(p2)} title="Add ${p2.title}">
                ${p2.icon ? b`<ha-icon .icon=${p2.icon}></ha-icon>` : A}
                ${p2.title}
              </button>
            `)}
          </div>
        </div>
      ` : A}
    `;
  }
  /* ── Date pills ────────────────────────────────────────────────────── */
  _renderDatePills() {
    const pills = [
      { key: "today", label: "Today" },
      { key: "tomorrow", label: "Tomorrow" },
      { key: "nextweek", label: "Next week" },
      { key: "custom", label: "Custom" },
      { key: "none", label: "No date" }
    ];
    return b`
      <div class="pill-row">
        <span class="pill-label">Due</span>
        ${pills.map((p2) => b`
          <button class="pill" aria-selected=${this._datePill === p2.key}
            @click=${() => {
      this._datePill = p2.key;
      if (p2.key === "none") this._recurrence = "none";
    }}>
            ${p2.label}
          </button>
        `)}
        ${this._datePill === "custom" ? b`
          <input type="date" class="custom-date-input" .value=${this._customDate}
            @change=${(e2) => {
      this._customDate = e2.target.value;
    }} />
        ` : A}
      </div>
    `;
  }
  /* ── Recurrence pills ──────────────────────────────────────────────── */
  _renderRecurrencePills() {
    const pills = [
      { key: "none", label: "None" },
      { key: "daily", label: "Daily" },
      { key: "weekly", label: "Weekly" },
      { key: "biweekly", label: "Fortnightly" },
      { key: "monthly", label: "Monthly" },
      { key: "weekdays", label: "Weekdays" }
    ];
    return b`
      <div class="pill-row">
        <span class="pill-label">Repeat</span>
        ${pills.map((p2) => b`
          <button class="pill recurrence-pill" aria-selected=${this._recurrence === p2.key}
            @click=${() => {
      this._recurrence = p2.key;
    }}>
            ${p2.label}
          </button>
        `)}
      </div>
    `;
  }
};
CaleeTaskQuickAdd.styles = [iconMotionStyles, i$6`
    :host {
      display: block;
      margin-bottom: 16px;
    }

    .input-row {
      display: flex;
      gap: 8px;
    }

    input[type="text"] {
      flex: 1;
      font-size: 14px;
      padding: 8px 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      outline: none;
      transition: border-color 0.15s;
    }
    input[type="text"]:focus {
      border-color: var(--primary-color, #03a9f4);
    }
    input[type="text"]::placeholder {
      color: var(--secondary-text-color, #757575);
    }

    /* ── Pill rows ──────────────────────────────────────────────── */

    .pill-container {
      overflow: hidden;
      max-height: 0;
      opacity: 0;
      transition: max-height 0.2s ease, opacity 0.2s ease;
    }
    .pill-container.visible {
      max-height: 60px;
      opacity: 1;
    }

    .pill-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }

    .pill-label {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      color: var(--secondary-text-color, #757575);
      align-self: center;
      margin-right: 4px;
    }

    .pill {
      font-size: 12px;
      font-weight: 500;
      padding: 4px 10px;
      border-radius: 12px;
      cursor: pointer;
      background: transparent;
      color: var(--secondary-text-color, #757575);
      border: 1px solid var(--divider-color, #e0e0e0);
      transition: background 0.15s, color 0.15s, border-color 0.15s;
      white-space: nowrap;
      user-select: none;
    }
    .pill:hover {
      border-color: var(--primary-color, #03a9f4);
      color: var(--primary-text-color, #212121);
    }
    .pill[aria-selected="true"] {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-color: var(--primary-color, #03a9f4);
    }

    .recurrence-pill[aria-selected="true"] {
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 15%, transparent);
      color: var(--primary-color, #03a9f4);
      border-color: var(--primary-color, #03a9f4);
    }

    .custom-date-input {
      font-size: 12px;
      padding: 4px 8px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      outline: none;
    }
    .custom-date-input:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    /* ── More options ────────────────────────────────────────── */

    .more-toggle {
      font-size: 12px;
      color: var(--secondary-text-color, #757575);
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px 0;
      margin-top: 4px;
    }
    .more-toggle:hover {
      color: var(--primary-color, #03a9f4);
    }

    .note-input {
      width: 100%;
      font-size: 13px;
      padding: 6px 10px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      outline: none;
      box-sizing: border-box;
      resize: vertical;
      min-height: 36px;
      max-height: 120px;
      font-family: inherit;
      margin-top: 6px;
    }
    .note-input:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    /* ── Presets ──────────────────────────────────────────── */

    .presets-section {
      margin-top: 12px;
    }
    .presets-label {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--secondary-text-color, #757575);
      margin: 0 0 6px;
    }
    .presets-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .preset-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 16px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      font-size: 13px;
      cursor: pointer;
      transition: background 0.15s, border-color 0.15s;
      user-select: none;
    }
    .preset-chip:hover {
      background: var(--secondary-background-color, #f5f5f5);
      border-color: var(--primary-color, #03a9f4);
    }
    .preset-chip:active {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-color: var(--primary-color, #03a9f4);
    }
    .preset-chip ha-icon {
      --mdc-icon-size: 16px;
      width: 16px;
      height: 16px;
    }
  `];
__decorateClass$u([
  n2({ type: String })
], CaleeTaskQuickAdd.prototype, "activeView", 2);
__decorateClass$u([
  n2({ type: Array })
], CaleeTaskQuickAdd.prototype, "presets", 2);
__decorateClass$u([
  r()
], CaleeTaskQuickAdd.prototype, "_text", 2);
__decorateClass$u([
  r()
], CaleeTaskQuickAdd.prototype, "_focused", 2);
__decorateClass$u([
  r()
], CaleeTaskQuickAdd.prototype, "_datePill", 2);
__decorateClass$u([
  r()
], CaleeTaskQuickAdd.prototype, "_recurrence", 2);
__decorateClass$u([
  r()
], CaleeTaskQuickAdd.prototype, "_customDate", 2);
__decorateClass$u([
  r()
], CaleeTaskQuickAdd.prototype, "_note", 2);
__decorateClass$u([
  r()
], CaleeTaskQuickAdd.prototype, "_showMore", 2);
__decorateClass$u([
  e$1("#qa-input")
], CaleeTaskQuickAdd.prototype, "_input", 2);
CaleeTaskQuickAdd = __decorateClass$u([
  t$2("calee-task-quick-add")
], CaleeTaskQuickAdd);
var __defProp$t = Object.defineProperty;
var __getOwnPropDesc$t = Object.getOwnPropertyDescriptor;
var __decorateClass$t = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$t(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$t(target, key, result);
  return result;
};
let CaleeTasksView = class extends i$3 {
  constructor() {
    super(...arguments);
    this.tasks = [];
    this.lists = [];
    this.presets = [];
    this.activeView = "inbox";
    this.narrow = false;
    this.sortBy = "manual";
    this.groupBy = "none";
    this._renderLimit = 100;
    this._confirmDeleteId = null;
    this._dragOverId = null;
    this._boundHashChange = this._checkHashForTaskId.bind(this);
  }
  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("hashchange", this._boundHashChange);
    this._checkHashForTaskId();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("hashchange", this._boundHashChange);
  }
  updated(changed) {
    if (changed.has("activeView")) {
      this._renderLimit = 100;
    }
    if (changed.has("tasks")) {
      this._checkHashForTaskId();
    }
  }
  /** If the URL hash is #/tasks/<taskId>, open the edit sheet for that task. */
  _checkHashForTaskId() {
    const hash = window.location.hash.replace(/^#\/?/, "");
    const parts = hash.split("/");
    if (parts[0] === "tasks" && parts[1] && parts[1].length > 0) {
      const taskId = parts[1];
      const task = this.tasks.find((t2) => t2.id === taskId);
      if (task) {
        this.dispatchEvent(
          new CustomEvent("task-edit-open", {
            detail: { task },
            bubbles: true,
            composed: true
          })
        );
        window.location.hash = "#/tasks";
      }
    }
  }
  /* ── Filtered & sorted tasks ──────────────────────────────────── */
  get _filteredTasks() {
    const active = this.tasks.filter((t2) => !t2.completed && !t2.deleted_at);
    let filtered;
    switch (this.activeView) {
      case "today":
        filtered = active.filter((t2) => t2.due && isToday(t2.due));
        break;
      case "upcoming":
        filtered = active.filter((t2) => t2.due && isUpcoming(t2.due)).sort((a2, b2) => new Date(a2.due).getTime() - new Date(b2.due).getTime());
        break;
      case "inbox":
      default:
        filtered = active;
    }
    return sortTasks(filtered, this.sortBy);
  }
  get _sections() {
    return groupTasks(this._filteredTasks, this.groupBy, this.lists);
  }
  /* ── Event forwarding from sub-components ──────────────────────── */
  _switchTab(view) {
    this._renderLimit = 100;
    this.activeView = view;
    this.dispatchEvent(
      new CustomEvent("view-change", { detail: { view }, bubbles: true, composed: true })
    );
  }
  _onTaskClick(e2) {
    const task = e2.detail.task;
    if (this.narrow) {
      this.dispatchEvent(
        new CustomEvent("task-edit-open", {
          detail: { task },
          bubbles: true,
          composed: true
        })
      );
    } else {
      this.dispatchEvent(
        new CustomEvent("task-click", {
          detail: { task },
          bubbles: true,
          composed: true
        })
      );
    }
  }
  _onSwipeDelete(e2) {
    this._confirmDeleteId = e2.detail.taskId;
  }
  _confirmSwipeDelete() {
    if (!this._confirmDeleteId) return;
    this.dispatchEvent(
      new CustomEvent("task-delete", {
        detail: { taskId: this._confirmDeleteId },
        bubbles: true,
        composed: true
      })
    );
    this._confirmDeleteId = null;
  }
  _cancelSwipeDelete() {
    this._confirmDeleteId = null;
  }
  /* ── Drag-reorder ──────────────────────────────────────────────── */
  _onDragOver(e2, taskId) {
    e2.preventDefault();
    e2.dataTransfer.dropEffect = "move";
    this._dragOverId = taskId;
  }
  _onDragLeave() {
    this._dragOverId = null;
  }
  _onDrop(e2, targetTaskId) {
    e2.preventDefault();
    const draggedId = e2.dataTransfer?.getData("text/plain");
    this._dragOverId = null;
    if (!draggedId || draggedId === targetTaskId) return;
    const dragged = this.tasks.find((t2) => t2.id === draggedId);
    const target = this.tasks.find((t2) => t2.id === targetTaskId);
    if (!dragged || !target || dragged.list_id !== target.list_id) return;
    this.dispatchEvent(
      new CustomEvent("task-reorder", {
        detail: { taskId: draggedId, beforeTaskId: targetTaskId },
        bubbles: true,
        composed: true
      })
    );
  }
  /* ── Render ────────────────────────────────────────────────────── */
  render() {
    const tabs = [
      { key: "inbox", label: "Inbox" },
      { key: "today", label: "Today" },
      { key: "upcoming", label: "Upcoming" }
    ];
    const sections = this._sections;
    const totalTasks = sections.reduce((sum, s2) => sum + s2.tasks.length, 0);
    const isDraggable = this.sortBy === "manual" && this.groupBy === "none";
    return b`
      <div class="tabs" role="tablist">
        ${tabs.map((t2) => b`
          <button
            class="tab"
            role="tab"
            aria-selected=${this.activeView === t2.key}
            @click=${() => this._switchTab(t2.key)}
          >
            ${t2.label}
          </button>
        `)}
      </div>

      <calee-task-quick-add
        .activeView=${this.activeView}
        .presets=${this.presets}
      ></calee-task-quick-add>

      <!-- Swipe delete confirmation -->
      ${this._confirmDeleteId ? b`
        <div class="confirm-delete-overlay"
          @click=${(e2) => {
      if (e2.target.classList.contains("confirm-delete-overlay")) {
        this._cancelSwipeDelete();
      }
    }}>
          <div class="confirm-delete-dialog">
            <p>Delete this task?</p>
            <div class="confirm-delete-actions">
              <button class="confirm-cancel" @click=${this._cancelSwipeDelete}>Cancel</button>
              <button class="confirm-confirm" @click=${this._confirmSwipeDelete}>Delete</button>
            </div>
          </div>
        </div>
      ` : A}

      ${totalTasks === 0 ? b`<div class="empty">No tasks</div>` : b`
            ${sections.map((section) => b`
              ${section.label ? b`
                <div class="section-header">
                  ${section.label}
                  <span class="section-count">${section.tasks.length}</span>
                </div>
              ` : A}
              <ul class="task-list">
                ${section.tasks.slice(0, this._renderLimit).map((t2) => b`
                  <li
                    class="${this._dragOverId === t2.id ? "drag-over" : ""}"
                    @dragover=${(e2) => this._onDragOver(e2, t2.id)}
                    @dragleave=${this._onDragLeave}
                    @drop=${(e2) => this._onDrop(e2, t2.id)}
                  >
                    <calee-task-item
                      .task=${t2}
                      ?narrow=${this.narrow}
                      ?draggable=${isDraggable}
                      @task-click=${this._onTaskClick}
                      @task-swipe-delete=${this._onSwipeDelete}
                    ></calee-task-item>
                  </li>
                `)}
              </ul>
            `)}
            ${totalTasks > this._renderLimit ? b`
              <button class="show-more-btn" @click=${() => {
      this._renderLimit += 100;
    }}>
                Show more (${totalTasks - this._renderLimit} remaining)
              </button>
            ` : A}
          `}
    `;
  }
};
CaleeTasksView.styles = i$6`
    :host {
      display: block;
      padding: 16px;
      overflow-y: auto;
      height: 100%;
      box-sizing: border-box;
    }

    /* ── Tab bar ─────────────────────────────────────────────────── */

    .tabs {
      display: flex;
      gap: 4px;
      margin-bottom: 16px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      padding-bottom: 8px;
    }

    .tab {
      font-size: 13px;
      font-weight: 500;
      padding: 6px 14px;
      border-radius: 16px;
      cursor: pointer;
      background: transparent;
      color: var(--secondary-text-color, #757575);
      border: none;
      transition: background 0.15s, color 0.15s;
    }
    .tab:hover {
      background: var(--secondary-background-color, #f5f5f5);
    }
    .tab[aria-selected="true"] {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }

    /* ── Task list ───────────────────────────────────────────────── */

    .task-list {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    /* ── Section headers ─────────────────────────────────────────── */

    .section-header {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--secondary-text-color, #757575);
      padding: 12px 4px 6px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      margin-top: 8px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .section-header:first-child {
      margin-top: 0;
    }
    .section-count {
      font-size: 11px;
      font-weight: 400;
      color: var(--secondary-text-color, #999);
    }

    /* ── Drag-over indicator ─────────────────────────────────────── */

    .drag-over {
      border-top: 2px solid var(--primary-color, #03a9f4);
    }

    .empty {
      text-align: center;
      padding: 48px 16px;
      color: var(--secondary-text-color, #757575);
      font-size: 14px;
    }

    .show-more-btn {
      display: block;
      width: 100%;
      padding: 12px;
      margin-top: 8px;
      background: var(--secondary-background-color, #f5f5f5);
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      color: var(--primary-color, #03a9f4);
      font-size: 14px;
      cursor: pointer;
      text-align: center;
    }
    .show-more-btn:hover {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }

    /* ── Swipe delete confirmation ─────────────────────────── */

    .confirm-delete-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
      z-index: 200;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }

    .confirm-delete-dialog {
      background: var(--card-background-color, #fff);
      border-radius: 12px;
      padding: 20px;
      max-width: 320px;
      width: 100%;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
      text-align: center;
    }

    .confirm-delete-dialog p {
      font-size: 14px;
      color: var(--primary-text-color, #212121);
      margin: 0 0 16px;
    }

    .confirm-delete-actions {
      display: flex;
      gap: 8px;
      justify-content: center;
    }

    .confirm-delete-actions button {
      font-size: 13px;
      font-weight: 500;
      padding: 8px 20px;
      border-radius: 8px;
      border: none;
      cursor: pointer;
      font-family: inherit;
    }

    .confirm-cancel {
      background: var(--secondary-background-color, #f0f0f0);
      color: var(--primary-text-color, #212121);
    }

    .confirm-confirm {
      background: var(--error-color, #f44336);
      color: #fff;
    }
  `;
__decorateClass$t([
  n2({ type: Array })
], CaleeTasksView.prototype, "tasks", 2);
__decorateClass$t([
  n2({ type: Array })
], CaleeTasksView.prototype, "lists", 2);
__decorateClass$t([
  n2({ type: Array })
], CaleeTasksView.prototype, "presets", 2);
__decorateClass$t([
  n2({ type: String })
], CaleeTasksView.prototype, "activeView", 2);
__decorateClass$t([
  n2({ type: Boolean, reflect: true })
], CaleeTasksView.prototype, "narrow", 2);
__decorateClass$t([
  n2({ type: String })
], CaleeTasksView.prototype, "sortBy", 2);
__decorateClass$t([
  n2({ type: String })
], CaleeTasksView.prototype, "groupBy", 2);
__decorateClass$t([
  r()
], CaleeTasksView.prototype, "_renderLimit", 2);
__decorateClass$t([
  r()
], CaleeTasksView.prototype, "_confirmDeleteId", 2);
__decorateClass$t([
  r()
], CaleeTasksView.prototype, "_dragOverId", 2);
CaleeTasksView = __decorateClass$t([
  t$2("calee-tasks-view")
], CaleeTasksView);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1 = { CHILD: 2 }, e = (t2) => (...e2) => ({ _$litDirective$: t2, values: e2 });
let i$2 = class i2 {
  constructor(t2) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t2, e2, i4) {
    this._$Ct = t2, this._$AM = e2, this._$Ci = i4;
  }
  _$AS(t2, e2) {
    return this.update(t2, e2);
  }
  update(t2, e2) {
    return this.render(...e2);
  }
};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { I: t } = j, i$1 = (o2) => o2, s = () => document.createComment(""), v = (o2, n3, e2) => {
  const l2 = o2._$AA.parentNode, d2 = void 0 === n3 ? o2._$AB : n3._$AA;
  if (void 0 === e2) {
    const i4 = l2.insertBefore(s(), d2), n4 = l2.insertBefore(s(), d2);
    e2 = new t(i4, n4, o2, o2.options);
  } else {
    const t2 = e2._$AB.nextSibling, n4 = e2._$AM, c2 = n4 !== o2;
    if (c2) {
      let t3;
      e2._$AQ?.(o2), e2._$AM = o2, void 0 !== e2._$AP && (t3 = o2._$AU) !== n4._$AU && e2._$AP(t3);
    }
    if (t2 !== d2 || c2) {
      let o3 = e2._$AA;
      for (; o3 !== t2; ) {
        const t3 = i$1(o3).nextSibling;
        i$1(l2).insertBefore(o3, d2), o3 = t3;
      }
    }
  }
  return e2;
}, u$1 = (o2, t2, i4 = o2) => (o2._$AI(t2, i4), o2), m = {}, p = (o2, t2 = m) => o2._$AH = t2, M = (o2) => o2._$AH, h = (o2) => {
  o2._$AR(), o2._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const u = (e2, s2, t2) => {
  const r2 = /* @__PURE__ */ new Map();
  for (let l2 = s2; l2 <= t2; l2++) r2.set(e2[l2], l2);
  return r2;
}, c = e(class extends i$2 {
  constructor(e2) {
    if (super(e2), e2.type !== t$1.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(e2, s2, t2) {
    let r2;
    void 0 === t2 ? t2 = s2 : void 0 !== s2 && (r2 = s2);
    const l2 = [], o2 = [];
    let i4 = 0;
    for (const s3 of e2) l2[i4] = r2 ? r2(s3, i4) : i4, o2[i4] = t2(s3, i4), i4++;
    return { values: o2, keys: l2 };
  }
  render(e2, s2, t2) {
    return this.dt(e2, s2, t2).values;
  }
  update(s2, [t2, r2, c2]) {
    const d2 = M(s2), { values: p$12, keys: a2 } = this.dt(t2, r2, c2);
    if (!Array.isArray(d2)) return this.ut = a2, p$12;
    const h$12 = this.ut ??= [], v$12 = [];
    let m2, y3, x2 = 0, j2 = d2.length - 1, k2 = 0, w = p$12.length - 1;
    for (; x2 <= j2 && k2 <= w; ) if (null === d2[x2]) x2++;
    else if (null === d2[j2]) j2--;
    else if (h$12[x2] === a2[k2]) v$12[k2] = u$1(d2[x2], p$12[k2]), x2++, k2++;
    else if (h$12[j2] === a2[w]) v$12[w] = u$1(d2[j2], p$12[w]), j2--, w--;
    else if (h$12[x2] === a2[w]) v$12[w] = u$1(d2[x2], p$12[w]), v(s2, v$12[w + 1], d2[x2]), x2++, w--;
    else if (h$12[j2] === a2[k2]) v$12[k2] = u$1(d2[j2], p$12[k2]), v(s2, d2[x2], d2[j2]), j2--, k2++;
    else if (void 0 === m2 && (m2 = u(a2, k2, w), y3 = u(h$12, x2, j2)), m2.has(h$12[x2])) if (m2.has(h$12[j2])) {
      const e2 = y3.get(a2[k2]), t3 = void 0 !== e2 ? d2[e2] : null;
      if (null === t3) {
        const e3 = v(s2, d2[x2]);
        u$1(e3, p$12[k2]), v$12[k2] = e3;
      } else v$12[k2] = u$1(t3, p$12[k2]), v(s2, d2[x2], t3), d2[e2] = null;
      k2++;
    } else h(d2[j2]), j2--;
    else h(d2[x2]), x2++;
    for (; k2 <= w; ) {
      const e2 = v(s2, v$12[w + 1]);
      u$1(e2, p$12[k2]), v$12[k2++] = e2;
    }
    for (; x2 <= j2; ) {
      const e2 = d2[x2++];
      null !== e2 && h(e2);
    }
    return this.ut = a2, p(s2, v$12), E;
  }
});
var __defProp$s = Object.defineProperty;
var __getOwnPropDesc$s = Object.getOwnPropertyDescriptor;
var __decorateClass$s = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$s(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$s(target, key, result);
  return result;
};
const CATEGORY_META = {
  produce: { label: "Produce", icon: "🥕" },
  bakery: { label: "Bakery", icon: "🍞" },
  fridge: { label: "Fridge", icon: "🥛" },
  pantry: { label: "Pantry", icon: "🥫" },
  freezer: { label: "Freezer", icon: "❄️" },
  food: { label: "Food", icon: "🍎" },
  groceries: { label: "Groceries", icon: "🛒" },
  household: { label: "Household", icon: "🏠" },
  health: { label: "Health", icon: "💊" },
  personal: { label: "Personal", icon: "🧴" },
  other: { label: "Other", icon: "📦" }
};
const CATEGORY_ORDER = [
  "produce",
  "bakery",
  "fridge",
  "food",
  "pantry",
  "groceries",
  "freezer",
  "household",
  "health",
  "personal",
  "other"
];
function categoryLabel(cat) {
  const lower = cat.toLowerCase();
  return CATEGORY_META[lower]?.label ?? (cat || "Uncategorised");
}
function categoryIcon(cat) {
  const lower = cat.toLowerCase();
  return CATEGORY_META[lower]?.icon ?? "📦";
}
function categorySortKey(cat) {
  const idx = CATEGORY_ORDER.indexOf(cat.toLowerCase());
  return idx >= 0 ? idx : CATEGORY_ORDER.length;
}
let CaleeShoppingView = class extends i$3 {
  constructor() {
    super(...arguments);
    this.tasks = [];
    this.presets = [];
    this.listId = "shopping";
    this.toastMessage = "";
    this.currency = "$";
    this.budget = 0;
    this._quickAddText = "";
    this._adding = false;
    this._added = 0;
    this._feedback = "";
    this._duplicate = null;
    this._staplesOpen = false;
    this._favouritesOpen = false;
    this._selectedStaples = /* @__PURE__ */ new Set();
    this._openItemId = "";
    this._selectedCategory = "";
    this._completedOpen = false;
    this._collapsedSections = /* @__PURE__ */ new Set();
    this._showCustomCategoryInput = false;
    this._customCategoryText = "";
    this._showPresetForm = false;
    this._presetFormCategory = "";
    this._presetFormTitle = "";
    this._presetFormEmoji = "";
    this._confirmDeletePresetId = null;
    this._pendingRenderLimit = 100;
    this._toastMessage = "";
    this._toastTimer = null;
    this._swipe = createSwipeState();
    this._confirmSwipeDeleteId = null;
  }
  /* ── Lifecycle ───────────────────────────────────────────────────── */
  updated(changedProps) {
    if (changedProps.has("toastMessage") && this.toastMessage) {
      this._showToast(this.toastMessage);
      this.dispatchEvent(
        new CustomEvent("toast-shown", { bubbles: true, composed: true })
      );
    }
  }
  focusQuickAdd() {
    this._inputEl?.focus();
  }
  /* ── Computed ────────────────────────────────────────────────────── */
  /** All non-deleted, non-completed tasks. */
  get _pending() {
    return this.tasks.filter((t2) => !t2.completed && !t2.deleted_at);
  }
  /** All non-deleted, completed tasks. */
  get _completed() {
    return this.tasks.filter((t2) => t2.completed && !t2.deleted_at);
  }
  /** Recurring "always" items that are pending. */
  get _alwaysItems() {
    return this._pending.filter((t2) => t2.is_recurring);
  }
  /** Non-recurring pending items grouped by category. */
  get _groupedPending() {
    const groups = /* @__PURE__ */ new Map();
    for (const t2 of this._pending) {
      if (t2.is_recurring) continue;
      const cat = t2.category || "other";
      if (!groups.has(cat)) groups.set(cat, []);
      groups.get(cat).push(t2);
    }
    const sorted = /* @__PURE__ */ new Map();
    const keys = Array.from(groups.keys()).sort(
      (a2, b2) => categorySortKey(a2) - categorySortKey(b2)
    );
    for (const k2 of keys) {
      sorted.set(k2, groups.get(k2));
    }
    return sorted;
  }
  /** Total price of all pending items that have a price. */
  get _totalPrice() {
    return this._pending.reduce((sum, t2) => sum + (t2.price ?? 0), 0);
  }
  /** Group presets by category for rendering. */
  get _groupedPresets() {
    const groups = /* @__PURE__ */ new Map();
    for (const p2 of this.presets) {
      const cat = p2.category || "other";
      if (!groups.has(cat)) groups.set(cat, []);
      groups.get(cat).push(p2);
    }
    return groups;
  }
  /** Available categories for the dropdown (built-in + custom from tasks + saved). */
  get _categoryOptions() {
    const cats = /* @__PURE__ */ new Set();
    for (const preset of this.presets) {
      if (preset.category) cats.add(preset.category);
    }
    if (this._selectedCategory) cats.add(this._selectedCategory);
    for (const t2 of this.tasks) {
      if (t2.category) cats.add(t2.category);
    }
    for (const key of CATEGORY_ORDER) {
      cats.add(key);
    }
    try {
      const raw = localStorage.getItem("calee-custom-categories");
      if (raw) {
        const custom = JSON.parse(raw);
        for (const c2 of custom) {
          if (c2) cats.add(c2);
        }
      }
    } catch {
    }
    return Array.from(cats).sort(
      (a2, b2) => categorySortKey(a2) - categorySortKey(b2)
    );
  }
  /* ── Events ─────────────────────────────────────────────────────── */
  _completeItem(task) {
    this.dispatchEvent(
      new CustomEvent("task-complete", {
        detail: { taskId: task.id },
        bubbles: true,
        composed: true
      })
    );
  }
  _uncompleteItem(task) {
    this.dispatchEvent(
      new CustomEvent("task-uncomplete", {
        detail: { taskId: task.id },
        bubbles: true,
        composed: true
      })
    );
  }
  _onInput(e2) {
    this._quickAddText = e2.target.value;
  }
  _onCategoryChange(e2) {
    const val = e2.target.value;
    if (val === "__new__") {
      this._showCustomCategoryInput = true;
      this._customCategoryText = "";
      e2.target.value = "";
      this._selectedCategory = "";
    } else {
      this._selectedCategory = val;
      this._showCustomCategoryInput = false;
    }
  }
  _onCustomCategoryInput(e2) {
    this._customCategoryText = e2.target.value;
  }
  _onCustomCategoryKeydown(e2) {
    if (e2.key === "Enter") {
      e2.preventDefault();
      this._commitCustomCategory();
    } else if (e2.key === "Escape") {
      this._showCustomCategoryInput = false;
      this._customCategoryText = "";
    }
  }
  _commitCustomCategory() {
    const name = this._customCategoryText.trim().toLowerCase();
    if (!name) {
      this._showCustomCategoryInput = false;
      return;
    }
    this._selectedCategory = name;
    this._showCustomCategoryInput = false;
    this._customCategoryText = "";
  }
  _onPresetClick(preset) {
    void this._addItems([{ title: preset.title, category: preset.category, note: preset.note }]);
  }
  _toggleStaple(id, checked) {
    const selected = new Set(this._selectedStaples);
    if (checked) selected.add(id);
    else selected.delete(id);
    this._selectedStaples = selected;
  }
  async _addStaples() {
    const selected = this.presets.filter((preset) => this._selectedStaples.has(preset.id));
    const result = await this._addItems(selected);
    if (!result) return;
    this._selectedStaples = new Set(
      selected.filter((preset) => result.failed.includes(preset.title)).map((preset) => preset.id)
    );
    if (result.failed.length === 0) this._staplesOpen = false;
  }
  async _addItems(items) {
    if (this._adding || items.length === 0) return;
    this._adding = true;
    this._duplicate = null;
    this._feedback = "";
    const result = await new Promise((done) => {
      this.dispatchEvent(new CustomEvent("shopping-add", {
        detail: { items, done },
        bubbles: true,
        composed: true
      }));
    });
    this._adding = false;
    const added = result.tasks.filter((task) => !task.already_on_list);
    const existing = result.tasks.filter((task) => task.already_on_list);
    if (added.length) this._added++;
    if (result.failed.length) {
      this._feedback = `Couldn't add ${result.failed.join(", ")}. Try again.`;
    } else if (items.length === 1) {
      const task = result.tasks[0];
      if (task?.already_on_list) {
        this._feedback = `${task.title} is already on the list.`;
        this._duplicate = task;
      } else {
        this._feedback = task?.merged ? `${task.title} quantity is now ${task.quantity}.` : `Added ${task?.title ?? items[0].title}.`;
      }
    } else {
      this._feedback = `Added ${added.length}. Already on the list: ${existing.length}.`;
    }
    return result;
  }
  _openPresetForm(category) {
    this._showPresetForm = true;
    this._presetFormCategory = category;
    this._presetFormTitle = "";
    this._presetFormEmoji = "";
  }
  _closePresetForm() {
    this._showPresetForm = false;
    this._presetFormCategory = "";
    this._presetFormTitle = "";
    this._presetFormEmoji = "";
  }
  _submitPresetForm() {
    const title = this._presetFormTitle.trim();
    if (!title) return;
    const icon = this._presetFormEmoji || "";
    const category = this._presetFormCategory || "other";
    this.dispatchEvent(
      new CustomEvent("preset-create", {
        detail: {
          title,
          category,
          icon,
          list_id: this.listId
        },
        bubbles: true,
        composed: true
      })
    );
    this._closePresetForm();
  }
  _requestDeletePreset(presetId) {
    this._confirmDeletePresetId = presetId;
  }
  _confirmDeletePreset() {
    if (!this._confirmDeletePresetId) return;
    this.dispatchEvent(
      new CustomEvent("preset-delete", {
        detail: { presetId: this._confirmDeletePresetId },
        bubbles: true,
        composed: true
      })
    );
    this._confirmDeletePresetId = null;
  }
  _cancelDeletePreset() {
    this._confirmDeletePresetId = null;
  }
  async _submitQuickAdd(event) {
    event.preventDefault();
    const originalText = this._quickAddText;
    let title = originalText.trim();
    let category = this._selectedCategory;
    const colon = title.indexOf(":");
    if (colon > 0) {
      const prefix = title.slice(0, colon).trim().toLowerCase();
      if (this._categoryOptions.includes(prefix)) {
        category = prefix;
        title = title.slice(colon + 1).trim();
      }
    }
    if (!title) return;
    const result = await this._addItems([{ title, category }]);
    if (result && !result.failed.length && this._quickAddText === originalText) {
      this._quickAddText = "";
      this._selectedCategory = "";
    }
  }
  _showToast(message2) {
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastMessage = message2;
    this._toastTimer = setTimeout(() => {
      this._toastMessage = "";
      this._toastTimer = null;
    }, 2500);
  }
  _onQuantityChange(task, delta) {
    const current = task.quantity ?? 1;
    const newQty = Math.max(0.1, current + delta);
    this.dispatchEvent(
      new CustomEvent("task-quantity-update", {
        detail: { taskId: task.id, quantity: newQty, version: task.version },
        bubbles: true,
        composed: true
      })
    );
  }
  _onUnitChange(task, e2) {
    const unit = e2.target.value;
    this.dispatchEvent(
      new CustomEvent("task-unit-update", {
        detail: { taskId: task.id, unit, version: task.version },
        bubbles: true,
        composed: true
      })
    );
  }
  _onPriceChange(task, e2) {
    const input = e2.target;
    const raw = input.value.trim();
    const price = raw ? parseFloat(raw) : null;
    if (price !== null && isNaN(price)) return;
    this.dispatchEvent(
      new CustomEvent("task-price-update", {
        detail: { taskId: task.id, price, version: task.version },
        bubbles: true,
        composed: true
      })
    );
  }
  _toggleSection(key) {
    const next = new Set(this._collapsedSections);
    if (next.has(key)) {
      next.delete(key);
    } else {
      next.add(key);
    }
    this._collapsedSections = next;
  }
  _showMorePending() {
    this._pendingRenderLimit += 100;
  }
  /* ── Swipe handlers (mobile) ───────────────────────────────────── */
  _onTouchStart(e2, itemId) {
    handleTouchStart(this._swipe, e2, itemId);
  }
  _onTouchMove(e2) {
    handleTouchMove(this._swipe, e2);
    this.requestUpdate();
  }
  _onTouchEnd(_e) {
    const result = handleTouchEnd(this._swipe);
    this.requestUpdate();
    if (!result.action) return;
    if (result.action === "complete") {
      const task = this.tasks.find((t2) => t2.id === result.itemId);
      if (task) {
        if (task.completed) {
          this._uncompleteItem(task);
        } else {
          this._completeItem(task);
        }
      }
    } else if (result.action === "delete") {
      this._confirmSwipeDeleteId = result.itemId;
    }
  }
  _confirmSwipeDelete() {
    if (!this._confirmSwipeDeleteId) return;
    this.dispatchEvent(
      new CustomEvent("task-delete", {
        detail: { taskId: this._confirmSwipeDeleteId },
        bubbles: true,
        composed: true
      })
    );
    this._confirmSwipeDeleteId = null;
  }
  _cancelSwipeDelete() {
    this._confirmSwipeDeleteId = null;
  }
  /* ── Render ─────────────────────────────────────────────────────── */
  render() {
    const pending = this._pending;
    const completed = this._completed;
    const alwaysItems = this._alwaysItems;
    const grouped = this._groupedPending;
    return b`
      <form class="quick-add" @submit=${this._submitQuickAdd}>
        <input
          id="quick-add-input"
          type="text"
          aria-label="Add a grocery item"
          placeholder="Add a grocery item"
          enterkeyhint="go"
          .value=${this._quickAddText}
          @input=${this._onInput}
        />
        <select
          @change=${this._onCategoryChange}
          .value=${this._selectedCategory}
          aria-label="Aisle"
        >
          <option value="">Aisle</option>
          ${this._categoryOptions.map((cat) => b`<option value=${cat} ?selected=${this._selectedCategory === cat}>${categoryLabel(cat)}</option>`)}
          <option value="__new__">+ New aisle</option>
        </select>
        <button class="add-button" ?disabled=${this._adding || !this._quickAddText.trim()}>
          ${c([this._added], (count) => count, (count) => b`<span class="add-icon" data-motion-icon=${count ? "saved" : "cart"} aria-hidden="true">🛒</span>`)}
          Add
        </button>
      </form>
      <div class="shopping-feedback" role="status">
        ${this._feedback}
        ${this._duplicate ? b`
          <button class="secondary-action" ?disabled=${this._adding}
            @click=${() => this._duplicate && this._addItems([{ title: this._duplicate.title, addOneMore: true }])}>
            Add one more
          </button>
        ` : A}
      </div>
      ${this.presets.length ? b`
        <div class="favourites ${this._favouritesOpen ? "expanded" : ""}" aria-label="Shopping favourites">
          <button class="secondary-action favourites-toggle" aria-expanded=${this._favouritesOpen}
            @click=${() => this._favouritesOpen = !this._favouritesOpen}>Favourites</button>
          ${this.presets.slice(0, 6).map((preset) => b`
            <button class="preset-chip" ?disabled=${this._adding} @click=${() => this._onPresetClick(preset)}>
              ${this._presetIcon(preset)} ${preset.title}
            </button>
          `)}
          <button class="secondary-action" aria-expanded=${this._staplesOpen}
            @click=${() => this._staplesOpen = !this._staplesOpen}>Add my staples</button>
        </div>
        ${this._staplesOpen ? b`
          <div data-motion-surface class="staples-panel">
            <div class="staples-list">
              ${this.presets.map((preset) => b`
                <label><input type="checkbox" .checked=${this._selectedStaples.has(preset.id)}
                  @change=${(event) => this._toggleStaple(preset.id, event.target.checked)}
                  ?disabled=${this._adding} /> ${preset.title}</label>
              `)}
            </div>
            <div><button class="add-button" ?disabled=${this._adding || this._selectedStaples.size === 0}
              @click=${this._addStaples}>Add selected</button></div>
          </div>
        ` : A}
      ` : A}
      ${this._showCustomCategoryInput ? b`
            <div class="custom-category-row">
              <input
                type="text"
                class="custom-category-input"
                placeholder="Aisle name"
                .value=${this._customCategoryText}
                @input=${this._onCustomCategoryInput}
                @keydown=${this._onCustomCategoryKeydown}
                autofocus
              />
              <button class="custom-category-ok" @click=${this._commitCustomCategory}>Use aisle</button>
              <button class="custom-category-cancel" @click=${() => {
      this._showCustomCategoryInput = false;
      this._customCategoryText = "";
    }}>Cancel</button>
            </div>
          ` : A}

      <!-- Preset add form -->
      ${this._showPresetForm ? this._renderPresetForm() : A}

      <!-- Swipe delete confirmation -->
      ${this._confirmSwipeDeleteId ? b`
            <div
              class="swipe-confirm-overlay"
              @click=${(e2) => {
      if (e2.target.classList.contains("swipe-confirm-overlay")) {
        this._cancelSwipeDelete();
      }
    }}
            >
              <div class="swipe-confirm-dialog">
                <p>Delete this item?</p>
                <div class="swipe-confirm-actions">
                  <button class="swipe-cancel-btn" @click=${this._cancelSwipeDelete}>Cancel</button>
                  <button class="swipe-delete-btn" @click=${this._confirmSwipeDelete}>Delete</button>
                </div>
              </div>
            </div>
          ` : A}

      <!-- Delete confirmation -->
      ${this._confirmDeletePresetId ? b`
            <div
              class="confirm-delete-overlay"
              @click=${(e2) => {
      if (e2.target.classList.contains("confirm-delete-overlay")) {
        this._cancelDeletePreset();
      }
    }}
            >
              <div class="confirm-delete-dialog">
                <p>Remove this preset?</p>
                <div class="confirm-delete-actions">
                  <button class="confirm-delete-cancel" @click=${this._cancelDeletePreset}>
                    Cancel
                  </button>
                  <button class="confirm-delete-confirm" @click=${this._confirmDeletePreset}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ` : A}

      <!-- Empty state -->
      ${pending.length === 0 && completed.length === 0 ? b`<div class="empty">Shopping list is empty</div>` : A}

      <!-- Always / recurring items -->
      ${alwaysItems.length > 0 ? this._renderSection(
      "always",
      "🔄",
      "Always",
      alwaysItems
    ) : A}

      <!-- Category groups (capped to _pendingRenderLimit total items) -->
      ${(() => {
      let remaining = this._pendingRenderLimit - alwaysItems.length;
      return Array.from(grouped.entries()).map(([cat, items]) => {
        if (remaining <= 0) return A;
        const visible = items.slice(0, remaining);
        remaining -= visible.length;
        return this._renderSection(
          cat,
          categoryIcon(cat),
          categoryLabel(cat),
          visible
        );
      });
    })()}

      ${pending.length > this._pendingRenderLimit ? b`
            <button
              class="show-more-btn"
              @click=${this._showMorePending}
            >
              Show more (${pending.length - this._pendingRenderLimit} remaining)
            </button>
          ` : A}

      <!-- Completed section -->
      ${completed.length > 0 ? b`
            <button
              class="completed-header"
              aria-expanded=${this._completedOpen}
              @click=${() => this._completedOpen = !this._completedOpen}
            >
              <svg
                class="chevron ${this._completedOpen ? "open" : ""}"
                viewBox="0 0 24 24"
              >
                <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
              </svg>
              Bought
              <span class="completed-count">(${completed.length})</span>
            </button>

            ${this._completedOpen ? b`
                  <ul class="item-list completed-items">
                    ${c(completed.slice(0, this._pendingRenderLimit), (task) => task.id, (task) => this._renderItem(task, true))}
                  </ul>
                  ${completed.length > this._pendingRenderLimit ? b`
                        <button
                          class="show-more-btn"
                          @click=${this._showMorePending}
                        >
                          Show more completed (${completed.length - this._pendingRenderLimit} remaining)
                        </button>
                      ` : A}
                ` : A}
          ` : A}

      <details class="shopping-options">
        <summary>Manage favourites and budget</summary>
        ${this._renderTotals()}
      <!-- Presets -->
      <div class="presets-section">
        ${this.presets.length > 0 ? Array.from(this._groupedPresets.entries()).map(
      ([category, presets]) => b`
                <div class="presets-category">${category}</div>
                <div class="presets-grid">
                  ${presets.map(
        (p2) => b`
                      <div class="preset-chip-wrapper">
                        <button
                          class="preset-chip"
                          @click=${() => this._onPresetClick(p2)}
                          title="Add ${p2.title}"
                        >
                          ${this._presetIcon(p2)}
                          ${p2.title}
                        </button>
                        <button
                          class="preset-delete-btn"
                          @click=${(e2) => {
          e2.stopPropagation();
          this._requestDeletePreset(p2.id);
        }}
                          title="Remove preset"
                        >
                          \u2715
                        </button>
                      </div>
                    `
      )}
                  <button
                    class="preset-add-chip"
                    @click=${() => this._openPresetForm(category)}
                    title="Add a preset to ${category}"
                  >
                    + Add
                  </button>
                </div>
              `
    ) : A}
        ${this.presets.length === 0 ? b`
              <div class="presets-grid">
                <button
                  class="preset-add-chip"
                  @click=${() => this._openPresetForm("groceries")}
                  title="Add a preset"
                >
                  + Add preset
                </button>
              </div>
            ` : A}
      </div>

      </details>

      <!-- Toast -->
      ${this._toastMessage ? b`<div class="toast" role="alert">${this._toastMessage}</div>` : A}
    `;
  }
  _presetIcon(preset) {
    if (!preset.icon) return A;
    return preset.icon.startsWith("mdi:") ? b`<ha-icon aria-hidden="true" .icon=${preset.icon}></ha-icon>` : b`<span data-motion-icon="cart" aria-hidden="true">${preset.icon}</span>`;
  }
  _renderPresetForm() {
    const COMMON_EMOJI = [
      "🥛",
      "🍞",
      "🥚",
      "🍗",
      "🍎",
      "🥦",
      "🧀",
      "🥩",
      "🍕",
      "🍔",
      "🌮",
      "🍣",
      "🧃",
      "🥤",
      "☕",
      "🧹",
      "🧴",
      "🧼",
      "🦽",
      "🪥"
    ];
    return b`
      <div class="preset-form">
        <div class="preset-form-title">New Preset</div>

        <div class="emoji-grid">
          ${COMMON_EMOJI.map(
      (emoji) => b`
              <button
                type="button"
                class="emoji-btn"
                ?active=${this._presetFormEmoji === emoji}
                @click=${() => this._presetFormEmoji = emoji}
              >
                ${emoji}
              </button>
            `
    )}
        </div>

        <div class="preset-form-row">
          <label>Emoji</label>
          <input
            type="text"
            class="preset-emoji-input"
            maxlength="2"
            .value=${this._presetFormEmoji}
            @input=${(e2) => this._presetFormEmoji = e2.target.value}
            placeholder="\uD83D\uDED2"
          />
        </div>

        <div class="preset-form-row">
          <label>Title</label>
          <input
            type="text"
            class="preset-text-input"
            .value=${this._presetFormTitle}
            @input=${(e2) => this._presetFormTitle = e2.target.value}
            @keydown=${(e2) => {
      if (e2.key === "Enter") this._submitPresetForm();
      if (e2.key === "Escape") this._closePresetForm();
    }}
            placeholder="Item name"
            autofocus
          />
        </div>

        <div class="preset-form-row">
          <label>Category</label>
          <select
            .value=${this._presetFormCategory}
            @change=${(e2) => this._presetFormCategory = e2.target.value}
          >
            ${this._categoryOptions.map(
      (cat) => b`
                <option value=${cat} ?selected=${this._presetFormCategory === cat}>
                  ${categoryLabel(cat)}
                </option>
              `
    )}
          </select>
        </div>

        <div class="preset-form-actions">
          <button
            class="preset-form-btn preset-form-btn-cancel"
            @click=${this._closePresetForm}
          >
            Cancel
          </button>
          <button
            class="preset-form-btn preset-form-btn-add"
            ?disabled=${!this._presetFormTitle.trim()}
            @click=${this._submitPresetForm}
          >
            Add
          </button>
        </div>
      </div>
    `;
  }
  _renderSection(key, icon, label, items) {
    const collapsed = this._collapsedSections.has(key);
    return b`
      <div class="section">
        <button
          class="section-header"
          @click=${() => this._toggleSection(key)}
        >
          <svg
            class="chevron ${collapsed ? "" : "open"}"
            viewBox="0 0 24 24"
          >
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
          </svg>
          <span data-motion-icon class="section-icon">${icon}</span>
          <span class="section-label">${label}</span>
          <span class="section-count">(${items.length})</span>
        </button>
        ${collapsed ? A : b`
              <ul class="item-list">
                ${c(items, (task) => task.id, (task) => this._renderItem(task, false))}
              </ul>
            `}
      </div>
    `;
  }
  _renderItem(task, done) {
    const delta = getSwipeDelta(this._swipe, task.id);
    const isSwiping = this._swipe.swipingId === task.id;
    const qty = task.quantity ?? 1;
    const unit = task.unit ?? "";
    const UNIT_OPTIONS = [.../* @__PURE__ */ new Set(["", "pcs", "L", "mL", "kg", "g", "tsp", "tbsp", "pinch", "clove", "slice", "bunch", "pack", "box", "bag", "can", "bottle", "dozen", unit])];
    const qtyLabel = !unit && qty !== 1 ? `${qty}x` : "";
    const unitLabel = unit ? ` ${qty} ${unit}` : "";
    return b`
      <li class="swipe-row-wrapper ${isSwiping ? "swiping" : ""}">
        <div class="swipe-action-complete" aria-hidden="true"><span data-motion-icon="check">&#10003;</span></div>
        <div class="swipe-action-delete" aria-hidden="true"><span data-motion-icon>&#128465;</span></div>

        <div
          class="swipe-row-inner item ${isSwiping ? "dragging" : ""}"
          style="transform: translateX(${delta}px)"
          @touchstart=${(e2) => this._onTouchStart(e2, task.id)}
          @touchmove=${(e2) => this._onTouchMove(e2)}
          @touchend=${(e2) => this._onTouchEnd(e2)}
        >
          <button
            class="checkbox ${done ? "checked" : ""}"
            aria-label=${done ? `Restore ${task.title}` : `Check off ${task.title}`}
            @click=${() => done ? this._uncompleteItem(task) : this._completeItem(task)}
          >
            <svg data-motion-icon="check" aria-hidden="true" viewBox="0 0 16 16">
              <polyline pathLength="1" points="3.5,8 6.5,11 12.5,5" />
            </svg>
          </button>
          ${task.is_recurring && !done ? b`<span data-motion-icon class="recurring-badge" title="Recurring item">\uD83D\uDD04</span>` : A}
          <span class="item-title">${qtyLabel ? b`<span class="item-qty-info">${qtyLabel}</span>` : A}${task.title}${unitLabel ? b`<span class="item-qty-info">${unitLabel}</span>` : A}</span>
          ${!done ? b`
            <button class="item-action" aria-label=${`Details for ${task.title}`}
              aria-expanded=${this._openItemId === task.id}
              @click=${() => this._openItemId = this._openItemId === task.id ? "" : task.id}>Details</button>
          ` : A}
        </div>
        ${!done && this._openItemId === task.id ? b`
          <div data-motion-surface class="item-edit">
                ${task.note ? b`<p class="item-note">${task.note}</p>` : A}
                <label>Aisle <select aria-label="Item aisle" class="unit-select" .value=${task.category}
                  @change=${(event) => this._changeItemAisle(task, event.target.value)}>
                  <option value="">No aisle</option>
                  ${this._categoryOptions.map((cat) => b`<option value=${cat} ?selected=${task.category === cat}>${categoryLabel(cat)}</option>`)}
                </select></label>
                <span class="qty-controls">
                  <button class="qty-btn" @click=${() => this._onQuantityChange(task, -1)} title="Decrease" aria-label="Decrease quantity">-</button>
                  <span class="qty-value">${qty % 1 === 0 ? qty.toFixed(0) : qty}</span>
                  <button class="qty-btn" @click=${() => this._onQuantityChange(task, 1)} title="Increase" aria-label="Increase quantity">+</button>
                </span>
                <select
                  class="unit-select"
                  .value=${unit}
                  @change=${(e2) => this._onUnitChange(task, e2)}
                  title="Unit"
                  aria-label="Unit"
                >
                  ${UNIT_OPTIONS.map(
      (u2) => b`<option value=${u2} ?selected=${unit === u2}>${u2 || "--"}</option>`
    )}
                </select>
                <span class="item-price">
                  <input
                    type="text"
                    inputmode="decimal"
                    placeholder="${this.currency}"
                    .value=${task.price != null ? task.price.toFixed(2) : ""}
                    @change=${(e2) => this._onPriceChange(task, e2)}
                    aria-label="Price"
                  />
                </span>
          </div>
        ` : A}
      </li>
    `;
  }
  _changeItemAisle(task, category) {
    this.dispatchEvent(new CustomEvent("task-update", {
      detail: { taskId: task.id, version: task.version, category },
      bubbles: true,
      composed: true
    }));
  }
  _renderTotals() {
    const total = this._totalPrice;
    const hasBudget = this.budget > 0;
    const hasAnyPrice = this._pending.some((t2) => t2.price != null && t2.price > 0);
    if (!hasAnyPrice && !hasBudget) return A;
    const percent = hasBudget ? Math.round(total / this.budget * 100) : 0;
    const progressClass = percent <= 75 ? "ok" : percent <= 100 ? "warn" : "over";
    const clampedPercent = Math.min(percent, 100);
    return b`
      <div class="totals">
        <div class="total-line">
          <span>Total</span>
          <span>
            ${this.currency}${total.toFixed(2)}
            ${hasBudget ? b` <span class="budget-text">/ ${this.currency}${this.budget.toFixed(2)} budget</span>` : A}
          </span>
        </div>
        ${hasBudget ? b`
              <div class="progress-bar">
                <div
                  class="progress-fill ${progressClass}"
                  style="width: ${clampedPercent}%"
                ></div>
              </div>
              <div class="percent-label">${percent}%</div>
            ` : A}
      </div>
    `;
  }
};
CaleeShoppingView.styles = [iconMotionStyles, swipeStyles, i$6`
    :host {
      display: block;
      max-width: 860px;
      margin: 0 auto;
      padding: 16px;
      --shop-bg: var(--card-background-color, #fff);
      --shop-text: var(--primary-text-color, #212121);
      --shop-secondary: var(--secondary-text-color, #757575);
      --shop-border: var(--divider-color, #e0e0e0);
      --shop-accent: var(--primary-color, #03a9f4);
      --shop-done: var(--disabled-text-color, #bdbdbd);
      --shop-success: #4caf50;
      --shop-warn: #ff9800;
      --shop-over: #f44336;
    }

    /* ── Quick-add ───────────────────────────────────────────────── */

    .quick-add {
      display: flex;
      gap: 8px;
      margin-bottom: 16px;
    }
    .quick-add input {
      flex: 1;
      font-size: 14px;
      padding: 8px 12px;
      border: 1px solid var(--shop-border);
      border-radius: 8px;
      background: var(--shop-bg);
      color: var(--shop-text);
      outline: none;
      transition: border-color 0.15s;
    }
    .quick-add input:focus {
      border-color: var(--shop-accent);
    }
    .quick-add input::placeholder {
      color: var(--shop-secondary);
    }
    .quick-add select {
      font-size: 13px;
      padding: 8px 10px;
      border: 1px solid var(--shop-border);
      border-radius: 8px;
      background: var(--shop-bg);
      color: var(--shop-text);
      outline: none;
      cursor: pointer;
      min-width: 100px;
    }
    .quick-add select:focus {
      border-color: var(--shop-accent);
    }

    .quick-add {
      flex-wrap: wrap;
      align-items: stretch;
      margin-bottom: 8px;
    }
    .quick-add input {
      min-width: 112px;
      min-height: 44px;
      box-sizing: border-box;
      font-size: 16px;
    }
    .quick-add select {
      min-height: 44px;
      max-width: 124px;
    }
    .add-button {
      border: 0;
      min-height: 44px;
      padding: 0 14px;
      border-radius: 8px;
      background: var(--shop-accent);
      color: var(--text-primary-color, #fff);
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }
    .add-button:disabled { opacity: .55; cursor: default; }
    .add-icon { display: inline-block; }
    .shopping-feedback {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      color: var(--shop-secondary);
      margin: 8px 0;
    }
    .shopping-feedback:empty { display: none; }
    .secondary-action {
      background: var(--shop-bg);
      color: var(--shop-text);
      min-height: 44px;
      padding: 0 12px;
      border: 1px solid var(--shop-border);
      border-radius: 8px;
      cursor: pointer;
      font: inherit;
    }
    .favourites {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 8px 0 18px;
    }
    .favourites .preset-chip { min-height: 44px; }
    .favourites-toggle { display: none; }
    .shopping-options {
      margin-top: 18px;
    }
    .shopping-options > summary {
      cursor: pointer;
      padding: 12px 0;
    }
    .staples-panel {
      display: grid;
      gap: 8px;
      margin: 0 0 16px;
      padding: 12px;
      border: 1px solid var(--shop-border);
      border-radius: 8px;
    }
    .staples-list {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(118px, 1fr));
    }
    .staples-list label {
      display: flex;
      align-items: center;
      gap: 6px;
      min-height: 44px;
    }
    .staples-list input { accent-color: var(--shop-accent); }
    .item .checkbox {
      min-width: 44px;
      min-height: 44px;
      width: 44px;
      height: 44px;
    }
    .item-action {
      border: 0;
      background: transparent;
      color: var(--shop-secondary);
      min-width: 44px;
      min-height: 44px;
      padding: 0 6px;
      font: inherit;
      cursor: pointer;
    }
    .item-edit {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      padding: 4px 10px 10px 54px;
      background: var(--shop-bg);
    }
    .item-edit label { color: var(--shop-secondary); }
    .item-note { flex-basis: 100%; margin: 0; color: var(--shop-secondary); }
    @media (max-width: 480px) {
      :host { padding: 12px; }
      .favourites-toggle { display: inline-block; }
      .favourites:not(.expanded) .preset-chip { display: none; }
    }

    /* ── Custom category input ──────────────────────────────── */

    .custom-category-row {
      display: flex;
      gap: 8px;
      margin-bottom: 16px;
      align-items: center;
    }

    .custom-category-input {
      flex: 1;
      font-size: 13px;
      padding: 6px 10px;
      border: 1px solid var(--shop-accent);
      border-radius: 8px;
      background: var(--shop-bg);
      color: var(--shop-text);
      outline: none;
      font-family: inherit;
    }

    .custom-category-input:focus {
      border-color: var(--shop-accent);
    }

    .custom-category-ok {
      padding: 6px 12px;
      font-size: 13px;
      font-weight: 500;
      border: none;
      border-radius: 8px;
      background: var(--shop-accent);
      color: #fff;
      cursor: pointer;
      font-family: inherit;
      transition: opacity 0.15s;
    }

    .custom-category-ok:hover {
      opacity: 0.9;
    }

    .custom-category-cancel {
      padding: 6px 12px;
      font-size: 13px;
      font-weight: 500;
      border: none;
      border-radius: 8px;
      background: var(--secondary-background-color, #f0f0f0);
      color: var(--shop-text);
      cursor: pointer;
      font-family: inherit;
      transition: background 0.15s;
    }

    .custom-category-cancel:hover {
      background: var(--shop-border);
    }

    /* ── Section ─────────────────────────────────────────────── */

    .section {
      margin-bottom: 12px;
    }

    .section-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 4px;
      cursor: pointer;
      user-select: none;
      font-size: 13px;
      font-weight: 600;
      color: var(--shop-secondary);
      border: none;
      background: none;
      width: 100%;
      text-align: left;
    }
    .section-header:hover {
      color: var(--shop-text);
    }

    .section-icon {
      font-size: 16px;
      line-height: 1;
    }

    .section-label {
      flex: 1;
      text-transform: uppercase;
      letter-spacing: 0.4px;
    }

    .section-count {
      font-weight: 400;
      font-size: 12px;
      color: var(--shop-done);
    }

    .chevron {
      width: 16px;
      height: 16px;
      transition: transform 0.2s ease;
      fill: currentColor;
      flex-shrink: 0;
    }
    .chevron.open {
      transform: rotate(90deg);
    }

    /* ── Item list ───────────────────────────────────────────────── */

    .item-list {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 4px;
      border-bottom: 1px solid var(--shop-border);
      transition: background 0.15s;
    }
    .item:last-child {
      border-bottom: none;
    }
    .item:hover {
      background: var(--secondary-background-color, #f5f5f5);
    }

    .checkbox {
      flex-shrink: 0;
      width: 20px;
      height: 20px;
      border-radius: 4px;
      border: 2px solid var(--shop-border);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      padding: 0;
      transition: border-color 0.15s, background 0.15s;
    }
    .checkbox:hover {
      border-color: var(--shop-accent);
    }
    .checkbox svg {
      width: 12px;
      height: 12px;
      fill: none;
      stroke: transparent;
      stroke-width: 2.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .checkbox:hover svg {
      stroke: var(--shop-accent);
    }

    .checkbox.checked {
      background: var(--shop-accent);
      border-color: var(--shop-accent);
    }
    .checkbox.checked svg {
      stroke: #fff;
    }

    .item-title {
      flex: 1;
      font-size: 14px;
      color: var(--shop-text);
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .item-qty-info {
      font-size: 12px;
      color: var(--shop-secondary);
      font-weight: 500;
      flex-shrink: 0;
      margin-right: 2px;
    }

    .qty-controls {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      flex-shrink: 0;
    }

    .qty-btn {
      width: 24px;
      height: 24px;
      border-radius: 4px;
      border: 1px solid var(--shop-border);
      background: var(--shop-bg);
      color: var(--shop-text);
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      transition: background 0.15s, border-color 0.15s;
      line-height: 1;
    }

    .qty-btn:hover {
      border-color: var(--shop-accent);
      background: color-mix(in srgb, var(--shop-accent) 10%, transparent);
    }

    .qty-value {
      min-width: 24px;
      text-align: center;
      font-size: 13px;
      font-weight: 600;
      color: var(--shop-text);
    }

    .unit-select {
      font-size: 11px;
      padding: 2px 4px;
      border: 1px solid var(--shop-border);
      border-radius: 4px;
      background: var(--shop-bg);
      color: var(--shop-secondary);
      outline: none;
      cursor: pointer;
      max-width: 56px;
      flex-shrink: 0;
    }

    .unit-select:focus {
      border-color: var(--shop-accent);
    }

    .recurring-badge {
      font-size: 14px;
      line-height: 1;
      flex-shrink: 0;
      title: "Recurring item";
    }

    .item-price {
      flex-shrink: 0;
      width: 72px;
    }

    /* ── Toast notification ──────────────────────────────────── */

    .toast {
      position: fixed;
      bottom: 80px;
      left: 50%;
      transform: translateX(-50%);
      background: var(--primary-text-color, #212121);
      color: var(--card-background-color, #fff);
      padding: 10px 20px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 500;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
      z-index: 300;
      pointer-events: none;
      animation: toast-fade 2.5s ease forwards;
    }

    @keyframes toast-fade {
      0% { opacity: 0; transform: translateX(-50%) translateY(10px); }
      15% { opacity: 1; transform: translateX(-50%) translateY(0); }
      85% { opacity: 1; transform: translateX(-50%) translateY(0); }
      100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
    }
    .item-price input {
      width: 100%;
      font-size: 13px;
      padding: 4px 6px;
      border: 1px solid transparent;
      border-radius: 4px;
      background: transparent;
      color: var(--shop-secondary);
      text-align: right;
      outline: none;
      transition: border-color 0.15s, background 0.15s;
      font-family: inherit;
    }
    .item-price input:focus {
      border-color: var(--shop-accent);
      background: var(--shop-bg);
      color: var(--shop-text);
    }
    .item-price input::placeholder {
      color: var(--shop-done);
    }

    /* ── Budget / totals bar ─────────────────────────────────── */

    .totals {
      margin-top: 16px;
      padding: 12px;
      border-radius: 8px;
      background: var(--secondary-background-color, #f5f5f5);
    }

    .total-line {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 14px;
      font-weight: 600;
      color: var(--shop-text);
      margin-bottom: 8px;
    }
    .total-line:last-child {
      margin-bottom: 0;
    }

    .budget-text {
      font-size: 12px;
      font-weight: 400;
      color: var(--shop-secondary);
    }

    .progress-bar {
      height: 8px;
      border-radius: 4px;
      background: var(--shop-border);
      overflow: hidden;
      margin-top: 6px;
    }

    .progress-fill {
      height: 100%;
      border-radius: 4px;
      transition: width 0.3s ease, background-color 0.3s ease;
    }

    .progress-fill.ok { background: var(--shop-success); }
    .progress-fill.warn { background: var(--shop-warn); }
    .progress-fill.over { background: var(--shop-over); }

    .percent-label {
      font-size: 11px;
      font-weight: 500;
      color: var(--shop-secondary);
      margin-top: 4px;
      text-align: right;
    }

    /* ── Completed section ───────────────────────────────────────── */

    .completed-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 24px;
      padding: 8px 4px;
      cursor: pointer;
      user-select: none;
      font-size: 13px;
      font-weight: 600;
      color: var(--shop-secondary);
      border: none;
      background: none;
      width: 100%;
      text-align: left;
    }
    .completed-header:hover {
      color: var(--shop-text);
    }

    .completed-count {
      font-weight: 400;
      color: var(--shop-done);
    }

    .completed-items .item-title {
      text-decoration: line-through;
      color: var(--shop-done);
    }

    .empty {
      text-align: center;
      padding: 48px 16px;
      color: var(--shop-secondary);
      font-size: 14px;
    }

    .show-more-btn {
      display: block;
      width: 100%;
      padding: 12px;
      margin-top: 8px;
      background: var(--secondary-background-color, #f5f5f5);
      border: 1px solid var(--shop-border);
      border-radius: 8px;
      color: var(--primary-color, #03a9f4);
      font-size: 14px;
      cursor: pointer;
      text-align: center;
    }
    .show-more-btn:hover {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }

    /* ── Preset quick-add ──────────────────────────────────────── */

    .presets-section {
      margin-bottom: 16px;
    }

    .presets-category {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--shop-secondary);
      margin: 12px 0 6px;
    }

    .presets-category:first-child {
      margin-top: 0;
    }

    .presets-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .preset-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 16px;
      border: 1px solid var(--shop-border);
      background: var(--shop-bg);
      color: var(--shop-text);
      font-size: 13px;
      cursor: pointer;
      transition: background 0.15s, border-color 0.15s;
      user-select: none;
    }

    .preset-chip:hover {
      background: var(--secondary-background-color, #f5f5f5);
      border-color: var(--shop-accent);
    }

    .preset-chip:active {
      background: var(--shop-accent);
      color: #fff;
      border-color: var(--shop-accent);
    }

    .preset-chip ha-icon,
    .preset-chip ha-svg-icon {
      --mdc-icon-size: 16px;
      width: 16px;
      height: 16px;
    }

    .preset-icon {
      width: 16px;
      height: 16px;
      fill: currentColor;
      flex-shrink: 0;
    }

    /* ── Preset management ────────────────────────────────────── */

    .preset-chip-wrapper {
      position: relative;
      display: inline-flex;
    }

    .preset-delete-btn {
      position: absolute;
      top: -6px;
      right: -6px;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 1px solid var(--shop-border);
      background: var(--card-background-color, #fff);
      color: var(--shop-secondary);
      font-size: 10px;
      line-height: 1;
      cursor: pointer;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 0;
      z-index: 1;
      transition: background 0.15s, color 0.15s;
    }

    .preset-chip-wrapper:hover .preset-delete-btn {
      display: flex;
    }

    .preset-delete-btn:hover {
      background: var(--error-color, #f44336);
      border-color: var(--error-color, #f44336);
      color: #fff;
    }

    .preset-add-chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 6px 12px;
      border-radius: 16px;
      border: 1px dashed var(--shop-border);
      background: transparent;
      color: var(--shop-secondary);
      font-size: 13px;
      cursor: pointer;
      transition: background 0.15s, border-color 0.15s, color 0.15s;
      font-family: inherit;
    }

    .preset-add-chip:hover {
      border-color: var(--shop-accent);
      color: var(--shop-accent);
      background: color-mix(in srgb, var(--shop-accent) 8%, transparent);
    }

    .preset-form {
      margin: 12px 0;
      padding: 16px;
      border: 1px solid var(--shop-border);
      border-radius: 12px;
      background: var(--card-background-color, #fff);
    }

    .preset-form-title {
      font-size: 14px;
      font-weight: 600;
      color: var(--shop-text);
      margin: 0 0 12px;
    }

    .preset-form-row {
      display: flex;
      gap: 8px;
      margin-bottom: 10px;
      align-items: center;
    }

    .preset-form-row label {
      font-size: 12px;
      font-weight: 500;
      color: var(--shop-secondary);
      width: 60px;
      flex-shrink: 0;
    }

    .preset-emoji-input {
      width: 48px;
      font-size: 20px;
      text-align: center;
      padding: 4px;
      border: 1px solid var(--shop-border);
      border-radius: 8px;
      background: var(--shop-bg);
      outline: none;
      font-family: inherit;
    }

    .preset-emoji-input:focus {
      border-color: var(--shop-accent);
    }

    .preset-text-input {
      flex: 1;
      font-size: 14px;
      padding: 6px 10px;
      border: 1px solid var(--shop-border);
      border-radius: 8px;
      background: var(--shop-bg);
      color: var(--shop-text);
      outline: none;
      font-family: inherit;
    }

    .preset-text-input:focus {
      border-color: var(--shop-accent);
    }

    .preset-form select {
      flex: 1;
      font-size: 13px;
      padding: 6px 10px;
      border: 1px solid var(--shop-border);
      border-radius: 8px;
      background: var(--shop-bg);
      color: var(--shop-text);
      outline: none;
      cursor: pointer;
      font-family: inherit;
    }

    .preset-form select:focus {
      border-color: var(--shop-accent);
    }

    .emoji-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-bottom: 10px;
    }

    .emoji-btn {
      width: 32px;
      height: 32px;
      border: 1px solid var(--shop-border);
      border-radius: 6px;
      background: transparent;
      font-size: 16px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.15s, border-color 0.15s;
      padding: 0;
    }

    .emoji-btn:hover {
      background: var(--secondary-background-color, #f5f5f5);
      border-color: var(--shop-accent);
    }

    .emoji-btn[active] {
      background: color-mix(in srgb, var(--shop-accent) 15%, transparent);
      border-color: var(--shop-accent);
    }

    .preset-form-actions {
      display: flex;
      gap: 8px;
      justify-content: flex-end;
      margin-top: 12px;
    }

    .preset-form-btn {
      font-size: 13px;
      font-weight: 500;
      padding: 6px 16px;
      border-radius: 8px;
      border: none;
      cursor: pointer;
      font-family: inherit;
      transition: background 0.15s, opacity 0.15s;
    }

    .preset-form-btn:hover {
      opacity: 0.9;
    }

    .preset-form-btn-cancel {
      background: var(--secondary-background-color, #f0f0f0);
      color: var(--shop-text);
    }

    .preset-form-btn-add {
      background: var(--shop-accent);
      color: #fff;
    }

    .preset-form-btn-add:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .confirm-delete-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
      z-index: 200;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }

    .confirm-delete-dialog {
      background: var(--card-background-color, #fff);
      border-radius: 12px;
      padding: 20px;
      max-width: 320px;
      width: 100%;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
      text-align: center;
    }

    .confirm-delete-dialog p {
      font-size: 14px;
      color: var(--shop-text);
      margin: 0 0 16px;
    }

    .confirm-delete-actions {
      display: flex;
      gap: 8px;
      justify-content: center;
    }

    .confirm-delete-actions button {
      font-size: 13px;
      font-weight: 500;
      padding: 8px 20px;
      border-radius: 8px;
      border: none;
      cursor: pointer;
      font-family: inherit;
      transition: opacity 0.15s;
    }

    .confirm-delete-actions button:hover {
      opacity: 0.9;
    }

    .confirm-delete-cancel {
      background: var(--secondary-background-color, #f0f0f0);
      color: var(--shop-text);
    }

    .confirm-delete-confirm {
      background: var(--error-color, #f44336);
      color: #fff;
    }

    /* ── Swipe delete confirmation (separate from preset delete) ── */

    .swipe-confirm-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
      z-index: 200;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }

    .swipe-confirm-dialog {
      background: var(--card-background-color, #fff);
      border-radius: 12px;
      padding: 20px;
      max-width: 320px;
      width: 100%;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
      text-align: center;
    }

    .swipe-confirm-dialog p {
      font-size: 14px;
      color: var(--shop-text);
      margin: 0 0 16px;
    }

    .swipe-confirm-actions {
      display: flex;
      gap: 8px;
      justify-content: center;
    }

    .swipe-confirm-actions button {
      font-size: 13px;
      font-weight: 500;
      padding: 8px 20px;
      border-radius: 8px;
      border: none;
      cursor: pointer;
      font-family: inherit;
      transition: opacity 0.15s;
    }

    .swipe-confirm-actions button:hover {
      opacity: 0.9;
    }

    .swipe-cancel-btn {
      background: var(--secondary-background-color, #f0f0f0);
      color: var(--shop-text);
    }

    .swipe-delete-btn {
      background: var(--error-color, #f44336);
      color: #fff;
    }
  `];
__decorateClass$s([
  n2({ type: Array })
], CaleeShoppingView.prototype, "tasks", 2);
__decorateClass$s([
  n2({ type: Array })
], CaleeShoppingView.prototype, "presets", 2);
__decorateClass$s([
  n2({ type: String })
], CaleeShoppingView.prototype, "listId", 2);
__decorateClass$s([
  n2({ type: String })
], CaleeShoppingView.prototype, "toastMessage", 2);
__decorateClass$s([
  n2({ type: String })
], CaleeShoppingView.prototype, "currency", 2);
__decorateClass$s([
  n2({ type: Number })
], CaleeShoppingView.prototype, "budget", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_quickAddText", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_adding", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_added", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_feedback", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_duplicate", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_staplesOpen", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_favouritesOpen", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_selectedStaples", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_openItemId", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_selectedCategory", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_completedOpen", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_collapsedSections", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_showCustomCategoryInput", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_customCategoryText", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_showPresetForm", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_presetFormCategory", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_presetFormTitle", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_presetFormEmoji", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_confirmDeletePresetId", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_pendingRenderLimit", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_toastMessage", 2);
__decorateClass$s([
  r()
], CaleeShoppingView.prototype, "_confirmSwipeDeleteId", 2);
__decorateClass$s([
  e$1("#quick-add-input")
], CaleeShoppingView.prototype, "_inputEl", 2);
CaleeShoppingView = __decorateClass$s([
  t$2("calee-shopping-view")
], CaleeShoppingView);
var __defProp$r = Object.defineProperty;
var __getOwnPropDesc$r = Object.getOwnPropertyDescriptor;
var __decorateClass$r = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$r(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$r(target, key, result);
  return result;
};
let CaleeSmartViews = class extends i$3 {
  constructor() {
    super(...arguments);
    this.events = [];
    this.tasks = [];
    this.lists = [];
    this.conflicts = [];
    this.calendars = /* @__PURE__ */ new Map();
    this.currency = "$";
    this.budget = 0;
    this.initialTab = "before-shift";
    this.reminderCalendars = ["work_shifts"];
    this.activeTab = "before-shift";
    this.narrow = false;
  }
  firstUpdated() {
    if (this.initialTab) {
      this.activeTab = this.initialTab;
    }
  }
  render() {
    return b`
      <div class="tabs">
        ${this._renderTab("before-shift", "Before next shift")}
        ${this._renderTab("weekend", "This weekend")}
        ${this._renderTab("budget", "Budget watch")}
        ${this._renderTab("overdue", "Overdue")}
        ${this._renderTab("conflicts", `Conflicts (${this.conflicts.length})`)}
      </div>
      <div class="content">
        ${this._renderActiveTab()}
      </div>
    `;
  }
  _renderTab(id, label) {
    return b`
      <button
        class="tab"
        ?active=${this.activeTab === id}
        @click=${() => {
      this.activeTab = id;
    }}
      >${label}</button>
    `;
  }
  _renderActiveTab() {
    switch (this.activeTab) {
      case "before-shift":
        return this._renderBeforeShift();
      case "weekend":
        return this._renderWeekend();
      case "budget":
        return this._renderBudget();
      case "overdue":
        return this._renderOverdue();
      case "conflicts":
        return this._renderConflicts();
      default:
        return A;
    }
  }
  // ── Before next shift ────────────────────────────────────────────
  _renderBeforeShift() {
    const now = Date.now();
    const shiftCalendars = this.reminderCalendars.length > 0 ? this.reminderCalendars : ["work_shifts"];
    const nextShift = this.events.filter((e2) => !e2.deleted_at && !e2.all_day && shiftCalendars.includes(e2.calendar_id) && new Date(e2.start).getTime() > now).sort((a2, b2) => new Date(a2.start).getTime() - new Date(b2.start).getTime())[0];
    if (!nextShift) {
      return b`<div class="empty">No upcoming work shifts found.</div>`;
    }
    const shiftStart = new Date(nextShift.start);
    const shiftIso = shiftStart.toISOString().slice(0, 10);
    const dueTasks = this.tasks.filter((t2) => {
      if (t2.deleted_at || t2.completed) return false;
      if (!t2.due) return false;
      return t2.due?.slice(0, 10) <= shiftIso;
    }).sort((a2, b2) => (a2.due ?? "").localeCompare(b2.due ?? ""));
    const diffMs = shiftStart.getTime() - now;
    const diffH = Math.floor(diffMs / (1e3 * 60 * 60));
    const diffM = Math.floor(diffMs % (1e3 * 60 * 60) / (1e3 * 60));
    const countdownStr = diffH > 0 ? `${diffH}h ${diffM}m` : `${diffM}m`;
    return b`
      <div class="countdown">
        <span class="countdown-label">Next shift starts in</span>
        <span class="countdown-value">${countdownStr}</span>
        <span style="margin-left:auto;font-size:13px;color:var(--secondary-text-color,#757575);">
          ${nextShift.title} - ${shiftStart.toLocaleDateString(void 0, { weekday: "short", month: "short", day: "numeric" })}
          ${shiftStart.toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" })}
        </span>
      </div>

      <h3 class="section-title">Tasks due before shift (${dueTasks.length})</h3>

      ${dueTasks.length === 0 ? b`<div class="empty">All clear -- nothing due before your shift.</div>` : dueTasks.map((t2) => this._renderTaskItem(t2))}
    `;
  }
  // ── This weekend ─────────────────────────────────────────────────
  _renderWeekend() {
    const now = /* @__PURE__ */ new Date();
    const day = now.getDay();
    const daysToSat = day === 6 ? 0 : 6 - day;
    const sat = new Date(now);
    sat.setDate(sat.getDate() + daysToSat);
    sat.setHours(0, 0, 0, 0);
    const sun = new Date(sat);
    sun.setDate(sun.getDate() + 1);
    const monAfter = new Date(sun);
    monAfter.setDate(monAfter.getDate() + 1);
    const satIso = sat.toISOString().slice(0, 10);
    const sunIso = sun.toISOString().slice(0, 10);
    const monIso = monAfter.toISOString().slice(0, 10);
    const weekendEvents = this.events.filter((e2) => {
      if (e2.deleted_at) return false;
      const eStart = e2.start.slice(0, 10);
      const eEnd = e2.end.slice(0, 10);
      return eStart >= satIso && eStart < monIso || eEnd > satIso && eStart < monIso;
    }).sort((a2, b2) => a2.start.localeCompare(b2.start));
    const weekendTasks = this.tasks.filter((t2) => {
      if (t2.deleted_at || t2.completed) return false;
      return t2.due?.slice(0, 10) === satIso || t2.due?.slice(0, 10) === sunIso;
    });
    const weekendLabel = `${sat.toLocaleDateString(void 0, { month: "short", day: "numeric" })} - ${sun.toLocaleDateString(void 0, { month: "short", day: "numeric" })}`;
    return b`
      <h3 class="section-title">This weekend (${weekendLabel})</h3>

      ${weekendEvents.length > 0 ? b`
        <div style="margin-bottom:16px;">
          <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;color:var(--secondary-text-color,#757575);margin-bottom:8px;">Events</div>
          ${weekendEvents.map((ev) => {
      const cal = this.calendars.get(ev.calendar_id);
      const color = cal?.color ?? "#64b5f6";
      const start = new Date(ev.start);
      const timeStr = ev.all_day ? "All day" : start.toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" });
      const dayStr = start.toLocaleDateString(void 0, { weekday: "short" });
      return b`
              <div class="item" @click=${() => this._selectEvent(ev)}>
                <span class="dot" style="background:${color}"></span>
                <span class="item-title">${ev.title}</span>
                <span class="item-meta">${dayStr} ${timeStr}</span>
              </div>
            `;
    })}
        </div>
      ` : A}

      ${weekendTasks.length > 0 ? b`
        <div>
          <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;color:var(--secondary-text-color,#757575);margin-bottom:8px;">Tasks</div>
          ${weekendTasks.map((t2) => this._renderTaskItem(t2))}
        </div>
      ` : A}

      ${weekendEvents.length === 0 && weekendTasks.length === 0 ? b`<div class="empty">Nothing scheduled for this weekend.</div>` : A}
    `;
  }
  // ── Budget watch ─────────────────────────────────────────────────
  _renderBudget() {
    const shoppingLists = new Set(
      this.lists.filter((l2) => l2.list_type === "shopping").map((l2) => l2.id)
    );
    const shoppingTasks = this.tasks.filter(
      (t2) => !t2.deleted_at && shoppingLists.has(t2.list_id)
    );
    const completedWithPrice = shoppingTasks.filter((t2) => t2.completed && t2.price != null && t2.price > 0);
    const totalSpent = completedWithPrice.reduce((sum, t2) => sum + (t2.price ?? 0) * t2.quantity, 0);
    const byCat = /* @__PURE__ */ new Map();
    for (const t2 of completedWithPrice) {
      const cat = t2.category || "other";
      byCat.set(cat, (byCat.get(cat) ?? 0) + (t2.price ?? 0) * t2.quantity);
    }
    const categories = [...byCat.entries()].sort((a2, b2) => b2[1] - a2[1]);
    const pendingWithPrice = shoppingTasks.filter((t2) => !t2.completed && t2.price != null && t2.price > 0);
    const totalPending = pendingWithPrice.reduce((sum, t2) => sum + (t2.price ?? 0) * t2.quantity, 0);
    const budgetAmount = this.budget || 0;
    const remaining = budgetAmount > 0 ? budgetAmount - totalSpent : 0;
    const pct = budgetAmount > 0 ? Math.min(totalSpent / budgetAmount * 100, 100) : 0;
    const barColor = pct > 90 ? "var(--error-color, #f44336)" : pct > 70 ? "var(--warning-color, #ff9800)" : "var(--primary-color, #03a9f4)";
    return b`
      <h3 class="section-title">Budget Watch</h3>

      <div class="budget-card">
        <div class="budget-header">
          <div>
            <div class="budget-total">${this.currency}${totalSpent.toFixed(2)}</div>
            <div style="font-size:12px;color:var(--secondary-text-color,#757575);">spent</div>
          </div>
          ${budgetAmount > 0 ? b`
            <div style="text-align:right;">
              <div class="budget-remaining" style="color:${remaining >= 0 ? "var(--primary-text-color,#212121)" : "var(--error-color,#f44336)"};">
                ${remaining >= 0 ? `${this.currency}${remaining.toFixed(2)} remaining` : `${this.currency}${Math.abs(remaining).toFixed(2)} over budget`}
              </div>
              <div style="font-size:12px;color:var(--secondary-text-color,#757575);">of ${this.currency}${budgetAmount.toFixed(2)} budget</div>
            </div>
          ` : A}
        </div>

        ${budgetAmount > 0 ? b`
          <div class="progress-bar">
            <div class="progress-fill" style="width:${pct}%;background:${barColor};"></div>
          </div>
        ` : A}
      </div>

      ${totalPending > 0 ? b`
        <div style="font-size:13px;color:var(--secondary-text-color,#757575);margin-bottom:16px;">
          Pending items total: ${this.currency}${totalPending.toFixed(2)}
        </div>
      ` : A}

      ${categories.length > 0 ? b`
        <div style="margin-bottom:16px;">
          <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;color:var(--secondary-text-color,#757575);margin-bottom:8px;">By Category</div>
          ${categories.map(([cat, amount]) => b`
            <div class="category-row">
              <span class="category-name">${cat}</span>
              <span class="category-amount">${this.currency}${amount.toFixed(2)}</span>
            </div>
          `)}
        </div>
      ` : b`<div class="empty">No shopping items with prices yet.</div>`}
    `;
  }
  // ── Overdue ──────────────────────────────────────────────────────
  _renderOverdue() {
    const todayIso = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    const overdue = this.tasks.filter((t2) => !t2.deleted_at && !t2.completed && t2.due && t2.due.slice(0, 10) < todayIso).sort((a2, b2) => (a2.due ?? "").localeCompare(b2.due ?? ""));
    return b`
      <h3 class="section-title">Overdue Tasks (${overdue.length})</h3>

      ${overdue.length === 0 ? b`<div class="empty">No overdue tasks -- you're all caught up.</div>` : overdue.map((t2) => {
      const dueDate = /* @__PURE__ */ new Date(t2.due.slice(0, 10) + "T00:00:00");
      const today = /* @__PURE__ */ new Date();
      today.setHours(0, 0, 0, 0);
      const diffDays = Math.floor((today.getTime() - dueDate.getTime()) / (1e3 * 60 * 60 * 24));
      return b`
              <div class="item">
                <button
                  class="item-check"
                  @click=${() => this._completeTask(t2.id)}
                  title="Complete task"
                ></button>
                <span class="item-title">${t2.title}</span>
                <span class="item-meta overdue">
                  ${diffDays === 1 ? "1 day overdue" : `${diffDays} days overdue`}
                </span>
              </div>
            `;
    })}
    `;
  }
  // ── Conflicts ────────────────────────────────────────────────────
  _renderConflicts() {
    return b`
      <h3 class="section-title">Scheduling Conflicts (${this.conflicts.length})</h3>

      ${this.conflicts.length === 0 ? b`<div class="empty">No conflicts detected.</div>` : this.conflicts.map((c2) => {
      const calA = this.calendars.get(c2.eventA.calendar_id);
      const calB = this.calendars.get(c2.eventB.calendar_id);
      const startA = new Date(c2.eventA.start);
      const endA = new Date(c2.eventA.end);
      const startB = new Date(c2.eventB.start);
      const endB = new Date(c2.eventB.end);
      const fmt = (d2) => d2.toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" });
      return b`
              <div class="conflict-pair">
                <div class="conflict-event" @click=${() => this._selectEvent(c2.eventA)} style="cursor:pointer;">
                  <span class="dot" style="background:${calA?.color ?? "#64b5f6"}"></span>
                  <span style="font-weight:500;">${c2.eventA.title}</span>
                  <span style="margin-left:auto;font-size:12px;color:var(--secondary-text-color,#757575);">${fmt(startA)} - ${fmt(endA)}</span>
                </div>
                <div class="conflict-vs">overlaps with</div>
                <div class="conflict-event" @click=${() => this._selectEvent(c2.eventB)} style="cursor:pointer;">
                  <span class="dot" style="background:${calB?.color ?? "#64b5f6"}"></span>
                  <span style="font-weight:500;">${c2.eventB.title}</span>
                  <span style="margin-left:auto;font-size:12px;color:var(--secondary-text-color,#757575);">${fmt(startB)} - ${fmt(endB)}</span>
                </div>
              </div>
            `;
    })}
    `;
  }
  // ── Shared item renderer ─────────────────────────────────────────
  _renderTaskItem(t2) {
    const list = this.lists.find((l2) => l2.id === t2.list_id);
    return b`
      <div class="item">
        <button
          class="item-check ${t2.completed ? "done" : ""}"
          @click=${() => t2.completed ? this._uncompleteTask(t2.id) : this._completeTask(t2.id)}
          title="${t2.completed ? "Uncomplete" : "Complete"}"
        >
          ${t2.completed ? b`<svg data-motion-icon="check" data-motion-enter aria-hidden="true" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>` : A}
        </button>
        <span class="item-title ${t2.completed ? "completed" : ""}">${t2.title}</span>
        <span class="item-meta">${list?.name ?? ""} ${t2.due ? `| ${t2.due}` : ""}</span>
      </div>
    `;
  }
  // ── Actions ──────────────────────────────────────────────────────
  _completeTask(taskId) {
    this.dispatchEvent(
      new CustomEvent("task-complete", {
        detail: { taskId },
        bubbles: true,
        composed: true
      })
    );
  }
  _uncompleteTask(taskId) {
    this.dispatchEvent(
      new CustomEvent("task-uncomplete", {
        detail: { taskId },
        bubbles: true,
        composed: true
      })
    );
  }
  _selectEvent(event) {
    this.dispatchEvent(
      new CustomEvent("event-select", {
        detail: { event },
        bubbles: true,
        composed: true
      })
    );
  }
};
CaleeSmartViews.styles = [iconMotionStyles, i$6`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
    }

    .tabs {
      display: flex;
      gap: 2px;
      padding: 8px 12px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      overflow-x: auto;
      flex-shrink: 0;
    }

    .tab {
      background: none;
      border: none;
      padding: 6px 14px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      color: var(--secondary-text-color, #727272);
      transition: background 0.15s, color 0.15s;
      font-family: inherit;
    }

    .tab:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
    }

    .tab[active] {
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent);
      color: var(--primary-color, #03a9f4);
      font-weight: 600;
    }

    .content {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
    }

    .section-title {
      font-size: 16px;
      font-weight: 600;
      margin: 0 0 12px;
      color: var(--primary-text-color, #212121);
    }

    .empty {
      text-align: center;
      padding: 32px 16px;
      color: var(--secondary-text-color, #757575);
      font-size: 14px;
    }

    /* Task/event items */
    .item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 8px;
      transition: background 0.15s;
      cursor: default;
    }

    .item:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
    }

    .item-check {
      width: 20px;
      height: 20px;
      border: 2px solid var(--divider-color, #ccc);
      border-radius: 50%;
      cursor: pointer;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: border-color 0.15s, background 0.15s;
      background: none;
      padding: 0;
    }

    .item-check:hover {
      border-color: var(--primary-color, #03a9f4);
    }

    .item-check.done {
      background: var(--primary-color, #03a9f4);
      border-color: var(--primary-color, #03a9f4);
    }

    .item-title {
      flex: 1;
      font-size: 14px;
      color: var(--primary-text-color, #212121);
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .item-title.completed {
      text-decoration: line-through;
      color: var(--secondary-text-color, #999);
    }

    .item-meta {
      font-size: 12px;
      color: var(--secondary-text-color, #757575);
      white-space: nowrap;
      flex-shrink: 0;
    }

    .item-meta.overdue {
      color: var(--error-color, #f44336);
      font-weight: 500;
    }

    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    /* Countdown */
    .countdown {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 8%, transparent);
      border-radius: 10px;
      margin-bottom: 16px;
      font-size: 14px;
      color: var(--primary-text-color, #212121);
    }

    .countdown-label {
      font-weight: 500;
    }

    .countdown-value {
      font-weight: 600;
      color: var(--primary-color, #03a9f4);
    }

    /* Budget */
    .budget-card {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
      border-radius: 10px;
      padding: 16px;
      margin-bottom: 16px;
    }

    .budget-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .budget-total {
      font-size: 24px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
    }

    .budget-remaining {
      font-size: 14px;
      color: var(--secondary-text-color, #757575);
    }

    .progress-bar {
      width: 100%;
      height: 8px;
      background: var(--divider-color, #e0e0e0);
      border-radius: 4px;
      overflow: hidden;
      margin-bottom: 4px;
    }

    .progress-fill {
      height: 100%;
      border-radius: 4px;
      transition: width 0.3s ease;
    }

    .category-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 6px 0;
      font-size: 13px;
      border-bottom: 1px solid var(--divider-color, #f0f0f0);
    }

    .category-row:last-child {
      border-bottom: none;
    }

    .category-name {
      font-weight: 500;
      color: var(--primary-text-color, #212121);
      text-transform: capitalize;
    }

    .category-amount {
      color: var(--secondary-text-color, #757575);
    }

    /* Conflict */
    .conflict-pair {
      background: color-mix(in srgb, var(--warning-color, #ff9800) 8%, transparent);
      border: 1px solid color-mix(in srgb, var(--warning-color, #ff9800) 25%, transparent);
      border-radius: 10px;
      padding: 12px 16px;
      margin-bottom: 10px;
    }

    .conflict-event {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      padding: 4px 0;
    }

    .conflict-vs {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      color: var(--warning-color, #ff9800);
      padding: 2px 0;
    }
  `];
__decorateClass$r([
  n2({ type: Array })
], CaleeSmartViews.prototype, "events", 2);
__decorateClass$r([
  n2({ type: Array })
], CaleeSmartViews.prototype, "tasks", 2);
__decorateClass$r([
  n2({ type: Array })
], CaleeSmartViews.prototype, "lists", 2);
__decorateClass$r([
  n2({ type: Array })
], CaleeSmartViews.prototype, "conflicts", 2);
__decorateClass$r([
  n2({ attribute: false })
], CaleeSmartViews.prototype, "calendars", 2);
__decorateClass$r([
  n2({ type: String })
], CaleeSmartViews.prototype, "currency", 2);
__decorateClass$r([
  n2({ type: Number })
], CaleeSmartViews.prototype, "budget", 2);
__decorateClass$r([
  n2({ type: String })
], CaleeSmartViews.prototype, "initialTab", 2);
__decorateClass$r([
  n2({ type: Array })
], CaleeSmartViews.prototype, "reminderCalendars", 2);
__decorateClass$r([
  r()
], CaleeSmartViews.prototype, "activeTab", 2);
__decorateClass$r([
  n2({ type: Boolean, reflect: true })
], CaleeSmartViews.prototype, "narrow", 2);
CaleeSmartViews = __decorateClass$r([
  t$2("calee-smart-views")
], CaleeSmartViews);
var __defProp$q = Object.defineProperty;
var __getOwnPropDesc$q = Object.getOwnPropertyDescriptor;
var __decorateClass$q = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$q(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$q(target, key, result);
  return result;
};
function formatStartTime(iso) {
  const d2 = new Date(iso);
  const now = /* @__PURE__ */ new Date();
  const isToday2 = d2.getFullYear() === now.getFullYear() && d2.getMonth() === now.getMonth() && d2.getDate() === now.getDate();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const isTomorrow2 = d2.getFullYear() === tomorrow.getFullYear() && d2.getMonth() === tomorrow.getMonth() && d2.getDate() === tomorrow.getDate();
  const time = d2.toLocaleTimeString(void 0, {
    hour: "numeric",
    minute: "2-digit"
  });
  if (isToday2) return `Today at ${time}`;
  if (isTomorrow2) return `Tomorrow at ${time}`;
  return `${d2.toLocaleDateString(void 0, { weekday: "short", month: "short", day: "numeric" })} at ${time}`;
}
function formatCountdown(ms) {
  if (ms <= 0) return "now";
  const totalMin = Math.floor(ms / 6e4);
  const d2 = Math.floor(totalMin / (60 * 24));
  const h2 = Math.floor(totalMin % (60 * 24) / 60);
  const m2 = totalMin % 60;
  const parts = [];
  if (d2 > 0) parts.push(`${d2}d`);
  if (h2 > 0) parts.push(`${h2}h`);
  if (m2 > 0 || parts.length === 0) parts.push(`${m2}m`);
  return `in ${parts.join(" ")}`;
}
let CaleeNextShift = class extends i$3 {
  constructor() {
    super(...arguments);
    this.nextShift = null;
    this._countdown = "";
    this._timer = null;
  }
  /* ── Lifecycle ──────────────────────────────────────────────────── */
  connectedCallback() {
    super.connectedCallback();
    this._tick();
    this._timer = setInterval(() => this._tick(), 15e3);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._timer) clearInterval(this._timer);
  }
  willUpdate(changed) {
    if (changed.has("nextShift")) {
      this._tick();
    }
  }
  _tick() {
    if (!this.nextShift) {
      this._countdown = "";
      return;
    }
    const ms = new Date(this.nextShift.start).getTime() - Date.now();
    this._countdown = formatCountdown(ms);
  }
  /* ── Render ─────────────────────────────────────────────────────── */
  render() {
    if (!this.nextShift) {
      return b`<div class="empty">No upcoming shifts</div>`;
    }
    const shift = this.nextShift;
    return b`
      <div class="label">Next Shift</div>
      <div class="title">${shift.title}</div>
      <div class="start-time">${formatStartTime(shift.start)}</div>
      <div class="countdown">${this._countdown}</div>
    `;
  }
};
CaleeNextShift.styles = i$6`
    :host {
      display: block;
      padding: 10px 12px;
      background: var(--card-background-color, #fff);
      border-radius: 10px;
      box-shadow: var(--ha-card-box-shadow, 0 1px 4px rgba(0, 0, 0, 0.08));
    }

    .empty {
      text-align: center;
      padding: 8px;
      color: var(--secondary-text-color, #757575);
      font-size: 12px;
    }

    .label {
      font-size: 10px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--secondary-text-color, #757575);
      margin: 0 0 4px;
    }

    .title {
      font-size: 14px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
      margin: 0 0 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .start-time {
      font-size: 12px;
      color: var(--secondary-text-color, #757575);
      margin: 0 0 6px;
    }

    .countdown {
      font-size: 16px;
      font-weight: 700;
      color: var(--primary-color, #03a9f4);
      letter-spacing: -0.3px;
    }
  `;
__decorateClass$q([
  n2({ type: Object })
], CaleeNextShift.prototype, "nextShift", 2);
__decorateClass$q([
  r()
], CaleeNextShift.prototype, "_countdown", 2);
CaleeNextShift = __decorateClass$q([
  t$2("calee-next-shift")
], CaleeNextShift);
var __defProp$p = Object.defineProperty;
var __getOwnPropDesc$p = Object.getOwnPropertyDescriptor;
var __decorateClass$p = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$p(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$p(target, key, result);
  return result;
};
const RECURRENCE_OPTIONS = [
  { label: "None", value: "" },
  { label: "Daily", value: "daily" },
  { label: "Weekly", value: "weekly" },
  { label: "Fortnightly", value: "biweekly" },
  { label: "Monthly", value: "monthly" }
];
function toDateTimeLocal(iso) {
  const d2 = new Date(iso);
  const pad = (n3) => String(n3).padStart(2, "0");
  return `${d2.getFullYear()}-${pad(d2.getMonth() + 1)}-${pad(d2.getDate())}T${pad(d2.getHours())}:${pad(d2.getMinutes())}`;
}
let CaleeEventDialog = class extends i$3 {
  constructor() {
    super(...arguments);
    this.event = null;
    this.calendars = [];
    this.open = false;
    this.defaults = {};
    this.notifyServices = [];
    this.notificationDraft = null;
    this._title = "";
    this._calendarId = "";
    this._start = "";
    this._end = "";
    this._note = "";
    this._recurrenceRule = "";
    this._templateId = null;
    this._notificationMode = "global";
    this._notificationRuleId = null;
    this._notificationReminderMinutes = 60;
    this._notificationService = "";
    this._notificationIncludeActions = true;
  }
  /* ── Lifecycle ──────────────────────────────────────────────────── */
  willUpdate(changed) {
    if (changed.has("open") && this.open) {
      this._populateForm();
    }
  }
  _populateForm() {
    const ev = this.event;
    const notification = this.notificationDraft;
    if (ev) {
      this._title = ev.title;
      this._calendarId = ev.calendar_id;
      this._start = toDateTimeLocal(ev.start);
      this._end = toDateTimeLocal(ev.end);
      this._note = ev.note;
      this._recurrenceRule = ev.recurrence_rule ?? "";
      this._templateId = ev.template_id;
    } else {
      const defs = this.defaults ?? {};
      let startDate;
      if (defs.date) {
        const timePart = defs.time ?? "";
        if (timePart) {
          startDate = /* @__PURE__ */ new Date(`${defs.date}T${timePart}`);
        } else {
          const now = /* @__PURE__ */ new Date();
          now.setMinutes(Math.ceil(now.getMinutes() / 30) * 30, 0, 0);
          startDate = /* @__PURE__ */ new Date(`${defs.date}T${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`);
        }
      } else {
        startDate = /* @__PURE__ */ new Date();
        startDate.setMinutes(Math.ceil(startDate.getMinutes() / 30) * 30, 0, 0);
      }
      const endDate = new Date(startDate.getTime() + 60 * 60 * 1e3);
      this._title = "";
      this._calendarId = defs.calendar_id ?? this.calendars[0]?.id ?? "";
      this._start = toDateTimeLocal(startDate.toISOString());
      this._end = toDateTimeLocal(endDate.toISOString());
      this._note = "";
      this._recurrenceRule = "";
      this._templateId = null;
    }
    this._notificationMode = notification?.mode ?? "global";
    this._notificationRuleId = notification?.ruleId ?? null;
    this._notificationReminderMinutes = notification?.reminderMinutes ?? 60;
    this._notificationService = notification?.notifyService ?? "";
    this._notificationIncludeActions = notification?.includeActions ?? true;
  }
  /* ── Events ─────────────────────────────────────────────────────── */
  _onSave() {
    if (!this._title.trim()) return;
    this.dispatchEvent(
      new CustomEvent("event-save", {
        detail: {
          id: this.event?.id ?? null,
          calendar_id: this._calendarId,
          title: this._title.trim(),
          start: new Date(this._start).toISOString(),
          end: new Date(this._end).toISOString(),
          note: this._note,
          recurrence_rule: this._recurrenceRule || null,
          template_id: this._templateId,
          version: this.event?.version ?? 0,
          notification: {
            mode: this._notificationMode,
            ruleId: this._notificationRuleId,
            reminderMinutes: this._notificationReminderMinutes,
            notifyService: this._notificationService,
            includeActions: this._notificationIncludeActions
          }
        },
        bubbles: true,
        composed: true
      })
    );
    this._close();
  }
  _onDelete() {
    if (!this.event) return;
    this.dispatchEvent(
      new CustomEvent("event-delete", {
        detail: { eventId: this.event.id },
        bubbles: true,
        composed: true
      })
    );
    this._close();
  }
  _close() {
    this.dispatchEvent(
      new CustomEvent("dialog-close", { bubbles: true, composed: true })
    );
  }
  _onBackdropClick(e2) {
    if (e2.target.classList.contains("backdrop")) {
      this._close();
    }
  }
  _onKeydown(e2) {
    if (e2.key === "Escape") this._close();
  }
  /* ── Render ─────────────────────────────────────────────────────── */
  connectedCallback() {
    super.connectedCallback();
    this.addEventListener("keydown", this._onKeydown);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener("keydown", this._onKeydown);
  }
  render() {
    if (!this.open) return A;
    const isEdit = !!this.event;
    return b`
      <div data-motion-backdrop class="backdrop" @click=${this._onBackdropClick}>
        <div data-motion-surface class="dialog" role="dialog" aria-label="${isEdit ? "Edit" : "New"} Event">
          <h2 class="dialog-title">${isEdit ? "Edit Event" : "New Event"}</h2>

          <!-- Title -->
          <div class="field">
            <label for="evt-title">Title</label>
            <input
              id="evt-title"
              type="text"
              placeholder="Event title"
              .value=${this._title}
              @input=${(e2) => this._title = e2.target.value}
            />
          </div>

          <!-- Calendar -->
          <div class="field">
            <label for="evt-cal">Calendar</label>
            <select
              id="evt-cal"
              .value=${this._calendarId}
              @change=${(e2) => this._calendarId = e2.target.value}
            >
              ${this.calendars.map(
      (c2) => b`<option value=${c2.id} ?selected=${c2.id === this._calendarId}>
                    ${c2.name}
                  </option>`
    )}
            </select>
          </div>

          <!-- Start / End -->
          <div class="row">
            <div class="field">
              <label for="evt-start">Start</label>
              <input
                id="evt-start"
                type="datetime-local"
                .value=${this._start}
                @input=${(e2) => this._start = e2.target.value}
              />
            </div>
            <div class="field">
              <label for="evt-end">End</label>
              <input
                id="evt-end"
                type="datetime-local"
                .value=${this._end}
                @input=${(e2) => this._end = e2.target.value}
              />
            </div>
          </div>

          <!-- Note -->
          <div class="field">
            <label for="evt-note">Note</label>
            <textarea
              id="evt-note"
              placeholder="Optional note..."
              .value=${this._note}
              @input=${(e2) => this._note = e2.target.value}
            ></textarea>
          </div>

          <!-- Repeat -->
          <div class="field">
            <label>Repeat</label>
            <div class="recurrence-pills">
              ${RECURRENCE_OPTIONS.map(
      (opt) => b`
                  <button
                    type="button"
                    class="rec-pill"
                    ?active=${this._recurrenceRule === opt.value}
                    @click=${() => this._recurrenceRule = opt.value}
                  >
                    ${opt.label}
                  </button>
                `
    )}
            </div>
          </div>

          <div class="field">
            <label>Notifications</label>
            <div class="section-card">
              <div class="section-title">Event reminder behavior</div>
              <div class="section-hint">
                Choose whether this event should follow your global reminder settings, use its own event rule, or save an event-specific disabled rule.
              </div>
              <div class="mode-pills">
                ${[
      { value: "global", label: "Use global" },
      { value: "event", label: "Notify this event" },
      { value: "disabled", label: "Disable this event" }
    ].map(
      (option) => b`
                    <button
                      type="button"
                      class="mode-pill"
                      ?active=${this._notificationMode === option.value}
                      @click=${() => this._notificationMode = option.value}
                    >
                      ${option.label}
                    </button>
                  `
    )}
              </div>

              ${this._notificationMode === "event" ? b`
                    <div class="row">
                      <div class="field">
                        <label for="evt-reminder-minutes">Reminder minutes</label>
                        <input
                          id="evt-reminder-minutes"
                          type="number"
                          min="0"
                          max="1440"
                          .value=${String(this._notificationReminderMinutes)}
                          @input=${(e2) => {
      const value = Number(e2.target.value);
      this._notificationReminderMinutes = Number.isFinite(value) ? Math.max(0, Math.min(1440, value)) : 60;
    }}
                        />
                      </div>
                      <div class="field">
                        <label for="evt-notify-service">Notify service</label>
                        <select
                          id="evt-notify-service"
                          .value=${this._notificationService}
                          @change=${(e2) => {
      this._notificationService = e2.target.value;
    }}
                        >
                          <option value="">Use default notify routing</option>
                          ${this.notifyServices.map(
      (service) => b`
                              <option value=${service.service}>${service.name}</option>
                            `
    )}
                        </select>
                      </div>
                    </div>

                    <div class="toggle-row">
                      <div>
                        <div class="toggle-label">Rich notification actions</div>
                        <div class="toggle-desc">Show open and snooze actions when the target device supports them.</div>
                      </div>
                      <input
                        class="toggle"
                        type="checkbox"
                        .checked=${this._notificationIncludeActions}
                        @change=${(e2) => {
      this._notificationIncludeActions = e2.target.checked;
    }}
                      />
                    </div>
                  ` : this._notificationMode === "disabled" ? b`
                      <div class="section-hint" style="margin: 0;">
                        This saves an event-specific disabled rule so broader reminder settings will skip this event.
                      </div>
                    ` : b`
                    <div class="section-hint" style="margin: 0;">
                      No event rule will be saved. The event will follow whichever broader notification settings already apply.
                    </div>
                  `}
            </div>
          </div>

          <!-- Actions -->
          <div class="actions">
            ${isEdit ? b`<button class="btn btn-delete" @click=${this._onDelete}>
                  Delete
                </button>` : A}
            <button class="btn btn-cancel" @click=${this._close}>Cancel</button>
            <button class="btn btn-save" @click=${this._onSave}>Save</button>
          </div>
        </div>
      </div>
    `;
  }
};
CaleeEventDialog.styles = [iconMotionStyles, i$6`
    :host {
      display: none;
    }
    :host([open]) {
      display: block;
    }

    /* ── Backdrop ────────────────────────────────────────────────── */

    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 100;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }

    /* ── Dialog card ─────────────────────────────────────────────── */

    .dialog {
      background: var(--card-background-color, #fff);
      border-radius: 16px;
      padding: 24px;
      width: 100%;
      max-width: 440px;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.25);
    }

    .dialog-title {
      font-size: 18px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
      margin: 0 0 20px;
    }

    /* ── Form ────────────────────────────────────────────────────── */

    .field {
      margin-bottom: 16px;
    }

    label {
      display: block;
      font-size: 12px;
      font-weight: 500;
      color: var(--secondary-text-color, #757575);
      margin-bottom: 4px;
    }

    input,
    select,
    textarea {
      width: 100%;
      font-size: 14px;
      padding: 8px 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      outline: none;
      transition: border-color 0.15s;
      box-sizing: border-box;
      font-family: inherit;
    }
    input:focus,
    select:focus,
    textarea:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    textarea {
      min-height: 80px;
      resize: vertical;
    }

    .row {
      display: flex;
      gap: 12px;
    }
    .row .field {
      flex: 1;
    }

    /* ── Buttons ──────────────────────────────────────────────────── */

    .actions {
      display: flex;
      gap: 8px;
      justify-content: flex-end;
      margin-top: 24px;
    }

    .btn {
      font-size: 14px;
      font-weight: 500;
      padding: 8px 20px;
      border-radius: 8px;
      border: none;
      cursor: pointer;
      transition: background 0.15s, opacity 0.15s;
    }
    .btn:hover {
      opacity: 0.9;
    }

    .btn-cancel {
      background: var(--secondary-background-color, #f0f0f0);
      color: var(--primary-text-color, #212121);
    }

    .btn-delete {
      background: var(--error-color, #f44336);
      color: #fff;
      margin-right: auto;
    }

    .btn-save {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }

    /* ── Recurrence pills ────────────────────────────────────── */

    .recurrence-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 8px 0;
    }
    .rec-pill {
      padding: 4px 12px;
      border-radius: 16px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: transparent;
      cursor: pointer;
      font-size: 12px;
      font-family: inherit;
      color: var(--primary-text-color, #212121);
      transition: background 0.15s, border-color 0.15s, color 0.15s;
    }
    .rec-pill[active] {
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 15%, transparent);
      border-color: var(--primary-color, #03a9f4);
      color: var(--primary-color, #03a9f4);
    }

    .section-card {
      margin-top: 8px;
      padding: 14px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 12px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.02));
    }

    .section-title {
      font-size: 12px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
      margin-bottom: 4px;
    }

    .section-hint {
      font-size: 12px;
      color: var(--secondary-text-color, #757575);
      margin-bottom: 10px;
      line-height: 1.4;
    }

    .mode-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 8px 0 12px;
    }

    .mode-pill {
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: var(--card-background-color, #fff);
      cursor: pointer;
      font-size: 12px;
      font-family: inherit;
      color: var(--primary-text-color, #212121);
      transition: background 0.15s, border-color 0.15s, color 0.15s;
    }

    .mode-pill[active] {
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 15%, transparent);
      border-color: var(--primary-color, #03a9f4);
      color: var(--primary-color, #03a9f4);
    }

    .toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-top: 8px;
      padding-top: 8px;
      border-top: 1px solid color-mix(in srgb, var(--divider-color, #e0e0e0) 70%, transparent);
    }

    .toggle-label {
      font-size: 13px;
      color: var(--primary-text-color, #212121);
    }

    .toggle-desc {
      font-size: 12px;
      color: var(--secondary-text-color, #757575);
      margin-top: 2px;
    }

    .toggle {
      width: auto;
      margin: 0;
      accent-color: var(--primary-color, #03a9f4);
    }

    /* ── Calendar color swatch in dropdown ────────────────────── */

    .cal-option {
      padding-left: 8px;
    }

    /* ── Responsive ──────────────────────────────────────────────── */

    @media (max-width: 480px) {
      .row {
        flex-direction: column;
        gap: 0;
      }
      .dialog {
        padding: 20px 16px;
      }
    }
  `];
__decorateClass$p([
  n2({ type: Object })
], CaleeEventDialog.prototype, "event", 2);
__decorateClass$p([
  n2({ type: Array })
], CaleeEventDialog.prototype, "calendars", 2);
__decorateClass$p([
  n2({ type: Boolean, reflect: true })
], CaleeEventDialog.prototype, "open", 2);
__decorateClass$p([
  n2({ type: Object })
], CaleeEventDialog.prototype, "defaults", 2);
__decorateClass$p([
  n2({ type: Array })
], CaleeEventDialog.prototype, "notifyServices", 2);
__decorateClass$p([
  n2({ type: Object })
], CaleeEventDialog.prototype, "notificationDraft", 2);
__decorateClass$p([
  r()
], CaleeEventDialog.prototype, "_title", 2);
__decorateClass$p([
  r()
], CaleeEventDialog.prototype, "_calendarId", 2);
__decorateClass$p([
  r()
], CaleeEventDialog.prototype, "_start", 2);
__decorateClass$p([
  r()
], CaleeEventDialog.prototype, "_end", 2);
__decorateClass$p([
  r()
], CaleeEventDialog.prototype, "_note", 2);
__decorateClass$p([
  r()
], CaleeEventDialog.prototype, "_recurrenceRule", 2);
__decorateClass$p([
  r()
], CaleeEventDialog.prototype, "_templateId", 2);
__decorateClass$p([
  r()
], CaleeEventDialog.prototype, "_notificationMode", 2);
__decorateClass$p([
  r()
], CaleeEventDialog.prototype, "_notificationRuleId", 2);
__decorateClass$p([
  r()
], CaleeEventDialog.prototype, "_notificationReminderMinutes", 2);
__decorateClass$p([
  r()
], CaleeEventDialog.prototype, "_notificationService", 2);
__decorateClass$p([
  r()
], CaleeEventDialog.prototype, "_notificationIncludeActions", 2);
CaleeEventDialog = __decorateClass$p([
  t$2("calee-event-dialog")
], CaleeEventDialog);
var __defProp$o = Object.defineProperty;
var __getOwnPropDesc$o = Object.getOwnPropertyDescriptor;
var __decorateClass$o = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$o(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$o(target, key, result);
  return result;
};
function formatShiftTime(t2) {
  const [h2, m2] = t2.split(":").map(Number);
  const suffix = h2 >= 12 ? "pm" : "am";
  const h12 = h2 % 12 || 12;
  return m2 === 0 ? `${h12}${suffix}` : `${h12}:${String(m2).padStart(2, "0")}${suffix}`;
}
function formatTimeRange(start, end) {
  return `${formatShiftTime(start)} - ${formatShiftTime(end)}`;
}
function isOvernight(start, end) {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  const startMin = sh * 60 + sm;
  const endMin = eh * 60 + em;
  return endMin < startMin;
}
function formatDateSubtitle(dateStr) {
  if (!dateStr) return "Select a template to create a shift";
  const d2 = /* @__PURE__ */ new Date(dateStr + "T00:00");
  return `Adding to ${d2.toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "short"
  })}`;
}
let CaleeTemplatePicker = class extends i$3 {
  constructor() {
    super(...arguments);
    this.templates = [];
    this.selectedDate = "";
    this.selectedTime = "";
    this.open = false;
    this._step = "choose";
    this._datePill = "today";
    this._onKeydown = (e2) => {
      if (e2.key === "Escape") this._close();
    };
  }
  /* ── Lifecycle ──────────────────────────────────────────────────── */
  willUpdate(changed) {
    if (changed.has("open") && this.open) {
      this._step = "choose";
      const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      const tom = /* @__PURE__ */ new Date();
      tom.setDate(tom.getDate() + 1);
      const tomorrowStr = tom.toISOString().slice(0, 10);
      if (this.selectedDate === today) {
        this._datePill = "today";
      } else if (this.selectedDate === tomorrowStr) {
        this._datePill = "tomorrow";
      } else {
        this._datePill = "custom";
      }
    }
  }
  /* ── Events ─────────────────────────────────────────────────────── */
  _select(template) {
    this.dispatchEvent(
      new CustomEvent("template-select", {
        detail: { templateId: template.id, date: this.selectedDate },
        bubbles: true,
        composed: true
      })
    );
    this._close();
  }
  _customEvent() {
    this.dispatchEvent(
      new CustomEvent("custom-event", {
        detail: {
          date: this.selectedDate,
          time: this.selectedTime || void 0
        },
        bubbles: true,
        composed: true
      })
    );
  }
  _quickAddTask() {
    this.dispatchEvent(
      new CustomEvent("quick-add-task", {
        detail: { date: this.selectedDate },
        bubbles: true,
        composed: true
      })
    );
    this._close();
  }
  _quickAddShopping() {
    this.dispatchEvent(
      new CustomEvent("quick-add-shopping", {
        detail: { date: this.selectedDate },
        bubbles: true,
        composed: true
      })
    );
    this._close();
  }
  _manageTemplates() {
    this.dispatchEvent(
      new CustomEvent("manage-templates", {
        bubbles: true,
        composed: true
      })
    );
  }
  _close() {
    this._step = "choose";
    this.dispatchEvent(
      new CustomEvent("dialog-close", { bubbles: true, composed: true })
    );
  }
  _onBackdropClick(e2) {
    if (e2.target.classList.contains("backdrop")) {
      this._close();
    }
  }
  connectedCallback() {
    super.connectedCallback();
    this.addEventListener("keydown", this._onKeydown);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener("keydown", this._onKeydown);
  }
  /* ── Render ─────────────────────────────────────────────────────── */
  render() {
    if (!this.open) return A;
    return b`
      <div data-motion-backdrop class="backdrop" @click=${this._onBackdropClick}>
        <div data-motion-surface class="sheet" role="dialog" aria-label="Pick a shift template">
          <div class="sheet-handle"></div>
          ${this._step === "choose" ? this._renderChooseStep() : this._renderShiftsStep()}
        </div>
      </div>
    `;
  }
  _onPillClick(pill) {
    this._datePill = pill;
    const today = /* @__PURE__ */ new Date();
    if (pill === "today") {
      this.selectedDate = today.toISOString().slice(0, 10);
    } else if (pill === "tomorrow") {
      const tom = new Date(today);
      tom.setDate(tom.getDate() + 1);
      this.selectedDate = tom.toISOString().slice(0, 10);
    }
  }
  _onCustomDateChange(e2) {
    const val = e2.target.value;
    if (val) {
      this.selectedDate = val;
    }
  }
  _renderChooseStep() {
    return b`
      <h3 class="sheet-title">${formatDateSubtitle(this.selectedDate)}</h3>

      <div class="date-pills">
        <button
          class="date-pill"
          ?active=${this._datePill === "today"}
          @click=${() => this._onPillClick("today")}
        >Today</button>
        <button
          class="date-pill"
          ?active=${this._datePill === "tomorrow"}
          @click=${() => this._onPillClick("tomorrow")}
        >Tomorrow</button>
        <button
          class="date-pill"
          ?active=${this._datePill === "custom"}
          @click=${() => this._onPillClick("custom")}
        >Custom <span data-motion-icon="turn" aria-hidden="true">&#x25BE;</span></button>
      </div>

      ${this._datePill === "custom" ? b`
        <div class="custom-date-input">
          <input
            type="date"
            .value=${this.selectedDate}
            @change=${this._onCustomDateChange}
          />
        </div>
      ` : A}

      <p class="sheet-subtitle">What would you like to add?</p>

      <div class="choose-grid">
        <div class="choose-card" @click=${this._goToShifts}>
          <span data-motion-icon class="choose-emoji">\u{1F3E5}</span>
          <span class="choose-label">Shift</span>
        </div>
        <div class="choose-card" @click=${this._customEvent}>
          <span data-motion-icon class="choose-emoji">\u{1F4C5}</span>
          <span class="choose-label">Event</span>
        </div>
        <div class="choose-card" @click=${this._quickAddTask}>
          <span data-motion-icon class="choose-emoji">\u{2705}</span>
          <span class="choose-label">Task</span>
        </div>
        <div class="choose-card" @click=${this._quickAddShopping}>
          <span data-motion-icon class="choose-emoji">\u{1F6D2}</span>
          <span class="choose-label">Shop</span>
        </div>
      </div>

      <button class="cancel-btn" @click=${this._close}>Cancel</button>
    `;
  }
  _goToShifts() {
    this._step = "shifts";
  }
  _goBack() {
    this._step = "choose";
  }
  _renderShiftsStep() {
    return b`
      <div class="back-row">
        <button class="back-btn" @click=${this._goBack} aria-label="Back"><span data-motion-icon="back">&lsaquo;</span></button>
        <h3 class="sheet-title" style="margin:0">Shift Templates</h3>
      </div>
      <p class="sheet-subtitle">${formatDateSubtitle(this.selectedDate)}</p>

      <div class="grid">
        ${this.templates.length === 0 ? b`
              <div class="empty">
                No templates configured
                <div class="empty-sub">Add templates to quickly create shifts</div>
              </div>
            ` : this.templates.map((t2) => this._renderCard(t2))}
      </div>

      <hr class="divider" />

      <button class="manage-btn" @click=${this._manageTemplates}>
        Manage templates
      </button>

      <button class="cancel-btn" @click=${this._close}>Cancel</button>
    `;
  }
  _renderCard(t2) {
    const overnight = isOvernight(t2.start_time, t2.end_time);
    return b`
      <div class="card" @click=${() => this._select(t2)}>
        <!-- Desktop layout -->
        <div class="card-header">
          ${t2.emoji ? b`<span data-motion-icon class="card-emoji">${t2.emoji}</span>` : A}
          <span class="card-name">${t2.name}</span>
          <span class="card-dot" style="background:${t2.color}"></span>
        </div>
        <div class="card-time">
          ${formatTimeRange(t2.start_time, t2.end_time)}
          ${overnight ? b`<span class="overnight-badge">Overnight</span>` : A}
        </div>

        <!-- Mobile layout -->
        <div class="card-mobile-icon" style="background:${t2.color}">
          ${t2.emoji ? b`<span data-motion-icon class="card-mobile-emoji">${t2.emoji}</span>` : b`<span class="inner-dot"></span>`}
        </div>
        <div class="card-mobile-body">
          <span class="card-mobile-name">${t2.name}</span>
          <div class="card-time">
            ${formatTimeRange(t2.start_time, t2.end_time)}
            ${overnight ? b`<span class="overnight-badge">Overnight</span>` : A}
          </div>
        </div>
      </div>
    `;
  }
};
CaleeTemplatePicker.styles = [iconMotionStyles, i$6`
    :host {
      display: none;
    }
    :host([open]) {
      display: block;
    }

    /* ── Backdrop ────────────────────────────────────────────────── */

    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 100;
      display: flex;
      align-items: flex-end;
      justify-content: center;
    }

    /* ── Sheet — bottom-sheet on mobile, centered card on desktop ── */

    .sheet {
      background: var(--card-background-color, #fff);
      border-radius: 16px 16px 0 0;
      padding: 24px;
      width: 100%;
      max-width: 480px;
      max-height: 75vh;
      overflow-y: auto;
      box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.15);
    }

    /* Handle indicator at top of sheet */
    .sheet-handle {
      width: 36px;
      height: 4px;
      background: var(--divider-color, #e0e0e0);
      border-radius: 2px;
      margin: 0 auto 16px;
    }

    .sheet-title {
      font-size: 18px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
      margin: 0 0 4px;
    }

    .sheet-subtitle {
      font-size: 13px;
      color: var(--secondary-text-color, #757575);
      margin: 0 0 20px;
    }

    /* ── Date pills in choose step ──────────────────────────── */

    .date-pills {
      display: flex;
      gap: 8px;
      margin: 8px 0 16px;
    }

    .date-pill {
      padding: 6px 16px;
      border-radius: 20px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: transparent;
      cursor: pointer;
      font-size: 13px;
      font-family: inherit;
      color: var(--primary-text-color, #212121);
      transition: background 0.15s, border-color 0.15s, color 0.15s;
    }

    .date-pill:hover {
      border-color: var(--primary-color, #03a9f4);
    }

    .date-pill[active] {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      border-color: var(--primary-color, #03a9f4);
    }

    .custom-date-input {
      margin-top: -8px;
      margin-bottom: 8px;
    }

    .custom-date-input input {
      font-size: 13px;
      padding: 6px 10px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      outline: none;
      font-family: inherit;
      transition: border-color 0.15s;
    }

    .custom-date-input input:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    /* ── Desktop grid ────────────────────────────────────────────── */

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 12px;
    }

    /* ── Template card ───────────────────────────────────────────── */

    .card {
      position: relative;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 12px;
      padding: 16px;
      cursor: pointer;
      transition: box-shadow 0.15s, border-color 0.15s, transform 0.1s;
      background: var(--card-background-color, #fff);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .card:hover {
      border-color: var(--primary-color, #03a9f4);
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
    }
    .card:active {
      transform: scale(0.98);
    }

    .card-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
    }

    .card-name {
      font-size: 15px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
      line-height: 1.3;
    }

    .card-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      flex-shrink: 0;
      margin-top: 3px;
    }

    .card-time {
      font-size: 13px;
      color: var(--secondary-text-color, #757575);
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .overnight-badge {
      display: inline-block;
      font-size: 10px;
      font-weight: 600;
      background: #fff3e0;
      color: #e65100;
      padding: 2px 7px;
      border-radius: 4px;
      letter-spacing: 0.2px;
    }

    /* ── Divider ─────────────────────────────────────────────────── */

    .divider {
      border: none;
      border-top: 1px solid var(--divider-color, #e0e0e0);
      margin: 20px 0 16px;
    }

    /* ── Custom event link ───────────────────────────────────────── */

    .custom-event-btn {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      padding: 12px 4px;
      background: none;
      border: none;
      cursor: pointer;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-color, #03a9f4);
      font-family: inherit;
      transition: background 0.15s;
    }
    .custom-event-btn:hover {
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 8%, transparent);
    }

    .custom-event-btn .plus-icon {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 12%, transparent);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      font-weight: 400;
      flex-shrink: 0;
    }

    /* ── Manage templates link ───────────────────────────────────── */

    .manage-btn {
      display: block;
      width: 100%;
      padding: 10px 4px;
      background: none;
      border: none;
      cursor: pointer;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 500;
      color: var(--secondary-text-color, #757575);
      font-family: inherit;
      text-align: left;
      transition: background 0.15s, color 0.15s;
    }
    .manage-btn:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      color: var(--primary-text-color, #212121);
    }

    /* ── Cancel button ───────────────────────────────────────────── */

    .cancel-btn {
      display: block;
      width: 100%;
      padding: 12px;
      margin-top: 8px;
      background: none;
      border: none;
      cursor: pointer;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      color: var(--secondary-text-color, #757575);
      font-family: inherit;
      text-align: center;
      transition: background 0.15s;
    }
    .cancel-btn:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
    }

    /* ── Empty state ─────────────────────────────────────────────── */

    .empty {
      text-align: center;
      padding: 32px 16px;
      color: var(--secondary-text-color, #757575);
      font-size: 14px;
    }

    .empty-sub {
      font-size: 12px;
      margin-top: 6px;
      color: var(--disabled-text-color, #aaa);
    }

    /* ── Choose step (Shift / Event / Task / Shop) ───────────── */

    .choose-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .choose-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 22px 16px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 14px;
      cursor: pointer;
      background: var(--card-background-color, #fff);
      transition: box-shadow 0.15s, border-color 0.15s, transform 0.1s;
    }
    .choose-card:hover {
      border-color: var(--primary-color, #03a9f4);
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
    }
    .choose-card:active {
      transform: scale(0.97);
    }

    .choose-emoji {
      font-size: 32px;
      line-height: 1;
    }

    .choose-label {
      font-size: 15px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
    }

    /* ── Back arrow for shifts step ──────────────────────────── */

    .back-row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }

    .back-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px 6px;
      border-radius: 6px;
      font-size: 18px;
      line-height: 1;
      color: var(--secondary-text-color, #757575);
      transition: background 0.15s, color 0.15s;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .back-btn:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      color: var(--primary-text-color, #212121);
    }

    /* ── Card emoji ──────────────────────────────────────────── */

    .card-emoji {
      font-size: 22px;
      line-height: 1;
      flex-shrink: 0;
    }

    .card-mobile-emoji {
      font-size: 20px;
      line-height: 1;
    }

    /* ── Mobile list layout ──────────────────────────────────────── */

    @media (max-width: 600px) {
      .sheet {
        max-width: 100%;
        border-radius: 16px 16px 0 0;
        padding: 16px 20px 20px;
        max-height: 80vh;
      }

      .grid {
        display: flex;
        flex-direction: column;
        gap: 0;
      }

      .card {
        flex-direction: row;
        align-items: center;
        border: none;
        border-radius: 0;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
        padding: 14px 4px;
        gap: 12px;
      }
      .card:last-child {
        border-bottom: none;
      }
      .card:hover {
        box-shadow: none;
        border-color: var(--divider-color, #e0e0e0);
        background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
      }
      .card:last-child:hover {
        border-bottom: none;
      }

      .card-mobile-icon {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .card-mobile-icon .inner-dot {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: #fff;
      }

      .card-header {
        display: none;
      }

      .card-mobile-body {
        display: flex;
        flex-direction: column;
        gap: 2px;
        flex: 1;
        min-width: 0;
      }

      .card-mobile-name {
        font-size: 15px;
        font-weight: 500;
        color: var(--primary-text-color, #212121);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .card-time {
        font-size: 12px;
      }
    }

    /* ── Desktop: hide mobile elements ───────────────────────────── */

    @media (min-width: 601px) {
      .sheet-handle {
        display: none;
      }

      .sheet {
        border-radius: 16px;
        align-self: center;
        margin-bottom: 0;
      }

      .backdrop {
        align-items: center;
      }

      .card-mobile-icon,
      .card-mobile-body {
        display: none;
      }
    }
  `];
__decorateClass$o([
  n2({ type: Array })
], CaleeTemplatePicker.prototype, "templates", 2);
__decorateClass$o([
  n2({ type: String })
], CaleeTemplatePicker.prototype, "selectedDate", 2);
__decorateClass$o([
  n2({ type: String })
], CaleeTemplatePicker.prototype, "selectedTime", 2);
__decorateClass$o([
  n2({ type: Boolean, reflect: true })
], CaleeTemplatePicker.prototype, "open", 2);
__decorateClass$o([
  r()
], CaleeTemplatePicker.prototype, "_step", 2);
__decorateClass$o([
  r()
], CaleeTemplatePicker.prototype, "_datePill", 2);
CaleeTemplatePicker = __decorateClass$o([
  t$2("calee-template-picker")
], CaleeTemplatePicker);
var __defProp$n = Object.defineProperty;
var __getOwnPropDesc$n = Object.getOwnPropertyDescriptor;
var __decorateClass$n = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$n(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$n(target, key, result);
  return result;
};
const PRESET_COLORS = [
  "#e57373",
  "#f06292",
  "#ce93d8",
  "#9575cd",
  "#7986cb",
  "#64b5f6",
  "#4fc3f7",
  "#4dd0e1",
  "#4db6ac",
  "#81c784",
  "#aed581",
  "#dce775",
  "#fff176",
  "#ffd54f",
  "#ffb74d",
  "#ff8a65",
  "#a1887f",
  "#90a4ae",
  "#1565c0",
  "#ff9800"
];
let CaleeTemplateManager = class extends i$3 {
  constructor() {
    super(...arguments);
    this.templates = [];
    this.calendars = [];
    this.open = false;
    this._editingTemplate = null;
    this._isNew = false;
    this._confirmDeleteId = null;
    this._saving = false;
    this._onKeydown = (e2) => {
      if (e2.key === "Escape") {
        if (this._editingTemplate) {
          this._editingTemplate = null;
          this._isNew = false;
        } else {
          this._close();
        }
      }
    };
  }
  /* ── Actions ────────────────────────────────────────────────────── */
  _close() {
    this._editingTemplate = null;
    this._isNew = false;
    this._confirmDeleteId = null;
    this.dispatchEvent(
      new CustomEvent("dialog-close", { bubbles: true, composed: true })
    );
  }
  _onBackdropClick(e2) {
    if (e2.target.classList.contains("backdrop")) {
      this._close();
    }
  }
  connectedCallback() {
    super.connectedCallback();
    this.addEventListener("keydown", this._onKeydown);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener("keydown", this._onKeydown);
  }
  /* ── Edit/Add/Delete ────────────────────────────────────────────── */
  _startAdd() {
    const defaultCal = this.calendars.length > 0 ? this.calendars[0].id : "";
    this._editingTemplate = {
      name: "",
      calendar_id: defaultCal,
      start_time: "09:00",
      end_time: "17:00",
      color: PRESET_COLORS[0],
      emoji: ""
    };
    this._isNew = true;
    this._confirmDeleteId = null;
  }
  _startEdit(template) {
    this._editingTemplate = { ...template };
    this._isNew = false;
    this._confirmDeleteId = null;
  }
  _cancelEdit() {
    this._editingTemplate = null;
    this._isNew = false;
  }
  _confirmDelete(id) {
    this._confirmDeleteId = id;
  }
  _cancelDelete() {
    this._confirmDeleteId = null;
  }
  async _doDelete(id) {
    if (!this.hass) return;
    try {
      await this.hass.callWS({
        type: "calee/delete_template",
        template_id: id
      });
      this.dispatchEvent(
        new CustomEvent("template-deleted", {
          detail: { templateId: id },
          bubbles: true,
          composed: true
        })
      );
    } catch (err) {
      console.error("Failed to delete template:", err);
    }
    this._confirmDeleteId = null;
  }
  async _saveTemplate() {
    if (!this.hass || !this._editingTemplate) return;
    const tpl = this._editingTemplate;
    if (!tpl.name || !tpl.start_time || !tpl.end_time) return;
    this._saving = true;
    try {
      if (this._isNew) {
        const created = await this.hass.callWS({
          type: "calee/create_template",
          name: tpl.name,
          calendar_id: tpl.calendar_id || "",
          start_time: tpl.start_time,
          end_time: tpl.end_time,
          color: tpl.color || PRESET_COLORS[0],
          emoji: tpl.emoji || ""
        });
        this.dispatchEvent(
          new CustomEvent("template-created", {
            detail: { template: created },
            bubbles: true,
            composed: true
          })
        );
      } else if (tpl.id) {
        const updated = await this.hass.callWS({
          type: "calee/update_template",
          template_id: tpl.id,
          name: tpl.name,
          calendar_id: tpl.calendar_id || "",
          start_time: tpl.start_time,
          end_time: tpl.end_time,
          color: tpl.color || PRESET_COLORS[0],
          emoji: tpl.emoji || ""
        });
        this.dispatchEvent(
          new CustomEvent("template-created", {
            detail: { template: updated },
            bubbles: true,
            composed: true
          })
        );
      }
    } catch (err) {
      console.error("Failed to save template:", err);
    }
    this._saving = false;
    this._editingTemplate = null;
    this._isNew = false;
  }
  _updateField(field, value) {
    if (!this._editingTemplate) return;
    this._editingTemplate = { ...this._editingTemplate, [field]: value };
  }
  /* ── Render ─────────────────────────────────────────────────────── */
  render() {
    if (!this.open) return A;
    return b`
      <div data-motion-backdrop class="backdrop" @click=${this._onBackdropClick}>
        <div data-motion-surface class="dialog" @click=${(e2) => e2.stopPropagation()}>
          <h3 class="dialog-title">Manage Templates</h3>
          <p class="dialog-subtitle">Add, edit, or remove shift templates</p>

          ${this.templates.length === 0 && !this._editingTemplate ? b`<div class="empty">No templates yet</div>` : b`
                <div class="template-list">
                  ${this.templates.map((t2) => this._renderTemplateRow(t2))}
                </div>
              `}

          ${!this._editingTemplate ? b`
                <button class="add-btn" @click=${this._startAdd}>
                  + Add template
                </button>
              ` : A}

          ${this._editingTemplate ? this._renderEditForm() : A}

          <button class="close-btn" @click=${this._close}>Close</button>
        </div>
      </div>
    `;
  }
  _renderTemplateRow(t2) {
    const overnight = isOvernight(t2.start_time, t2.end_time);
    const isDeleting = this._confirmDeleteId === t2.id;
    return b`
      <div>
        <div class="template-row">
          <span class="tpl-color-dot" style="background:${t2.color}"></span>
          <div class="tpl-info">
            <div class="tpl-name">${t2.emoji ? b`<span data-motion-icon aria-hidden="true">${t2.emoji}</span> ` : A}${t2.name}</div>
            <div class="tpl-time">
              ${formatTimeRange(t2.start_time, t2.end_time)}
              ${overnight ? b`<span class="overnight-badge">Overnight</span>` : A}
            </div>
          </div>
          <div class="tpl-actions">
            <button
              class="icon-btn"
              title="Edit template"
              @click=${() => this._startEdit(t2)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
            </button>
            <button
              class="icon-btn danger"
              title="Delete template"
              @click=${() => this._confirmDelete(t2.id)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"></path>
              </svg>
            </button>
          </div>
        </div>
        ${isDeleting ? b`
              <div class="confirm-delete">
                <span>Delete "${t2.name}"?</span>
                <button class="confirm-delete-btn confirm-no" @click=${this._cancelDelete}>Cancel</button>
                <button class="confirm-delete-btn confirm-yes" @click=${() => this._doDelete(t2.id)}>Delete</button>
              </div>
            ` : A}
      </div>
    `;
  }
  _renderEditForm() {
    const tpl = this._editingTemplate;
    return b`
      <div class="edit-form">
        <h4 class="edit-form-title">${this._isNew ? "New Template" : "Edit Template"}</h4>

        <div class="form-field">
          <span class="form-label">Name</span>
          <input
            class="form-input"
            type="text"
            .value=${tpl.name ?? ""}
            @input=${(e2) => this._updateField("name", e2.target.value)}
            placeholder="e.g. Early Shift"
            autofocus
          />
        </div>

        <div class="form-field">
          <span class="form-label">Emoji</span>
          <input
            class="form-input"
            type="text"
            .value=${tpl.emoji ?? ""}
            @input=${(e2) => this._updateField("emoji", e2.target.value)}
            placeholder="e.g. \u2600\ufe0f"
            style="max-width: 80px;"
          />
        </div>

        <div class="form-field">
          <span class="form-label">Calendar</span>
          <select
            class="form-input"
            .value=${tpl.calendar_id ?? ""}
            @change=${(e2) => this._updateField("calendar_id", e2.target.value)}
          >
            ${this.calendars.map(
      (c2) => b`
                <option value=${c2.id} ?selected=${c2.id === tpl.calendar_id}>
                  ${c2.name}
                </option>
              `
    )}
          </select>
        </div>

        <div class="form-row">
          <div class="form-field">
            <span class="form-label">Start time</span>
            <input
              class="form-input"
              type="time"
              .value=${tpl.start_time ?? "09:00"}
              @input=${(e2) => this._updateField("start_time", e2.target.value)}
            />
          </div>
          <div class="form-field">
            <span class="form-label">End time</span>
            <input
              class="form-input"
              type="time"
              .value=${tpl.end_time ?? "17:00"}
              @input=${(e2) => this._updateField("end_time", e2.target.value)}
            />
          </div>
        </div>

        <div class="form-field">
          <span class="form-label">Color</span>
          <div class="color-grid">
            ${PRESET_COLORS.map(
      (c2) => b`
                <button
                  class="color-swatch ${c2 === tpl.color ? "selected" : ""}"
                  @click=${() => this._updateField("color", c2)}
                  title=${c2}
                >
                  <div class="color-inner" style="background:${c2}"></div>
                </button>
              `
    )}
          </div>
        </div>

        <div class="form-actions">
          <button class="btn btn-secondary" @click=${this._cancelEdit}>Cancel</button>
          <button
            class="btn btn-primary"
            ?disabled=${this._saving || !tpl.name}
            @click=${this._saveTemplate}
          >
            ${this._saving ? "Saving..." : this._isNew ? "Add" : "Save"}
          </button>
        </div>
      </div>
    `;
  }
};
CaleeTemplateManager.styles = [iconMotionStyles, i$6`
    :host {
      display: none;
    }
    :host([open]) {
      display: block;
    }

    /* ── Backdrop ────────────────────────────────────────────────── */

    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 101;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }

    /* ── Dialog card ─────────────────────────────────────────────── */

    .dialog {
      background: var(--card-background-color, #fff);
      border-radius: 16px;
      padding: 24px;
      width: 100%;
      max-width: 520px;
      max-height: 80vh;
      overflow-y: auto;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
    }

    .dialog-title {
      font-size: 18px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
      margin: 0 0 4px;
    }

    .dialog-subtitle {
      font-size: 13px;
      color: var(--secondary-text-color, #757575);
      margin: 0 0 20px;
    }

    /* ── Template list ───────────────────────────────────────────── */

    .template-list {
      display: flex;
      flex-direction: column;
      gap: 0;
    }

    .template-row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 8px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      transition: background 0.15s;
    }
    .template-row:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
    }
    .template-row:last-child {
      border-bottom: none;
    }

    .tpl-color-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .tpl-info {
      flex: 1;
      min-width: 0;
    }

    .tpl-name {
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-text-color, #212121);
    }

    .tpl-time {
      font-size: 12px;
      color: var(--secondary-text-color, #757575);
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .overnight-badge {
      display: inline-block;
      font-size: 9px;
      font-weight: 600;
      background: #fff3e0;
      color: #e65100;
      padding: 1px 5px;
      border-radius: 3px;
    }

    .tpl-actions {
      display: flex;
      gap: 4px;
      flex-shrink: 0;
    }

    .icon-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 6px;
      border-radius: 6px;
      color: var(--secondary-text-color, #757575);
      font-size: 14px;
      line-height: 1;
      transition: background 0.15s, color 0.15s;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
    }
    .icon-btn:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.06));
      color: var(--primary-text-color, #212121);
    }
    .icon-btn.danger:hover {
      background: color-mix(in srgb, var(--error-color, #f44336) 10%, transparent);
      color: var(--error-color, #f44336);
    }

    /* ── Delete confirmation ──────────────────────────────────────── */

    .confirm-delete {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 12px;
      background: color-mix(in srgb, var(--error-color, #f44336) 6%, transparent);
      border-radius: 8px;
      margin-top: 4px;
    }

    .confirm-delete span {
      font-size: 13px;
      color: var(--primary-text-color, #212121);
      flex: 1;
    }

    .confirm-delete-btn {
      padding: 5px 12px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 13px;
      font-weight: 500;
      font-family: inherit;
      transition: opacity 0.15s;
    }
    .confirm-yes {
      background: var(--error-color, #f44336);
      color: #fff;
    }
    .confirm-yes:hover {
      opacity: 0.9;
    }
    .confirm-no {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.06));
      color: var(--primary-text-color, #212121);
    }

    /* ── Add button ──────────────────────────────────────────────── */

    .add-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      padding: 12px 8px;
      margin-top: 4px;
      background: none;
      border: none;
      border-top: 1px solid var(--divider-color, #e0e0e0);
      cursor: pointer;
      border-radius: 0 0 8px 8px;
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-color, #03a9f4);
      font-family: inherit;
      transition: background 0.15s;
    }
    .add-btn:hover {
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 8%, transparent);
    }

    /* ── Edit form ───────────────────────────────────────────────── */

    .edit-form {
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 12px;
      padding: 20px;
      margin-top: 16px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.02));
    }

    .edit-form-title {
      font-size: 15px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
      margin: 0 0 16px;
    }

    .form-field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-bottom: 14px;
    }

    .form-field:last-of-type {
      margin-bottom: 0;
    }

    .form-label {
      font-size: 12px;
      font-weight: 500;
      color: var(--secondary-text-color, #757575);
      letter-spacing: 0.2px;
    }

    .form-input {
      padding: 10px 12px;
      border: 2px solid transparent;
      border-radius: 8px;
      font-size: 14px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      font-family: inherit;
      transition: border-color 0.15s;
      outline: none;
    }
    .form-input:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    .form-row {
      display: flex;
      gap: 12px;
    }

    .form-row .form-field {
      flex: 1;
    }

    /* ── Color picker ────────────────────────────────────────────── */

    .color-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .color-swatch {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      cursor: pointer;
      border: 2px solid transparent;
      transition: border-color 0.15s, transform 0.1s;
      padding: 0;
      background: none;
    }
    .color-swatch:hover {
      transform: scale(1.15);
    }
    .color-swatch.selected {
      border-color: var(--primary-text-color, #212121);
      transform: scale(1.15);
    }

    .color-inner {
      width: 100%;
      height: 100%;
      border-radius: 50%;
    }

    /* ── Form actions ────────────────────────────────────────────── */

    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 18px;
    }

    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      font-family: inherit;
      transition: opacity 0.15s, background 0.15s;
    }

    .btn-secondary {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.06));
      color: var(--primary-text-color, #212121);
    }
    .btn-secondary:hover {
      background: var(--divider-color, #e0e0e0);
    }

    .btn-primary {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
    }
    .btn-primary:hover {
      opacity: 0.9;
    }
    .btn-primary:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    /* ── Close button ────────────────────────────────────────────── */

    .close-btn {
      display: block;
      width: 100%;
      padding: 12px;
      margin-top: 16px;
      background: none;
      border: none;
      cursor: pointer;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      color: var(--secondary-text-color, #757575);
      font-family: inherit;
      text-align: center;
      transition: background 0.15s;
    }
    .close-btn:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
    }

    /* ── Empty state ─────────────────────────────────────────────── */

    .empty {
      text-align: center;
      padding: 24px 16px;
      color: var(--secondary-text-color, #757575);
      font-size: 14px;
    }

    /* ── Mobile adjustments ──────────────────────────────────────── */

    @media (max-width: 600px) {
      .backdrop {
        align-items: flex-end;
        padding: 0;
      }

      .dialog {
        border-radius: 16px 16px 0 0;
        max-width: 100%;
        max-height: 85vh;
        padding: 20px;
      }

      .form-row {
        flex-direction: column;
        gap: 0;
      }
    }
  `];
__decorateClass$n([
  n2({ type: Array })
], CaleeTemplateManager.prototype, "templates", 2);
__decorateClass$n([
  n2({ type: Array })
], CaleeTemplateManager.prototype, "calendars", 2);
__decorateClass$n([
  n2({ attribute: false })
], CaleeTemplateManager.prototype, "hass", 2);
__decorateClass$n([
  n2({ type: Boolean, reflect: true })
], CaleeTemplateManager.prototype, "open", 2);
__decorateClass$n([
  r()
], CaleeTemplateManager.prototype, "_editingTemplate", 2);
__decorateClass$n([
  r()
], CaleeTemplateManager.prototype, "_isNew", 2);
__decorateClass$n([
  r()
], CaleeTemplateManager.prototype, "_confirmDeleteId", 2);
__decorateClass$n([
  r()
], CaleeTemplateManager.prototype, "_saving", 2);
CaleeTemplateManager = __decorateClass$n([
  t$2("calee-template-manager")
], CaleeTemplateManager);
function presencePeople(states) {
  return Object.entries(states).filter(([id]) => id.startsWith("person.")).map(([id, entity]) => ({
    id,
    name: String(entity.attributes.friendly_name || id.slice("person.".length).replaceAll("_", " ")),
    state: entity.state
  })).sort((a2, b2) => a2.name.localeCompare(b2.name));
}
var __defProp$m = Object.defineProperty;
var __getOwnPropDesc$m = Object.getOwnPropertyDescriptor;
var __decorateClass$m = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$m(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$m(target, key, result);
  return result;
};
let CaleeSettingsDialog = class extends i$3 {
  constructor() {
    super(...arguments);
    this.open = false;
    this._timeFormat = "12h";
    this._weekStartsOn = "monday";
    this._maxEventAgeDays = 365;
    this._currencySymbol = "$";
    this._budgetAmount = null;
    this._customCategories = [];
    this._newCategoryText = "";
    this._strictPrivacy = false;
    this._showPresence = true;
    this._foodCountry = "";
    this._homeCountry = "";
    this._preferSeasonal = true;
    this._hiddenPeople = [];
    this._settingsError = "";
    this._settingsLoaded = false;
    this._notificationsEnabled = true;
    this._morningSummaryEnabled = true;
    this._morningSummaryHour = 7;
    this._notificationTarget = "";
    this._reminderCalendars = [];
    this._notifyServices = [];
    this._calendarOptions = [];
    this._saving = false;
    this._loadingSettings = false;
  }
  willUpdate(changed) {
    if (changed.has("open") && this.open) {
      this._loadCurrent();
    }
  }
  async _loadCurrent() {
    this._newCategoryText = "";
    this._settingsError = "";
    this._settingsLoaded = false;
    try {
      const raw = localStorage.getItem("calee-custom-categories");
      this._customCategories = raw ? JSON.parse(raw) : [];
    } catch {
      this._customCategories = [];
    }
    if (this.hass) {
      this._loadingSettings = true;
      try {
        const [result, services, calendars] = await Promise.all([
          this.hass.callWS({ type: "calee/get_settings" }),
          this.hass.callWS({ type: "calee/notify_services" }).catch(() => []),
          this.hass.callWS({ type: "calee/calendars" }).catch(() => [])
        ]);
        this._timeFormat = result.time_format ?? "12h";
        this._weekStartsOn = result.week_start ?? "monday";
        this._maxEventAgeDays = result.max_event_age_days ?? 365;
        this._currencySymbol = result.currency ?? "$";
        this._budgetAmount = result.budget > 0 ? result.budget : null;
        this._strictPrivacy = result.strict_privacy ?? false;
        this._showPresence = result.show_presence ?? true;
        this._foodCountry = result.food_country ?? "";
        this._homeCountry = result.home_country ?? "";
        this._preferSeasonal = result.prefer_seasonal ?? true;
        this._hiddenPeople = result.hidden_people ?? [];
        this._settingsLoaded = true;
        this._notificationsEnabled = result.notifications_enabled ?? true;
        this._morningSummaryEnabled = result.morning_summary_enabled ?? true;
        this._morningSummaryHour = result.morning_summary_hour ?? 7;
        this._notificationTarget = this._toNotifyServiceValue(result.notification_target ?? "");
        this._reminderCalendars = Array.isArray(result.reminder_calendars) ? result.reminder_calendars : [];
        this._notifyServices = Array.isArray(services) ? services : [];
        this._calendarOptions = Array.isArray(calendars) ? calendars : [];
      } catch {
        this._settingsError = "Could not load settings. Reopen Settings to try again.";
        this._timeFormat = "12h";
        this._weekStartsOn = "monday";
        this._maxEventAgeDays = 365;
        this._currencySymbol = "$";
        this._budgetAmount = null;
        this._strictPrivacy = false;
        this._notificationsEnabled = true;
        this._morningSummaryEnabled = true;
        this._morningSummaryHour = 7;
        this._notificationTarget = "";
        this._reminderCalendars = [];
        this._notifyServices = [];
        this._calendarOptions = [];
      } finally {
        this._loadingSettings = false;
      }
    }
  }
  _toNotifyServiceValue(target) {
    if (!target) return "";
    return target.startsWith("notify.") ? target : `notify.${target}`;
  }
  _toggleReminderCalendar(calendarId) {
    this._reminderCalendars = this._reminderCalendars.includes(calendarId) ? this._reminderCalendars.filter((id) => id !== calendarId) : [...this._reminderCalendars, calendarId];
  }
  _close() {
    this.dispatchEvent(
      new CustomEvent("dialog-close", { bubbles: true, composed: true })
    );
  }
  _addCategory() {
    const name = this._newCategoryText.trim().toLowerCase();
    if (!name || this._customCategories.includes(name)) {
      this._newCategoryText = "";
      return;
    }
    this._customCategories = [...this._customCategories, name];
    this._newCategoryText = "";
  }
  _removeCategory(cat) {
    this._customCategories = this._customCategories.filter((c2) => c2 !== cat);
  }
  _onNewCategoryKeydown(e2) {
    if (e2.key === "Enter") {
      e2.preventDefault();
      this._addCategory();
    }
  }
  async _save() {
    if (this._saving || !this._settingsLoaded) return;
    this._saving = true;
    this._settingsError = "";
    try {
      localStorage.setItem("calee-custom-categories", JSON.stringify(this._customCategories));
    } catch {
    }
    if (this.hass) {
      try {
        await this.hass.callWS({
          type: "calee/update_settings",
          max_event_age_days: this._maxEventAgeDays,
          currency: this._currencySymbol,
          budget: this._budgetAmount ?? 0,
          week_start: this._weekStartsOn,
          time_format: this._timeFormat,
          strict_privacy: this._strictPrivacy,
          show_presence: this._showPresence,
          food_country: this._foodCountry,
          prefer_seasonal: this._preferSeasonal,
          hidden_people: this._hiddenPeople,
          notifications_enabled: this._notificationsEnabled,
          morning_summary_enabled: this._morningSummaryEnabled,
          morning_summary_hour: this._morningSummaryHour,
          notification_target: this._notificationTarget,
          reminder_calendars: this._reminderCalendars
        });
      } catch (err) {
        console.error("[Calee] Failed to save settings:", err);
        this._settingsError = "Could not save settings. Try again.";
        this._saving = false;
        return;
      }
    }
    const settings = {
      timeFormat: this._timeFormat,
      weekStartsOn: this._weekStartsOn,
      maxEventAgeDays: this._maxEventAgeDays,
      currencySymbol: this._currencySymbol,
      budgetAmount: this._budgetAmount,
      notificationsEnabled: this._notificationsEnabled,
      morningSummaryEnabled: this._morningSummaryEnabled,
      morningSummaryHour: this._morningSummaryHour,
      notificationTarget: this._notificationTarget,
      reminderCalendars: this._reminderCalendars,
      customCategories: this._customCategories
    };
    this.dispatchEvent(
      new CustomEvent("settings-changed", {
        detail: settings,
        bubbles: true,
        composed: true
      })
    );
    this._saving = false;
    this._close();
  }
  render() {
    if (!this.open) return A;
    const people = presencePeople(this.hass?.states ?? {});
    const homeCountryName = /^[A-Z]{2}$/.test(this._homeCountry) ? new Intl.DisplayNames(void 0, { type: "region" }).of(this._homeCountry) : void 0;
    const supportedFoodLocale = (this._foodCountry || this._homeCountry) === "AU";
    return b`
      <div data-motion-backdrop class="backdrop" @click=${this._close}>
        <div data-motion-surface class="card" @click=${(e2) => e2.stopPropagation()}>
          <h2>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.32 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"></path>
            </svg>
            Settings
          </h2>

          <!-- Display -->
          <div class="section">
            <div class="section-title">Display</div>

            <div class="setting-row">
              <div>
                <div class="setting-label">Time format</div>
              </div>
              <div class="toggle-group">
                <button
                  class="toggle-opt"
                  ?active=${this._timeFormat === "12h"}
                  @click=${() => {
      this._timeFormat = "12h";
    }}
                >12h</button>
                <button
                  class="toggle-opt"
                  ?active=${this._timeFormat === "24h"}
                  @click=${() => {
      this._timeFormat = "24h";
    }}
                >24h</button>
              </div>
            </div>

            <div class="setting-row">
              <div>
                <div class="setting-label">Week starts on</div>
              </div>
              <div class="toggle-group">
                <button
                  class="toggle-opt"
                  ?active=${this._weekStartsOn === "monday"}
                  @click=${() => {
      this._weekStartsOn = "monday";
    }}
                >Monday</button>
                <button
                  class="toggle-opt"
                  ?active=${this._weekStartsOn === "sunday"}
                  @click=${() => {
      this._weekStartsOn = "sunday";
    }}
                >Sunday</button>
              </div>
            </div>
          </div>

          <section class="section" aria-labelledby="presence-settings-title">
            <div class="section-title" id="presence-settings-title">Who’s home?</div>
            <label class="presence-person">
              <input type="checkbox" .checked=${this._showPresence}
                @change=${(event) => {
      this._showPresence = event.target.checked;
    }} />
              Show the card on Home
            </label>
            ${this._showPresence ? b`
              ${people.length ? people.map(({ id, name }) => b`
                <label class="presence-person">
                  <input type="checkbox" .checked=${!this._hiddenPeople.includes(id)}
                    @change=${(event) => {
      const show = event.target.checked;
      this._hiddenPeople = show ? this._hiddenPeople.filter((hidden) => hidden !== id) : [...this._hiddenPeople, id];
    }} />
                  ${name}
                </label>
              `) : b`<p class="setting-desc">Add people in Home Assistant to choose who appears here.</p>`}
            ` : A}
          </section>

          <section class="section" aria-labelledby="food-settings-title">
            <div class="section-title" id="food-settings-title">Food locale</div>
            <label class="setting-row">
              <span class="setting-label">Country</span>
              <select class="food-select" .value=${this._foodCountry}
                @change=${(event) => {
      this._foodCountry = event.target.value;
    }}>
                <option value="">Use Home Assistant${homeCountryName ? ` (${homeCountryName})` : ""}</option>
                <option value="AU">Australia</option>
              </select>
            </label>
            <label class="presence-person">
              <input type="checkbox" .checked=${this._preferSeasonal} ?disabled=${!supportedFoodLocale}
                @change=${(event) => {
      this._preferSeasonal = event.target.checked;
    }} />
              Prefer seasonal produce
            </label>
            <p class="setting-desc">${supportedFoodLocale ? b`Uses the <a href="https://www.sustainabletable.org.au/journal/seasonal-produce-guide" target="_blank" rel="noopener noreferrer">Australian seasonal produce guide</a>. Local availability may vary.` : "Seasonal suggestions are available for Australia. This household can still browse and plan meals."}</p>
          </section>

          <!-- Data -->
          <div class="section">
            <div class="section-title">Data</div>

            <div class="setting-row">
              <div>
                <div class="setting-label">Event retention</div>
                <div class="setting-desc">Keep events for this many days</div>
              </div>
              <div class="slider-row">
                <input
                  type="range"
                  min="30"
                  max="3650"
                  step="5"
                  .value=${String(this._maxEventAgeDays)}
                  @input=${(e2) => {
      this._maxEventAgeDays = Number(e2.target.value);
    }}
                />
                <span class="slider-value">${this._maxEventAgeDays}d</span>
              </div>
            </div>

          </div>

          <!-- Budget -->
          <div class="section">
            <div class="section-title">Budget</div>

            <div class="setting-row">
              <div>
                <div class="setting-label">Currency symbol</div>
              </div>
              <input
                type="text"
                class="setting-input currency"
                maxlength="4"
                .value=${this._currencySymbol}
                @input=${(e2) => {
      this._currencySymbol = e2.target.value || "$";
    }}
              />
            </div>

            <div class="setting-row">
              <div>
                <div class="setting-label">Budget amount</div>
                <div class="setting-desc">Optional monthly budget</div>
              </div>
              <input
                type="number"
                class="setting-input"
                min="0"
                step="1"
                placeholder="--"
                .value=${this._budgetAmount !== null ? String(this._budgetAmount) : ""}
                @input=${(e2) => {
      const val = e2.target.value;
      this._budgetAmount = val ? Number(val) : null;
    }}
              />
            </div>
          </div>

          <div class="section">
            <div class="section-title">Notifications</div>

            <div class="setting-row">
              <div>
                <div class="setting-label">Default event reminders</div>
                <div class="setting-desc">Notify for all selected reminder calendars unless an event-specific notification rule overrides it.</div>
              </div>
              <div class="toggle-group">
                <button
                  class="toggle-opt"
                  ?active=${!this._notificationsEnabled}
                  @click=${() => {
      this._notificationsEnabled = false;
    }}
                >Off</button>
                <button
                  class="toggle-opt"
                  ?active=${this._notificationsEnabled}
                  @click=${() => {
      this._notificationsEnabled = true;
    }}
                >On</button>
              </div>
            </div>

            <div class="setting-row">
              <div>
                <div class="setting-label">Morning summary</div>
                <div class="setting-desc">Send one morning brief with today's planner context.</div>
              </div>
              <div class="toggle-group">
                <button
                  class="toggle-opt"
                  ?active=${!this._morningSummaryEnabled}
                  @click=${() => {
      this._morningSummaryEnabled = false;
    }}
                >Off</button>
                <button
                  class="toggle-opt"
                  ?active=${this._morningSummaryEnabled}
                  @click=${() => {
      this._morningSummaryEnabled = true;
    }}
                >On</button>
              </div>
            </div>

            <div class="setting-row">
              <div>
                <div class="setting-label">Morning summary hour</div>
                <div class="setting-desc">24-hour time used for the daily summary check.</div>
              </div>
              <input
                type="number"
                class="setting-input short"
                min="0"
                max="23"
                .value=${String(this._morningSummaryHour)}
                @input=${(e2) => {
      const value = Number(e2.target.value);
      this._morningSummaryHour = Number.isFinite(value) ? Math.min(23, Math.max(0, value)) : 7;
    }}
              />
            </div>

            <div class="setting-row">
              <div>
                <div class="setting-label">Notification destination</div>
                <div class="setting-desc">Choose the Home Assistant notify service used for mobile pushes.</div>
              </div>
              <select
                class="setting-select"
                .value=${this._notificationTarget}
                @change=${(e2) => {
      this._notificationTarget = e2.target.value;
    }}
              >
                <option value="">Default notify service</option>
                ${this._notifyServices.map(
      (service) => b`<option value=${service.service}>${service.name}</option>`
    )}
              </select>
            </div>

            <div class="setting-row" style="flex-direction:column;align-items:stretch;">
              <div>
                <div class="setting-label">Reminder calendars</div>
                <div class="setting-desc">Only these calendars will trigger reminders and morning summaries.</div>
              </div>
              <div class="choice-list">
                ${this._calendarOptions.map(
      (calendar) => b`
                    <button
                      class="choice-chip"
                      ?selected=${this._reminderCalendars.includes(calendar.id)}
                      @click=${() => this._toggleReminderCalendar(calendar.id)}
                    >${calendar.name}</button>
                  `
    )}
              </div>
            </div>
          </div>

          <!-- Privacy -->
          <div class="section">
            <div class="section-title">Privacy</div>

            <div class="setting-row">
              <div>
                <div class="setting-label">Strict privacy mode</div>
                <div class="setting-desc">New calendars/lists default to private. Unassigned resources are hidden from users without explicit roles.</div>
              </div>
              <div class="toggle-group">
                <button
                  class="toggle-opt"
                  ?active=${!this._strictPrivacy}
                  @click=${() => {
      this._strictPrivacy = false;
    }}
                >Off</button>
                <button
                  class="toggle-opt"
                  ?active=${this._strictPrivacy}
                  @click=${() => {
      this._strictPrivacy = true;
    }}
                >On</button>
              </div>
            </div>
          </div>

          <!-- Shopping Categories -->
          <div class="section">
            <div class="section-title">Shopping categories</div>

            <div class="setting-row" style="flex-direction:column;align-items:stretch;gap:8px;">
              <div class="setting-desc" style="margin:0;">
                Default: Food, Household, Health, Personal, Other. Add your own below.
              </div>

              ${this._customCategories.length > 0 ? b`
                    <div class="category-list">
                      ${this._customCategories.map(
      (cat) => b`
                          <div class="category-tag">
                            <span class="category-tag-label">${cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                            <button
                              class="category-tag-remove"
                              @click=${() => this._removeCategory(cat)}
                              aria-label="Remove ${cat}"
                            ><span data-motion-icon>&times;</span></button>
                          </div>
                        `
    )}
                    </div>
                  ` : A}

              <div class="category-add-row">
                <input
                  type="text"
                  class="setting-input"
                  style="width:auto;flex:1;text-align:left;"
                  placeholder="New category..."
                  .value=${this._newCategoryText}
                  @input=${(e2) => {
      this._newCategoryText = e2.target.value;
    }}
                  @keydown=${this._onNewCategoryKeydown}
                />
                <button
                  class="btn btn-add-cat"
                  @click=${this._addCategory}
                >Add</button>
              </div>
            </div>
          </div>

          ${this._settingsError ? b`<p class="settings-error" role="alert">${this._settingsError}</p>` : A}
          <div class="actions">
            <button class="btn btn-cancel" @click=${this._close}>Cancel</button>
            <button class="btn btn-save" ?disabled=${this._saving || this._loadingSettings || !this._settingsLoaded} @click=${this._save}>Save</button>
          </div>
        </div>
      </div>
    `;
  }
};
CaleeSettingsDialog.styles = [iconMotionStyles, i$6`
    :host {
      display: none;
    }
    :host([open]) {
      display: block;
    }

    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 100;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }

    .card {
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      border-radius: 16px;
      padding: 24px;
      width: 90%;
      max-width: 460px;
      max-height: 85vh;
      overflow-y: auto;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
    }

    h2 {
      margin: 0 0 20px;
      font-size: 18px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    h2 svg {
      width: 20px;
      height: 20px;
      color: var(--secondary-text-color, #727272);
    }

    .section {
      margin-bottom: 20px;
    }

    .section-title {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: var(--secondary-text-color, #727272);
      margin-bottom: 10px;
    }

    .setting-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 0;
      border-bottom: 1px solid var(--divider-color, #f0f0f0);
    }

    .setting-row:last-child {
      border-bottom: none;
    }

    .setting-label {
      font-size: 14px;
      font-weight: 400;
      color: var(--primary-text-color, #212121);
    }

    .setting-desc {
      font-size: 12px;
      color: var(--secondary-text-color, #999);
      margin-top: 2px;
    }

    .food-select {
      min-width: 0;
      max-width: 65%;
      min-height: 44px;
      padding: 5px 8px;
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      font: inherit;
    }
    .setting-desc a { color: var(--primary-color, #087f6d); }
    .presence-person {
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 44px;
      cursor: pointer;
    }
    .presence-person input {
      margin: 0;
      width: 18px;
      height: 18px;
      accent-color: var(--primary-color, #03a9f4);
    }
    .settings-error { color: var(--error-color, #b42332); }

    /* Toggle switch */
    .toggle-group {
      display: flex;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      border-radius: 8px;
      overflow: hidden;
      flex-shrink: 0;
    }

    .toggle-opt {
      padding: 6px 12px;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      border: none;
      background: none;
      color: var(--secondary-text-color, #727272);
      transition: background 0.15s, color 0.15s;
      font-family: inherit;
    }

    .toggle-opt[active] {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
    }

    /* Number / text inputs */
    .setting-input {
      width: 80px;
      padding: 6px 10px;
      border: 2px solid transparent;
      border-radius: 8px;
      font-size: 14px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      color: var(--primary-text-color, #212121);
      font-family: inherit;
      transition: border-color 0.15s, background 0.15s;
      outline: none;
      text-align: right;
    }

    .setting-input:focus {
      border-color: var(--primary-color, #03a9f4);
      background: var(--card-background-color, #fff);
    }

    .setting-input.short {
      width: 60px;
    }

    .setting-input.currency {
      width: 50px;
      text-align: center;
    }

    .setting-select {
      min-width: 180px;
      padding: 8px 12px;
      border: 2px solid transparent;
      border-radius: 8px;
      font-size: 13px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      color: var(--primary-text-color, #212121);
      font-family: inherit;
      outline: none;
    }

    .choice-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
    }

    .choice-chip {
      padding: 7px 12px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
      color: var(--primary-text-color, #212121);
      cursor: pointer;
      font: inherit;
      font-size: 12px;
      font-weight: 500;
      transition: background 0.15s, border-color 0.15s, color 0.15s;
    }

    .choice-chip[selected] {
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 16%, transparent);
      border-color: color-mix(in srgb, var(--primary-color, #03a9f4) 35%, var(--divider-color, #e0e0e0));
      color: var(--primary-text-color, #212121);
    }

    /* Slider */
    .slider-row {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }

    .slider-row input[type="range"] {
      width: 120px;
      accent-color: var(--primary-color, #03a9f4);
    }

    .slider-value {
      font-size: 13px;
      font-weight: 500;
      color: var(--primary-text-color, #212121);
      min-width: 50px;
      text-align: right;
    }

    /* Category tags */
    .category-list {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .category-tag {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 10px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      border-radius: 16px;
      font-size: 13px;
      color: var(--primary-text-color, #212121);
    }

    .category-tag-label {
      font-weight: 500;
    }

    .category-tag-remove {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--secondary-text-color, #727272);
      font-size: 16px;
      line-height: 1;
      padding: 0 2px;
      border-radius: 50%;
      transition: color 0.15s, background 0.15s;
    }

    .category-tag-remove:hover {
      color: var(--error-color, #f44336);
      background: rgba(244, 67, 54, 0.08);
    }

    .category-add-row {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    .btn-add-cat {
      padding: 6px 14px;
      border: none;
      border-radius: 8px;
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      cursor: pointer;
      font-size: 13px;
      font-weight: 500;
      font-family: inherit;
      transition: opacity 0.15s;
      flex-shrink: 0;
    }

    .btn-add-cat:hover {
      opacity: 0.9;
    }

    /* Actions */
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 20px;
      padding-top: 16px;
      border-top: 1px solid var(--divider-color, #e0e0e0);
    }

    .btn {
      padding: 8px 20px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      font-family: inherit;
      transition: background 0.15s, opacity 0.15s;
    }

    .btn-cancel {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      color: var(--primary-text-color, #212121);
    }

    .btn-cancel:hover {
      background: var(--divider-color, #e0e0e0);
    }

    .btn-save {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
    }

    .btn-save:hover {
      opacity: 0.9;
    }

    .btn-save:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `];
__decorateClass$m([
  n2({ type: Boolean, reflect: true })
], CaleeSettingsDialog.prototype, "open", 2);
__decorateClass$m([
  n2({ attribute: false })
], CaleeSettingsDialog.prototype, "hass", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_timeFormat", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_weekStartsOn", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_maxEventAgeDays", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_currencySymbol", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_budgetAmount", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_customCategories", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_newCategoryText", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_strictPrivacy", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_showPresence", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_foodCountry", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_homeCountry", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_preferSeasonal", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_hiddenPeople", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_settingsError", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_settingsLoaded", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_notificationsEnabled", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_morningSummaryEnabled", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_morningSummaryHour", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_notificationTarget", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_reminderCalendars", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_notifyServices", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_calendarOptions", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_saving", 2);
__decorateClass$m([
  r()
], CaleeSettingsDialog.prototype, "_loadingSettings", 2);
CaleeSettingsDialog = __decorateClass$m([
  t$2("calee-settings-dialog")
], CaleeSettingsDialog);
var __defProp$l = Object.defineProperty;
var __getOwnPropDesc$l = Object.getOwnPropertyDescriptor;
var __decorateClass$l = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$l(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$l(target, key, result);
  return result;
};
function relativeTime$1(isoStr) {
  const now = Date.now();
  const then = new Date(isoStr).getTime();
  const diffMs = now - then;
  if (Number.isNaN(diffMs) || diffMs < 0) return "";
  const minutes = Math.floor(diffMs / 6e4);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "yesterday";
  if (days < 7) return `${days}d ago`;
  const d2 = new Date(isoStr);
  return d2.toLocaleDateString(void 0, { month: "short", day: "numeric" });
}
let CaleeDeletedItems = class extends i$3 {
  constructor() {
    super(...arguments);
    this.open = false;
    this.calendars = [];
    this.lists = [];
    this._items = [];
    this._loading = false;
    this._restoringId = null;
    this._toastMessage = "";
  }
  // ── Lifecycle ────────────────────────────────────────────────────────
  updated(changedProps) {
    if (changedProps.has("open") && this.open) {
      this._loadItems();
    }
  }
  // ── Data ─────────────────────────────────────────────────────────────
  async _loadItems() {
    if (!this.hass) return;
    this._loading = true;
    try {
      const result = await this.hass.callWS({ type: "calee/deleted_items" });
      this._items = result ?? [];
    } catch {
      this._items = [];
    } finally {
      this._loading = false;
    }
  }
  async _restore(item) {
    if (!this.hass || this._restoringId) return;
    this._restoringId = item.id;
    const wsType = item.item_type === "task" ? "calee/restore_task" : "calee/restore_event";
    const idKey = item.item_type === "task" ? "task_id" : "event_id";
    try {
      await this.hass.callWS({ type: wsType, [idKey]: item.id });
      this._items = this._items.filter((i4) => i4.id !== item.id);
      this._showToast("Restored");
    } catch (err) {
      console.error("Failed to restore item:", err);
      this._showToast("Restore failed");
    } finally {
      this._restoringId = null;
    }
  }
  _showToast(msg) {
    this._toastMessage = msg;
    setTimeout(() => {
      this._toastMessage = "";
    }, 2e3);
  }
  _close() {
    this.open = false;
    this.dispatchEvent(new CustomEvent("dialog-close"));
  }
  // ── Helpers ──────────────────────────────────────────────────────────
  _getContainerName(item) {
    if (item.item_type === "task" && item.list_id) {
      const list = this.lists.find((l2) => l2.id === item.list_id);
      return list?.name ?? "";
    }
    if (item.item_type === "event" && item.calendar_id) {
      const cal = this.calendars.find((c2) => c2.id === item.calendar_id);
      return cal?.name ?? "";
    }
    return "";
  }
  render() {
    if (!this.open) return A;
    return b`
      <div data-motion-backdrop class="backdrop" @click=${this._close}>
        <div data-motion-surface class="card" @click=${(e2) => e2.stopPropagation()}>
          <div class="card-header">Recently Deleted</div>
          <div class="card-body">
            ${this._loading ? b`<div class="loading">Loading...</div>` : this._items.length === 0 ? b`<div class="empty">No recently deleted items.</div>` : this._items.map(
      (item) => b`
                      <div class="item">
                        <div class="item-info">
                          <div class="item-title">${item.title}</div>
                          <div class="item-meta">
                            <span>${item.item_type === "task" ? "task" : "shift"}</span>
                            <span>deleted ${relativeTime$1(item.deleted_at)}</span>
                            ${this._getContainerName(item) ? b`<span>${this._getContainerName(item)}</span>` : A}
                          </div>
                        </div>
                        <button
                          class="restore-btn"
                          ?disabled=${this._restoringId === item.id}
                          @click=${() => this._restore(item)}
                        >
                          ${this._restoringId === item.id ? "..." : "Restore"}
                        </button>
                      </div>
                    `
    )}
          </div>
          <div class="card-footer">
            <div class="footer-note">
              Items are permanently removed after 30 days.
            </div>
          </div>
          <div class="card-actions">
            <button class="close-btn" @click=${this._close}>Close</button>
          </div>
        </div>
      </div>
      ${this._toastMessage ? b`<div class="toast">${this._toastMessage}</div>` : A}
    `;
  }
};
CaleeDeletedItems.styles = [iconMotionStyles, i$6`
    :host {
      display: none;
    }

    :host([open]) {
      display: block;
    }

    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 101;
    }

    .card {
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      border-radius: 16px;
      width: 90%;
      max-width: 440px;
      max-height: 80vh;
      display: flex;
      flex-direction: column;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
    }

    .card-header {
      padding: 20px 24px 12px;
      font-size: 18px;
      font-weight: 500;
      flex-shrink: 0;
    }

    .card-body {
      flex: 1;
      overflow-y: auto;
      padding: 0 24px;
      min-height: 0;
    }

    .item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 0;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }

    .item:last-child {
      border-bottom: none;
    }

    .item-info {
      flex: 1;
      min-width: 0;
    }

    .item-title {
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-text-color, #212121);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .item-meta {
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      margin-top: 2px;
    }

    .item-meta span + span::before {
      content: " \00b7 ";
    }

    .restore-btn {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      border: none;
      border-radius: 6px;
      padding: 6px 14px;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      transition: opacity 0.15s;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .restore-btn:hover {
      opacity: 0.9;
    }

    .restore-btn:disabled {
      opacity: 0.5;
      cursor: default;
    }

    .card-footer {
      padding: 12px 24px 8px;
      flex-shrink: 0;
    }

    .footer-note {
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      text-align: center;
      padding: 8px 0 4px;
      border-top: 1px solid var(--divider-color, #e0e0e0);
    }

    .card-actions {
      display: flex;
      justify-content: center;
      padding: 8px 24px 20px;
      flex-shrink: 0;
    }

    .close-btn {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      color: var(--primary-text-color, #212121);
      border: none;
      border-radius: 8px;
      padding: 8px 24px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.15s;
    }

    .close-btn:hover {
      background: var(--divider-color, #e0e0e0);
    }

    .empty {
      text-align: center;
      padding: 32px 16px;
      color: var(--secondary-text-color, #727272);
      font-size: 14px;
    }

    .loading {
      text-align: center;
      padding: 32px 16px;
      color: var(--secondary-text-color, #727272);
      font-size: 14px;
    }

    .toast {
      position: fixed;
      bottom: 80px;
      left: 50%;
      transform: translateX(-50%);
      background: var(--primary-text-color, #212121);
      color: var(--card-background-color, #fff);
      padding: 8px 20px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 500;
      z-index: 200;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      animation: toast-in 0.2s ease;
    }

    @keyframes toast-in {
      from {
        opacity: 0;
        transform: translateX(-50%) translateY(8px);
      }
      to {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }
    }

    /* Mobile: bottom sheet style */
    @media (max-width: 600px) {
      .backdrop {
        align-items: flex-end;
      }

      .card {
        width: 100%;
        max-width: 100%;
        border-radius: 16px 16px 0 0;
        max-height: 85vh;
      }
    }
  `];
__decorateClass$l([
  n2({ attribute: false })
], CaleeDeletedItems.prototype, "hass", 2);
__decorateClass$l([
  n2({ type: Boolean, reflect: true })
], CaleeDeletedItems.prototype, "open", 2);
__decorateClass$l([
  n2({ attribute: false })
], CaleeDeletedItems.prototype, "calendars", 2);
__decorateClass$l([
  n2({ attribute: false })
], CaleeDeletedItems.prototype, "lists", 2);
__decorateClass$l([
  r()
], CaleeDeletedItems.prototype, "_items", 2);
__decorateClass$l([
  r()
], CaleeDeletedItems.prototype, "_loading", 2);
__decorateClass$l([
  r()
], CaleeDeletedItems.prototype, "_restoringId", 2);
__decorateClass$l([
  r()
], CaleeDeletedItems.prototype, "_toastMessage", 2);
CaleeDeletedItems = __decorateClass$l([
  t$2("calee-deleted-items")
], CaleeDeletedItems);
var __defProp$k = Object.defineProperty;
var __getOwnPropDesc$k = Object.getOwnPropertyDescriptor;
var __decorateClass$k = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$k(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$k(target, key, result);
  return result;
};
function relativeTime(isoStr) {
  const now = Date.now();
  const then = new Date(isoStr).getTime();
  const diffMs = now - then;
  if (Number.isNaN(diffMs) || diffMs < 0) return "";
  const minutes = Math.floor(diffMs / 6e4);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "yesterday";
  if (days < 7) return `${days}d ago`;
  const d2 = new Date(isoStr);
  return d2.toLocaleDateString(void 0, { month: "short", day: "numeric" });
}
function getActionInfo(action) {
  switch (action) {
    case "create":
      return { icon: "+", label: "Created", color: "var(--success-color, #4caf50)" };
    case "update":
      return { icon: "✎", label: "Updated", color: "var(--info-color, #2196f3)" };
    case "delete":
      return { icon: "✕", label: "Deleted", color: "var(--error-color, #f44336)" };
    case "restore":
      return { icon: "↺", label: "Restored", color: "var(--warning-color, #ff9800)" };
    case "complete":
      return { icon: "✓", label: "Completed", color: "var(--success-color, #4caf50)" };
    case "uncomplete":
      return { icon: "○", label: "Reopened", color: "var(--secondary-text-color, #727272)" };
    case "snooze":
      return { icon: "⏰", label: "Snoozed", color: "var(--secondary-text-color, #727272)" };
    default:
      return { icon: "•", label: action, color: "var(--secondary-text-color, #727272)" };
  }
}
let CaleeActivityFeed = class extends i$3 {
  constructor() {
    super(...arguments);
    this.open = false;
    this._entries = [];
    this._loading = false;
  }
  // ── Lifecycle ────────────────────────────────────────────────────────
  updated(changedProps) {
    if (changedProps.has("open") && this.open) {
      this._loadEntries();
    }
  }
  // ── Data ─────────────────────────────────────────────────────────────
  async _loadEntries() {
    if (!this.hass) return;
    this._loading = true;
    try {
      const result = await this.hass.callWS({
        type: "calee/audit_log",
        limit: 50
      });
      const entries = result ?? [];
      this._entries = [...entries].reverse();
    } catch {
      this._entries = [];
    } finally {
      this._loading = false;
    }
  }
  _close() {
    this.open = false;
    this.dispatchEvent(new CustomEvent("dialog-close"));
  }
  // ── Helpers ──────────────────────────────────────────────────────────
  _buildDescription(entry) {
    const info = getActionInfo(entry.action);
    if (entry.detail) {
      return `${info.label} "${entry.detail}"`;
    }
    const type = entry.resource_type || "item";
    return `${info.label} ${type}`;
  }
  render() {
    if (!this.open) return A;
    return b`
      <div data-motion-backdrop class="backdrop" @click=${this._close}>
        <div data-motion-surface class="card" @click=${(e2) => e2.stopPropagation()}>
          <div class="card-header">Activity</div>
          <div class="card-body">
            ${this._loading ? b`<div class="loading">Loading...</div>` : this._entries.length === 0 ? b`<div class="empty">No activity yet.</div>` : this._entries.map((entry) => {
      const info = getActionInfo(entry.action);
      return b`
                      <div class="entry">
                        <div
                          class="entry-icon"
                          style="color: ${info.color}"
                        >
                          ${info.icon}
                        </div>
                        <div class="entry-content">
                          <div class="entry-desc">
                            ${this._buildDescription(entry)}
                          </div>
                          <div class="entry-time">
                            ${relativeTime(entry.timestamp)}
                          </div>
                        </div>
                      </div>
                    `;
    })}
          </div>
          <div class="card-actions">
            <button class="close-btn" @click=${this._close}>Close</button>
          </div>
        </div>
      </div>
    `;
  }
};
CaleeActivityFeed.styles = [iconMotionStyles, i$6`
    :host {
      display: none;
    }

    :host([open]) {
      display: block;
    }

    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 101;
    }

    .card {
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      border-radius: 16px;
      width: 90%;
      max-width: 440px;
      max-height: 80vh;
      display: flex;
      flex-direction: column;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
    }

    .card-header {
      padding: 20px 24px 12px;
      font-size: 18px;
      font-weight: 500;
      flex-shrink: 0;
    }

    .card-body {
      flex: 1;
      overflow-y: auto;
      padding: 0 24px;
      min-height: 0;
    }

    .entry {
      display: flex;
      gap: 12px;
      padding: 10px 0;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      align-items: flex-start;
    }

    .entry:last-child {
      border-bottom: none;
    }

    .entry-icon {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 700;
      flex-shrink: 0;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      margin-top: 1px;
    }

    .entry-content {
      flex: 1;
      min-width: 0;
    }

    .entry-desc {
      font-size: 14px;
      font-weight: 400;
      color: var(--primary-text-color, #212121);
      line-height: 1.4;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .entry-time {
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      margin-top: 2px;
    }

    .card-actions {
      display: flex;
      justify-content: center;
      padding: 16px 24px 20px;
      flex-shrink: 0;
    }

    .close-btn {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      color: var(--primary-text-color, #212121);
      border: none;
      border-radius: 8px;
      padding: 8px 24px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.15s;
    }

    .close-btn:hover {
      background: var(--divider-color, #e0e0e0);
    }

    .empty {
      text-align: center;
      padding: 32px 16px;
      color: var(--secondary-text-color, #727272);
      font-size: 14px;
    }

    .loading {
      text-align: center;
      padding: 32px 16px;
      color: var(--secondary-text-color, #727272);
      font-size: 14px;
    }

    /* Mobile: bottom sheet style */
    @media (max-width: 600px) {
      .backdrop {
        align-items: flex-end;
      }

      .card {
        width: 100%;
        max-width: 100%;
        border-radius: 16px 16px 0 0;
        max-height: 85vh;
      }
    }
  `];
__decorateClass$k([
  n2({ attribute: false })
], CaleeActivityFeed.prototype, "hass", 2);
__decorateClass$k([
  n2({ type: Boolean, reflect: true })
], CaleeActivityFeed.prototype, "open", 2);
__decorateClass$k([
  r()
], CaleeActivityFeed.prototype, "_entries", 2);
__decorateClass$k([
  r()
], CaleeActivityFeed.prototype, "_loading", 2);
CaleeActivityFeed = __decorateClass$k([
  t$2("calee-activity-feed")
], CaleeActivityFeed);
var __defProp$j = Object.defineProperty;
var __getOwnPropDesc$j = Object.getOwnPropertyDescriptor;
var __decorateClass$j = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$j(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$j(target, key, result);
  return result;
};
let CaleeRoutineManager = class extends i$3 {
  constructor() {
    super(...arguments);
    this.routines = [];
    this.templates = [];
    this.open = false;
    this._editingRoutine = null;
    this._isNew = false;
    this._confirmDeleteId = null;
  }
  render() {
    if (!this.open) return A;
    return b`
      <div class="overlay" @click=${this._onOverlayClick}>
        <div data-motion-surface class="dialog" @click=${(e2) => e2.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Routines</span>
            <button class="close-btn" aria-label="Close routines" @click=${this._close}><span data-motion-icon>\u2715</span></button>
          </div>

          ${this.routines.length === 0 && !this._editingRoutine ? b`<div class="empty-msg">No routines yet. Create one to get started.</div>` : A}

          ${this.routines.map((r2) => b`
            <div class="routine-row">
              <span data-motion-icon class="routine-emoji">${r2.emoji || "⚡"}</span>
              <div class="routine-info">
                <div class="routine-name">${r2.name}</div>
                ${r2.description ? b`<div class="routine-desc">${r2.description}</div>` : A}
              </div>
              <div class="routine-actions">
                <button class="icon-btn" @click=${() => this._editRoutine(r2)} title="Edit"><span data-motion-icon>\u270E</span></button>
                <button class="icon-btn" @click=${() => {
      this._confirmDeleteId = r2.id;
    }} title="Delete"><span data-motion-icon>\u2715</span></button>
              </div>
            </div>
          `)}

          <button class="add-btn" @click=${this._newRoutine}>+ Add routine</button>

          ${this._editingRoutine ? this._renderForm() : A}

          ${this._confirmDeleteId ? b`
            <div class="confirm-overlay" @click=${() => {
      this._confirmDeleteId = null;
    }}>
              <div class="confirm-dialog" @click=${(e2) => e2.stopPropagation()}>
                <p>Delete this routine?</p>
                <div class="confirm-actions">
                  <button class="confirm-cancel" @click=${() => {
      this._confirmDeleteId = null;
    }}>Cancel</button>
                  <button class="confirm-delete" @click=${this._doDelete}>Delete</button>
                </div>
              </div>
            </div>
          ` : A}
        </div>
      </div>
    `;
  }
  _renderForm() {
    const r2 = this._editingRoutine;
    const tasks = r2.tasks ?? [];
    const items = r2.shopping_items ?? [];
    return b`
      <div class="form-section">
        <div class="form-title">${this._isNew ? "New Routine" : "Edit Routine"}</div>

        <div class="form-row">
          <label>Emoji</label>
          <input
            type="text"
            class="form-emoji-input"
            maxlength="2"
            .value=${r2.emoji ?? ""}
            @input=${(e2) => {
      this._editingRoutine = { ...r2, emoji: e2.target.value };
    }}
          />
        </div>

        <div class="form-row">
          <label>Name</label>
          <input
            type="text"
            class="form-input"
            .value=${r2.name ?? ""}
            @input=${(e2) => {
      this._editingRoutine = { ...r2, name: e2.target.value };
    }}
            placeholder="Routine name"
          />
        </div>

        <div class="form-row">
          <label>Description</label>
          <input
            type="text"
            class="form-input"
            .value=${r2.description ?? ""}
            @input=${(e2) => {
      this._editingRoutine = { ...r2, description: e2.target.value };
    }}
            placeholder="What does it do?"
          />
        </div>

        <div class="form-row">
          <label>Shift</label>
          <select
            class="form-select"
            .value=${r2.shift_template_id ?? ""}
            @change=${(e2) => {
      const val = e2.target.value;
      this._editingRoutine = { ...r2, shift_template_id: val || null };
    }}
          >
            <option value="">None</option>
            ${this.templates.map(
      (t2) => b`<option value=${t2.id} ?selected=${r2.shift_template_id === t2.id}>${t2.emoji ? t2.emoji + " " : ""}${t2.name}</option>`
    )}
          </select>
        </div>

        <!-- Tasks -->
        <div class="inline-list-heading">Tasks</div>
        ${tasks.map((task, idx) => b`
          <div class="inline-row">
            <input
              class="inline-input"
              .value=${task.title ?? ""}
              @input=${(e2) => {
      const newTasks = [...tasks];
      newTasks[idx] = { ...task, title: e2.target.value };
      this._editingRoutine = { ...r2, tasks: newTasks };
    }}
              placeholder="Task title"
            />
            <input
              class="inline-input inline-input-sm"
              type="text"
              .value=${task.list_id ?? "inbox"}
              @input=${(e2) => {
      const newTasks = [...tasks];
      newTasks[idx] = { ...task, list_id: e2.target.value };
      this._editingRoutine = { ...r2, tasks: newTasks };
    }}
              placeholder="list"
              title="List ID"
            />
            <input
              class="inline-input inline-input-sm"
              type="number"
              .value=${String(task.due_offset_days ?? 0)}
              @input=${(e2) => {
      const newTasks = [...tasks];
      newTasks[idx] = { ...task, due_offset_days: parseInt(e2.target.value) || 0 };
      this._editingRoutine = { ...r2, tasks: newTasks };
    }}
              placeholder="+days"
              title="Due offset (days)"
            />
            <button class="inline-remove-btn" @click=${() => {
      const newTasks = tasks.filter((_2, i4) => i4 !== idx);
      this._editingRoutine = { ...r2, tasks: newTasks };
    }}><span data-motion-icon>\u2715</span></button>
          </div>
        `)}
        <button class="inline-add-btn" @click=${() => {
      const newTasks = [...tasks, { title: "", list_id: "inbox", due_offset_days: 0 }];
      this._editingRoutine = { ...r2, tasks: newTasks };
    }}>+ Add task</button>

        <!-- Shopping items -->
        <div class="inline-list-heading">Shopping Items</div>
        ${items.map((item, idx) => b`
          <div class="inline-row">
            <input
              class="inline-input"
              .value=${item.title ?? ""}
              @input=${(e2) => {
      const newItems = [...items];
      newItems[idx] = { ...item, title: e2.target.value };
      this._editingRoutine = { ...r2, shopping_items: newItems };
    }}
              placeholder="Item title"
            />
            <input
              class="inline-input inline-input-sm"
              type="text"
              .value=${item.category ?? ""}
              @input=${(e2) => {
      const newItems = [...items];
      newItems[idx] = { ...item, category: e2.target.value };
      this._editingRoutine = { ...r2, shopping_items: newItems };
    }}
              placeholder="cat"
              title="Category"
            />
            <input
              class="inline-input inline-input-sm"
              type="number"
              min="0.1"
              step="0.1"
              .value=${String(item.quantity ?? 1)}
              @input=${(e2) => {
      const newItems = [...items];
      const parsed = parseFloat(e2.target.value);
      newItems[idx] = { ...item, quantity: Number.isFinite(parsed) ? Math.max(0.1, parsed) : 1 };
      this._editingRoutine = { ...r2, shopping_items: newItems };
    }}
              placeholder="qty"
              title="Quantity"
            />
            <input
              class="inline-input inline-input-sm"
              type="text"
              .value=${item.unit ?? ""}
              @input=${(e2) => {
      const newItems = [...items];
      newItems[idx] = { ...item, unit: e2.target.value };
      this._editingRoutine = { ...r2, shopping_items: newItems };
    }}
              placeholder="unit"
              title="Unit (L, kg, pcs...)"
            />
            <button class="inline-remove-btn" @click=${() => {
      const newItems = items.filter((_2, i4) => i4 !== idx);
      this._editingRoutine = { ...r2, shopping_items: newItems };
    }}><span data-motion-icon>\u2715</span></button>
          </div>
        `)}
        <button class="inline-add-btn" @click=${() => {
      const newItems = [...items, { title: "", category: "groceries", quantity: 1, unit: "" }];
      this._editingRoutine = { ...r2, shopping_items: newItems };
    }}>+ Add item</button>

        <div class="form-actions">
          <button class="form-btn form-btn-cancel" @click=${() => {
      this._editingRoutine = null;
    }}>Cancel</button>
          <button
            class="form-btn form-btn-save"
            ?disabled=${!(r2.name ?? "").trim()}
            @click=${this._saveRoutine}
          >Save</button>
        </div>
      </div>
    `;
  }
  /* ── Actions ──────────────────────────────────────────────────────── */
  _onOverlayClick(e2) {
    if (e2.target.classList.contains("overlay")) {
      this._close();
    }
  }
  _close() {
    this._editingRoutine = null;
    this._confirmDeleteId = null;
    this.dispatchEvent(new CustomEvent("dialog-close", { bubbles: true, composed: true }));
  }
  _newRoutine() {
    this._isNew = true;
    this._editingRoutine = {
      name: "",
      emoji: "",
      description: "",
      shift_template_id: null,
      tasks: [],
      shopping_items: []
    };
  }
  _editRoutine(routine) {
    this._isNew = false;
    this._editingRoutine = {
      ...routine,
      tasks: [...routine.tasks],
      shopping_items: [...routine.shopping_items]
    };
  }
  async _saveRoutine() {
    if (!this.hass || !this._editingRoutine) return;
    const r2 = this._editingRoutine;
    try {
      if (this._isNew) {
        await this.hass.callWS({
          type: "calee/create_routine",
          name: r2.name ?? "",
          emoji: r2.emoji ?? "",
          description: r2.description ?? "",
          shift_template_id: r2.shift_template_id ?? void 0,
          tasks: r2.tasks ?? [],
          shopping_items: r2.shopping_items ?? []
        });
      } else {
        await this.hass.callWS({
          type: "calee/update_routine",
          routine_id: r2.id,
          name: r2.name,
          emoji: r2.emoji,
          description: r2.description,
          shift_template_id: r2.shift_template_id,
          tasks: r2.tasks,
          shopping_items: r2.shopping_items
        });
      }
      this._editingRoutine = null;
      this.dispatchEvent(new CustomEvent("routine-changed", { bubbles: true, composed: true }));
    } catch (err) {
      console.error("Failed to save routine:", err);
    }
  }
  async _doDelete() {
    if (!this.hass || !this._confirmDeleteId) return;
    try {
      await this.hass.callWS({
        type: "calee/delete_routine",
        routine_id: this._confirmDeleteId
      });
      this._confirmDeleteId = null;
      this.dispatchEvent(new CustomEvent("routine-changed", { bubbles: true, composed: true }));
    } catch (err) {
      console.error("Failed to delete routine:", err);
    }
  }
};
CaleeRoutineManager.styles = [iconMotionStyles, i$6`
    :host {
      display: none;
    }
    :host([open]) {
      display: block;
    }

    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 100;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }

    .dialog {
      background: var(--card-background-color, #fff);
      border-radius: 16px;
      width: 100%;
      max-width: 560px;
      max-height: 80vh;
      overflow-y: auto;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25);
      padding: 24px;
    }

    .dialog-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 16px;
    }

    .dialog-title {
      font-size: 18px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
    }

    .close-btn {
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      color: var(--secondary-text-color, #757575);
      padding: 4px 8px;
      border-radius: 6px;
      transition: background 0.15s;
    }

    .close-btn:hover {
      background: var(--secondary-background-color, #f0f0f0);
    }

    /* ── Routine list ──────────────────────────────────── */

    .routine-row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 8px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }

    .routine-row:last-child {
      border-bottom: none;
    }

    .routine-emoji {
      font-size: 22px;
      width: 32px;
      text-align: center;
      flex-shrink: 0;
    }

    .routine-info {
      flex: 1;
      min-width: 0;
    }

    .routine-name {
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-text-color, #212121);
    }

    .routine-desc {
      font-size: 12px;
      color: var(--secondary-text-color, #757575);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .routine-actions {
      display: flex;
      gap: 4px;
      flex-shrink: 0;
    }

    .icon-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 6px;
      border-radius: 6px;
      color: var(--secondary-text-color, #757575);
      font-size: 14px;
      transition: background 0.15s, color 0.15s;
    }

    .icon-btn:hover {
      background: var(--secondary-background-color, #f0f0f0);
      color: var(--primary-text-color, #212121);
    }

    .add-btn {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      margin-top: 12px;
      background: none;
      border: 1px dashed var(--divider-color, #e0e0e0);
      border-radius: 8px;
      color: var(--primary-color, #03a9f4);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      width: 100%;
      justify-content: center;
      transition: background 0.15s, border-color 0.15s;
      font-family: inherit;
    }

    .add-btn:hover {
      border-color: var(--primary-color, #03a9f4);
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 8%, transparent);
    }

    /* ── Edit form ─────────────────────────────────────── */

    .form-section {
      margin-top: 16px;
      padding: 16px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 12px;
      background: var(--secondary-background-color, #fafafa);
    }

    .form-title {
      font-size: 15px;
      font-weight: 600;
      margin-bottom: 12px;
      color: var(--primary-text-color, #212121);
    }

    .form-row {
      display: flex;
      gap: 8px;
      margin-bottom: 10px;
      align-items: center;
    }

    .form-row label {
      font-size: 12px;
      font-weight: 500;
      color: var(--secondary-text-color, #757575);
      width: 80px;
      flex-shrink: 0;
    }

    .form-input {
      flex: 1;
      font-size: 14px;
      padding: 6px 10px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      outline: none;
      font-family: inherit;
    }

    .form-input:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    .form-select {
      flex: 1;
      font-size: 13px;
      padding: 6px 10px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      outline: none;
      cursor: pointer;
      font-family: inherit;
    }

    .form-select:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    .form-emoji-input {
      width: 48px;
      font-size: 20px;
      text-align: center;
      padding: 4px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      outline: none;
      font-family: inherit;
    }

    .form-emoji-input:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    /* ── Inline list items ─────────────────────────────── */

    .inline-list-heading {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--secondary-text-color, #757575);
      margin: 12px 0 6px;
    }

    .inline-row {
      display: flex;
      gap: 6px;
      align-items: center;
      margin-bottom: 6px;
    }

    .inline-input {
      flex: 1;
      font-size: 13px;
      padding: 4px 8px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      outline: none;
      font-family: inherit;
    }

    .inline-input:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    .inline-input-sm {
      width: 50px;
      flex: none;
    }

    .inline-remove-btn {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 14px;
      color: var(--secondary-text-color, #999);
      padding: 2px 6px;
      border-radius: 4px;
      transition: color 0.15s;
    }

    .inline-remove-btn:hover {
      color: var(--error-color, #f44336);
    }

    .inline-add-btn {
      font-size: 12px;
      color: var(--primary-color, #03a9f4);
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px 8px;
      font-weight: 500;
      font-family: inherit;
    }

    .inline-add-btn:hover {
      text-decoration: underline;
    }

    /* ── Form actions ──────────────────────────────────── */

    .form-actions {
      display: flex;
      gap: 8px;
      justify-content: flex-end;
      margin-top: 14px;
    }

    .form-btn {
      font-size: 13px;
      font-weight: 500;
      padding: 8px 18px;
      border-radius: 8px;
      border: none;
      cursor: pointer;
      font-family: inherit;
      transition: opacity 0.15s;
    }

    .form-btn:hover {
      opacity: 0.9;
    }

    .form-btn-cancel {
      background: var(--secondary-background-color, #f0f0f0);
      color: var(--primary-text-color, #212121);
    }

    .form-btn-save {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }

    .form-btn-save:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    /* ── Delete confirm ────────────────────────────────── */

    .confirm-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
      z-index: 200;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }

    .confirm-dialog {
      background: var(--card-background-color, #fff);
      border-radius: 12px;
      padding: 20px;
      max-width: 320px;
      width: 100%;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
      text-align: center;
    }

    .confirm-dialog p {
      font-size: 14px;
      color: var(--primary-text-color, #212121);
      margin: 0 0 16px;
    }

    .confirm-actions {
      display: flex;
      gap: 8px;
      justify-content: center;
    }

    .confirm-actions button {
      font-size: 13px;
      font-weight: 500;
      padding: 8px 20px;
      border-radius: 8px;
      border: none;
      cursor: pointer;
      font-family: inherit;
      transition: opacity 0.15s;
    }

    .confirm-cancel {
      background: var(--secondary-background-color, #f0f0f0);
      color: var(--primary-text-color, #212121);
    }

    .confirm-delete {
      background: var(--error-color, #f44336);
      color: #fff;
    }

    .empty-msg {
      text-align: center;
      padding: 24px 16px;
      color: var(--secondary-text-color, #757575);
      font-size: 14px;
    }
  `];
__decorateClass$j([
  n2({ attribute: false })
], CaleeRoutineManager.prototype, "hass", 2);
__decorateClass$j([
  n2({ type: Array })
], CaleeRoutineManager.prototype, "routines", 2);
__decorateClass$j([
  n2({ type: Array })
], CaleeRoutineManager.prototype, "templates", 2);
__decorateClass$j([
  n2({ type: Boolean, reflect: true })
], CaleeRoutineManager.prototype, "open", 2);
__decorateClass$j([
  r()
], CaleeRoutineManager.prototype, "_editingRoutine", 2);
__decorateClass$j([
  r()
], CaleeRoutineManager.prototype, "_isNew", 2);
__decorateClass$j([
  r()
], CaleeRoutineManager.prototype, "_confirmDeleteId", 2);
CaleeRoutineManager = __decorateClass$j([
  t$2("calee-routine-manager")
], CaleeRoutineManager);
var __defProp$i = Object.defineProperty;
var __getOwnPropDesc$i = Object.getOwnPropertyDescriptor;
var __decorateClass$i = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$i(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$i(target, key, result);
  return result;
};
const COLOUR_OPTIONS = [
  "#e57373",
  "#f06292",
  "#ba68c8",
  "#9575cd",
  "#7986cb",
  "#64b5f6",
  "#4fc3f7",
  "#4dd0e1",
  "#4db6ac",
  "#81c784",
  "#aed581",
  "#dce775",
  "#fff176",
  "#ffd54f",
  "#ffb74d",
  "#ff8a65",
  "#a1887f",
  "#90a4ae"
];
let CaleeCalendarManager = class extends i$3 {
  constructor() {
    super(...arguments);
    this.calendars = [];
    this.lists = [];
    this.open = false;
    this._editingCalendarId = null;
    this._editName = "";
    this._editColor = "#64b5f6";
    this._editEmoji = "";
    this._addingCalendar = false;
    this._newCalName = "";
    this._newCalColor = "#64b5f6";
    this._newCalEmoji = "";
    this._editingListId = null;
    this._editListName = "";
    this._addingList = false;
    this._newListName = "";
    this._newListType = "standard";
    this._confirmDeleteId = null;
    this._confirmDeleteType = null;
  }
  render() {
    if (!this.open) return A;
    return b`
      <div data-motion-backdrop class="backdrop" @click=${this._onBackdropClick}>
        <div data-motion-surface class="dialog" @click=${(e2) => e2.stopPropagation()}>
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <h2>Manage Calendars & Lists</h2>
            <button class="close-btn" aria-label="Close calendars and lists" @click=${this._close}><span data-motion-icon>&times;</span></button>
          </div>

          <h3>Calendars</h3>
          ${this.calendars.map((cal) => this._renderCalendarItem(cal))}
          ${this._addingCalendar ? this._renderAddCalendarForm() : b`
            <button class="add-btn" @click=${() => {
      this._addingCalendar = true;
      this._newCalName = "";
      this._newCalColor = "#64b5f6";
      this._newCalEmoji = "";
    }}>+ Add calendar</button>
          `}

          <h3>Lists</h3>
          ${this.lists.map((lst) => this._renderListItem(lst))}
          ${this._addingList ? this._renderAddListForm() : b`
            <button class="add-btn" @click=${() => {
      this._addingList = true;
      this._newListName = "";
      this._newListType = "standard";
    }}>+ Add list</button>
          `}
        </div>
      </div>
    `;
  }
  _renderCalendarItem(cal) {
    if (this._confirmDeleteId === cal.id && this._confirmDeleteType === "calendar") {
      return b`
        <div class="confirm-box">
          <p>Delete <strong>${cal.name}</strong>? All events in this calendar will be deleted. This cannot be undone.</p>
          <div class="confirm-actions">
            <button class="confirm-delete-btn" @click=${() => this._doDeleteCalendar(cal.id)}>Delete</button>
            <button class="cancel-btn" @click=${() => {
        this._confirmDeleteId = null;
        this._confirmDeleteType = null;
      }}>Cancel</button>
          </div>
        </div>
      `;
    }
    if (this._editingCalendarId === cal.id) {
      return b`
        <div style="padding:8px 0;">
          <div class="edit-row">
            <div class="item-dot" style="background:${this._editColor}"></div>
            <input class="edit-input" .value=${this._editName} @input=${(e2) => {
        this._editName = e2.target.value;
      }} placeholder="Calendar name" />
            <input class="edit-input" style="width:50px;flex:none;" .value=${this._editEmoji} @input=${(e2) => {
        this._editEmoji = e2.target.value;
      }} placeholder="Emoji" />
          </div>
          <div class="color-row">
            ${COLOUR_OPTIONS.map((c2) => b`
              <div class="color-swatch ${this._editColor === c2 ? "selected" : ""}" style="background:${c2}" @click=${() => {
        this._editColor = c2;
      }}></div>
            `)}
          </div>
          <div style="display:flex;gap:8px;margin-top:8px;">
            <button class="save-btn" @click=${() => this._saveCalendar(cal.id)}>Save</button>
            <button class="cancel-btn" @click=${() => {
        this._editingCalendarId = null;
      }}>Cancel</button>
          </div>
        </div>
      `;
    }
    return b`
      <div class="item-row">
        <div class="item-dot" style="background:${cal.color}"></div>
        <span class="item-name">${cal.emoji ? b`<span data-motion-icon aria-hidden="true">${cal.emoji}</span> ` : A}${cal.name}</span>
        <button class="icon-btn" @click=${() => this._toggleCalendarPrivacy(cal)} title="${cal.is_private ? "Make public" : "Make private"}" style="color:${cal.is_private ? "var(--primary-color,#03a9f4)" : "var(--secondary-text-color,#999)"};">
          ${cal.is_private ? "🔒" : "🔓"}
        </button>
        <button class="icon-btn" @click=${() => {
      this._editingCalendarId = cal.id;
      this._editName = cal.name;
      this._editColor = cal.color;
      this._editEmoji = cal.emoji || "";
    }} title="Edit"><span data-motion-icon>&#9998;</span></button>
        <button class="icon-btn danger" @click=${() => {
      this._confirmDeleteId = cal.id;
      this._confirmDeleteType = "calendar";
    }} title="Delete"><span data-motion-icon>&#128465;</span></button>
      </div>
    `;
  }
  _renderAddCalendarForm() {
    return b`
      <div style="padding:8px 0;">
        <div class="edit-row">
          <div class="item-dot" style="background:${this._newCalColor}"></div>
          <input class="edit-input" .value=${this._newCalName} @input=${(e2) => {
      this._newCalName = e2.target.value;
    }} placeholder="Calendar name" />
          <input class="edit-input" style="width:50px;flex:none;" .value=${this._newCalEmoji} @input=${(e2) => {
      this._newCalEmoji = e2.target.value;
    }} placeholder="Emoji" />
        </div>
        <div class="color-row">
          ${COLOUR_OPTIONS.map((c2) => b`
            <div class="color-swatch ${this._newCalColor === c2 ? "selected" : ""}" style="background:${c2}" @click=${() => {
      this._newCalColor = c2;
    }}></div>
          `)}
        </div>
        <div style="display:flex;gap:8px;margin-top:8px;">
          <button class="save-btn" @click=${this._addCalendar}>Create</button>
          <button class="cancel-btn" @click=${() => {
      this._addingCalendar = false;
    }}>Cancel</button>
        </div>
      </div>
    `;
  }
  _renderListItem(lst) {
    if (this._confirmDeleteId === lst.id && this._confirmDeleteType === "list") {
      return b`
        <div class="confirm-box">
          <p>Delete <strong>${lst.name}</strong>? All tasks in this list will be deleted. This cannot be undone.</p>
          <div class="confirm-actions">
            <button class="confirm-delete-btn" @click=${() => this._doDeleteList(lst.id)}>Delete</button>
            <button class="cancel-btn" @click=${() => {
        this._confirmDeleteId = null;
        this._confirmDeleteType = null;
      }}>Cancel</button>
          </div>
        </div>
      `;
    }
    if (this._editingListId === lst.id) {
      return b`
        <div class="edit-row">
          <input class="edit-input" .value=${this._editListName} @input=${(e2) => {
        this._editListName = e2.target.value;
      }} placeholder="List name" />
          <button class="save-btn" @click=${() => this._saveList(lst.id)}>Save</button>
          <button class="cancel-btn" @click=${() => {
        this._editingListId = null;
      }}>Cancel</button>
        </div>
      `;
    }
    return b`
      <div class="item-row">
        <span class="item-name">${lst.name}</span>
        <span style="font-size:11px;color:var(--secondary-text-color,#999);padding:2px 6px;border-radius:4px;background:var(--secondary-background-color,#f0f0f0);">${lst.list_type}</span>
        <button class="icon-btn" @click=${() => this._toggleListPrivacy(lst)} title="${lst.is_private ? "Make public" : "Make private"}" style="color:${lst.is_private ? "var(--primary-color,#03a9f4)" : "var(--secondary-text-color,#999)"};">
          ${lst.is_private ? "🔒" : "🔓"}
        </button>
        <button class="icon-btn" @click=${() => {
      this._editingListId = lst.id;
      this._editListName = lst.name;
    }} title="Edit"><span data-motion-icon>&#9998;</span></button>
        <button class="icon-btn danger" @click=${() => {
      this._confirmDeleteId = lst.id;
      this._confirmDeleteType = "list";
    }} title="Delete"><span data-motion-icon>&#128465;</span></button>
      </div>
    `;
  }
  _renderAddListForm() {
    return b`
      <div style="padding:8px 0;">
        <div class="edit-row">
          <input class="edit-input" .value=${this._newListName} @input=${(e2) => {
      this._newListName = e2.target.value;
    }} placeholder="List name" />
          <select class="edit-input" style="flex:none;width:120px;" .value=${this._newListType} @change=${(e2) => {
      this._newListType = e2.target.value;
    }}>
            <option value="standard">Standard</option>
            <option value="shopping">Shopping</option>
          </select>
        </div>
        <div style="display:flex;gap:8px;margin-top:8px;">
          <button class="save-btn" @click=${this._addList}>Create</button>
          <button class="cancel-btn" @click=${() => {
      this._addingList = false;
    }}>Cancel</button>
        </div>
      </div>
    `;
  }
  // ── Actions ────────────────────────────────────────────────────────
  async _addCalendar() {
    if (!this._newCalName.trim()) return;
    try {
      await this.hass.callWS({
        type: "calee/create_calendar",
        name: this._newCalName.trim(),
        color: this._newCalColor,
        emoji: this._newCalEmoji
      });
      this._addingCalendar = false;
      this._fireChanged();
    } catch (err) {
      console.error("Failed to create calendar:", err);
    }
  }
  async _saveCalendar(id) {
    try {
      await this.hass.callWS({
        type: "calee/update_calendar",
        calendar_id: id,
        name: this._editName.trim() || void 0,
        color: this._editColor || void 0,
        emoji: this._editEmoji
      });
      this._editingCalendarId = null;
      this._fireChanged();
    } catch (err) {
      console.error("Failed to update calendar:", err);
    }
  }
  async _doDeleteCalendar(id) {
    try {
      await this.hass.callWS({
        type: "calee/delete_calendar",
        calendar_id: id
      });
      this._confirmDeleteId = null;
      this._confirmDeleteType = null;
      this._fireChanged();
    } catch (err) {
      console.error("Failed to delete calendar:", err);
    }
  }
  async _addList() {
    if (!this._newListName.trim()) return;
    try {
      await this.hass.callWS({
        type: "calee/create_list",
        name: this._newListName.trim(),
        list_type: this._newListType
      });
      this._addingList = false;
      this._fireChanged();
    } catch (err) {
      console.error("Failed to create list:", err);
    }
  }
  async _saveList(id) {
    try {
      await this.hass.callWS({
        type: "calee/update_list",
        list_id: id,
        name: this._editListName.trim() || void 0
      });
      this._editingListId = null;
      this._fireChanged();
    } catch (err) {
      console.error("Failed to update list:", err);
    }
  }
  async _doDeleteList(id) {
    try {
      await this.hass.callWS({
        type: "calee/delete_list",
        list_id: id
      });
      this._confirmDeleteId = null;
      this._confirmDeleteType = null;
      this._fireChanged();
    } catch (err) {
      console.error("Failed to delete list:", err);
    }
  }
  async _toggleCalendarPrivacy(cal) {
    try {
      await this.hass.callWS({
        type: "calee/set_calendar_private",
        calendar_id: cal.id,
        is_private: !cal.is_private
      });
      this._fireChanged();
    } catch (err) {
      console.error("Failed to toggle calendar privacy:", err);
    }
  }
  async _toggleListPrivacy(lst) {
    try {
      await this.hass.callWS({
        type: "calee/set_list_private",
        list_id: lst.id,
        is_private: !lst.is_private
      });
      this._fireChanged();
    } catch (err) {
      console.error("Failed to toggle list privacy:", err);
    }
  }
  // ── Helpers ────────────────────────────────────────────────────────
  _fireChanged() {
    this.dispatchEvent(new CustomEvent("calendar-changed", { bubbles: true, composed: true }));
  }
  _close() {
    this.dispatchEvent(new CustomEvent("dialog-close", { bubbles: true, composed: true }));
  }
  _onBackdropClick(e2) {
    if (e2.target.classList.contains("backdrop")) {
      this._close();
    }
  }
};
CaleeCalendarManager.styles = [iconMotionStyles, i$6`
    :host { display: none; }
    :host([open]) { display: block; }

    .backdrop {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.5);
      z-index: 100;
      display: flex; align-items: center; justify-content: center;
      padding: 16px;
    }

    .dialog {
      background: var(--card-background-color, #fff);
      border-radius: 16px;
      padding: 24px;
      width: 100%; max-width: 500px; max-height: 85vh;
      overflow-y: auto;
      box-shadow: 0 8px 32px rgba(0,0,0,0.25);
    }

    h2 { font-size: 18px; font-weight: 600; margin: 0 0 16px; color: var(--primary-text-color, #212121); }
    h3 { font-size: 14px; font-weight: 600; margin: 16px 0 8px; color: var(--secondary-text-color, #757575); text-transform: uppercase; letter-spacing: 0.5px; }

    .item-row {
      display: flex; align-items: center; gap: 8px;
      padding: 8px 0;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }

    .item-dot {
      width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0;
    }

    .item-name {
      flex: 1; font-size: 14px; color: var(--primary-text-color, #212121);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }

    .icon-btn {
      all: unset; cursor: pointer; padding: 4px; border-radius: 4px;
      font-size: 13px; color: var(--secondary-text-color, #757575);
      transition: background 0.15s;
    }
    .icon-btn:hover { background: var(--secondary-background-color, rgba(0,0,0,0.04)); }
    .icon-btn.danger { color: var(--error-color, #f44336); }

    .edit-row {
      display: flex; align-items: center; gap: 8px;
      padding: 8px 0;
    }

    .edit-input {
      flex: 1; font-size: 14px; padding: 6px 10px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      outline: none; box-sizing: border-box; font-family: inherit;
    }
    .edit-input:focus { border-color: var(--primary-color, #03a9f4); }

    .color-row {
      display: flex; flex-wrap: wrap; gap: 4px; padding: 4px 0;
    }

    .color-swatch {
      width: 22px; height: 22px; border-radius: 50%; cursor: pointer;
      border: 2px solid transparent; transition: border-color 0.15s;
      box-sizing: border-box;
    }
    .color-swatch.selected { border-color: var(--primary-text-color, #212121); }

    .add-btn {
      all: unset; cursor: pointer;
      font-size: 13px; font-weight: 500;
      color: var(--primary-color, #03a9f4);
      padding: 6px 0; display: block;
    }
    .add-btn:hover { text-decoration: underline; }

    .save-btn {
      padding: 4px 12px; border: none; border-radius: 6px;
      background: var(--primary-color, #03a9f4); color: #fff;
      cursor: pointer; font-size: 13px; font-weight: 500;
    }

    .cancel-btn {
      padding: 4px 12px; border: none; border-radius: 6px;
      background: var(--secondary-background-color, #f0f0f0);
      color: var(--primary-text-color, #212121);
      cursor: pointer; font-size: 13px; font-weight: 500;
    }

    .close-btn {
      all: unset; cursor: pointer; padding: 4px 8px;
      font-size: 18px; color: var(--secondary-text-color, #757575);
      border-radius: 6px; transition: background 0.15s;
    }
    .close-btn:hover { background: var(--secondary-background-color, rgba(0,0,0,0.04)); }

    .confirm-box {
      background: color-mix(in srgb, var(--error-color, #f44336) 8%, transparent);
      border: 1px solid var(--error-color, #f44336);
      border-radius: 8px; padding: 12px; margin: 8px 0;
      font-size: 13px; color: var(--primary-text-color, #212121);
    }
    .confirm-box p { margin: 0 0 8px; }
    .confirm-actions { display: flex; gap: 8px; }
    .confirm-delete-btn {
      padding: 4px 12px; border: none; border-radius: 6px;
      background: var(--error-color, #f44336); color: #fff;
      cursor: pointer; font-size: 13px; font-weight: 500;
    }
  `];
__decorateClass$i([
  n2({ attribute: false })
], CaleeCalendarManager.prototype, "hass", 2);
__decorateClass$i([
  n2({ type: Array })
], CaleeCalendarManager.prototype, "calendars", 2);
__decorateClass$i([
  n2({ type: Array })
], CaleeCalendarManager.prototype, "lists", 2);
__decorateClass$i([
  n2({ type: Boolean, reflect: true })
], CaleeCalendarManager.prototype, "open", 2);
__decorateClass$i([
  r()
], CaleeCalendarManager.prototype, "_editingCalendarId", 2);
__decorateClass$i([
  r()
], CaleeCalendarManager.prototype, "_editName", 2);
__decorateClass$i([
  r()
], CaleeCalendarManager.prototype, "_editColor", 2);
__decorateClass$i([
  r()
], CaleeCalendarManager.prototype, "_editEmoji", 2);
__decorateClass$i([
  r()
], CaleeCalendarManager.prototype, "_addingCalendar", 2);
__decorateClass$i([
  r()
], CaleeCalendarManager.prototype, "_newCalName", 2);
__decorateClass$i([
  r()
], CaleeCalendarManager.prototype, "_newCalColor", 2);
__decorateClass$i([
  r()
], CaleeCalendarManager.prototype, "_newCalEmoji", 2);
__decorateClass$i([
  r()
], CaleeCalendarManager.prototype, "_editingListId", 2);
__decorateClass$i([
  r()
], CaleeCalendarManager.prototype, "_editListName", 2);
__decorateClass$i([
  r()
], CaleeCalendarManager.prototype, "_addingList", 2);
__decorateClass$i([
  r()
], CaleeCalendarManager.prototype, "_newListName", 2);
__decorateClass$i([
  r()
], CaleeCalendarManager.prototype, "_newListType", 2);
__decorateClass$i([
  r()
], CaleeCalendarManager.prototype, "_confirmDeleteId", 2);
__decorateClass$i([
  r()
], CaleeCalendarManager.prototype, "_confirmDeleteType", 2);
CaleeCalendarManager = __decorateClass$i([
  t$2("calee-calendar-manager")
], CaleeCalendarManager);
var __defProp$h = Object.defineProperty;
var __getOwnPropDesc$h = Object.getOwnPropertyDescriptor;
var __decorateClass$h = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$h(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$h(target, key, result);
  return result;
};
let CaleeDataCenter = class extends i$3 {
  constructor() {
    super(...arguments);
    this.open = false;
    this.events = [];
    this.tasks = [];
    this.calendars = [];
    this.lists = [];
    this.templates = [];
    this.routines = [];
    this._tab = "export";
    this._auditLog = [];
    this._loadingAudit = false;
  }
  willUpdate(changed) {
    if (changed.has("open") && this.open) {
      this._loadAuditLog();
    }
  }
  async _loadAuditLog() {
    if (!this.hass) return;
    this._loadingAudit = true;
    try {
      this._auditLog = await this.hass.callWS({ type: "calee/audit_log" }) ?? [];
    } catch {
      this._auditLog = [];
    } finally {
      this._loadingAudit = false;
    }
  }
  _close() {
    this.dispatchEvent(new CustomEvent("dialog-close", { bubbles: true, composed: true }));
  }
  render() {
    if (!this.open) return A;
    return b`
      <div data-motion-backdrop class="backdrop" @click=${this._close}>
        <div data-motion-surface class="card" @click=${(e2) => e2.stopPropagation()}>
          <h2>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
              <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
              <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
            </svg>
            Data Center
          </h2>

          <div class="tabs">
            <button class="tab" ?active=${this._tab === "export"} @click=${() => {
      this._tab = "export";
    }}>Export</button>
            <button class="tab" ?active=${this._tab === "imports"} @click=${() => {
      this._tab = "imports";
    }}>Import history</button>
            <button class="tab" ?active=${this._tab === "changes"} @click=${() => {
      this._tab = "changes";
    }}>Recent changes</button>
          </div>

          ${this._tab === "export" ? this._renderExport() : A}
          ${this._tab === "imports" ? this._renderImports() : A}
          ${this._tab === "changes" ? this._renderChanges() : A}

          <button class="close-btn" @click=${this._close}>Close</button>
        </div>
      </div>
    `;
  }
  // ── Export ────────────────────────────────────────────────────────
  _renderExport() {
    return b`
      <div class="export-grid">
        <button class="export-btn" @click=${this._exportJSON}>
          <div data-motion-icon class="export-icon" style="background:color-mix(in srgb,#2196f3 15%,transparent);color:#1565c0;">{ }</div>
          <div class="export-info">
            <div class="export-title">JSON (export all data)</div>
            <div class="export-desc">All calendars, events, tasks, templates, routines, and settings</div>
          </div>
        </button>

        <button class="export-btn" @click=${this._exportCSV}>
          <div data-motion-icon class="export-icon" style="background:color-mix(in srgb,#4caf50 15%,transparent);color:#2e7d32;">CSV</div>
          <div class="export-info">
            <div class="export-title">CSV (events only)</div>
            <div class="export-desc">Spreadsheet-friendly format with all event fields</div>
          </div>
        </button>

        <button class="export-btn" @click=${this._exportICS}>
          <div data-motion-icon class="export-icon" style="background:color-mix(in srgb,#9c27b0 15%,transparent);color:#6a1b9a;">ICS</div>
          <div class="export-info">
            <div class="export-title">ICS (iCalendar)</div>
            <div class="export-desc">Import into Apple Calendar, Google Calendar, Outlook</div>
          </div>
        </button>
      </div>
    `;
  }
  async _exportJSON() {
    let allEvents = [];
    let allTasks = [];
    let presets = [];
    let settings = {};
    let auditSummary = { total: 0, recent: [] };
    try {
      allEvents = await this.hass.callWS({ type: "calee/events" }) ?? [];
    } catch {
      allEvents = this.events;
    }
    try {
      allTasks = await this.hass.callWS({ type: "calee/tasks" }) ?? [];
    } catch {
      allTasks = this.tasks;
    }
    try {
      presets = await this.hass.callWS({ type: "calee/presets" }) ?? [];
    } catch {
    }
    try {
      settings = await this.hass.callWS({ type: "calee/get_settings" }) ?? {};
    } catch {
    }
    try {
      const log = await this.hass.callWS({ type: "calee/audit_log" }) ?? [];
      auditSummary = { total: log.length, recent: log.slice(-20) };
    } catch {
    }
    const data = {
      exported_at: (/* @__PURE__ */ new Date()).toISOString(),
      calendars: this.calendars,
      events: allEvents,
      tasks: allTasks,
      lists: this.lists,
      templates: this.templates,
      routines: this.routines,
      presets,
      settings,
      audit_summary: auditSummary
    };
    this._downloadFile(
      JSON.stringify(data, null, 2),
      "application/json",
      `calee-export-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`
    );
  }
  async _exportCSV() {
    let allEvents = [];
    try {
      allEvents = await this.hass.callWS({ type: "calee/events" }) ?? [];
    } catch {
      allEvents = this.events;
    }
    const headers = ["id", "calendar_id", "title", "start", "end", "all_day", "note", "source", "recurrence_rule", "created_at"];
    const rows = allEvents.filter((e2) => !e2.deleted_at).map(
      (e2) => headers.map((h2) => {
        const val = e2[h2] ?? "";
        const str = String(val);
        if (str.includes(",") || str.includes('"') || str.includes("\n")) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      }).join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    this._downloadFile(csv, "text/csv", `calee-events-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`);
  }
  async _exportICS() {
    let allEvents = [];
    try {
      allEvents = await this.hass.callWS({ type: "calee/events" }) ?? [];
    } catch {
      allEvents = this.events;
    }
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Calee//Planner//EN",
      "CALSCALE:GREGORIAN"
    ];
    for (const ev of allEvents.filter((e2) => !e2.deleted_at)) {
      lines.push("BEGIN:VEVENT");
      lines.push(`UID:${ev.id}@calee`);
      lines.push(`SUMMARY:${this._icsEscape(ev.title)}`);
      if (ev.all_day) {
        lines.push(`DTSTART;VALUE=DATE:${ev.start.replace(/-/g, "").slice(0, 8)}`);
        lines.push(`DTEND;VALUE=DATE:${ev.end.replace(/-/g, "").slice(0, 8)}`);
      } else {
        lines.push(`DTSTART:${this._toIcsDate(ev.start)}`);
        lines.push(`DTEND:${this._toIcsDate(ev.end)}`);
      }
      if (ev.note) {
        lines.push(`DESCRIPTION:${this._icsEscape(ev.note)}`);
      }
      if (ev.recurrence_rule) {
        lines.push(`RRULE:${ev.recurrence_rule}`);
      }
      lines.push("END:VEVENT");
    }
    lines.push("END:VCALENDAR");
    this._downloadFile(lines.join("\r\n"), "text/calendar", `calee-events-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.ics`);
  }
  _icsEscape(str) {
    return str.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  }
  _toIcsDate(iso) {
    const d2 = new Date(iso);
    if (isNaN(d2.getTime())) return "";
    return d2.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  }
  _downloadFile(content, mimeType, filename) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a2 = document.createElement("a");
    a2.href = url;
    a2.download = filename;
    document.body.appendChild(a2);
    a2.click();
    document.body.removeChild(a2);
    URL.revokeObjectURL(url);
  }
  // ── Import history ───────────────────────────────────────────────
  _renderImports() {
    const imports = this._auditLog.filter(
      (entry) => entry.detail && (entry.detail.startsWith("Imported") || entry.detail.includes("source="))
    );
    if (imports.length === 0) {
      return b`<div class="empty">No imports found in the audit log.</div>`;
    }
    return b`
      ${imports.slice(-50).reverse().map((entry) => b`
        <div class="log-entry">
          <span class="log-action create">import</span>
          <span class="log-detail">${entry.detail || `${entry.resource_type} ${entry.resource_id}`}</span>
          <span class="log-time">${this._formatTime(entry.timestamp)}</span>
        </div>
      `)}
    `;
  }
  // ── Recent changes ───────────────────────────────────────────────
  _renderChanges() {
    if (this._loadingAudit) {
      return b`<div class="empty">Loading...</div>`;
    }
    const recent = this._auditLog.slice(-50).reverse();
    if (recent.length === 0) {
      return b`<div class="empty">No activity recorded yet.</div>`;
    }
    return b`
      ${recent.map((entry) => b`
        <div class="log-entry">
          <span class="log-action ${entry.action}">${entry.action}</span>
          <span class="log-detail">${entry.detail || `${entry.resource_type} ${entry.resource_id}`}</span>
          <span class="log-time">${this._formatTime(entry.timestamp)}</span>
        </div>
      `)}
    `;
  }
  _formatTime(iso) {
    try {
      const d2 = new Date(iso);
      const now = /* @__PURE__ */ new Date();
      const diffMs = now.getTime() - d2.getTime();
      const diffH = Math.floor(diffMs / (1e3 * 60 * 60));
      if (diffH < 1) {
        const diffM = Math.floor(diffMs / (1e3 * 60));
        return diffM <= 0 ? "just now" : `${diffM}m ago`;
      }
      if (diffH < 24) return `${diffH}h ago`;
      const diffD = Math.floor(diffH / 24);
      if (diffD < 7) return `${diffD}d ago`;
      return d2.toLocaleDateString(void 0, { month: "short", day: "numeric" });
    } catch {
      return iso;
    }
  }
};
CaleeDataCenter.styles = [iconMotionStyles, i$6`
    :host { display: none; }
    :host([open]) { display: block; }

    .backdrop {
      position: fixed; inset: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 100;
      display: flex; align-items: center; justify-content: center;
      padding: 16px;
    }

    .card {
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      border-radius: 16px;
      padding: 24px;
      width: 90%; max-width: 560px; max-height: 85vh;
      overflow-y: auto;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
    }

    h2 {
      margin: 0 0 16px;
      font-size: 18px;
      font-weight: 600;
      display: flex; align-items: center; gap: 8px;
    }

    h2 svg { width: 20px; height: 20px; color: var(--secondary-text-color, #727272); }

    .tabs {
      display: flex;
      gap: 2px;
      margin-bottom: 16px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      padding-bottom: 8px;
    }

    .tab {
      background: none; border: none;
      padding: 6px 14px;
      border-radius: 6px;
      font-size: 13px; font-weight: 500;
      cursor: pointer;
      color: var(--secondary-text-color, #727272);
      transition: background 0.15s, color 0.15s;
      font-family: inherit;
    }
    .tab:hover { background: var(--secondary-background-color, rgba(0,0,0,0.04)); }
    .tab[active] {
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent);
      color: var(--primary-color, #03a9f4);
      font-weight: 600;
    }

    .export-grid {
      display: flex; flex-direction: column; gap: 10px;
    }

    .export-btn {
      display: flex; align-items: center; gap: 12px;
      padding: 14px 16px;
      background: var(--secondary-background-color, rgba(0,0,0,0.03));
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 10px;
      cursor: pointer;
      transition: background 0.15s;
      font-family: inherit;
      text-align: left;
    }
    .export-btn:hover {
      background: var(--primary-background-color, #f5f5f5);
    }

    .export-icon {
      width: 36px; height: 36px;
      border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      font-size: 16px; font-weight: 700;
      flex-shrink: 0;
    }

    .export-info { flex: 1; }
    .export-title { font-size: 14px; font-weight: 600; color: var(--primary-text-color, #212121); }
    .export-desc { font-size: 12px; color: var(--secondary-text-color, #757575); margin-top: 2px; }

    .log-entry {
      display: flex; align-items: flex-start; gap: 10px;
      padding: 8px 0;
      border-bottom: 1px solid var(--divider-color, #f0f0f0);
      font-size: 13px;
    }
    .log-entry:last-child { border-bottom: none; }

    .log-action {
      font-size: 11px; font-weight: 600;
      text-transform: uppercase;
      padding: 2px 8px;
      border-radius: 4px;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .log-action.create { background: color-mix(in srgb, #4caf50 15%, transparent); color: #2e7d32; }
    .log-action.update { background: color-mix(in srgb, #2196f3 15%, transparent); color: #1565c0; }
    .log-action.delete { background: color-mix(in srgb, #f44336 15%, transparent); color: #c62828; }
    .log-action.restore { background: color-mix(in srgb, #ff9800 15%, transparent); color: #e65100; }
    .log-action.complete { background: color-mix(in srgb, #4caf50 15%, transparent); color: #2e7d32; }

    .log-detail {
      flex: 1;
      color: var(--primary-text-color, #212121);
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .log-time {
      font-size: 11px;
      color: var(--secondary-text-color, #999);
      white-space: nowrap;
      flex-shrink: 0;
    }

    .empty {
      text-align: center;
      padding: 24px;
      color: var(--secondary-text-color, #757575);
      font-size: 14px;
    }

    .close-btn {
      padding: 8px 20px;
      border: none; border-radius: 8px;
      background: var(--secondary-background-color, rgba(0,0,0,0.04));
      color: var(--primary-text-color, #212121);
      cursor: pointer;
      font-size: 14px; font-weight: 500;
      font-family: inherit;
      margin-top: 16px;
      float: right;
    }
    .close-btn:hover { background: var(--divider-color, #e0e0e0); }
  `];
__decorateClass$h([
  n2({ type: Boolean, reflect: true })
], CaleeDataCenter.prototype, "open", 2);
__decorateClass$h([
  n2({ attribute: false })
], CaleeDataCenter.prototype, "hass", 2);
__decorateClass$h([
  n2({ type: Array })
], CaleeDataCenter.prototype, "events", 2);
__decorateClass$h([
  n2({ type: Array })
], CaleeDataCenter.prototype, "tasks", 2);
__decorateClass$h([
  n2({ type: Array })
], CaleeDataCenter.prototype, "calendars", 2);
__decorateClass$h([
  n2({ type: Array })
], CaleeDataCenter.prototype, "lists", 2);
__decorateClass$h([
  n2({ type: Array })
], CaleeDataCenter.prototype, "templates", 2);
__decorateClass$h([
  n2({ type: Array })
], CaleeDataCenter.prototype, "routines", 2);
__decorateClass$h([
  r()
], CaleeDataCenter.prototype, "_tab", 2);
__decorateClass$h([
  r()
], CaleeDataCenter.prototype, "_auditLog", 2);
__decorateClass$h([
  r()
], CaleeDataCenter.prototype, "_loadingAudit", 2);
CaleeDataCenter = __decorateClass$h([
  t$2("calee-data-center")
], CaleeDataCenter);
var __defProp$g = Object.defineProperty;
var __getOwnPropDesc$g = Object.getOwnPropertyDescriptor;
var __decorateClass$g = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$g(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$g(target, key, result);
  return result;
};
let CaleeBottomNav = class extends i$3 {
  constructor() {
    super(...arguments);
    this.activeView = "home";
    this.addOpen = false;
  }
  _navigate(view) {
    this.dispatchEvent(
      new CustomEvent("nav-change", {
        detail: { view },
        bubbles: true,
        composed: true
      })
    );
  }
  _onAdd() {
    this.dispatchEvent(
      new CustomEvent("open-template-picker", {
        bubbles: true,
        composed: true
      })
    );
  }
  render() {
    return b`
      <button ?active=${this.activeView === "home"} aria-current=${this.activeView === "home" ? "page" : "false"} @click=${() => this._navigate("home")}>
        <svg data-motion-icon="home" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
        Home
      </button>

      <button ?active=${this.activeView === "calendar"} aria-current=${this.activeView === "calendar" ? "page" : "false"} @click=${() => this._navigate("calendar")}>
        <svg data-motion-icon="calendar" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        Calendar
      </button>

      <button class="add-btn" ?active=${this.addOpen} aria-expanded=${this.addOpen} @click=${this._onAdd}>
        <svg data-motion-icon="plus" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Add
      </button>

      <button ?active=${this.activeView === "tasks"} aria-current=${this.activeView === "tasks" ? "page" : "false"} @click=${() => this._navigate("tasks")}>
        <svg data-motion-icon="check" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 11l3 3L22 4"></path>
          <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
        </svg>
        Tasks
      </button>

      <button ?active=${this.activeView === "shopping"} aria-current=${this.activeView === "shopping" ? "page" : "false"} @click=${() => this._navigate("shopping")}>
        <svg data-motion-icon="cart" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"></path>
        </svg>
        Shop
      </button>
    `;
  }
};
CaleeBottomNav.styles = [iconMotionStyles, i$6`
    :host {
      display: flex;
      align-items: center;
      justify-content: space-around;
      flex: 0 0 auto;
      min-height: calc(52px + env(safe-area-inset-bottom, 0px));
      box-sizing: border-box;
      background: var(--card-background-color, #fff);
      border-top: 1px solid var(--divider-color, #e0e0e0);
      z-index: 4;
      padding: 0 4px;
      padding-bottom: env(safe-area-inset-bottom, 0);
    }

    button {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      padding: 4px 8px;
      min-width: 44px;
      min-height: 44px;
      background: none;
      border: none;
      cursor: pointer;
      color: var(--secondary-text-color, #727272);
      font-size: 10px;
      font-weight: 500;
      font-family: inherit;
      transition: color 0.15s;
      border-radius: 8px;
    }

    button[active] {
      color: var(--primary-color, #03a9f4);
      background: color-mix(in srgb, currentColor 10%, transparent);
    }

    button svg {
      width: 22px;
      height: 22px;
    }

    .add-btn {
      color: var(--primary-color, #03a9f4);
    }
    .add-btn svg {
      width: 28px;
      height: 28px;
    }
  `];
__decorateClass$g([
  n2()
], CaleeBottomNav.prototype, "activeView", 2);
__decorateClass$g([
  n2({ type: Boolean })
], CaleeBottomNav.prototype, "addOpen", 2);
CaleeBottomNav = __decorateClass$g([
  t$2("calee-bottom-nav")
], CaleeBottomNav);
var __defProp$f = Object.defineProperty;
var __getOwnPropDesc$f = Object.getOwnPropertyDescriptor;
var __decorateClass$f = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$f(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$f(target, key, result);
  return result;
};
let CaleeLeftRail = class extends i$3 {
  constructor() {
    super(...arguments);
    this.activeView = "home";
    this.calendars = [];
    this.rawCalendars = [];
    this.routines = [];
    this.conflicts = [];
    this._expanded = false;
    this._calendarsOpen = true;
    this._routinesOpen = false;
    this._moreOpen = false;
    this._onMouseEnter = () => {
      this._expanded = true;
      this.setAttribute("expanded", "");
    };
    this._onMouseLeave = () => {
      this._expanded = false;
      this.removeAttribute("expanded");
    };
  }
  _navigate(view) {
    this.dispatchEvent(
      new CustomEvent("nav-change", {
        detail: { view },
        bubbles: true,
        composed: true
      })
    );
  }
  _openMore(sub) {
    this.dispatchEvent(
      new CustomEvent("open-more", {
        detail: { sub },
        bubbles: true,
        composed: true
      })
    );
  }
  _toggleCalendar(id) {
    this.dispatchEvent(
      new CustomEvent("toggle-calendar", {
        detail: { id },
        bubbles: true,
        composed: true
      })
    );
  }
  _executeRoutine(id) {
    this.dispatchEvent(
      new CustomEvent("routine-execute", {
        detail: { routineId: id },
        bubbles: true,
        composed: true
      })
    );
  }
  _openRoutineManager() {
    this.dispatchEvent(
      new CustomEvent("open-routine-manager", { bubbles: true, composed: true })
    );
  }
  _openCalendarManager() {
    this.dispatchEvent(
      new CustomEvent("open-calendar-manager", { bubbles: true, composed: true })
    );
  }
  _openSettings() {
    this.dispatchEvent(
      new CustomEvent("open-settings", { bubbles: true, composed: true })
    );
  }
  render() {
    return b`
      <!-- Main navigation -->
      <div class="section">
        <button class="nav-item" ?active=${this.activeView === "home"} aria-current=${this.activeView === "home" ? "page" : "false"} aria-label="Home"
          @click=${() => this._navigate("home")}>
          <svg data-motion-icon="home" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          <span class="nav-label">Home</span>
        </button>

        <button class="nav-item" ?active=${this.activeView === "calendar"} aria-current=${this.activeView === "calendar" ? "page" : "false"} aria-label="Calendar"
          @click=${() => this._navigate("calendar")}>
          <svg data-motion-icon="calendar" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          <span class="nav-label">Calendar</span>
        </button>

        <button class="nav-item" ?active=${this.activeView === "tasks"} aria-current=${this.activeView === "tasks" ? "page" : "false"} aria-label="Tasks"
          @click=${() => this._navigate("tasks")}>
          <svg data-motion-icon="check" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 11l3 3L22 4"></path>
            <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
          </svg>
          <span class="nav-label">Tasks</span>
        </button>

        <button class="nav-item" ?active=${this.activeView === "shopping"} aria-current=${this.activeView === "shopping" ? "page" : "false"} aria-label="Shopping"
          @click=${() => this._navigate("shopping")}>
          <svg data-motion-icon="cart" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"></path>
          </svg>
          <span class="nav-label">Shopping</span>
        </button>
      </div>

      <div class="divider"></div>

      <!-- Calendar toggles -->
      <div class="section">
        <div class="section-heading" role="button" tabindex="0"
          @click=${() => {
      this._calendarsOpen = !this._calendarsOpen;
    }}
          @keydown=${(e2) => {
      if (e2.key === "Enter" || e2.key === " ") {
        e2.preventDefault();
        this._calendarsOpen = !this._calendarsOpen;
      }
    }}>
          Calendars
          <span class="manage-link" role="button" tabindex="0"
            @click=${(e2) => {
      e2.stopPropagation();
      this._openCalendarManager();
    }}
            @keydown=${(e2) => {
      if (e2.key === "Enter" || e2.key === " ") {
        e2.preventDefault();
        e2.stopPropagation();
        this._openCalendarManager();
      }
    }}>Manage</span>
        </div>
        ${this._calendarsOpen ? this.calendars.map(
      (cal) => b`
            <div class="calendar-item" @click=${() => this._toggleCalendar(cal.id)}>
              <span class="calendar-dot ${cal.visible ? "" : "hidden"}" style="background: ${cal.color}"></span>
              <span class="cal-toggle-name">${cal.name}</span>
            </div>
          `
    ) : A}
      </div>

      <!-- Routines -->
      <div class="section">
        <div class="section-heading" role="button" tabindex="0"
          @click=${() => {
      this._routinesOpen = !this._routinesOpen;
    }}
          @keydown=${(e2) => {
      if (e2.key === "Enter" || e2.key === " ") {
        e2.preventDefault();
        this._routinesOpen = !this._routinesOpen;
      }
    }}>
          Routines
          <span class="manage-link" role="button" tabindex="0"
            @click=${(e2) => {
      e2.stopPropagation();
      this._openRoutineManager();
    }}
            @keydown=${(e2) => {
      if (e2.key === "Enter" || e2.key === " ") {
        e2.preventDefault();
        e2.stopPropagation();
        this._openRoutineManager();
      }
    }}>Manage</span>
        </div>
        ${this._routinesOpen ? this.routines.map(
      (r2) => b`
            <button class="nav-item nav-item-muted" @click=${() => this._executeRoutine(r2.id)} title="${r2.description || `Run ${r2.name}`}">
              <span data-motion-icon="turn" aria-hidden="true" style="font-size:16px;width:20px;text-align:center;flex-shrink:0;">${r2.emoji || "⚡"}</span>
              <span class="nav-label">${r2.name}</span>
            </button>
          `
    ) : A}
      </div>

      <div class="divider"></div>

      <!-- More section -->
      <div class="section">
        <div class="section-heading" role="button" tabindex="0"
          @click=${() => {
      this._moreOpen = !this._moreOpen;
    }}
          @keydown=${(e2) => {
      if (e2.key === "Enter" || e2.key === " ") {
        e2.preventDefault();
        this._moreOpen = !this._moreOpen;
      }
    }}>
          More
        </div>
        ${this._moreOpen ? b`
          <button aria-label="Year" class="nav-item nav-item-muted" @click=${() => this._openMore("year")}>
            <svg data-motion-icon="calendar" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="3" y1="10" x2="21" y2="10"></line>
              <line x1="3" y1="16" x2="21" y2="16"></line>
              <line x1="9" y1="4" x2="9" y2="22"></line>
              <line x1="15" y1="4" x2="15" y2="22"></line>
            </svg>
            <span class="nav-label">Year</span>
          </button>
          <button aria-label="Smart views" class="nav-item nav-item-muted" @click=${() => this._openMore("smart")}>
            <svg data-motion-icon="turn" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span class="nav-label">Smart Views</span>
          </button>
          <button aria-label="Data center" class="nav-item nav-item-muted" @click=${() => this._openMore("data-center")}>
            <svg data-motion-icon="rise" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
              <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
              <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
            </svg>
            <span class="nav-label">Data Center</span>
          </button>
          <button aria-label="Activity" class="nav-item nav-item-muted" @click=${() => this._openMore("activity")}>
            <svg data-motion-icon="rise" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
            </svg>
            <span class="nav-label">Activity</span>
          </button>
          <button aria-label="Recently deleted" class="nav-item nav-item-muted" @click=${() => this._openMore("deleted")}>
            <svg data-motion-icon="back" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"></path>
            </svg>
            <span class="nav-label">Recently Deleted</span>
          </button>
          ${this.conflicts.length > 0 ? b`
            <div style="display:flex;align-items:center;gap:8px;padding:6px 8px;">
              <svg data-motion-icon="check" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="var(--warning-color,#ff9800)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;flex-shrink:0;">
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"></path>
                <line x1="12" y1="9" x2="12" y2="13"></line>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
              </svg>
              <span class="nav-label" style="font-size:12px;color:var(--warning-color,#ff9800);font-weight:500;">${this.conflicts.length} conflict${this.conflicts.length === 1 ? "" : "s"}</span>
            </div>
          ` : A}
        ` : A}

        <button class="nav-item nav-item-muted" aria-label="Settings" @click=${this._openSettings}>
          <svg data-motion-icon="turn" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.32 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"></path>
          </svg>
          <span class="nav-label">Settings</span>
        </button>
      </div>
    `;
  }
  connectedCallback() {
    super.connectedCallback();
    this.addEventListener("mouseenter", this._onMouseEnter);
    this.addEventListener("mouseleave", this._onMouseLeave);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener("mouseenter", this._onMouseEnter);
    this.removeEventListener("mouseleave", this._onMouseLeave);
  }
};
CaleeLeftRail.styles = [iconMotionStyles, i$6`
    :host {
      display: flex;
      flex-direction: column;
      width: 56px;
      min-width: 56px;
      background: var(--sidebar-background-color, var(--card-background-color, #fff));
      border-right: 1px solid var(--divider-color, #e0e0e0);
      overflow-y: auto;
      overflow-x: hidden;
      z-index: 3;
      transition: width 0.2s ease, min-width 0.2s ease;
      padding: 8px 0;
    }

    :host([expanded]) {
      width: 220px;
      min-width: 220px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 16px;
      cursor: pointer;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 400;
      color: var(--primary-text-color, #212121);
      transition: background 0.15s;
      border: none;
      background: none;
      width: 100%;
      text-align: left;
      font-family: inherit;
      line-height: 1.3;
      white-space: nowrap;
      overflow: hidden;
    }

    :host(:not([expanded])) .nav-item {
      justify-content: center;
      padding: 8px 0;
    }

    :host(:not([expanded])) .nav-label,
    :host(:not([expanded])) .section-heading,
    :host(:not([expanded])) .cal-toggle-name,
    :host(:not([expanded])) .manage-link {
      display: none;
    }

    .nav-item:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
    }

    .nav-item[active] {
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent);
      color: var(--primary-color, #03a9f4);
      font-weight: 500;
    }

    .nav-item svg,
    .nav-icon {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      color: var(--secondary-text-color, #727272);
    }

    .nav-item[active] svg,
    .nav-item[active] .nav-icon {
      color: var(--primary-color, #03a9f4);
    }

    .nav-item-muted {
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
    }

    .nav-item-muted svg {
      width: 18px;
      height: 18px;
    }

    .section {
      padding: 0 8px;
      margin-bottom: 4px;
    }

    .section-heading {
      font-size: 10px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: var(--secondary-text-color, #727272);
      padding: 14px 8px 4px;
      margin: 0;
      cursor: pointer;
      user-select: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .section-heading .manage-link {
      font-size: 10px;
      font-weight: 500;
      color: var(--primary-color, #03a9f4);
      text-transform: none;
      letter-spacing: 0;
    }

    .calendar-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 5px 8px;
      cursor: pointer;
      border-radius: 6px;
      transition: background 0.15s;
      font-size: 13px;
    }

    :host(:not([expanded])) .calendar-item {
      justify-content: center;
      padding: 5px 0;
    }

    .calendar-item:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
    }

    .calendar-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      flex-shrink: 0;
      transition: opacity 0.15s;
    }

    .calendar-dot.hidden { opacity: 0.25; }

    .cal-toggle-name {
      font-size: 13px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .divider {
      height: 1px;
      margin: 8px 12px;
      background: var(--divider-color, #e0e0e0);
    }

    :host(:not([expanded])) .divider {
      margin: 8px 6px;
    }
  `];
__decorateClass$f([
  n2()
], CaleeLeftRail.prototype, "activeView", 2);
__decorateClass$f([
  n2({ type: Array })
], CaleeLeftRail.prototype, "calendars", 2);
__decorateClass$f([
  n2({ type: Array })
], CaleeLeftRail.prototype, "rawCalendars", 2);
__decorateClass$f([
  n2({ type: Array })
], CaleeLeftRail.prototype, "routines", 2);
__decorateClass$f([
  n2({ type: Array })
], CaleeLeftRail.prototype, "conflicts", 2);
__decorateClass$f([
  r()
], CaleeLeftRail.prototype, "_expanded", 2);
__decorateClass$f([
  r()
], CaleeLeftRail.prototype, "_calendarsOpen", 2);
__decorateClass$f([
  r()
], CaleeLeftRail.prototype, "_routinesOpen", 2);
__decorateClass$f([
  r()
], CaleeLeftRail.prototype, "_moreOpen", 2);
CaleeLeftRail = __decorateClass$f([
  t$2("calee-left-rail")
], CaleeLeftRail);
var __defProp$e = Object.defineProperty;
var __getOwnPropDesc$e = Object.getOwnPropertyDescriptor;
var __decorateClass$e = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$e(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$e(target, key, result);
  return result;
};
let CaleeDetailDrawer = class extends i$3 {
  constructor() {
    super(...arguments);
    this.item = null;
    this.itemType = null;
    this.open = false;
    this.calendars = [];
    this.lists = [];
    this.events = [];
    this.tasks = [];
    this.conflicts = [];
  }
  _close() {
    this.dispatchEvent(new CustomEvent("drawer-close", { bubbles: true, composed: true }));
  }
  _edit() {
    this.dispatchEvent(
      new CustomEvent("drawer-edit", {
        detail: { item: this.item, itemType: this.itemType },
        bubbles: true,
        composed: true
      })
    );
  }
  _delete() {
    this.dispatchEvent(
      new CustomEvent("drawer-delete", {
        detail: { item: this.item, itemType: this.itemType },
        bubbles: true,
        composed: true
      })
    );
  }
  _editOccurrence(action) {
    this.dispatchEvent(
      new CustomEvent("drawer-recurring-action", {
        detail: { event: this.item, action },
        bubbles: true,
        composed: true
      })
    );
  }
  render() {
    if (!this.open || !this.item) {
      this.setAttribute("hidden", "");
      return A;
    }
    this.removeAttribute("hidden");
    if (this.itemType === "event") {
      return this._renderEventDetail(this.item);
    }
    return this._renderTaskDetail(this.item);
  }
  _getCalendarMap() {
    const map = /* @__PURE__ */ new Map();
    for (const c2 of this.calendars) map.set(c2.id, c2);
    return map;
  }
  _renderEventDetail(event) {
    const calMap = this._getCalendarMap();
    const cal = calMap.get(event.calendar_id);
    const start = new Date(event.start);
    const end = new Date(event.end);
    const eventConflicts = this.conflicts.filter(
      (c2) => c2.eventA.id === event.id || c2.eventB.id === event.id
    );
    const conflictNames = eventConflicts.map((c2) => {
      const other = c2.eventA.id === event.id ? c2.eventB : c2.eventA;
      return other.title;
    });
    const dateOpts = { weekday: "short", month: "short", day: "numeric", year: "numeric" };
    const timeOpts = { hour: "numeric", minute: "2-digit" };
    const linkedTasks = this.tasks.filter(
      (t2) => t2.related_event_id === event.id && !t2.deleted_at
    );
    return b`
      <div class="drawer-header">
        <h3>Event</h3>
        <button class="close-btn" aria-label="Close details" @click=${this._close}><span data-motion-icon>&times;</span></button>
      </div>

      ${conflictNames.length > 0 ? b`
        <div class="conflict-banner">
          <strong>Conflict:</strong> Overlaps with ${conflictNames.join(", ")}
        </div>
      ` : A}

      <div class="field">
        <div class="field-label">Title</div>
        <div class="field-value">${event.title}</div>
      </div>

      <div class="field">
        <div class="field-label">Calendar</div>
        <div class="field-value">
          ${cal ? b`<span style="display:inline-flex;align-items:center;gap:6px;">
            <span style="width:8px;height:8px;border-radius:50%;background:${cal.color};display:inline-block;"></span>
            ${cal.name}
          </span>` : b`<span class="muted">Unknown</span>`}
        </div>
      </div>

      <div class="field">
        <div class="field-label">Start</div>
        <div class="field-value">
          ${event.all_day ? start.toLocaleDateString(void 0, dateOpts) : b`${start.toLocaleDateString(void 0, dateOpts)} at ${start.toLocaleTimeString(void 0, timeOpts)}`}
        </div>
      </div>

      <div class="field">
        <div class="field-label">End</div>
        <div class="field-value">
          ${event.all_day ? end.toLocaleDateString(void 0, dateOpts) : b`${end.toLocaleDateString(void 0, dateOpts)} at ${end.toLocaleTimeString(void 0, timeOpts)}`}
        </div>
      </div>

      ${event.recurrence_rule ? b`
        <div class="field">
          <div class="field-label">Recurrence</div>
          <div class="field-value"><span class="badge">${event.recurrence_rule}</span></div>
        </div>
      ` : A}

      <div class="field">
        <div class="field-label">Note</div>
        <div class="field-value ${event.note ? "" : "muted"}">${event.note || "No note"}</div>
      </div>

      ${event.source === "calee_meal_plan" ? b`
        <div class="actions">
          <button class="btn btn-edit" @click=${() => this.dispatchEvent(new CustomEvent("start-cooking", {
      detail: { event },
      bubbles: true,
      composed: true
    }))}>Start cooking</button>
        </div>` : A}

      ${linkedTasks.length > 0 ? b`
        <div class="field">
          <div class="field-label">Linked Tasks</div>
          ${linkedTasks.map(
      (t2) => b`<div class="field-value" style="margin-bottom:4px;">
              ${t2.completed ? b`<s>${t2.title}</s>` : t2.title}
            </div>`
    )}
        </div>
      ` : A}

      ${event.is_recurring_instance ? b`
        <div class="actions" style="flex-wrap:wrap;">
          <button class="btn btn-edit" @click=${() => this._editOccurrence("edit-this")}>Edit this occurrence</button>
          <button class="btn btn-edit" style="background:var(--secondary-text-color,#727272);" @click=${() => this._editOccurrence("edit-all")}>Edit all</button>
          <button class="btn btn-delete" @click=${() => this._editOccurrence("delete-this")}>Delete this occurrence</button>
          <button class="btn btn-delete" @click=${() => this._editOccurrence("delete-all")}>Delete all</button>
        </div>
      ` : b`
        <div class="actions">
          <button class="btn btn-edit" @click=${this._edit}>Edit</button>
          <button class="btn btn-delete" @click=${this._delete}>Delete</button>
        </div>
      `}
    `;
  }
  _renderTaskDetail(task) {
    const list = this.lists.find((l2) => l2.id === task.list_id);
    const linkedEvent = task.related_event_id ? this.events.find((e2) => e2.id === task.related_event_id) : null;
    return b`
      <div class="drawer-header">
        <h3>Task</h3>
        <button class="close-btn" aria-label="Close details" @click=${this._close}><span data-motion-icon>&times;</span></button>
      </div>

      <div class="field">
        <div class="field-label">Title</div>
        <div class="field-value">${task.completed ? b`<s>${task.title}</s>` : task.title}</div>
      </div>

      <div class="field">
        <div class="field-label">List</div>
        <div class="field-value">${list?.name ?? task.list_id}</div>
      </div>

      ${task.due ? b`
        <div class="field">
          <div class="field-label">Due Date</div>
          <div class="field-value">
            ${(/* @__PURE__ */ new Date(task.due + "T00:00:00")).toLocaleDateString(void 0, {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    })}
          </div>
        </div>
      ` : A}

      ${task.recurrence_rule ? b`
        <div class="field">
          <div class="field-label">Recurrence</div>
          <div class="field-value"><span class="badge">${task.recurrence_rule}</span></div>
        </div>
      ` : A}

      <div class="field">
        <div class="field-label">Note</div>
        <div class="field-value ${task.note ? "" : "muted"}">${task.note || "No note"}</div>
      </div>

      ${linkedEvent ? b`
        <div class="field">
          <div class="field-label">Linked Event</div>
          <div class="field-value">${linkedEvent.title}</div>
        </div>
      ` : A}

      <div class="actions">
        <button class="btn btn-edit" @click=${this._edit}>Open in Tasks</button>
        <button class="btn btn-delete" @click=${this._delete}>Delete</button>
      </div>
    `;
  }
};
CaleeDetailDrawer.styles = [iconMotionStyles, i$6`
    :host {
      display: block;
      width: 360px;
      min-width: 360px;
      background: var(--card-background-color, #fff);
      border-left: 1px solid var(--divider-color, #e0e0e0);
      overflow-y: auto;
      padding: 20px;
      transition: width 0.2s ease, min-width 0.2s ease;
      z-index: 3;
    }

    :host([hidden]) {
      width: 0;
      min-width: 0;
      padding: 0;
      overflow: hidden;
      border-left-width: 0;
    }

    .drawer-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 16px;
    }

    .drawer-header h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
    }

    .close-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px 6px;
      border-radius: 6px;
      font-size: 18px;
      line-height: 1;
      color: var(--secondary-text-color, #757575);
      transition: background 0.15s, color 0.15s;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .close-btn:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      color: var(--primary-text-color, #212121);
    }

    .field {
      margin-bottom: 14px;
    }

    .field-label {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      color: var(--secondary-text-color, #757575);
      margin-bottom: 4px;
    }

    .field-value {
      font-size: 14px;
      color: var(--primary-text-color, #212121);
      line-height: 1.4;
    }

    .field-value.muted {
      color: var(--secondary-text-color, #757575);
      font-style: italic;
    }

    .actions {
      display: flex;
      gap: 8px;
      margin-top: 20px;
      padding-top: 16px;
      border-top: 1px solid var(--divider-color, #e0e0e0);
    }

    .btn {
      font-size: 13px;
      font-weight: 500;
      padding: 6px 16px;
      border-radius: 6px;
      cursor: pointer;
      border: none;
      transition: background 0.15s, color 0.15s;
      font-family: inherit;
    }

    .btn-edit {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    .btn-edit:hover { filter: brightness(1.1); }

    .btn-delete {
      background: transparent;
      color: var(--error-color, #f44336);
      border: 1px solid var(--error-color, #f44336);
    }
    .btn-delete:hover {
      background: color-mix(in srgb, var(--error-color, #f44336) 10%, transparent);
    }

    .badge {
      display: inline-block;
      font-size: 11px;
      font-weight: 500;
      padding: 2px 8px;
      border-radius: 4px;
      background: var(--secondary-background-color, #f0f0f0);
      color: var(--secondary-text-color, #757575);
    }

    .conflict-banner {
      background: color-mix(in srgb, var(--warning-color, #ff9800) 12%, transparent);
      border: 1px solid var(--warning-color, #ff9800);
      border-radius: 8px;
      padding: 8px 12px;
      margin-bottom: 12px;
      font-size: 12px;
      color: var(--primary-text-color, #212121);
    }

    .conflict-banner strong {
      color: var(--warning-color, #ff9800);
    }

    @media (min-width: 768px) and (max-width: 1024px) {
      :host {
        width: 300px;
        min-width: 300px;
      }
    }

    @media (max-width: 767px) {
      :host {
        display: none;
      }
    }
  `];
__decorateClass$e([
  n2({ attribute: false })
], CaleeDetailDrawer.prototype, "item", 2);
__decorateClass$e([
  n2()
], CaleeDetailDrawer.prototype, "itemType", 2);
__decorateClass$e([
  n2({ type: Boolean })
], CaleeDetailDrawer.prototype, "open", 2);
__decorateClass$e([
  n2({ attribute: false })
], CaleeDetailDrawer.prototype, "calendars", 2);
__decorateClass$e([
  n2({ attribute: false })
], CaleeDetailDrawer.prototype, "lists", 2);
__decorateClass$e([
  n2({ attribute: false })
], CaleeDetailDrawer.prototype, "events", 2);
__decorateClass$e([
  n2({ attribute: false })
], CaleeDetailDrawer.prototype, "tasks", 2);
__decorateClass$e([
  n2({ attribute: false })
], CaleeDetailDrawer.prototype, "conflicts", 2);
CaleeDetailDrawer = __decorateClass$e([
  t$2("calee-detail-drawer")
], CaleeDetailDrawer);
var __defProp$d = Object.defineProperty;
var __getOwnPropDesc$d = Object.getOwnPropertyDescriptor;
var __decorateClass$d = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$d(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$d(target, key, result);
  return result;
};
let CaleePresenceCard = class extends i$3 {
  constructor() {
    super(...arguments);
    this.states = {};
    this.hiddenPeople = [];
  }
  render() {
    const available = presencePeople(this.states);
    const people = available.filter(({ id }) => !this.hiddenPeople.includes(id));
    return b`
      <section class="card" aria-labelledby="presence-title">
        <h2 id="presence-title">Who’s home?</h2>
        ${people.length ? b`
          <ul>
            ${people.map(({ name, state }) => {
      const unavailable = !state || state === "unknown" || state === "unavailable";
      const status = state === "home" ? "home" : unavailable ? "unknown" : "away";
      return b`
              <li class=${status}>
                <span class="avatar" aria-hidden="true">${name.split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join("").toUpperCase()}</span>
                <div>
                  <div class="name">${name}</div>
                  <div class="state"><span class="dot" aria-hidden="true"></span>
                    ${status === "home" ? "Home" : status === "away" ? "Away" : "Status unavailable"}
                  </div>
                </div>
              </li>
              `;
    })}
          </ul>
        ` : b`<p class="empty">${available.length ? "No people selected. Choose who to show in Calee Settings." : "Add people with device trackers in Home Assistant to see who’s home."}</p>`}
      </section>
    `;
  }
};
CaleePresenceCard.styles = i$6`
    :host {
      display: block;
      color: var(--primary-text-color);
    }

    .card {
      padding: 16px;
      border: 1px solid var(--divider-color, #dce6e3);
      border-radius: 18px;
      background: color-mix(in srgb, var(--success-color, #28a785) 6%, var(--card-background-color, white));
    }

    h2 { margin: 0 0 10px; font-size: 15px; line-height: 1.2; }

    ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(155px, 100%), 1fr));
      padding: 0;
      margin: 0;
      gap: 8px;
      list-style: none;
    }

    li {
      display: flex;
      align-items: center;
      min-width: 0;
      gap: 10px;
      padding: 9px;
      border-radius: 12px;
      background: var(--card-background-color, white);
    }

    .avatar {
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      flex-shrink: 0;
      border-radius: 50%;
      background: color-mix(in srgb, var(--primary-color, #177f73) 13%, var(--card-background-color, #fff));
      color: var(--primary-text-color, #182924);
      font-size: 13px;
      font-weight: 700;
    }

    .name { font-size: 13px; font-weight: 650; overflow-wrap: anywhere; }
    .state { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--secondary-text-color, #58645e); }
    .dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
    .home .dot { background: var(--success-color, #17835f); box-shadow: 0 0 7px color-mix(in srgb, var(--success-color, #17835f) 55%, transparent); }
    @media (prefers-reduced-motion: no-preference) {
      .home .dot { animation: presence-arrive 480ms ease-out; }
      @keyframes presence-arrive {
        45% {
          scale: 1.45;
          box-shadow: 0 0 12px var(--success-color, #17835f);
        }
      }
    }
    .unknown .dot { background: var(--warning-color, #c9841a); }
    .empty { margin: 0; font-size: 13px; color: var(--secondary-text-color, #58645e); }
  `;
__decorateClass$d([
  n2({ attribute: false })
], CaleePresenceCard.prototype, "states", 2);
__decorateClass$d([
  n2({ attribute: false })
], CaleePresenceCard.prototype, "hiddenPeople", 2);
CaleePresenceCard = __decorateClass$d([
  t$2("calee-presence-card")
], CaleePresenceCard);
var __defProp$c = Object.defineProperty;
var __getOwnPropDesc$c = Object.getOwnPropertyDescriptor;
var __decorateClass$c = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$c(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$c(target, key, result);
  return result;
};
function todayISO$2() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function startOfDay(iso) {
  return (/* @__PURE__ */ new Date(`${iso}T00:00:00`)).getTime();
}
function addDaysISO(iso, days) {
  const date = /* @__PURE__ */ new Date(`${iso}T12:00:00`);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}
function sameDay(a2, b2) {
  return a2.slice(0, 10) === b2.slice(0, 10);
}
function isTomorrow(iso) {
  const d2 = /* @__PURE__ */ new Date();
  d2.setDate(d2.getDate() + 1);
  return sameDay(iso, d2.toISOString());
}
function formatTime(iso) {
  return new Date(iso).toLocaleTimeString(void 0, {
    hour: "numeric",
    minute: "2-digit"
  });
}
function formatShortDate(iso) {
  return (/* @__PURE__ */ new Date(`${iso}T00:00:00`)).toLocaleDateString(void 0, {
    weekday: "short",
    month: "short",
    day: "numeric"
  });
}
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function shiftLikeText(value) {
  return /(^|[^a-z0-9])shifts?([^a-z0-9]|$)/i.test(value ?? "");
}
function formatMinutesLabel(totalMinutes) {
  if (totalMinutes <= 1) return "Ending soon";
  if (totalMinutes < 60) return `${totalMinutes}m left`;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return minutes > 0 ? `${hours}h ${minutes}m left` : `${hours}h left`;
}
function calendarColor(calendars, calendarId) {
  const color = calendars.get(calendarId)?.color?.trim() ?? "";
  if (/^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(color)) return color;
  if (/^(?:rgb|hsl)a?\(\s*[-\d.%\s,]+\)$/i.test(color)) return color;
  if (/^[a-z]+$/i.test(color)) return color;
  return "var(--primary-color, #03a9f4)";
}
function calendarName(calendars, calendarId) {
  return calendars.get(calendarId)?.name ?? calendarId;
}
function taskDueBucket(task) {
  if (!task.due) return "later";
  const today = todayISO$2();
  const due = task.due.slice(0, 10);
  if (due < today) return "overdue";
  if (due === today) return "today";
  return due <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1e3).toISOString().slice(0, 10) ? "upcoming" : "later";
}
function taskPriorityScore(task) {
  const bucket = taskDueBucket(task);
  if (bucket === "overdue") return 0;
  if (bucket === "today") return 1;
  if (bucket === "upcoming") return 2;
  return 3;
}
function friendlyWeatherState(state) {
  return state.replace(/[_-]/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/\b\w/g, (char) => char.toUpperCase());
}
function weatherIcon(state) {
  const normalized = state.toLowerCase();
  if (normalized.includes("lightning") || normalized.includes("thunder")) return "⛈";
  if (normalized.includes("rain") || normalized.includes("pouring")) return "🌧";
  if (normalized.includes("snow")) return "❄";
  if (normalized.includes("fog")) return "🌫";
  if (normalized.includes("wind")) return "💨";
  if (normalized.includes("partly")) return "⛅";
  if (normalized.includes("cloud")) return "☁";
  if (normalized.includes("sun") || normalized === "clear-night" || normalized === "sunny") return "☀";
  return "⛅";
}
function weatherSurface(hass) {
  const entities = Object.entries(hass?.states ?? {}).filter(([entityId]) => entityId.startsWith("weather."));
  const first = entities[0]?.[1];
  if (!first) {
    return {
      icon: "⛅",
      title: "No weather entity found",
      subtitle: "Add a Home Assistant weather entity to show today's forecast here."
    };
  }
  const condition = friendlyWeatherState(first.state || "Unknown");
  const temperature = typeof first.attributes.temperature === "number" ? `${Math.round(first.attributes.temperature)}${String(first.attributes.temperature_unit ?? "°")}` : condition;
  return {
    icon: weatherIcon(first.state || ""),
    title: temperature,
    subtitle: `${condition} · Live from Home Assistant`
  };
}
let CaleeHomePage = class extends i$3 {
  constructor() {
    super(...arguments);
    this.hass = null;
    this.events = [];
    this.tasks = [];
    this.calendars = /* @__PURE__ */ new Map();
    this.lists = [];
    this.routines = [];
    this.enabledCalendarIds = /* @__PURE__ */ new Set();
    this.currentDate = todayISO$2();
    this.narrow = false;
    this.weekStart = "monday";
    this.showPresence = true;
    this.hiddenPeople = [];
    this.timelineExpanded = false;
    this._clockTimer = null;
  }
  get _visibleCalendars() {
    const ids = this.enabledCalendarIds;
    const calendars = [...this.calendars.values()];
    return ids.size > 0 ? calendars.filter((cal) => ids.has(cal.id)) : calendars;
  }
  get _shoppingListIds() {
    return new Set(this.lists.filter((list) => list.list_type === "shopping").map((list) => list.id));
  }
  connectedCallback() {
    super.connectedCallback();
    this._clockTimer = window.setInterval(() => this.requestUpdate(), 6e4);
  }
  disconnectedCallback() {
    if (this._clockTimer != null) {
      window.clearInterval(this._clockTimer);
      this._clockTimer = null;
    }
    super.disconnectedCallback();
  }
  get _shoppingTasks() {
    const shoppingIds = this._shoppingListIds;
    return this.tasks.filter((task) => shoppingIds.has(task.list_id));
  }
  get _heroStats() {
    return [
      { icon: "◷", value: `${this._visibleCalendars.length}`, label: "calendars", destination: "calendar" },
      { icon: "✓", value: `${this._dueTasks.length}`, label: "tasks", destination: "tasks" },
      { icon: "🛒", value: `${this._shoppingSummary.count}`, label: "items", destination: "shopping" },
      { icon: "↻", value: `${this._routineCount}`, label: "routines", destination: "more" }
    ];
  }
  get _weatherSurface() {
    return weatherSurface(this.hass);
  }
  get _standardTasks() {
    const shoppingIds = this._shoppingListIds;
    return this.tasks.filter((task) => !shoppingIds.has(task.list_id) && !task.completed);
  }
  _isShiftEvent(event) {
    const calendar = this.calendars.get(event.calendar_id);
    return event.calendar_id === "work_shifts" || shiftLikeText(calendar?.name) || shiftLikeText(event.calendar_id);
  }
  get _activeEventProgress() {
    const now = Date.now();
    return this.events.filter((event) => !event.deleted_at).filter((event) => !event.all_day).filter((event) => {
      if (this.enabledCalendarIds.size === 0) return true;
      return this.enabledCalendarIds.has(event.calendar_id);
    }).filter((event) => !this._isShiftEvent(event)).map((event) => {
      const start = new Date(event.start).getTime();
      const end = new Date(event.end).getTime();
      if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return null;
      if (start > now || end <= now) return null;
      const progress = clamp((now - start) / (end - start) * 100, 0, 100);
      const remainingMinutes = Math.max(0, Math.ceil((end - now) / 6e4));
      return {
        event,
        progress,
        remainingLabel: formatMinutesLabel(remainingMinutes)
      };
    }).filter((item) => item !== null).sort((a2, b2) => new Date(a2.event.end).getTime() - new Date(b2.event.end).getTime()).slice(0, 3);
  }
  get _upcomingEvents() {
    const now = Date.now();
    const endDate = this.timelineExpanded ? addDaysISO(this.currentDate, 6) : addDaysISO(this.currentDate, 1);
    const currentStart = startOfDay(this.currentDate);
    const endStart = startOfDay(endDate);
    return this.events.filter((event) => !event.deleted_at).filter((event) => {
      if (this.enabledCalendarIds.size === 0) return true;
      return this.enabledCalendarIds.has(event.calendar_id);
    }).filter((event) => {
      const eventDate = event.start.slice(0, 10);
      const eventStart = new Date(event.start).getTime();
      const eventDay = startOfDay(eventDate);
      if (eventDay < currentStart || eventDay > endStart) return false;
      if (sameDay(eventDate, this.currentDate) && eventStart < now) return false;
      return true;
    }).sort((a2, b2) => new Date(a2.start).getTime() - new Date(b2.start).getTime()).slice(0, this.timelineExpanded ? 24 : 8);
  }
  get _timelineDays() {
    const grouped = /* @__PURE__ */ new Map();
    for (const event of this._upcomingEvents) {
      const date = event.start.slice(0, 10);
      const bucket = grouped.get(date) ?? [];
      bucket.push(event);
      grouped.set(date, bucket);
    }
    return [...grouped.entries()].sort(([a2], [b2]) => a2.localeCompare(b2)).map(([date, items]) => ({
      date,
      dayLabel: this._dayLabel(date),
      items
    }));
  }
  get _nextShift() {
    const shiftCalendars = [...this.calendars.values()].filter((calendar) => calendar.id === "work_shifts" || /shift/i.test(calendar.name)).map((calendar) => calendar.id);
    const pool = this.events.filter((event) => !event.deleted_at).filter((event) => {
      if (this.enabledCalendarIds.size === 0) return true;
      return this.enabledCalendarIds.has(event.calendar_id);
    }).filter((event) => shiftCalendars.length === 0 || shiftCalendars.includes(event.calendar_id)).filter((event) => new Date(event.start).getTime() >= Date.now()).sort((a2, b2) => new Date(a2.start).getTime() - new Date(b2.start).getTime());
    return pool[0] ?? null;
  }
  get _dueTasks() {
    return this._standardTasks.slice().sort((a2, b2) => taskPriorityScore(a2) - taskPriorityScore(b2) || (a2.due ?? "").localeCompare(b2.due ?? "") || a2.title.localeCompare(b2.title)).slice(0, 6);
  }
  get _shoppingSummary() {
    return { count: this._shoppingTasks.filter((task) => !task.completed).length };
  }
  get _shoppingPreview() {
    return this._shoppingTasks.filter((task) => !task.completed).sort((a2, b2) => a2.title.localeCompare(b2.title)).slice(0, 4);
  }
  _openGroceryEntry() {
    this.dispatchEvent(new CustomEvent("add-groceries", { bubbles: true, composed: true }));
  }
  get _routineCount() {
    return this.routines.length;
  }
  _dayLabel(iso) {
    const today = todayISO$2();
    if (sameDay(iso, today)) return "Today";
    if (isTomorrow(iso)) return "Tomorrow";
    return formatShortDate(iso);
  }
  _dispatchEventSelect(event) {
    this.dispatchEvent(
      new CustomEvent("event-select", {
        detail: { event },
        bubbles: true,
        composed: true
      })
    );
  }
  _dispatchTaskClick(task) {
    this.dispatchEvent(
      new CustomEvent("task-click", {
        detail: { task },
        bubbles: true,
        composed: true
      })
    );
  }
  _dispatchRoutineExecute(routine) {
    this.dispatchEvent(
      new CustomEvent("routine-execute", {
        detail: { routineId: routine.id, routine },
        bubbles: true,
        composed: true
      })
    );
  }
  _dispatchNavigate(view) {
    this.dispatchEvent(
      new CustomEvent("nav-change", {
        detail: { view },
        bubbles: true,
        composed: true
      })
    );
  }
  _toggleTimeline() {
    this.timelineExpanded = !this.timelineExpanded;
  }
  _completeTask(task) {
    this.dispatchEvent(new CustomEvent("task-complete", {
      detail: { taskId: task.id },
      bubbles: true,
      composed: true
    }));
  }
  _renderTonight() {
    const timeZone = this.hass?.config?.time_zone;
    const todayFormat = new Intl.DateTimeFormat(void 0, { timeZone, year: "numeric", month: "numeric", day: "numeric" });
    const clock = new Intl.DateTimeFormat(void 0, { timeZone, hour: "numeric", minute: "2-digit" });
    const today = todayFormat.format(/* @__PURE__ */ new Date());
    const dinners = this.events.filter((event) => event.source === "calee_meal_plan" && event.external_id?.endsWith(":dinner") && !event.deleted_at && (!this.enabledCalendarIds.size || this.enabledCalendarIds.has(event.calendar_id)) && todayFormat.format(new Date(event.start)) === today).sort((a2, b2) => Date.parse(a2.start) - Date.parse(b2.start) || a2.title.localeCompare(b2.title));
    const task = this._dueTasks[0];
    if (!dinners.length && !task) return A;
    return b`
      <section class="tonight" aria-labelledby="tonight-title">
        <h2 id="tonight-title">Tonight</h2>
        ${dinners.map((event) => {
      const firstLine = event.note.split("\n", 1)[0];
      const served = /^Serve .*leftover portions set aside from |^\d+ portions from meal prep on /u.test(firstLine);
      return b`
            <div class="tonight-row">
              <div class="tonight-copy">
                <strong>${event.title.replace(/^Dinner · /u, "")}</strong>
                <div class="tonight-sub">${event.all_day ? "Dinner" : clock.format(new Date(event.start))}${served ? ` · ${firstLine}` : ""}</div>
              </div>
              <button class="done-button tonight-action" @click=${() => this.dispatchEvent(new CustomEvent("start-cooking", {
        detail: { event },
        bubbles: true,
        composed: true
      }))}>${served ? "Open serving guide" : "Start cooking"}</button>
            </div>
          `;
    })}
        ${task ? b`
          <div class="tonight-row ${dinners.length ? "tonight-task" : ""}">
            <div class="tonight-copy">
              <div class="tonight-sub">Up next</div>
              <strong>${task.title}</strong>
            </div>
            <button class="done-button" aria-label=${`Mark ${task.title} done`} @click=${() => this._completeTask(task)}>Done</button>
          </div>
        ` : A}
      </section>
    `;
  }
  render() {
    const shopping = this._shoppingSummary;
    const weather = this._weatherSurface;
    const activeEventProgress = this._activeEventProgress;
    const timelineLabel = this.timelineExpanded ? "This week" : "Today + tomorrow";
    const timelineToggleLabel = this.timelineExpanded ? "Show today + tomorrow" : "Expand for the week";
    return b`
      <div class="shell">
        <section class="hero" aria-label="Overview summary">
          <div class="hero-main">
            <div class="hero-top">
              <div class="hero-kicker">Home</div>
              <h1 class="hero-title">${formatShortDate(this.currentDate)}</h1>
              ${this._renderTonight()}
              ${this.showPresence ? b`
                <calee-presence-card .states=${this.hass?.states ?? {}} .hiddenPeople=${this.hiddenPeople}></calee-presence-card>
              ` : A}
              <div class="weather-card">
                <div data-motion-icon data-motion-enter class="weather-icon" aria-hidden="true">${weather.icon}</div>
                <div class="weather-main">
                  <div class="weather-title">Today's weather</div>
                  <div class="weather-subtitle">${weather.title} · ${weather.subtitle}</div>
                </div>
              </div>

              ${activeEventProgress.length > 0 ? b`
                    <div class="live-events-card">
                      <div class="live-events-head">
                        <div class="live-events-copy">
                          <div class="live-events-title">Happening now</div>
                          <div class="live-events-subtitle">Live progress for current non-shift events</div>
                        </div>
                        <button class="section-chip-link" @click=${() => this._dispatchNavigate("calendar")}>
                          <span data-motion-icon class="section-chip-icon" aria-hidden="true">◷</span>
                          <span><strong>${activeEventProgress.length}</strong></span>
                          <span class="section-chip-label">live</span>
                        </button>
                      </div>
                      <div class="live-events-list">
                        ${activeEventProgress.map(
      ({ event, progress, remainingLabel }) => b`
                            <button class="live-event-button" @click=${() => this._dispatchEventSelect(event)}>
                              <div class="live-event-row">
                                <div class="live-event-title">${event.title}</div>
                                <span class="badge">${remainingLabel}</span>
                              </div>
                              <div class="live-event-sub">
                                ${calendarName(this.calendars, event.calendar_id)} · ${formatTime(event.start)} - ${formatTime(event.end)}
                              </div>
                              <div class="live-progress-track" aria-hidden="true">
                                <div
                                  class="live-progress-fill"
                                  style=${`width:${progress}%; --progress-color:${calendarColor(this.calendars, event.calendar_id)};`}
                                ></div>
                              </div>
                            </button>
                          `
    )}
                      </div>
                    </div>
                  ` : A}
            </div>

            <div class="hero-stats" aria-label="Quick destinations">
              ${this._heroStats.map(
      (stat) => b`
                  <button class="hero-stat" @click=${() => this._dispatchNavigate(stat.destination)} aria-label=${`Open ${stat.label}`}>
                    <span data-motion-icon=${stat.destination === "shopping" ? "cart" : stat.destination === "calendar" ? "calendar" : stat.destination === "tasks" ? "check" : "turn"} class="hero-stat-icon" aria-hidden="true">${stat.icon}</span>
                    <span class="hero-stat-copy">
                      <strong>${stat.value}</strong>
                      <span>${stat.label}</span>
                    </span>
                  </button>
                `
    )}
            </div>
          </div>

          <div class="hero-side panel-card timeline-card">
            <div class="timeline-head">
              <div class="timeline-title-wrap">
                <h2 class="timeline-title">Upcoming Timeline</h2>
                <div class="timeline-range">${timelineLabel}</div>
              </div>
              <button class="timeline-action" @click=${() => this._toggleTimeline()}>${timelineToggleLabel}</button>
            </div>

            <div class="panel-meta">
              <button class="section-chip-link" @click=${() => this._dispatchNavigate("calendar")}>
                <span data-motion-icon class="section-chip-icon" aria-hidden="true">◷</span>
                <span><strong>${this._upcomingEvents.length}</strong></span>
                <span class="section-chip-label">events</span>
              </button>
            </div>

            ${this._timelineDays.length > 0 ? b`
                  <div class="timeline">
                    ${this._timelineDays.map(
      (day) => b`
                        <div class="timeline-day">
                          <div class="timeline-day-label">
                            <span>${day.dayLabel}</span>
                            <span class="timeline-day-count">${day.items.length}</span>
                          </div>
                          ${day.items.map(
        (event) => b`
                              <button class="timeline-item" @click=${() => this._dispatchEventSelect(event)}>
                                <span class="event-dot" style="background:${calendarColor(this.calendars, event.calendar_id)}"></span>
                                <div class="timeline-main">
                                  <div class="timeline-title">${event.title}</div>
                                  <div class="timeline-sub">
                                    ${event.all_day ? "All day" : formatTime(event.start)}
                                    ${calendarName(this.calendars, event.calendar_id) ? b`<span> · ${calendarName(this.calendars, event.calendar_id)}</span>` : A}
                                  </div>
                                </div>
                                <span class="badge">${event.all_day ? "All day" : formatTime(event.start)}</span>
                              </button>
                            `
      )}
                        </div>
                      `
    )}
                  </div>
                ` : b`<div class="section-empty">No upcoming events in the current window.</div>`}
          </div>
        </section>

        <section class="grid">
          <article class="panel-card" data-wide="true">
            <div class="panel-head">
              <h2 class="panel-title">Due Tasks</h2>
              <div class="panel-meta">
                <button class="section-chip-link" @click=${() => this._dispatchNavigate("tasks")}>
                  <span data-motion-icon class="section-chip-icon" aria-hidden="true">✓</span>
                  <span><strong>${this._dueTasks.length}</strong></span>
                  <span class="section-chip-label">shown</span>
                </button>
              </div>
            </div>
            ${this._dueTasks.length > 0 ? b`
                  <div class="stack">
                    ${this._dueTasks.map(
      (task) => {
        const bucket = taskDueBucket(task);
        const listName = this.lists.find((list) => list.id === task.list_id)?.name ?? task.list_id;
        return b`
                          <div class="due-task-row">
                            <button class="task-item" @click=${() => this._dispatchTaskClick(task)}>
                              <span class="task-dot" style="background:${bucket === "overdue" ? "var(--error-color, #f44336)" : bucket === "today" ? "var(--warning-color, #ff9800)" : "var(--primary-color, #03a9f4)"}"></span>
                              <div class="task-main">
                                <div class="task-main-row">
                                  <div class="task-title">${task.title}</div>
                                  <span class="badge">${bucket === "overdue" ? "Overdue" : bucket === "today" ? "Today" : bucket === "upcoming" ? "Soon" : "Later"}</span>
                                </div>
                                <div class="task-sub">${listName}${task.due ? b` · ${task.due.slice(0, 10) === todayISO$2() ? "Today" : formatShortDate(task.due)}` : A}</div>
                              </div>
                            </button>
                            <button class="done-button" aria-label=${`Mark ${task.title} done`}
                              @click=${() => this._completeTask(task)}>Done</button>
                          </div>
                        `;
      }
    )}
                  </div>
                ` : b`<div class="section-empty">No pending tasks in the current standard lists.</div>`}
          </article>

          <article class="panel-card">
            <div class="panel-head">
              <h2 class="panel-title">Shopping</h2>
              <div class="panel-meta">
                <button class="section-chip-link" @click=${() => this._dispatchNavigate("shopping")}>
                  <span><strong>${shopping.count}</strong></span>
                  <span class="section-chip-label">to buy</span>
                </button>
              </div>
            </div>
            <div class="home-actions">
              <button class="section-chip-link" @click=${this._openGroceryEntry}><span data-motion-icon="cart" aria-hidden="true">🛒</span> Add groceries</button>
              <button class="section-chip-link" @click=${() => this._dispatchNavigate("recipes")}>Recipes</button>
            </div>
            ${this._shoppingPreview.length ? b`<div class="stack" style="margin-top: 12px">
                  ${this._shoppingPreview.map((task) => b`
                    <button class="shopping-item" @click=${() => this._dispatchNavigate("shopping")}>
                      <span class="shopping-title">${task.title}</span>
                      <span class="shopping-sub">${task.quantity ?? 1} ${task.unit ?? ""}</span>
                    </button>
                  `)}
                </div>` : b`<div class="section-empty">Nothing to buy yet.</div>`}
          </article>

          <article class="panel-card">
            <div class="panel-head">
              <h2 class="panel-title">Routines</h2>
              <div class="panel-meta">
                <button class="section-chip-link" @click=${() => this._dispatchNavigate("more")}>
                  <span data-motion-icon class="section-chip-icon" aria-hidden="true">↻</span>
                  <span><strong>${this._routineCount}</strong></span>
                  <span class="section-chip-label">available</span>
                </button>
              </div>
            </div>
            ${this.routines.length > 0 ? b`
                  <div class="routine-grid">
                    ${this.routines.map(
      (routine) => b`
                        <button class="routine-item" @click=${() => this._dispatchRoutineExecute(routine)}>
                          <span data-motion-icon="turn" class="routine-emoji">${routine.emoji || "⚡"}</span>
                          <div class="routine-main">
                            <div class="routine-main-row">
                              <div class="routine-title">${routine.name}</div>
                              <span class="badge">${routine.tasks.length} tasks</span>
                            </div>
                            <div class="routine-sub">${routine.description || "Quick routine"}</div>
                          </div>
                        </button>
                      `
    )}
                  </div>
                ` : b`<div class="section-empty">No routines configured yet.</div>`}
          </article>
        </section>

      </div>
    `;
  }
};
CaleeHomePage.styles = [iconMotionStyles, i$6`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
      color: var(--primary-text-color, #212121);
      background:
        radial-gradient(circle at top left, rgba(3, 169, 244, 0.08), transparent 28%),
        radial-gradient(circle at top right, rgba(76, 175, 80, 0.07), transparent 24%),
        var(--primary-background-color, #fafafa);
    }

    .shell {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 16px;
      min-height: 0;
      overflow: auto;
    }

    .hero {
      display: grid;
      gap: 12px;
      grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.9fr);
      align-items: stretch;
    }

    .hero-main,
    .hero-side,
    .panel-card {
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 18px;
      box-shadow: 0 1px 8px rgba(0, 0, 0, 0.04);
    }

    .hero-main {
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      background:
        linear-gradient(135deg, rgba(3, 169, 244, 0.08), transparent 42%),
        var(--card-background-color, #fff);
    }

    .hero-kicker {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: var(--secondary-text-color, #757575);
    }

    .hero-title {
      margin: 4px 0 6px;
      font-size: 26px;
      line-height: 1.08;
      font-weight: 700;
      letter-spacing: -0.6px;
    }

    .hero-subtitle {
      font-size: 14px;
      color: var(--secondary-text-color, #666);
      max-width: 54ch;
    }

    .hero-top {
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 0;
    }

    .weather-card {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 14px;
      border-radius: 16px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: color-mix(in srgb, var(--secondary-background-color, #f4f4f4) 70%, transparent);
    }

    .weather-icon {
      width: 38px;
      height: 38px;
      border-radius: 12px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 12%, transparent);
      color: var(--primary-color, #03a9f4);
      font-size: 18px;
      flex-shrink: 0;
    }

    .weather-main {
      min-width: 0;
      flex: 1;
    }

    .weather-title {
      font-size: 13px;
      font-weight: 700;
      color: var(--primary-text-color, #212121);
      margin: 0;
    }

    .weather-subtitle {
      margin-top: 2px;
      font-size: 12px;
      color: var(--secondary-text-color, #666);
    }

    .hero-stats {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .live-events-card {
      display: grid;
      gap: 10px;
      padding: 14px;
      border-radius: 16px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background:
        linear-gradient(180deg, color-mix(in srgb, var(--success-color, #4caf50) 7%, transparent), transparent 70%),
        color-mix(in srgb, var(--secondary-background-color, #f4f4f4) 68%, transparent);
    }

    .live-events-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
    }

    .live-events-copy {
      min-width: 0;
    }

    .live-events-title {
      font-size: 13px;
      font-weight: 700;
      color: var(--primary-text-color, #212121);
      margin: 0;
    }

    .live-events-subtitle {
      margin-top: 2px;
      font-size: 12px;
      color: var(--secondary-text-color, #666);
    }

    .live-events-list {
      display: grid;
      gap: 8px;
    }

    .live-event-button {
      width: 100%;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 14px;
      padding: 10px 12px;
      background: var(--card-background-color, #fff);
      color: inherit;
      text-align: left;
      font: inherit;
      cursor: pointer;
      transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
    }

    .live-event-button:hover {
      transform: translateY(-1px);
      box-shadow: 0 8px 18px rgba(0, 0, 0, 0.06);
      border-color: color-mix(in srgb, var(--primary-color, #03a9f4) 26%, var(--divider-color, #e0e0e0));
    }

    .live-event-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .live-event-title {
      min-width: 0;
      font-size: 13px;
      font-weight: 700;
      color: var(--primary-text-color, #212121);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .live-event-sub {
      margin-top: 3px;
      font-size: 12px;
      color: var(--secondary-text-color, #666);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .live-progress-track {
      position: relative;
      width: 100%;
      height: 8px;
      margin-top: 10px;
      border-radius: 999px;
      overflow: hidden;
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent);
    }

    .live-progress-fill {
      height: 100%;
      border-radius: inherit;
      background: var(--progress-color, var(--primary-color, #03a9f4));
      transition: width 0.45s ease;
    }

    .hero-stat {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 7px 12px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: rgba(255, 255, 255, 0.85);
      color: var(--primary-text-color, #212121);
      font-size: 12px;
      font-weight: 500;
      white-space: nowrap;
      cursor: pointer;
      text-align: left;
      transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease;
    }

    .hero-stat:hover {
      transform: translateY(-1px);
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 8%, transparent);
      border-color: color-mix(in srgb, var(--primary-color, #03a9f4) 30%, var(--divider-color, #e0e0e0));
    }

    .hero-stat-icon {
      width: 22px;
      height: 22px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      color: var(--primary-color, #03a9f4);
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent);
      flex-shrink: 0;
    }

    .hero-stat-copy {
      display: flex;
      align-items: center;
      gap: 5px;
      min-width: 0;
    }

    .hero-stat strong {
      font-weight: 700;
    }

    .hero-side {
      padding: 16px;
      display: grid;
      gap: 10px;
      align-content: start;
    }

    .timeline-card {
      padding: 16px;
      display: grid;
      gap: 12px;
    }

    .timeline-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
    }

    .timeline-title-wrap {
      min-width: 0;
    }

    .timeline-title {
      font-size: 15px;
      font-weight: 700;
      letter-spacing: -0.2px;
      margin: 0;
    }

    .timeline-range {
      margin-top: 3px;
      font-size: 12px;
      color: var(--secondary-text-color, #757575);
    }

    .timeline-action {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 10px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
      color: var(--primary-text-color, #212121);
      font: inherit;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
      cursor: pointer;
      transition: transform 0.15s ease, background 0.15s ease;
    }

    .timeline-action:hover {
      transform: translateY(-1px);
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 8%, transparent);
    }

    .timeline-action svg,
    .hero-stat-icon svg,
    .section-chip-icon svg {
      width: 12px;
      height: 12px;
      flex-shrink: 0;
    }

    .summary-card {
      padding: 12px;
      border-radius: 14px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
      border: 1px solid color-mix(in srgb, var(--divider-color, #e0e0e0) 70%, transparent);
      transition: transform 0.15s ease, box-shadow 0.15s ease;
    }

    .summary-card[clickable] {
      cursor: pointer;
    }

    .summary-card[clickable]:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.06);
    }

    .summary-label {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--secondary-text-color, #757575);
      font-weight: 700;
      margin-bottom: 4px;
    }

    .summary-value {
      font-size: 15px;
      font-weight: 700;
      color: var(--primary-text-color, #212121);
      line-height: 1.25;
    }

    .summary-sub {
      margin-top: 3px;
      font-size: 12px;
      color: var(--secondary-text-color, #666);
    }

    .grid {
      display: grid;
      gap: 12px;
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .panel-card {
      padding: 16px;
      min-height: 0;
    }

    .panel-card[data-wide="true"] {
      grid-column: 1 / -1;
    }

    .panel-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 12px;
    }

    .panel-title {
      font-size: 15px;
      font-weight: 700;
      letter-spacing: -0.2px;
      margin: 0;
    }

    .panel-meta {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: flex-end;
    }

    .timeline {
      display: grid;
      gap: 10px;
    }

    .timeline-day {
      display: grid;
      gap: 8px;
    }

    .timeline-day-label {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--secondary-text-color, #757575);
      font-weight: 700;
    }

    .timeline-day-count {
      font-size: 11px;
      font-weight: 700;
      color: var(--secondary-text-color, #757575);
    }

    calee-presence-card { margin-top: 12px; }
    .home-actions, .due-task-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .home-actions button, .done-button { min-height: 44px; }
    .due-task-row { flex-wrap: nowrap; }
    .due-task-row .task-item { flex: 1; min-width: 0; }
    .done-button {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 10px;
      padding: 0 13px;
      font: inherit;
      cursor: pointer;
      color: var(--primary-text-color, #212121);
      background: var(--card-background-color, #fff);
    }

    .tonight {
      display: grid;
      gap: 8px;
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 14px;
      padding: 12px;
      background: var(--card-background-color, #fff);
    }
    .tonight h2 { margin: 0; font-size: 1.1rem; }
    .tonight-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
    .tonight-copy { flex: 1 1 180px; min-width: 0; overflow-wrap: anywhere; }
    .tonight-sub { color: var(--secondary-text-color, #555); font-size: 0.875rem; }
    .tonight-task { border-block-start: 1px solid var(--divider-color, #ddd); padding-top: 8px; }
    .tonight-action {
      background: var(--primary-color, #6750a4);
      border-color: transparent;
      color: var(--text-primary-color, #fff);
      font-weight: 600;
    }

    .section-chip,
    .section-chip-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 10px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
      color: var(--primary-text-color, #212121);
      font: inherit;
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
      cursor: pointer;
      transition: transform 0.15s ease, background 0.15s ease;
    }

    .section-chip:hover,
    .section-chip-link:hover {
      transform: translateY(-1px);
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 8%, transparent);
    }

    .section-chip-icon {
      width: 18px;
      height: 18px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 999px;
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent);
      color: var(--primary-color, #03a9f4);
      flex-shrink: 0;
      font-size: 10px;
    }

    .section-chip-label {
      color: var(--secondary-text-color, #666);
      font-weight: 500;
    }

    .timeline-item,
    .task-item,
    .shopping-item,
    .routine-item {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: var(--primary-background-color, #fff);
      border-radius: 14px;
      padding: 10px 12px;
      text-align: left;
      color: inherit;
      font: inherit;
      cursor: pointer;
      transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
    }

    .timeline-item:hover,
    .task-item:hover,
    .shopping-item:hover,
    .routine-item:hover {
      transform: translateY(-1px);
      box-shadow: 0 8px 18px rgba(0, 0, 0, 0.06);
      border-color: color-mix(in srgb, var(--primary-color, #03a9f4) 26%, var(--divider-color, #e0e0e0));
    }

    .event-dot,
    .task-dot,
    .shopping-dot {
      width: 10px;
      height: 10px;
      border-radius: 999px;
      flex-shrink: 0;
      background: var(--primary-color, #03a9f4);
    }

    .timeline-main,
    .task-main,
    .shopping-main,
    .routine-main {
      min-width: 0;
      flex: 1;
    }

    .timeline-main-row,
    .task-main-row,
    .shopping-main-row,
    .routine-main-row {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .timeline-title,
    .task-title,
    .shopping-title,
    .routine-title {
      font-size: 13px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin: 0;
    }

    .timeline-sub,
    .task-sub,
    .shopping-sub,
    .routine-sub {
      font-size: 12px;
      color: var(--secondary-text-color, #757575);
      margin-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .row-icon {
      width: 28px;
      height: 28px;
      border-radius: 10px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent);
      color: var(--primary-color, #03a9f4);
      flex-shrink: 0;
      font-size: 14px;
    }

    .row-icon ha-icon {
      --mdc-icon-size: 18px;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 8px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--secondary-background-color, #f4f4f4) 85%, transparent);
      color: var(--secondary-text-color, #666);
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .badge[data-tone="warn"] {
      background: color-mix(in srgb, var(--warning-color, #ff9800) 14%, transparent);
      color: var(--warning-color, #ff9800);
    }

    .badge[data-tone="danger"] {
      background: color-mix(in srgb, var(--error-color, #f44336) 14%, transparent);
      color: var(--error-color, #f44336);
    }

    .badge[data-tone="good"] {
      background: color-mix(in srgb, var(--success-color, #4caf50) 14%, transparent);
      color: var(--success-color, #4caf50);
    }

    .stack {
      display: grid;
      gap: 8px;
    }

    .section-empty {
      color: var(--secondary-text-color, #757575);
      font-size: 13px;
      padding: 12px 2px 4px;
    }

    .routine-grid {
      display: grid;
      gap: 8px;
    }

    .routine-emoji {
      width: 30px;
      height: 30px;
      border-radius: 10px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent);
      color: var(--primary-color, #03a9f4);
      flex-shrink: 0;
      font-size: 16px;
    }

    .shopping-meta {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .shopping-total {
      font-weight: 700;
      color: var(--primary-text-color, #212121);
    }

    .shopping-shortcuts {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .shortcut-chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
      color: var(--primary-text-color, #212121);
      border-radius: 999px;
      padding: 8px 12px;
      cursor: pointer;
      font: inherit;
      font-size: 12px;
      font-weight: 600;
      transition: transform 0.15s ease, background 0.15s ease;
    }

    .shortcut-chip:hover {
      transform: translateY(-1px);
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 8%, transparent);
    }

    .shortcut-chip span:last-child {
      color: var(--secondary-text-color, #666);
      font-weight: 500;
    }

    .footer-note {
      font-size: 12px;
      color: var(--secondary-text-color, #757575);
      padding: 0 4px 4px;
    }

    @media (max-width: 900px) {
      .hero,
      .grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 600px) {
      .shell {
        padding: 12px;
        gap: 12px;
      }

      .hero-main {
        padding: 16px;
      }

      .hero-title {
        font-size: 24px;
      }

      .panel-card,
      .hero-side {
        padding: 14px;
      }
    }

    @keyframes riseIn {
      from {
        opacity: 0;
        transform: translateY(6px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .hero-main,
    .hero-side,
    .panel-card {
      animation: riseIn 180ms ease-out both;
    }
  `];
__decorateClass$c([
  n2({ attribute: false })
], CaleeHomePage.prototype, "hass", 2);
__decorateClass$c([
  n2({ attribute: false })
], CaleeHomePage.prototype, "events", 2);
__decorateClass$c([
  n2({ attribute: false })
], CaleeHomePage.prototype, "tasks", 2);
__decorateClass$c([
  n2({ attribute: false })
], CaleeHomePage.prototype, "calendars", 2);
__decorateClass$c([
  n2({ attribute: false })
], CaleeHomePage.prototype, "lists", 2);
__decorateClass$c([
  n2({ attribute: false })
], CaleeHomePage.prototype, "routines", 2);
__decorateClass$c([
  n2({ attribute: false })
], CaleeHomePage.prototype, "enabledCalendarIds", 2);
__decorateClass$c([
  n2({ type: String })
], CaleeHomePage.prototype, "currentDate", 2);
__decorateClass$c([
  n2({ type: Boolean, reflect: true })
], CaleeHomePage.prototype, "narrow", 2);
__decorateClass$c([
  n2()
], CaleeHomePage.prototype, "weekStart", 2);
__decorateClass$c([
  n2({ type: Boolean })
], CaleeHomePage.prototype, "showPresence", 2);
__decorateClass$c([
  n2({ attribute: false })
], CaleeHomePage.prototype, "hiddenPeople", 2);
__decorateClass$c([
  n2({ type: Boolean })
], CaleeHomePage.prototype, "timelineExpanded", 2);
CaleeHomePage = __decorateClass$c([
  t$2("calee-home-page")
], CaleeHomePage);
var __defProp$b = Object.defineProperty;
var __getOwnPropDesc$b = Object.getOwnPropertyDescriptor;
var __decorateClass$b = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$b(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$b(target, key, result);
  return result;
};
function toDateKey(d2) {
  const m2 = String(d2.getMonth() + 1).padStart(2, "0");
  const day = String(d2.getDate()).padStart(2, "0");
  return `${d2.getFullYear()}-${m2}-${day}`;
}
function todayISO$1() {
  return toDateKey(/* @__PURE__ */ new Date());
}
function addDays(dateStr, days) {
  const d2 = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
  d2.setDate(d2.getDate() + days);
  return toDateKey(d2);
}
function stepMonth(dateStr, delta) {
  const d2 = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
  d2.setMonth(d2.getMonth() + delta);
  return toDateKey(d2);
}
function formatDateLabel(view, dateStr, weekStartsMonday = true, narrow = false) {
  const d2 = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
  if (view === "week" && narrow) {
    const start = new Date(d2.getFullYear(), d2.getMonth(), d2.getDate() - 1);
    const end = new Date(d2.getFullYear(), d2.getMonth(), d2.getDate() + 1);
    const fmt = { month: "short", day: "numeric" };
    return `${start.toLocaleDateString(void 0, fmt)} – ${end.toLocaleDateString(void 0, fmt)}`;
  }
  if (view === "day") {
    return d2.toLocaleDateString(void 0, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }
  if (view === "week") {
    const start = new Date(d2);
    const dow = start.getDay();
    const diff = weekStartsMonday ? dow === 0 ? -6 : 1 - dow : -dow;
    start.setDate(start.getDate() + diff);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);
    const startStr = start.toLocaleDateString(void 0, {
      month: "short",
      day: "numeric"
    });
    const endStr = end.toLocaleDateString(void 0, {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
    return `${startStr} - ${endStr}`;
  }
  return d2.toLocaleDateString(void 0, { year: "numeric", month: "long" });
}
let CaleeCalendarPage = class extends i$3 {
  constructor() {
    super(...arguments);
    this.events = [];
    this.calendars = /* @__PURE__ */ new Map();
    this.enabledCalendarIds = /* @__PURE__ */ new Set();
    this.templates = [];
    this.tasks = [];
    this.conflicts = [];
    this.narrow = false;
    this.weekStartsMonday = true;
    this.currentSubview = "week";
    this.currentDate = todayISO$1();
  }
  get _selectedDate() {
    return /* @__PURE__ */ new Date(`${this.currentDate}T00:00:00`);
  }
  _dispatchViewChange() {
    this.dispatchEvent(
      new CustomEvent("calendar-subview-change", {
        detail: {
          subView: this.currentSubview,
          date: this.currentDate
        },
        bubbles: true,
        composed: true
      })
    );
  }
  _dispatchDateChange() {
    this.dispatchEvent(
      new CustomEvent("calendar-date-change", {
        detail: {
          date: this.currentDate,
          subView: this.currentSubview
        },
        bubbles: true,
        composed: true
      })
    );
  }
  _setSubview(subView) {
    if (this.currentSubview === subView) return;
    this.currentSubview = subView;
    this._dispatchViewChange();
  }
  _setDate(date) {
    if (this.currentDate === date) return;
    this.currentDate = date;
    this._dispatchDateChange();
  }
  /** Navigation step: 3 days for narrow week, 7 for desktop week. */
  get _weekStep() {
    return this.narrow ? 3 : 7;
  }
  _onPrev() {
    if (this.currentSubview === "agenda") return;
    const step = this.currentSubview === "day" ? 1 : this.currentSubview === "week" ? this._weekStep : 0;
    const nextDate = step > 0 ? addDays(this.currentDate, -step) : stepMonth(this.currentDate, -1);
    this._setDate(nextDate);
  }
  _onNext() {
    if (this.currentSubview === "agenda") return;
    const step = this.currentSubview === "day" ? 1 : this.currentSubview === "week" ? this._weekStep : 0;
    const nextDate = step > 0 ? addDays(this.currentDate, step) : stepMonth(this.currentDate, 1);
    this._setDate(nextDate);
  }
  async _onToday() {
    if (this.currentSubview === "agenda") return;
    this._setDate(todayISO$1());
    if (this.currentSubview !== "week") return;
    await this.updateComplete;
    this.shadowRoot?.querySelector("calee-week-view")?.scrollToNow();
  }
  _bridgeEvent(e2) {
    e2.stopPropagation();
    const custom = e2;
    this.dispatchEvent(
      new CustomEvent(custom.type, {
        detail: custom.detail,
        bubbles: true,
        composed: true
      })
    );
  }
  _renderToolbar() {
    const showDateNav = this.currentSubview !== "agenda";
    const dateLabel = this.currentSubview === "agenda" ? "Next 14 days" : formatDateLabel(this.currentSubview, this.currentDate, this.weekStartsMonday, this.narrow);
    return b`
      <div class="toolbar">
        <span class="title">Calendar</span>
        <div class="segment" role="tablist" aria-label="Calendar views">
          ${["day", "week", "month", "agenda"].map(
      (view) => b`
              <button
                class="seg-btn"
                role="tab"
                ?active=${this.currentSubview === view}
                aria-selected=${String(this.currentSubview === view)}
                @click=${() => this._setSubview(view)}
              >${view}</button>
            `
    )}
        </div>
        <div class="spacer"></div>
        <button class="meal-plan" @click=${() => this.dispatchEvent(new CustomEvent("nav-change", {
      detail: { view: "meal-plan" },
      bubbles: true,
      composed: true
    }))}>Meal plan</button>
        ${showDateNav ? b`
              <div class="date-nav">
                <button class="nav-btn" @click=${this._onPrev} aria-label="Previous">
                  <span data-motion-icon="back" aria-hidden="true">&lsaquo;</span>
                </button>
                <button class="today-btn" @click=${this._onToday}>Today</button>
                <button class="nav-btn" @click=${this._onNext} aria-label="Next">
                  <span data-motion-icon="forward" aria-hidden="true">&rsaquo;</span>
                </button>
                <span class="date-label">${dateLabel}</span>
              </div>
            ` : b`<span class="date-label">${dateLabel}</span>`}
      </div>
    `;
  }
  _renderSubview() {
    const selectedDate = this._selectedDate;
    switch (this.currentSubview) {
      case "month":
        return b`<calee-month-view
          .events=${this.events}
          .calendars=${this.calendars}
          .enabledCalendarIds=${this.enabledCalendarIds}
          .selectedDate=${selectedDate}
          .templates=${this.templates}
          .tasks=${this.tasks}
          .conflicts=${this.conflicts}
          .weekStartsMonday=${this.weekStartsMonday}
          ?narrow=${this.narrow}
          @event-click=${this._bridgeEvent}
          @cell-click=${this._bridgeEvent}
        ></calee-month-view>`;
      case "week":
        return b`<calee-week-view
          .events=${this.events}
          .calendars=${this.calendars}
          .enabledCalendarIds=${this.enabledCalendarIds}
          .selectedDate=${selectedDate}
          .templates=${this.templates}
          .tasks=${this.tasks}
          .weekStartsMonday=${this.weekStartsMonday}
          ?narrow=${this.narrow}
          @event-click=${this._bridgeEvent}
          @cell-click=${this._bridgeEvent}
        ></calee-week-view>`;
      case "day":
        return b`<calee-day-view
          .events=${this.events}
          .calendars=${this.calendars}
          .enabledCalendarIds=${this.enabledCalendarIds}
          .selectedDate=${selectedDate}
          @event-click=${this._bridgeEvent}
          @cell-click=${this._bridgeEvent}
        ></calee-day-view>`;
      case "agenda":
        return b`<calee-agenda-view
          .events=${this.events}
          .calendars=${this.calendars}
          @event-select=${this._bridgeEvent}
        ></calee-agenda-view>`;
      default:
        return A;
    }
  }
  render() {
    return b`
      <div class="shell">
        ${this._renderToolbar()}
        <div class="view-area">
          ${this._renderSubview()}
        </div>
      </div>
    `;
  }
};
CaleeCalendarPage.styles = [iconMotionStyles, i$6`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
      background: var(--primary-background-color, #fafafa);
    }

    .shell {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
    }

    .toolbar {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      padding: 10px 12px;
      min-height: 44px;
      background: var(--card-background-color, #fff);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }

    .title {
      font-size: 15px;
      font-weight: 700;
      color: var(--primary-text-color, #212121);
      letter-spacing: 0.15px;
      margin-right: 4px;
    }

    .meal-plan {
      min-height: 44px;
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 10px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      padding: 0 9px;
      cursor: pointer;
      font: inherit;
      font-size: 12px;
      white-space: nowrap;
    }

    .segment {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 2px;
      border-radius: 999px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      overflow-x: auto;
      max-width: 100%;
    }

    .seg-btn {
      border: none;
      background: transparent;
      color: var(--secondary-text-color, #727272);
      cursor: pointer;
      padding: 7px 12px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 500;
      text-transform: capitalize;
      white-space: nowrap;
      font-family: inherit;
      line-height: 1;
      transition: background 0.15s, color 0.15s, box-shadow 0.15s;
    }

    .seg-btn:hover {
      color: var(--primary-text-color, #212121);
      background: rgba(0, 0, 0, 0.03);
    }

    .seg-btn[active] {
      color: var(--primary-text-color, #212121);
      background: var(--card-background-color, #fff);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    }

    .spacer {
      flex: 1;
      min-width: 12px;
    }

    .date-nav {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-left: auto;
      flex-shrink: 0;
    }

    .nav-btn {
      background: none;
      border: none;
      color: var(--secondary-text-color, #727272);
      cursor: pointer;
      padding: 4px 6px;
      border-radius: 6px;
      font-size: 16px;
      line-height: 1;
      transition: background 0.15s, color 0.15s;
      min-width: 28px;
      min-height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: inherit;
    }

    .nav-btn:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      color: var(--primary-text-color, #212121);
    }

    .today-btn {
      background: transparent;
      border: 1px solid var(--divider-color, #e0e0e0);
      color: var(--primary-text-color, #212121);
      cursor: pointer;
      padding: 3px 10px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 500;
      transition: background 0.15s, border-color 0.15s;
      line-height: 1;
      font-family: inherit;
    }

    .today-btn:hover {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      border-color: var(--secondary-text-color, #727272);
    }

    .date-label {
      font-size: 13px;
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      color: var(--primary-text-color, #212121);
    }

    .view-area {
      flex: 1;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
      display: flex;
    }

    .view-area > * {
      flex: 1;
      min-width: 0;
      min-height: 0;
    }

    /* Agenda has no scroller of its own; the other views do. */
    .view-area > calee-agenda-view {
      overflow-y: auto;
    }

    @media (max-width: 767px) {
      .toolbar {
        padding: 8px 10px;
      }

      .title, .spacer {
        display: none;
      }

      /* Second toolbar row: range on the left, stepper on the right. */
      .date-nav {
        flex: 1 1 100%;
        margin-left: 0;
      }

      .date-nav .date-label {
        order: -1;
        flex: 1;
        min-width: 0;
        font-size: 15px;
        font-weight: 600;
      }

      /* Finger-sized targets for the date stepper. */
      .nav-btn {
        min-width: 44px;
        min-height: 40px;
        font-size: 22px;
      }

      .today-btn {
        min-height: 36px;
        padding: 3px 14px;
        font-size: 13px;
      }
    }
  `];
__decorateClass$b([
  n2({ attribute: false })
], CaleeCalendarPage.prototype, "events", 2);
__decorateClass$b([
  n2({ attribute: false })
], CaleeCalendarPage.prototype, "calendars", 2);
__decorateClass$b([
  n2({ attribute: false })
], CaleeCalendarPage.prototype, "enabledCalendarIds", 2);
__decorateClass$b([
  n2({ attribute: false })
], CaleeCalendarPage.prototype, "templates", 2);
__decorateClass$b([
  n2({ attribute: false })
], CaleeCalendarPage.prototype, "tasks", 2);
__decorateClass$b([
  n2({ attribute: false })
], CaleeCalendarPage.prototype, "conflicts", 2);
__decorateClass$b([
  n2({ type: Boolean, reflect: true })
], CaleeCalendarPage.prototype, "narrow", 2);
__decorateClass$b([
  n2({ type: Boolean, reflect: true })
], CaleeCalendarPage.prototype, "weekStartsMonday", 2);
__decorateClass$b([
  n2()
], CaleeCalendarPage.prototype, "currentSubview", 2);
__decorateClass$b([
  n2()
], CaleeCalendarPage.prototype, "currentDate", 2);
CaleeCalendarPage = __decorateClass$b([
  t$2("calee-calendar-page")
], CaleeCalendarPage);
var __defProp$a = Object.defineProperty;
var __getOwnPropDesc$a = Object.getOwnPropertyDescriptor;
var __decorateClass$a = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$a(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$a(target, key, result);
  return result;
};
let CaleeTasksPage = class extends i$3 {
  constructor() {
    super(...arguments);
    this.tasks = [];
    this.lists = [];
    this.presets = [];
    this.narrow = false;
    this._sortBy = "manual";
    this._groupBy = "none";
    this._showToolbar = false;
  }
  render() {
    const standardLists = this.lists.filter((l2) => l2.list_type !== "shopping");
    const shoppingIds = new Set(
      this.lists.filter((l2) => l2.list_type === "shopping").map((l2) => l2.id)
    );
    const standardPresets = this.presets.filter((p2) => !shoppingIds.has(p2.list_id));
    return b`
      <div class="page-header">
        <span class="page-title">Tasks</span>
        <button
          class="toolbar-toggle ${this._showToolbar ? "active" : ""}"
          @click=${() => {
      this._showToolbar = !this._showToolbar;
    }}
          title="Sort & group"
          aria-label="Toggle sort and group toolbar"
        >
          &#x2630;
        </button>
      </div>

      <div class="toolbar ${this._showToolbar ? "visible" : ""}">
        <div class="toolbar-section">
          <span class="toolbar-label">Sort</span>
          ${["manual", "due", "title", "created"].map((s2) => b`
            <button class="chip" aria-selected=${this._sortBy === s2}
              @click=${() => {
      this._sortBy = s2;
    }}>
              ${{ manual: "Manual", due: "Due date", title: "Title", created: "Newest" }[s2]}
            </button>
          `)}
        </div>

        <div class="toolbar-section">
          <span class="toolbar-label">Group</span>
          ${["none", "list", "due", "category"].map((g2) => b`
            <button class="chip" aria-selected=${this._groupBy === g2}
              @click=${() => {
      this._groupBy = g2;
    }}>
              ${{ none: "None", list: "List", due: "Due date", category: "Category" }[g2]}
            </button>
          `)}
        </div>
      </div>

      <div class="content">
        <calee-tasks-view
          .tasks=${this.tasks}
          .lists=${standardLists}
          .presets=${standardPresets}
          .sortBy=${this._sortBy}
          .groupBy=${this._groupBy}
          ?narrow=${this.narrow}
        ></calee-tasks-view>
      </div>
    `;
  }
};
CaleeTasksPage.styles = i$6`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
    }

    .page-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      height: 36px;
      min-height: 36px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      background: var(--card-background-color, #fff);
    }

    .page-title {
      font-size: 15px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
      flex: 1;
    }

    .toolbar-toggle {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 18px;
      color: var(--secondary-text-color, #757575);
      padding: 4px 8px;
      border-radius: 6px;
      transition: background 0.15s;
    }
    .toolbar-toggle:hover {
      background: var(--secondary-background-color, #f5f5f5);
    }
    .toolbar-toggle.active {
      color: var(--primary-color, #03a9f4);
    }

    /* ── Sort/group toolbar ────────────────────────────────────── */

    .toolbar {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 6px 16px;
      background: var(--secondary-background-color, #fafafa);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      overflow: hidden;
      max-height: 0;
      opacity: 0;
      transition: max-height 0.2s ease, opacity 0.2s ease, padding 0.2s ease;
    }
    .toolbar.visible {
      max-height: 50px;
      opacity: 1;
      padding: 8px 16px;
    }

    .toolbar-section {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .toolbar-label {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      color: var(--secondary-text-color, #757575);
    }

    .chip {
      font-size: 12px;
      font-weight: 500;
      padding: 3px 10px;
      border-radius: 12px;
      cursor: pointer;
      background: transparent;
      color: var(--secondary-text-color, #757575);
      border: 1px solid var(--divider-color, #e0e0e0);
      transition: background 0.15s, color 0.15s, border-color 0.15s;
      white-space: nowrap;
    }
    .chip:hover {
      border-color: var(--primary-color, #03a9f4);
    }
    .chip[aria-selected="true"] {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-color: var(--primary-color, #03a9f4);
    }

    .content {
      flex: 1;
      overflow: hidden;
    }
  `;
__decorateClass$a([
  n2({ attribute: false })
], CaleeTasksPage.prototype, "tasks", 2);
__decorateClass$a([
  n2({ attribute: false })
], CaleeTasksPage.prototype, "lists", 2);
__decorateClass$a([
  n2({ attribute: false })
], CaleeTasksPage.prototype, "presets", 2);
__decorateClass$a([
  n2({ type: Boolean })
], CaleeTasksPage.prototype, "narrow", 2);
__decorateClass$a([
  r()
], CaleeTasksPage.prototype, "_sortBy", 2);
__decorateClass$a([
  r()
], CaleeTasksPage.prototype, "_groupBy", 2);
__decorateClass$a([
  r()
], CaleeTasksPage.prototype, "_showToolbar", 2);
CaleeTasksPage = __decorateClass$a([
  t$2("calee-tasks-page")
], CaleeTasksPage);
var __defProp$9 = Object.defineProperty;
var __getOwnPropDesc$9 = Object.getOwnPropertyDescriptor;
var __decorateClass$9 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$9(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$9(target, key, result);
  return result;
};
let CaleeShoppingPage = class extends i$3 {
  constructor() {
    super(...arguments);
    this.tasks = [];
    this.lists = [];
    this.presets = [];
    this.currency = "$";
    this.budget = 0;
    this.toastMessage = "";
  }
  async focusQuickAdd() {
    await this.updateComplete;
    const view = this.shadowRoot?.querySelector("calee-shopping-view");
    await view?.updateComplete;
    view?.focusQuickAdd();
  }
  render() {
    const shoppingList = this.lists.find((l2) => l2.list_type === "shopping");
    const shoppingTasks = shoppingList ? this.tasks.filter((t2) => t2.list_id === shoppingList.id) : this.tasks.filter((t2) => t2.list_id === "shopping");
    const shoppingPresets = this.presets.filter((p2) => {
      return shoppingList ? p2.list_id === shoppingList.id : p2.list_id === "shopping";
    });
    return b`
      <div class="page-header">
        <span class="page-title">Shopping</span>
        <button class="recipes-button" @click=${() => this.dispatchEvent(new CustomEvent("nav-change", {
      detail: { view: "recipes" },
      bubbles: true,
      composed: true
    }))}>Recipes</button>
      </div>
      <div class="content">
        <calee-shopping-view
          .tasks=${shoppingTasks}
          .presets=${shoppingPresets}
          .listId=${shoppingList?.id ?? "shopping"}
          .currency=${this.currency}
          .budget=${this.budget}
          .toastMessage=${this.toastMessage}
          @toast-shown=${this._onToastShown}
        ></calee-shopping-view>
      </div>
    `;
  }
  _onToastShown() {
    this.dispatchEvent(
      new CustomEvent("toast-shown", { bubbles: true, composed: true })
    );
  }
};
CaleeShoppingPage.styles = i$6`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
    }

    .page-header {
      display: flex;
      align-items: center;
      gap: 8px;
      justify-content: space-between;
      padding: 8px 16px;
      height: 36px;
      min-height: 36px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      background: var(--card-background-color, #fff);
    }

    .recipes-button {
      background: none;
      border: 0;
      color: var(--primary-color, #007a65);
      font: inherit;
      font-weight: 600;
      min-height: 44px;
      cursor: pointer;
    }

    .page-title {
      font-size: 15px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
    }

    .content {
      flex: 1;
      min-height: 0;
      overflow-x: hidden;
      overflow-y: auto;
    }
  `;
__decorateClass$9([
  n2({ attribute: false })
], CaleeShoppingPage.prototype, "tasks", 2);
__decorateClass$9([
  n2({ attribute: false })
], CaleeShoppingPage.prototype, "lists", 2);
__decorateClass$9([
  n2({ attribute: false })
], CaleeShoppingPage.prototype, "presets", 2);
__decorateClass$9([
  n2()
], CaleeShoppingPage.prototype, "currency", 2);
__decorateClass$9([
  n2({ type: Number })
], CaleeShoppingPage.prototype, "budget", 2);
__decorateClass$9([
  n2()
], CaleeShoppingPage.prototype, "toastMessage", 2);
CaleeShoppingPage = __decorateClass$9([
  t$2("calee-shopping-page")
], CaleeShoppingPage);
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const i3 = e(class extends i$2 {
  constructor() {
    super(...arguments), this.key = A;
  }
  render(r2, t2) {
    return this.key = r2, t2;
  }
  update(r2, [t2, e2]) {
    return t2 !== this.key && (p(r2), this.key = t2), e2;
  }
});
const COMPLEXITY_LABELS = {
  easy: "Easy",
  moderate: "Moderate",
  involved: "Involved",
  unrated: "Unrated"
};
function measure(ingredient, scale = 1) {
  if (ingredient.unit === "to_taste") return "To taste";
  return ingredient.quantity == null ? "" : [
    new Intl.NumberFormat(void 0, { maximumSignificantDigits: 4 }).format(ingredient.quantity * scale),
    ingredient.unit
  ].filter(Boolean).join(" ");
}
var __defProp$8 = Object.defineProperty;
var __getOwnPropDesc$8 = Object.getOwnPropertyDescriptor;
var __decorateClass$8 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$8(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$8(target, key, result);
  return result;
};
const STORAGE_KEY = "calee-recipe-preferences";
const CUISINES = [
  { value: "", label: "Any cuisine" },
  { value: "asian", label: "Asian-inspired" },
  { value: "japanese", label: "Japanese" },
  { value: "italian", label: "Italian" },
  { value: "mexican", label: "Mexican" },
  { value: "mediterranean", label: "Mediterranean" }
];
const GOALS = [
  { value: "", label: "Any goal" },
  { value: "high_protein", label: "High protein" },
  { value: "quick", label: "30 minutes or less" },
  { value: "vegetarian", label: "Vegetarian" },
  { value: "budget", label: "Budget-friendly" }
];
const COMPLEXITY = [
  { value: "", label: "Any complexity" },
  ...Object.entries(COMPLEXITY_LABELS).map(([value, label]) => ({ value, label }))
];
const OPTIONS = { cuisine: CUISINES, goal: GOALS, complexity: COMPLEXITY };
const DEFAULT_PREFERENCES = { cuisine: "", goal: "", complexity: "" };
let CaleeRecipePreferences = class extends i$3 {
  constructor() {
    super(...arguments);
    this.disabled = false;
    this.showCookingFilters = true;
    this._preferences = DEFAULT_PREFERENCES;
  }
  firstUpdated() {
    if (this.selection) {
      this._preferences = this.selection;
      this._notify();
      return;
    }
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") ?? {};
      this._preferences = {
        cuisine: CUISINES.some(({ value }) => value === saved.cuisine) ? saved.cuisine ?? "" : "",
        goal: GOALS.some(({ value }) => value === saved.goal) ? saved.goal ?? "" : "",
        complexity: COMPLEXITY.some(({ value }) => value === saved.complexity) ? saved.complexity ?? "" : ""
      };
    } catch {
    }
    this._notify();
  }
  _notify() {
    this.dispatchEvent(new CustomEvent("recipe-preferences-change", {
      detail: this._preferences,
      bubbles: true,
      composed: true
    }));
  }
  _update(preferences) {
    this._preferences = preferences;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {
    }
    this._notify();
  }
  _renderGroup(key, title) {
    return b`
      <fieldset>
        <legend>${title}</legend>
        <div class="choices">
          ${OPTIONS[key].map(({ value, label }) => b`
            <label>
              <input type="radio" name=${key} value=${value} ?disabled=${this.disabled}
                .checked=${this._preferences[key] === value}
                @change=${() => this._update({ ...this._preferences, [key]: value })} />
              <span class="chip">${label}</span>
            </label>
          `)}
        </div>
      </fieldset>
    `;
  }
  render() {
    return b`
      <section class="preferences" aria-labelledby="recipe-preferences-heading">
        <div class="header">
          <h2 id="recipe-preferences-heading">Food preferences</h2>
          ${this._preferences.cuisine || this._preferences.goal || this._preferences.complexity ? b`<button ?disabled=${this.disabled} @click=${() => this._update(DEFAULT_PREFERENCES)}>Reset</button>` : A}
        </div>
        <div class="groups">
          ${this._renderGroup("cuisine", "Cuisine")}
          ${this.showCookingFilters ? b`
            ${this._renderGroup("goal", "Goal")}
            ${this._renderGroup("complexity", "Complexity")}
          ` : A}
        </div>
      </section>
    `;
  }
};
CaleeRecipePreferences.styles = i$6`
    :host { display: block; }
    .preferences {
      display: grid;
      gap: 12px;
      padding: 14px 0 2px;
      border-top: 1px solid var(--recipe-border, var(--divider-color, #ddd));
      color: var(--recipe-ink, var(--primary-text-color, #24302c));
    }
    .header { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    h2 { margin: 0; font-size: 15px; }
    fieldset { min-width: 0; border: 0; padding: 0; margin: 0; }
    legend { margin-bottom: 5px; padding: 0; font-size: 12px; color: var(--recipe-muted, #5c6e64); }
    input:disabled + .chip { opacity: .6; cursor: default; }
    .choices { display: flex; flex-wrap: wrap; gap: 5px 7px; }
    label { position: relative; cursor: pointer; }
    input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      opacity: 0;
      pointer-events: none;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      box-sizing: border-box;
      min-height: 44px;
      padding: 3px 12px;
      border: 1px solid var(--recipe-border, var(--divider-color, #ddd));
      border-radius: 999px;
      font-size: 13px;
      font-weight: 550;
      line-height: 1.2;
    }
    input:checked + .chip {
      border-color: var(--recipe-accent, var(--primary-color, #087f6d));
      background: color-mix(in srgb, var(--recipe-accent, #087f6d) 12%, var(--recipe-paper, white));
      font-weight: 700;
    }
    input:focus-visible + .chip {
      outline: 2px solid var(--recipe-accent, var(--primary-color, #087f6d));
      outline-offset: 2px;
    }
    button {
      min-height: 44px;
      padding: 0 8px;
      border: 0;
      background: none;
      color: var(--recipe-accent, var(--primary-color, #087f6d));
      font: inherit;
      cursor: pointer;
    }
    @media (min-width: 820px) {
      .groups { display: flex; gap: 14px 28px; flex-wrap: wrap; }
    }
    @media (max-width: 819px) {
      fieldset + fieldset { margin-top: 10px; }
    }
  `;
__decorateClass$8([
  n2({ attribute: false })
], CaleeRecipePreferences.prototype, "selection", 2);
__decorateClass$8([
  n2({ type: Boolean })
], CaleeRecipePreferences.prototype, "disabled", 2);
__decorateClass$8([
  n2({ type: Boolean })
], CaleeRecipePreferences.prototype, "showCookingFilters", 2);
__decorateClass$8([
  r()
], CaleeRecipePreferences.prototype, "_preferences", 2);
CaleeRecipePreferences = __decorateClass$8([
  t$2("calee-recipe-preferences")
], CaleeRecipePreferences);
var __defProp$7 = Object.defineProperty;
var __getOwnPropDesc$7 = Object.getOwnPropertyDescriptor;
var __decorateClass$7 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$7(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$7(target, key, result);
  return result;
};
let CaleeRecipeMethod = class extends i$3 {
  constructor() {
    super(...arguments);
    this.showIngredients = false;
  }
  render() {
    const recipe = this.recipe;
    if (!recipe) return A;
    const canScale = !!recipe.servings && !!this.portions;
    const scale = canScale ? this.portions / recipe.servings : 1;
    return b`
      ${this.showIngredients ? b`
        <h3>Ingredients</h3>
        ${this.portions && !canScale ? b`<p class="muted">Original amounts shown. The source does not specify a serving yield.</p>` : A}
        ${recipe.ingredients.length ? b`
          <ul>${recipe.ingredients.map((ingredient) => b`<li class="ingredient">
            <span>${ingredient.name}</span><span>${measure(ingredient, scale)}</span>
          </li>`)}</ul>
        ` : b`<p class="muted">The source has no ingredient list.</p>`}
      ` : A}
      <h3>Method</h3>
      ${scale !== 1 ? b`<p class="muted">Ingredient amounts are scaled. Steps and timings are from the original recipe.</p>` : A}
      ${recipe.steps?.length ? b`
        <ol>${recipe.steps.map((step) => b`<li>${step}</li>`)}</ol>
      ` : b`<p class="muted">No method is available in Calee.
        ${recipe.attribution.url ? b`<a href=${recipe.attribution.url} target="_blank" rel="noopener noreferrer">Open the original recipe</a>` : A}
      </p>`}
    `;
  }
};
CaleeRecipeMethod.styles = i$6`
    :host { display: block; }
    h3 { font-size: 16px; margin: 0 0 8px; }
    p { margin: 4px 0 10px; }
    ul, ol { padding-inline-start: 25px; margin: 8px 0 18px; }
    ul { list-style: none; padding-inline-start: 0; }
    .ingredient {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      padding: 6px 0;
      border-bottom: 1px solid var(--divider-color, #ddd);
    }
    .ingredient span:last-child { color: var(--secondary-text-color, #52616d); text-align: end; white-space: nowrap; }
    ol li { padding-inline-start: 5px; margin-bottom: 9px; overflow-wrap: anywhere; }
    ol li::marker { color: var(--primary-color, #087f6d); font-weight: 700; }
    .muted { font-size: 13px; color: var(--secondary-text-color, #52616d); }
    a { color: var(--primary-color, #087f6d); }
  `;
__decorateClass$7([
  n2({ attribute: false })
], CaleeRecipeMethod.prototype, "recipe", 2);
__decorateClass$7([
  n2({ type: Number })
], CaleeRecipeMethod.prototype, "portions", 2);
__decorateClass$7([
  n2({ type: Boolean })
], CaleeRecipeMethod.prototype, "showIngredients", 2);
CaleeRecipeMethod = __decorateClass$7([
  t$2("calee-recipe-method")
], CaleeRecipeMethod);
var __defProp$6 = Object.defineProperty;
var __getOwnPropDesc$6 = Object.getOwnPropertyDescriptor;
var __decorateClass$6 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$6(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$6(target, key, result);
  return result;
};
const RECIPES_PER_PAGE = 12;
function message(error, fallback) {
  return error && typeof error === "object" && "message" in error && typeof error.message === "string" ? error.message : fallback;
}
function recipeMeta(recipe) {
  return [
    recipe.minutes && `${recipe.minutes} min`,
    recipe.servings && `Serves ${recipe.servings}`,
    recipe.region,
    recipe.reference && "External recipe"
  ].filter(Boolean).join(" · ");
}
let CaleeRecipesPage = class extends i$3 {
  constructor() {
    super(...arguments);
    this.favouritesVersion = 0;
    this.foodLocaleKey = "";
    this._tab = "browse";
    this._query = "";
    this._showSuggestions = true;
    this._results = [];
    this._japaneseCollection = "cook";
    this._visibleRecipes = RECIPES_PER_PAGE;
    this._favourites = [];
    this._selected = /* @__PURE__ */ new Set();
    this._searching = true;
    this._opening = "";
    this._saving = false;
    this._transferring = false;
    this._searchError = "";
    this._libraryError = "";
    this._detailError = "";
    this._searchRequest = 0;
    this._galleryScroll = 0;
    this._openRequest = 0;
    this._favouritesRequest = 0;
  }
  connectedCallback() {
    super.connectedCallback();
    if (this._preferenceTimer !== void 0) void this._search();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._preferenceTimer);
  }
  firstUpdated() {
    void this._loadFavourites();
  }
  updated(changed) {
    if (changed.has("foodLocaleKey") && changed.get("foodLocaleKey") !== void 0 && this._showSuggestions && this._tab === "browse" && this._preferences) {
      void this._search();
    }
    if (changed.has("favouritesVersion") && changed.get("favouritesVersion") !== void 0) {
      void this._loadFavourites();
    }
  }
  _onPreferencesChange(event) {
    const previous = this._preferences;
    const next = event.detail;
    if (previous?.cuisine === next.cuisine && previous?.goal === next.goal && previous?.complexity === next.complexity) return;
    this._preferences = next;
    if (!previous) {
      void this._search(void 0, "");
      return;
    }
    clearTimeout(this._preferenceTimer);
    this._searchRequest++;
    this._searching = true;
    this._showSuggestions = !this._query.trim();
    this._searchError = "";
    this._preferenceTimer = setTimeout(() => void this._search(), 300);
  }
  _backToSuggestions() {
    this._query = "";
    void this._search();
  }
  async _search(event, query = this._query.trim()) {
    event?.preventDefault();
    clearTimeout(this._preferenceTimer);
    this._preferenceTimer = void 0;
    const request = ++this._searchRequest;
    const { cuisine, goal, complexity } = this._preferences ?? {};
    const japanese = cuisine === "japanese";
    const applyCookingFilters = !japanese || this._japaneseCollection === "cook";
    this._showSuggestions = !query;
    this._visibleRecipes = RECIPES_PER_PAGE;
    this._searching = true;
    this._searchError = "";
    try {
      const results = await this.hass.callWS({
        type: "calee/recipes/search",
        limit: japanese ? 200 : 48,
        ...japanese ? { collection: this._japaneseCollection } : {},
        ...query ? { query } : { suggestions: true },
        ...cuisine ? { cuisine } : {},
        ...applyCookingFilters && goal ? { goal } : {},
        ...applyCookingFilters && complexity ? { complexity } : {}
      });
      if (request === this._searchRequest) this._results = results;
    } catch (error) {
      if (request !== this._searchRequest) return;
      this._searchError = message(error, "Recipe search is unavailable.");
      this._results = [];
    } finally {
      if (request === this._searchRequest) this._searching = false;
    }
  }
  _selectJapaneseCollection(value) {
    if (this._japaneseCollection !== value) {
      this._japaneseCollection = value;
      void this._search();
    }
  }
  async _loadFavourites() {
    const request = ++this._favouritesRequest;
    try {
      const recipes = await this.hass.callWS({ type: "calee/recipes/favourites" });
      if (request === this._favouritesRequest) {
        this._favourites = recipes;
        this._libraryError = "";
      }
    } catch (error) {
      if (request === this._favouritesRequest) {
        this._libraryError = message(error, "Could not load favourites.");
      }
    }
  }
  async _selectRecipe(id) {
    const request = ++this._openRequest;
    this._opening = id;
    this._detailError = "";
    this._feedback = void 0;
    try {
      const recipe = await this.hass.callWS({ type: "calee/recipes/get", recipe_id: id });
      if (request === this._openRequest) {
        this._galleryScroll = this.scrollTop;
        this._recipe = recipe;
        this._selected = new Set(recipe.ingredients.map((_2, index) => index));
        await this.updateComplete;
        if (request === this._openRequest) {
          this.scrollTop = 0;
          this.renderRoot.querySelector(".detail-title")?.focus({ preventScroll: true });
        }
      }
    } catch (error) {
      if (request === this._openRequest) this._detailError = message(error, "Could not open the recipe.");
    } finally {
      if (request === this._openRequest) this._opening = "";
    }
  }
  async _backToRecipes() {
    const recipeId = this._recipe?.id;
    this._openRequest++;
    this._opening = "";
    this._recipe = void 0;
    this._detailError = "";
    await this.updateComplete;
    this.scrollTop = this._galleryScroll;
    if (recipeId) {
      const tile = this.renderRoot.querySelector(`[data-recipe-id="${CSS.escape(recipeId)}"]`);
      const heading = this.renderRoot.querySelector(".gallery-title");
      (tile ?? heading)?.focus({ preventScroll: true });
    }
  }
  _switchTab(tab) {
    this._openRequest++;
    this._opening = "";
    this._detailError = "";
    this._tab = tab;
  }
  async _toggleFavourite(recipe) {
    this._saving = true;
    this._detailError = "";
    const request = ++this._favouritesRequest;
    try {
      const recipes = await this.hass.callWS({
        type: "calee/recipes/set_favourite",
        recipe_id: recipe.id,
        selected: !this._favourites.some((item) => item.id === recipe.id)
      });
      if (request === this._favouritesRequest) this._favourites = recipes;
    } catch (error) {
      if (this._recipe?.id === recipe.id) this._detailError = message(error, "Could not save the favourite.");
    } finally {
      this._saving = false;
    }
  }
  _selectIngredient(index, selected) {
    const next = new Set(this._selected);
    if (selected) next.add(index);
    else next.delete(index);
    this._selected = next;
  }
  async _transfer(recipe) {
    if (this._transferring || this._selected.size === 0) return;
    this._transferring = true;
    this._feedback = void 0;
    this._detailError = "";
    try {
      const result = await this.hass.callWS({
        type: "calee/recipes/add_ingredients",
        recipe_id: recipe.id,
        selected: [...this._selected]
      });
      if (this._recipe?.id === recipe.id) this._feedback = result;
    } catch (error) {
      if (this._recipe?.id === recipe.id) this._detailError = message(error, "Could not add ingredients.");
    } finally {
      this._transferring = false;
    }
  }
  _renderThumbnail(recipe) {
    return recipe.photo.url ? i3(recipe.photo.url, b`
      <img class="thumbnail" src=${recipe.photo.url} alt="" loading="lazy" decoding="async"
        referrerpolicy="no-referrer"
        @error=${(event) => {
      event.currentTarget.hidden = true;
    }} />
    `) : A;
  }
  _renderDetail(recipe) {
    const favourite = this._favourites.some((item) => item.id === recipe.id);
    const { photo, attribution } = recipe;
    return b`
      <section class="detail" aria-label="Recipe details">
        <div class="detail-nav">
          <button @click=${this._backToRecipes}>
            <span class="back-arrow" data-motion-icon="back" aria-hidden="true">←</span>Back to recipes
          </button>
          <button aria-pressed=${favourite} ?disabled=${this._saving}
            @click=${() => this._toggleFavourite(recipe)}>
            <span class="heart" data-motion-icon ?data-motion-enter=${favourite} aria-hidden="true">${favourite ? "♥" : "♡"}</span>&nbsp;
            ${favourite ? "Favourited" : "Save favourite"}
          </button>
        </div>
        <div class="detail-content ${photo.url ? "has-image" : ""}">
          <div class="detail-intro">
            <h1 class="detail-title" tabindex="-1">${recipe.name}</h1>
            ${recipeMeta(recipe) ? b`<p class="meta detail-meta">${recipeMeta(recipe)}</p>` : A}
            ${recipe.complexity && !recipe.reference ? b`<p class="meta complexity">
              <strong>${COMPLEXITY_LABELS[recipe.complexity.level]}</strong> · ${recipe.complexity.reason}
            </p>` : A}
            ${recipe.steps?.length ? b`<p class="source-method"><button @click=${() => {
      const guide = this.renderRoot.querySelector("#recipe-guide");
      guide?.scrollIntoView({ block: "start" });
      guide?.focus({ preventScroll: true });
    }}>Go to cooking guide</button></p>` : A}
            ${recipe.summary ? b`<p class="summary">${recipe.summary}</p>` : A}
            ${photo.url ? b`
              <figure>
                <img src=${photo.url} alt=${recipe.name} decoding="async" referrerpolicy="no-referrer"
                  @error=${(event) => {
      event.currentTarget.closest("figure")?.setAttribute("hidden", "");
    }} />
                <figcaption class="meta">
                  ${photo.source_url ? b`<a href=${photo.source_url} target="_blank" rel="noopener noreferrer">Dish photo</a>` : photo.illustration ? "AI illustration" : "Dish photo"}
                  ${photo.credit ? ` · ${photo.credit}` : ""}
                  ${photo.license_url ? b` · <a href=${photo.license_url} target="_blank" rel="noopener noreferrer">${photo.license}</a>` : photo.license ? ` · ${photo.license}` : ""}
                </figcaption>
              </figure>` : A}
            ${attribution.url ? b`
              <p class="source-method"><a href=${attribution.url} target="_blank" rel="noopener noreferrer">${attribution.credit === "UniTools" ? "View the UniTools dataset" : attribution.credit === "Calee contributors" ? "View another version" : "Read the original recipe and method"}</a></p>
            ` : A}
          </div>
          ${!recipe.reference ? b`<div class="ingredients-section">
            <h2>Ingredients</h2>
            ${recipe.ingredients.length ? b`
              <ul class="ingredients">
                ${recipe.ingredients.map((ingredient, index) => b`
                  <li><label>
                    <input type="checkbox" .checked=${this._selected.has(index)} ?disabled=${this._transferring}
                      @change=${(event) => this._selectIngredient(index, event.target.checked)} />
                    <span>${ingredient.name}</span><span class="amount">${measure(ingredient)}</span>
                  </label></li>
                `)}
              </ul>
              <div class="actions">
                <button @click=${() => this._selected = /* @__PURE__ */ new Set()} ?disabled=${this._transferring || !this._selected.size}>Clear selection</button>
                ${this._selected.size !== recipe.ingredients.length ? b`
                  <button @click=${() => this._selected = new Set(recipe.ingredients.map((_2, index) => index))}
                    ?disabled=${this._transferring}>Select all</button>` : A}
                <button class="primary" ?disabled=${this._transferring || !this._selected.size}
                  @click=${() => this._transfer(recipe)}>${this._transferring ? "Adding…" : `Add ${this._selected.size} to shopping`}</button>
              </div>
            ` : b`<p class="muted">Open the source recipe for the ingredients.</p>`}
            ${this._feedback ? b`
              <div class="feedback" role="status">
                <p>Added ${this._feedback.added.length} · Already on list ${this._feedback.already_on_list.length}</p>
                ${this._feedback.failed.length ? b`<p>Could not add ${this._feedback.failed.join(", ")}. You can retry.</p>` : A}
                <button @click=${() => this.dispatchEvent(new CustomEvent("nav-change", {
      detail: { view: "shopping" },
      bubbles: true,
      composed: true
    }))}>Open shopping list</button>
              </div>
            ` : A}
            ${this._detailError ? b`<p class="error" role="alert">${this._detailError}</p>` : A}
          </div>` : A}
        </div>
        ${!recipe.reference ? b`<section class="method-guide" aria-labelledby="recipe-guide">
          <h2 id="recipe-guide" tabindex="-1">Cooking guide</h2>
          <calee-recipe-method .recipe=${recipe}></calee-recipe-method>
        </section>` : A}
        <footer class="attribution">
          <p>${attribution.credit}${attribution.translated ? " · Machine translated" : ""}</p>
          ${attribution.license_url ? b`<p>
            ${attribution.revision_url ? b`<a href=${attribution.revision_url} target="_blank" rel="noopener noreferrer">Revision</a> · ` : A}
            ${attribution.history_url ? b`<a href=${attribution.history_url} target="_blank" rel="noopener noreferrer">History</a> · ` : A}
            <a href=${attribution.license_url} target="_blank" rel="noopener noreferrer">${attribution.license}</a>
          </p>` : A}
          ${attribution.changes ? b`<p>${attribution.changes}</p>` : A}
        </footer>
      </section>
    `;
  }
  render() {
    if (this._recipe) return b`<main class="shell">${this._renderDetail(this._recipe)}</main>`;
    const showingFavourites = this._tab === "favourites";
    const list = showingFavourites ? this._favourites : this._results;
    const visible = showingFavourites ? list : list.slice(0, this._visibleRecipes);
    const error = showingFavourites ? this._libraryError : this._searchError;
    const japanese = this._preferences?.cuisine === "japanese";
    const resultsHeading = showingFavourites ? "Saved recipes" : !this._showSuggestions ? "Search results" : japanese ? "Japanese recipes" : "Top suggestions";
    return b`
      <main class="shell">
        <header>
          <h1 class="gallery-title" tabindex="-1">Recipes</h1>
          <button class="primary" @click=${() => this.dispatchEvent(new CustomEvent("nav-change", {
      detail: { view: "meal-plan" },
      bubbles: true,
      composed: true
    }))}>Plan my week</button>
        </header>
        <section class="browse" aria-label="Find recipes">
          <div class="browse-controls">
            <div class="switcher">
              <button aria-pressed=${!showingFavourites} @click=${() => this._switchTab("browse")}>Browse</button>
              <button aria-pressed=${showingFavourites} @click=${() => this._switchTab("favourites")}>Favourites</button>
            </div>
            ${!showingFavourites ? b`
              <form @submit=${this._search}>
                <input type="search" aria-label="Search recipes" placeholder="Search recipes" maxlength="160"
                  .value=${this._query} @input=${(event) => this._query = event.target.value} />
                <button class="primary" type="submit">Search</button>
              </form>
            ` : A}
          </div>
          ${!showingFavourites ? b`
            <div class="preferences">
              <calee-recipe-preferences
                .selection=${this._preferences}
                .showCookingFilters=${!japanese || this._japaneseCollection === "cook"}
                @recipe-preferences-change=${this._onPreferencesChange}
              ></calee-recipe-preferences>
            </div>
          ` : A}
          ${!showingFavourites && japanese ? b`
            <div class="switcher" role="group" aria-label="Japanese recipe collection">
              <button aria-pressed=${this._japaneseCollection === "cook"} @click=${() => this._selectJapaneseCollection("cook")}>Cook in Calee</button>
              <button aria-pressed=${this._japaneseCollection === "external"} @click=${() => this._selectJapaneseCollection("external")}>Regional and external recipes</button>
            </div>
          ` : A}
          <div class="result-header">
            <h2>${resultsHeading}</h2>
            ${!showingFavourites && !this._showSuggestions ? b`
              <button @click=${this._backToSuggestions}>Back to suggestions</button>
            ` : A}
          </div>
          ${error ? b`<p class="error" role="alert">${error}</p>` : A}
          ${this._detailError ? b`<p class="error" role="alert">${this._detailError}</p>` : A}
          ${this._searching && !showingFavourites ? b`<p class="muted" role="status">Finding recipes…</p>` : list.length ? b`
              <ul class="recipe-list">
                ${visible.map((recipe) => b`
                  <li><button class="recipe-tile" data-recipe-id=${recipe.id}
                    ?disabled=${this._opening === recipe.id} aria-busy=${this._opening === recipe.id}
                    @click=${() => this._selectRecipe(recipe.id)}>
                    ${this._renderThumbnail(recipe)}
                    <span class="tile-text">${recipe.name}
                      ${recipeMeta(recipe) ? b`<span class="meta">${recipeMeta(recipe)}</span>` : A}
                      ${recipe.complexity && !recipe.reference ? b`<span class="meta">${COMPLEXITY_LABELS[recipe.complexity.level]}</span>` : A}
                      ${recipe.seasonal_matches?.length ? b`<span class="seasonal">In season in Australia · ${recipe.seasonal_matches.join(", ")}</span>` : A}
                      ${recipe.photo.url ? b`<span class="meta">${recipe.photo.illustration ? "AI illustration" : "Dish photo"}</span>` : A}
                    </span>
                    <span class="tile-arrow" aria-hidden="true">›</span>
                  </button></li>
                `)}
              </ul>
              ${list.length > visible.length ? b`<div class="result-header">
                <button @click=${() => {
      this._visibleRecipes += RECIPES_PER_PAGE;
    }}>Show more recipes</button>
              </div>` : A}` : !error ? b`
                <p class="muted">${showingFavourites ? "Save a recipe to find it here." : "No recipes match these filters."}</p>` : A}
        </section>
      </main>
    `;
  }
};
CaleeRecipesPage.styles = [iconMotionStyles, i$6`
    :host {
      display: block;
      height: 100%;
      overflow: auto;
      container-type: inline-size;
      background: var(--primary-background-color, #f7f8f6);
      color: var(--primary-text-color, #24302c);
      --recipe-paper: var(--card-background-color, #fff);
      --recipe-border: var(--divider-color, #dce4dc);
      --recipe-ink: var(--primary-text-color, #24302c);
      --recipe-muted: var(--secondary-text-color, #5c6e64);
      --recipe-accent: var(--primary-color, #087f6d);
    }
    .shell {
      box-sizing: border-box;
      max-width: 1600px;
      margin: auto;
      padding: clamp(14px, 3vw, 36px);
    }
    header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 16px; }
    h1, h2, h3, p { margin: 0; }
    h1 { font-size: clamp(24px, 4vw, 34px); letter-spacing: -.025em; }
    h2 { font-size: clamp(20px, 3vw, 26px); }
    .browse, .detail { min-width: 0; }
    .browse-controls, .detail {
      padding: clamp(12px, 2vw, 24px);
      background: var(--recipe-paper);
      border: 1px solid var(--recipe-border);
      border-radius: 18px;
    }
    .switcher, form, .actions, .detail-nav {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    form { flex-wrap: nowrap; margin-top: 12px; }
    input[type="search"] {
      min-width: 0;
      flex: 1;
      min-height: 44px;
      padding: 0 11px;
      box-sizing: border-box;
      border: 1px solid var(--recipe-border);
      border-radius: 10px;
      background: var(--recipe-paper);
      color: var(--recipe-ink);
      font: inherit;
      font-size: 16px;
    }
    button {
      min-height: 44px;
      display: inline-flex;
      justify-content: center;
      align-items: center;
      box-sizing: border-box;
      padding: 8px 12px;
      border: 1px solid var(--recipe-border);
      border-radius: 10px;
      background: var(--recipe-paper);
      color: var(--recipe-ink);
      cursor: pointer;
      font: inherit;
      font-weight: 600;
      line-height: 1.24;
      text-decoration: none;
    }
    button:disabled { opacity: .58; cursor: default; }
    .primary {
      background: color-mix(in srgb, var(--recipe-accent) 13%, var(--recipe-paper));
      border-color: color-mix(in srgb, var(--recipe-accent) 47%, var(--recipe-border));
    }
    [aria-pressed="true"] {
      border-color: var(--recipe-accent);
      background: color-mix(in srgb, var(--recipe-accent) 8%, var(--recipe-paper));
    }
    ul { list-style: none; padding: 0; margin: 0; }
    .result-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      margin: 22px 0 12px;
    }
    .preferences { margin-top: 14px; }
    .recipe-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 235px), 1fr));
      gap: 12px;
      margin-top: 12px;
    }
    .recipe-list > li { min-width: 0; }
    .recipe-tile {
      width: 100%;
      height: 100%;
      min-height: 62px;
      justify-content: flex-start;
      text-align: left;
      gap: 10px;
    }
    .recipe-tile:hover:not(:disabled) { border-color: var(--recipe-accent); }
    button:focus-visible { outline: 2px solid var(--recipe-accent); outline-offset: 3px; }
    .thumbnail {
      display: block;
      flex: 0 0 56px;
      width: 56px;
      aspect-ratio: 1;
      object-fit: cover;
      border-radius: 7px;
      background: var(--primary-background-color, #f7f8f6);
    }
    .thumbnail[hidden] { display: none; }
    .tile-text { min-width: 0; flex: 1; display: grid; gap: 4px; overflow-wrap: anywhere; }
    .seasonal { color: var(--success-color, #20774f); font-size: 12px; }
    .tile-arrow { color: var(--recipe-accent); }
    .meta, .muted, .attribution { color: var(--recipe-muted); font-size: 13px; font-weight: normal; }
    .muted, .error { margin-top: 10px; }
    .error { color: var(--error-color, #ad333a); }

    .detail { max-width: 1180px; margin-inline: auto; }
    .detail-nav { justify-content: space-between; margin-bottom: 16px; }
    .back-arrow { color: var(--recipe-accent); margin-right: 7px; }
    .heart { font-size: 1.1em; }
    .detail-title { margin-bottom: 6px; overflow-wrap: anywhere; }
    .detail-title:focus { outline: none; }
    .detail-content { display: grid; gap: 20px; align-items: start; }
    .detail-intro { min-width: 0; }
    .detail-meta { font-size: 14px; }
    .summary { max-width: 68ch; margin: 10px 0 14px; }
    .method-guide { margin-top: 24px; padding-top: 18px; border-top: 1px solid var(--recipe-border); }
    .method-guide > h2 { margin-bottom: 12px; }
    .complexity { margin-top: 7px; }
    .ingredients-section { min-width: 0; }
    figure { margin: 12px 0 0; }
    figure img {
      display: block;
      width: 100%;
      aspect-ratio: 4 / 3;
      max-height: 440px;
      object-fit: cover;
      border-radius: 12px;
    }
    figcaption { margin-top: 6px; }
    .source-method { margin-top: 14px; }
    .source-method a { color: var(--recipe-accent); }
    .ingredients { border-top: 1px solid var(--recipe-border); margin: 12px 0; }
    .ingredients label {
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: center;
      gap: 9px;
      padding: 7px 4px;
      min-height: 44px;
      box-sizing: border-box;
      cursor: pointer;
      border-bottom: 1px solid var(--recipe-border);
    }
    .ingredients input { width: 19px; height: 19px; accent-color: var(--recipe-accent); }
    .ingredients span:first-of-type { overflow-wrap: anywhere; }
    .ingredients .amount { text-align: right; color: var(--recipe-muted); }
    .feedback button { margin-top: 8px; }
    .feedback { margin-top: 10px; padding: 10px; border: 1px solid var(--recipe-border); border-radius: 10px; }
    .attribution { display: grid; gap: 4px; margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--recipe-border); }
    .attribution a { color: var(--recipe-accent); }
    @container (min-width: 530px) {
      .browse-controls {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
      }
      form {
        flex: 1 1 18rem;
        margin-top: 0;
      }
      .recipe-list { gap: 16px; }
      .recipe-tile:has(.thumbnail:not([hidden])) {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        grid-template-rows: auto 1fr;
        align-items: start;
        gap: 0 10px;
        padding: 0;
        overflow: hidden;
      }
      .thumbnail {
        grid-column: 1 / -1;
        width: 100%;
        aspect-ratio: 16 / 10;
        border-radius: 0;
      }
      .recipe-tile:has(.thumbnail:not([hidden])) .tile-text { padding: 12px 0 14px 14px; }
      .recipe-tile:has(.thumbnail:not([hidden])) .tile-arrow { padding: 12px 14px 14px 0; }
    }
    @container (min-width: 880px) {
      .detail-content.has-image {
        grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
        gap: clamp(20px, 4vw, 42px);
      }
    }
  `];
__decorateClass$6([
  n2({ attribute: false })
], CaleeRecipesPage.prototype, "hass", 2);
__decorateClass$6([
  n2({ type: Number })
], CaleeRecipesPage.prototype, "favouritesVersion", 2);
__decorateClass$6([
  n2()
], CaleeRecipesPage.prototype, "foodLocaleKey", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_tab", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_query", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_showSuggestions", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_results", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_japaneseCollection", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_visibleRecipes", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_favourites", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_recipe", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_selected", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_searching", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_opening", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_saving", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_transferring", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_searchError", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_libraryError", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_detailError", 2);
__decorateClass$6([
  r()
], CaleeRecipesPage.prototype, "_feedback", 2);
CaleeRecipesPage = __decorateClass$6([
  t$2("calee-recipes-page")
], CaleeRecipesPage);
var __defProp$5 = Object.defineProperty;
var __getOwnPropDesc$5 = Object.getOwnPropertyDescriptor;
var __decorateClass$5 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$5(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$5(target, key, result);
  return result;
};
let CaleeCookingDialog = class extends i$3 {
  constructor() {
    super(...arguments);
    this._selected = 0;
    this._error = "";
    this._request = 0;
  }
  updated(changed) {
    if (!changed.has("event")) return;
    const dialog = this.renderRoot.querySelector("dialog");
    if (this.event) {
      if (dialog && !dialog.open) dialog.showModal();
      void this._load();
    } else {
      this._request++;
      if (dialog?.open) dialog.close();
    }
  }
  async _load() {
    const event = this.event;
    if (!event) return;
    this._guide = void 0;
    this._error = "";
    this._selected = 0;
    const request = ++this._request;
    try {
      const result = await this.hass.callWS({
        type: "calee/meal_plan/cooking_guide",
        event_id: event.id
      });
      if (request === this._request) this._guide = result;
    } catch {
      if (request === this._request) this._error = "Could not load the cooking guide.";
    }
  }
  _close() {
    this.renderRoot.querySelector("dialog")?.close();
  }
  _onClose() {
    this._request++;
    this._guide = void 0;
    this._error = "";
    this.dispatchEvent(new CustomEvent("cooking-close", { bubbles: true, composed: true }));
  }
  _edit() {
    this.dispatchEvent(new CustomEvent("cooking-edit", {
      detail: { event: this.event },
      bubbles: true,
      composed: true
    }));
  }
  _sourceLinks(event) {
    return [...new Set(event.note.match(/https:\/\/[^\s]+/g) ?? [])];
  }
  _renderDish(dish, guide) {
    const { recipe, portions } = dish;
    const { photo, attribution } = recipe;
    const method = b`<calee-recipe-method .recipe=${recipe} .portions=${portions ?? void 0} showIngredients></calee-recipe-method>`;
    return b`
      <h3>${recipe.name}</h3>
      <p class="meta">
        ${portions ? `${portions} planned portions` : recipe.servings ? `Serves ${recipe.servings}` : ""}
        ${recipe.complexity ? b` · ${COMPLEXITY_LABELS[recipe.complexity.level]} · ${recipe.complexity.reason}` : A}
      </p>
      ${photo.url ? b`<figure>
        <img src=${photo.url} alt=${recipe.name} referrerpolicy="no-referrer"
          @error=${(event) => {
      event.currentTarget.closest("figure")?.setAttribute("hidden", "");
    }} />
        <figcaption class="meta">${[photo.illustration ? "AI illustration" : "Source photo", photo.credit, photo.license].filter(Boolean).join(" · ")}</figcaption>
      </figure>` : A}
      ${guide.mode === "serve" ? b`
        <p>${guide.from_meal ? `Use the portions set aside from ${guide.from_meal}.` : "Use the portions set aside at the cook-up."}</p>
        <details><summary>Original recipe and ingredients</summary>${method}</details>
      ` : method}
      <p class="source">${attribution.credit}${attribution.translated ? " · Machine translated" : ""}</p>
      <p class="source">
        ${attribution.url ? b`<a href=${attribution.url} target="_blank" rel="noopener noreferrer">Original recipe</a> · ` : A}
        ${attribution.revision_url ? b`<a href=${attribution.revision_url} target="_blank" rel="noopener noreferrer">Revision</a> · ` : A}
        ${attribution.history_url ? b`<a href=${attribution.history_url} target="_blank" rel="noopener noreferrer">History</a> · ` : A}
        <a href=${attribution.license_url} target="_blank" rel="noopener noreferrer">${attribution.license}</a>
      </p>
      ${attribution.changes ? b`<p class="source">${attribution.changes}</p>` : A}
    `;
  }
  render() {
    const event = this.event;
    const guide = this._guide;
    const dish = guide?.dishes[this._selected];
    return b`
      <dialog aria-labelledby="cooking-title" @close=${this._onClose}>
        ${event ? b`
          <header>
            <h2 id="cooking-title">${event.title}</h2>
            <button @click=${this._close} aria-label="Close cooking guide">Close</button>
          </header>
          <div class="body">
            ${this._error ? b`
              <p class="error" role="alert">${this._error}</p>
              <button @click=${this._load}>Retry</button>
            ` : !guide ? b`<p role="status">Loading cooking guide…</p>` : A}
            ${guide && guide.dishes.length > 1 ? b`
              <div class="dishes" role="group" aria-label="Cook-up dishes">
                ${guide.dishes.map(({ recipe, portions }, index) => b`
                  <button aria-pressed=${index === this._selected} @click=${() => {
      this._selected = index;
    }}>
                    ${recipe.name}${portions ? ` · ${portions} portions` : ""}
                  </button>
                `)}
              </div>
            ` : A}
            ${dish && guide ? i3(dish.recipe.id, this._renderDish(dish, guide)) : A}
            ${!dish && (guide || this._error) ? b`
              ${!this._error ? b`<p>No cooking method is linked to this event.</p>` : A}
              ${this._sourceLinks(event).map((url, index) => b`
                <p><a href=${url} target="_blank" rel="noopener noreferrer">Open original recipe ${index + 1}</a></p>
              `)}
            ` : A}
            <div class="actions"><button @click=${this._edit}>Edit calendar event</button></div>
          </div>
        ` : A}
      </dialog>
    `;
  }
};
CaleeCookingDialog.styles = i$6`
    dialog {
      box-sizing: border-box;
      width: min(740px, calc(100% - 28px));
      max-height: 90dvh;
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 16px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #17202a);
      padding: 0;
      box-shadow: 0 16px 56px rgba(0, 0, 0, .26);
    }
    dialog::backdrop { background: rgba(0, 0, 0, .55); }
    header {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      position: sticky; top: 0; z-index: 1; padding: 12px 16px;
      background: var(--card-background-color, white); border-bottom: 1px solid var(--divider-color, #ddd);
    }
    header h2 { margin: 0; font-size: 18px; overflow-wrap: anywhere; }
    .body { padding: 14px 16px 20px; }
    .dishes, .actions { display: flex; gap: 8px; flex-wrap: wrap; margin: 12px 0; }
    button {
      box-sizing: border-box; min-height: 44px; cursor: pointer; font: inherit; font-weight: 600;
      border-radius: 9px; padding: 7px 10px; border: 1px solid var(--divider-color, #ddd);
      background: var(--card-background-color, white); color: var(--primary-text-color, #17202a);
    }
    button[aria-pressed="true"] {
      border-color: var(--primary-color, #087f6d);
      background: color-mix(in srgb, var(--primary-color, #087f6d) 12%, var(--card-background-color, white));
    }
    h3 { font-size: 18px; margin: 8px 0; }
    figure { margin: 12px 0; }
    figure img { display: block; width: 100%; max-height: 210px; object-fit: cover; border-radius: 10px; }
    .meta, .source { font-size: 13px; color: var(--secondary-text-color, #52616d); }
    .source { margin: 10px 0 0; }
    .error { color: var(--error-color, #ad333a); }
    a { color: var(--primary-color, #087f6d); }
    details { margin: 10px 0; }
    summary { cursor: pointer; min-height: 44px; align-content: center; font-weight: 650; }
  `;
__decorateClass$5([
  n2({ attribute: false })
], CaleeCookingDialog.prototype, "hass", 2);
__decorateClass$5([
  n2({ attribute: false })
], CaleeCookingDialog.prototype, "event", 2);
__decorateClass$5([
  r()
], CaleeCookingDialog.prototype, "_guide", 2);
__decorateClass$5([
  r()
], CaleeCookingDialog.prototype, "_selected", 2);
__decorateClass$5([
  r()
], CaleeCookingDialog.prototype, "_error", 2);
CaleeCookingDialog = __decorateClass$5([
  t$2("calee-cooking-dialog")
], CaleeCookingDialog);
var __defProp$4 = Object.defineProperty;
var __getOwnPropDesc$4 = Object.getOwnPropertyDescriptor;
var __decorateClass$4 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$4(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$4(target, key, result);
  return result;
};
function dateKey(date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((part, index) => index ? String(part).padStart(2, "0") : String(part)).join("-");
}
function dateOffset(value, days) {
  const date = /* @__PURE__ */ new Date(value + "T12:00:00");
  date.setDate(date.getDate() + days);
  return dateKey(date);
}
function nextMonday() {
  const today = /* @__PURE__ */ new Date();
  return dateOffset(dateKey(today), 7 - (today.getDay() + 6) % 7);
}
function errorMessage(error) {
  return error && typeof error === "object" && "message" in error ? String(error.message) : "Something went wrong. Try again.";
}
let CaleeMealPlanPage = class extends i$3 {
  constructor() {
    super(...arguments);
    this.calendars = [];
    this.lists = [];
    this.eventsVersion = 0;
    this._start = nextMonday();
    this._lunch = true;
    this._dinner = true;
    this._leftovers = true;
    this._portions = 2;
    this._batch = true;
    this._prepDate = dateOffset(this._start, -1);
    this._prepTime = "15:00";
    this._prepMinutes = 120;
    this._lunchTime = "12:00";
    this._dinnerTime = "18:00";
    this._calendarId = "";
    this._shoppingId = "";
    this._groceries = true;
    this._busy = false;
    this._error = "";
    this._savedError = "";
    this._selected = /* @__PURE__ */ new Set();
    this._locked = /* @__PURE__ */ new Set();
    this._pantry = /* @__PURE__ */ new Set();
    this._topUps = /* @__PURE__ */ new Set();
    this._saved = [];
    this._preferences = { cuisine: "", goal: "", complexity: "" };
    this._variation = 0;
    this._savedRequest = 0;
  }
  updated(changed) {
    if (changed.has("calendars") && !this.calendars.some((item) => item.id === this._calendarId)) {
      this._clearShoppingReview();
      this._calendarId = this.calendars.find((item) => item.id === "family_shared")?.id ?? this.calendars[0]?.id ?? "";
    }
    if (changed.has("lists") && !this.lists.some((item) => item.id === this._shoppingId && item.list_type === "shopping")) {
      this._clearShoppingReview();
      this._shoppingId = this.lists.find((item) => item.list_type === "shopping")?.id ?? "";
    }
    if (changed.has("_start") || changed.has("_calendarId") || changed.has("eventsVersion")) void this._loadSaved();
  }
  _navigate(view) {
    this.dispatchEvent(new CustomEvent("nav-change", { detail: { view, date: view === "calendar" ? this._start : void 0 }, bubbles: true, composed: true }));
  }
  _clearShoppingReview() {
    this._shoppingReview = void 0;
    this._pantry = /* @__PURE__ */ new Set();
    this._topUps = /* @__PURE__ */ new Set();
  }
  _invalidate() {
    this._clearShoppingReview();
    this._draft = void 0;
    this._locked = /* @__PURE__ */ new Set();
    this._swapMenu = void 0;
    this._receipt = void 0;
    this._error = "";
  }
  _onStart(event) {
    const date = event.target.value;
    this._start = date;
    this._prepDate = date ? dateOffset(date, -1) : "";
    this._invalidate();
  }
  _onPreferences(event) {
    if (this._preferences.cuisine === event.detail.cuisine && this._preferences.goal === event.detail.goal && this._preferences.complexity === event.detail.complexity) return;
    this._preferences = event.detail;
    this._invalidate();
  }
  async _loadSaved() {
    const request = ++this._savedRequest;
    this._savedError = "";
    if (!this._calendarId || !this._start || !this.hass) {
      this._saved = [];
      return;
    }
    try {
      const events = await this.hass.callWS({
        type: "calee/meal_plan/week",
        calendar_id: this._calendarId,
        start: this._start
      });
      if (request === this._savedRequest) this._saved = events;
    } catch (error) {
      if (request === this._savedRequest) {
        this._saved = [];
        this._savedError = errorMessage(error);
      }
    }
  }
  async _generate(event, regenerate = false) {
    event?.preventDefault();
    if (this._busy || !this._start || !this._lunch && !this._dinner) return;
    this._busy = true;
    const previous = regenerate ? this._draft : void 0;
    if (!previous) this._invalidate();
    this._swapMenu = void 0;
    this._error = "";
    const { cuisine, goal, complexity } = this._preferences;
    try {
      const draft = await this.hass.callWS({
        type: "calee/meal_plan/draft",
        start: this._start,
        lunch: this._lunch,
        dinner: this._dinner,
        portions: this._portions,
        prep_date: this._batch ? this._prepDate : null,
        prep_time: this._prepTime,
        prep_minutes: this._prepMinutes,
        lunch_time: this._lunchTime,
        dinner_time: this._dinnerTime,
        cuisine,
        goal,
        ...complexity ? { complexity } : {},
        leftovers: this._leftovers,
        variation: this._variation++,
        ...previous ? { previous_id: previous.id, locked_keys: [...this._locked] } : {}
      });
      this._draft = draft;
      this._clearShoppingReview();
      if (!previous) this._selected = new Set(draft.rows.map((row) => row.key));
      await this.updateComplete;
      this.renderRoot.querySelector("#meal-review")?.focus();
    } catch (error) {
      this._error = errorMessage(error);
    } finally {
      this._busy = false;
    }
  }
  async _reviewShopping() {
    if (this._busy || !this._draft || !this._selected.size || !this._calendarId || !this._shoppingId) return;
    this._busy = true;
    this._error = "";
    this._clearShoppingReview();
    try {
      this._shoppingReview = await this.hass.callWS({
        type: "calee/meal_plan/shopping_review",
        draft_id: this._draft.id,
        keys: [...this._selected],
        calendar_id: this._calendarId,
        shopping_id: this._shoppingId
      });
      await this.updateComplete;
      this.renderRoot.querySelector("#grocery-review")?.focus();
    } catch (error) {
      this._error = errorMessage(error);
    } finally {
      this._busy = false;
    }
  }
  async _publish() {
    if (this._busy || !this._draft || !this._selected.size || !this._calendarId) return;
    const withShopping = this._groceries && this._shoppingId;
    if (withShopping && !this._shoppingReview) {
      await this._reviewShopping();
      return;
    }
    this._busy = true;
    this._error = "";
    try {
      this._receipt = await this.hass.callWS({
        type: "calee/meal_plan/publish",
        draft_id: this._draft.id,
        keys: [...this._selected],
        calendar_id: this._calendarId,
        ...withShopping && this._shoppingReview ? {
          shopping_id: this._shoppingId,
          review_id: this._shoppingReview.id,
          pantry_keys: [...this._pantry],
          top_up_keys: [...this._topUps]
        } : {}
      });
      await this._loadSaved();
    } catch (error) {
      this._error = errorMessage(error);
      if (this._error === "The plan changed. Review shopping again.") this._clearShoppingReview();
    } finally {
      this._busy = false;
    }
  }
  _setMeal(key, checked) {
    const next = new Set(this._selected);
    if (checked) next.add(key);
    else next.delete(key);
    this._selected = next;
    this._clearShoppingReview();
  }
  _toggleLock(key) {
    const next = new Set(this._locked);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    if (this._swapMenu?.key === key) this._swapMenu = void 0;
    this._locked = next;
  }
  async _swap(key, recipeId) {
    if (this._busy || !this._draft || this._locked.has(key)) return;
    if (!recipeId && this._swapMenu?.key === key) {
      this._swapMenu = void 0;
      return;
    }
    this._busy = true;
    this._error = "";
    try {
      const result = await this.hass.callWS({
        type: "calee/meal_plan/swap",
        draft_id: this._draft.id,
        key,
        ...recipeId ? { recipe_id: recipeId } : {}
      });
      if ("rows" in result) {
        this._draft = result;
        this._clearShoppingReview();
        this._swapMenu = void 0;
      } else {
        this._swapMenu = { key, choices: result.choices };
      }
    } catch (error) {
      this._error = errorMessage(error);
      this._swapMenu = void 0;
    } finally {
      this._busy = false;
    }
  }
  _friendlyDate(date) {
    const [day] = date.split("T");
    return new Intl.DateTimeFormat(void 0, { weekday: "short", month: "short", day: "numeric" }).format(/* @__PURE__ */ new Date(day + "T12:00:00"));
  }
  _chooseGrocery(item, choice, checked) {
    const pantry = new Set(this._pantry);
    const topUps = new Set(this._topUps);
    const selected = choice === "pantry" ? pantry : topUps;
    if (checked) {
      pantry.delete(item.key);
      topUps.delete(item.key);
      selected.add(item.key);
    } else {
      selected.delete(item.key);
    }
    this._pantry = pantry;
    this._topUps = topUps;
  }
  _renderShoppingReview(review) {
    return b`
      <section class="grocery-review" aria-labelledby="grocery-review">
        <h3 id="grocery-review" tabindex="-1">Review shopping</h3>
        ${review.items.length ? b`
          <ul class="grocery-list">
            ${review.items.map((item) => b`
              <li class="grocery-item">
                <div class="grocery-copy">
                  <strong>${item.title}</strong>
                  <small>${item.note ? item.note.slice(3) : `${item.quantity} ${item.unit}`.trim()}</small>
                  ${item.existing_quantity !== void 0 ? b`<small>On list · ${item.existing_quantity} ${item.existing_unit}</small>` : A}
                  ${item.status === "check" ? b`<small>Check the amount on your list</small>` : A}
                </div>
                ${item.status !== "covered" ? b`
                  <label class="toggle"><input type="checkbox" aria-label=${`Already have ${item.title}`}
                    .checked=${this._pantry.has(item.key)}
                    @change=${(event) => this._chooseGrocery(item, "pantry", event.target.checked)} /> Already have</label>
                ` : A}
                ${item.status === "top_up" ? b`
                  <label class="toggle"><input type="checkbox" aria-label=${`Add the missing ${item.title}`}
                    .checked=${this._topUps.has(item.key)}
                    @change=${(event) => this._chooseGrocery(item, "top-up", event.target.checked)} />
                    Add missing ${item.add_quantity} ${item.existing_unit}</label>
                ` : A}
              </li>
            `)}
          </ul>
        ` : b`<p class="muted">No ingredients to add for the selected meals.</p>`}
      </section>
    `;
  }
  _renderReview(draft) {
    const dates = [...new Set(draft.rows.map((row) => row.date))];
    const shoppingLists = this.lists.filter((list) => list.list_type === "shopping");
    const selectedRows = draft.rows.filter((row) => this._selected.has(row.key));
    const byKey = new Map(selectedRows.map((row) => [row.key, row]));
    const dinners = selectedRows.filter((row) => row.kind === "dinner");
    const distinctDinners = new Set(dinners.map((row) => row.title)).size;
    const dishes = /* @__PURE__ */ new Map();
    const reserved = /* @__PURE__ */ new Map();
    for (const row of selectedRows) {
      const source = row.leftover_of ? byKey.get(row.leftover_of) : void 0;
      if (source) reserved.set(source.key, (reserved.get(source.key) ?? 0) + this._portions);
      if ((source ?? row).prep) dishes.set(row.title, (dishes.get(row.title) ?? 0) + this._portions);
    }
    return b`
      <section class="surface" aria-labelledby="meal-review">
        <h2 id="meal-review" tabindex="-1">Review your week</h2>
        ${distinctDinners < dinners.length ? b`
          <p class="muted">${distinctDinners} different dinners across ${dinners.length} nights. Broaden your filters for more options.</p>
        ` : A}
        ${dishes.size ? b`
          <div class="prep-summary">
            <h3>${this._friendlyDate(this._prepDate)} cook-up</h3>
            <p class="muted">${this._prepTime} · ${this._prepMinutes} minutes</p>
            <ul>${[...dishes].map(([title, servings]) => b`<li>${title} · ${servings} servings</li>`)}</ul>
          </div>` : A}
        <fieldset ?disabled=${this._busy || !!this._receipt}>
          <div class="days">
            ${dates.map((date) => b`<div class="day">
              <h3>${this._friendlyDate(date)}</h3>
              ${draft.rows.filter((row) => row.date === date).map((row) => {
      const source = row.leftover_of ? byKey.get(row.leftover_of) : void 0;
      const extra = reserved.get(row.key) ?? 0;
      const status = source ? `Leftovers from ${this._friendlyDate(source.date)} dinner` : row.prep ? `From the cook-up${extra ? ` · set aside ${extra} portions` : ""}` : extra ? `Cook ${this._portions + extra} portions · save ${extra} for lunch` : "";
      const swap = this._swapMenu?.key === row.key ? this._swapMenu : void 0;
      return b`
                <div class="meal">
                  <label class="toggle">
                    <input type="checkbox" aria-label=${`${date} ${row.kind}: ${row.title}`}
                      .checked=${this._selected.has(row.key)}
                      @change=${(e2) => this._setMeal(row.key, e2.target.checked)} />
                    <span><span class="meal-kind">${row.kind}${row.complexity ? ` · ${COMPLEXITY_LABELS[row.complexity.level]}` : ""}</span>${row.title}
                      ${status ? b`<span class="meal-status">${status}</span>` : A}
                      ${row.seasonal_matches?.length ? b`<span class="seasonal">In season in Australia · ${row.seasonal_matches.join(", ")}</span>` : A}
                    </span>
                  </label>
                  ${row.url ? b`<a href=${row.url} target="_blank" rel="noopener noreferrer" aria-label=${`Open recipe source for ${row.title}`}>↗</a>` : A}
                </div>
                ${!this._receipt ? b`
                  <div class="slot-actions">
                    <button aria-label=${`Swap ${date} ${row.kind}`} aria-expanded=${!!swap}
                      ?disabled=${this._locked.has(row.key)}
                      @click=${() => this._swap(row.key)}>Swap</button>
                    <button aria-label=${`Keep ${date} ${row.kind}`} aria-pressed=${this._locked.has(row.key)}
                      @click=${() => this._toggleLock(row.key)}>${this._locked.has(row.key) ? "Kept" : "Keep"}</button>
                  </div>
                  ${swap ? b`
                    <div class="swap-options" role="group" aria-label=${`Alternatives for ${date} ${row.kind}`}>
                      ${swap.choices.length ? swap.choices.map((choice) => b`
                        <button class="swap-choice" @click=${() => this._swap(row.key, choice.id)}>
                          ${choice.photo?.url ? b`<img src=${choice.photo.url} alt="" loading="lazy" referrerpolicy="no-referrer">` : A}
                          <span>${choice.title}<small>${[choice.minutes ? `${choice.minutes} min` : "", choice.complexity ? COMPLEXITY_LABELS[choice.complexity.level] : "", choice.photo?.illustration ? "AI illustration" : ""].filter(Boolean).join(" · ")}</small></span>
                        </button>
                      `) : b`<p class="muted">No other dishes match these filters.</p>`}
                    </div>
                  ` : A}
                ` : A}
                `;
    })}
            </div>`)}
          </div>
          <div class="fields targets">
            <label>Calendar
              <select .value=${this._calendarId} @change=${(e2) => {
      this._calendarId = e2.target.value;
      this._clearShoppingReview();
    }}>
                <option value="">Choose a calendar</option>
                ${this.calendars.map((item) => b`<option value=${item.id} ?selected=${this._calendarId === item.id}>${item.name}</option>`)}
              </select>
            </label>
            ${this._groceries && shoppingLists.length ? b`
              <label>Shopping list
                <select .value=${this._shoppingId} @change=${(e2) => {
      this._shoppingId = e2.target.value;
      this._clearShoppingReview();
    }}>
                  ${shoppingLists.map((item) => b`<option value=${item.id} ?selected=${this._shoppingId === item.id}>${item.name}</option>`)}
                </select>
              </label>` : A}
          </div>
          ${shoppingLists.length ? b`<label class="toggle"><input type="checkbox" .checked=${this._groceries}
            @change=${(e2) => {
      this._groceries = e2.target.checked;
      this._clearShoppingReview();
    }} /> Add ingredients to shopping</label>` : A}
          ${this._shoppingReview && !this._receipt ? this._renderShoppingReview(this._shoppingReview) : A}
          <div class="actions">
            ${!this._receipt ? b`
              <button ?disabled=${this._locked.size === draft.rows.length} @click=${() => this._generate(void 0, true)}>
                ${this._locked.size ? `Regenerate unlocked meals · ${this._locked.size} kept` : "Try different suggestions"}
              </button>
              <button class="primary" ?disabled=${!this._selected.size || !this._calendarId} @click=${this._publish}>
                ${this._busy ? "Working…" : this._groceries && this._shoppingId ? this._shoppingReview ? "Add to calendar and shopping" : "Review shopping" : "Add to calendar"}
              </button>` : A}
          </div>
        </fieldset>
        ${this._error ? b`<p role="alert" class="error">${this._error}</p>` : A}
        ${this._receipt ? b`
          <div role="status">
            <p>${this._receipt.meals_added} meals added${this._receipt.prep_added ? " · Prep block added" : ""}${this._receipt.meals_kept ? ` · ${this._receipt.meals_kept} existing meals kept` : ""}</p>
            ${this._groceries && this._shoppingId ? b`
              <p>${this._receipt.groceries_added} groceries added · ${this._receipt.groceries_already_on_list} already on the list
                ${this._receipt.groceries_topped_up ? ` · ${this._receipt.groceries_topped_up} topped up` : ""}
                ${this._receipt.groceries_skipped ? ` · ${this._receipt.groceries_skipped} already in your pantry` : ""}</p>
              ${this._receipt.groceries_changed ? b`<p>Check ${this._receipt.groceries_changed} shopping items that changed during review.</p>` : A}
            ` : A}
          </div>
          <div class="actions">
            <button @click=${() => this._navigate("calendar")}>Open calendar</button>
            ${this._groceries && this._shoppingId ? b`<button @click=${() => this._navigate("shopping")}>Open shopping</button>` : A}
          </div>
        ` : A}
      </section>
    `;
  }
  render() {
    return b`
      <main>
        <header><h1>Plan my week</h1><button @click=${() => this._navigate("recipes")}>Back to recipes</button></header>
        <section class="surface" aria-label="Week options">
          <form @submit=${this._generate}>
            <fieldset ?disabled=${this._busy}>
              <div class="fields">
                <label>Week starts <input type="date" required .value=${this._start} @change=${this._onStart} /></label>
                <label>People per meal <input type="number" required min="1" max="24" .value=${String(this._portions)}
                  @change=${(e2) => {
      this._portions = e2.target.valueAsNumber;
      this._invalidate();
    }} /></label>
              </div>
              <div class="row">
                <label class="toggle"><input type="checkbox" .checked=${this._lunch}
                  @change=${(e2) => {
      this._lunch = e2.target.checked;
      this._invalidate();
    }} /> Lunch</label>
                <label class="toggle"><input type="checkbox" .checked=${this._dinner}
                  @change=${(e2) => {
      this._dinner = e2.target.checked;
      this._invalidate();
    }} /> Dinner</label>
                <label class="toggle"><input type="checkbox" .checked=${this._batch}
                  @change=${(e2) => {
      this._batch = e2.target.checked;
      this._invalidate();
    }} /> Batch cook</label>
                ${this._lunch && this._dinner ? b`
                  <label class="toggle"><input type="checkbox" .checked=${this._leftovers}
                    @change=${(e2) => {
      this._leftovers = e2.target.checked;
      this._invalidate();
    }} /> Plan leftover lunches</label>
                ` : A}
              </div>
              ${this._batch ? b`
                <div class="fields">
                  <label>Prep day <input type="date" required max=${this._start} .value=${this._prepDate}
                    @change=${(e2) => {
      this._prepDate = e2.target.value;
      this._invalidate();
    }} /></label>
                  <label>Prep starts <input type="time" required .value=${this._prepTime}
                    @change=${(e2) => {
      this._prepTime = e2.target.value;
      this._invalidate();
    }} /></label>
                  <label>Prep minutes <input type="number" required min="30" max="360" step="15" .value=${String(this._prepMinutes)}
                    @change=${(e2) => {
      this._prepMinutes = e2.target.valueAsNumber;
      this._invalidate();
    }} /></label>
                </div>
              ` : A}
              <details>
                <summary>Meal times</summary>
                <div class="fields">
                  ${this._lunch ? b`<label>Lunch time <input type="time" required .value=${this._lunchTime}
                    @change=${(e2) => {
      this._lunchTime = e2.target.value;
      this._invalidate();
    }} /></label>` : A}
                  ${this._dinner ? b`<label>Dinner time <input type="time" required .value=${this._dinnerTime}
                    @change=${(e2) => {
      this._dinnerTime = e2.target.value;
      this._invalidate();
    }} /></label>` : A}
                </div>
              </details>
              <calee-recipe-preferences .disabled=${this._busy} @recipe-preferences-change=${this._onPreferences}></calee-recipe-preferences>
              <div class="actions"><button class="primary" type="submit" ?disabled=${!this._lunch && !this._dinner}>${this._busy && !this._draft ? "Finding meals…" : "Suggest meals"}</button></div>
            </fieldset>
          </form>
        </section>
        ${this._error && !this._draft ? b`<p role="alert" class="error">${this._error}</p>` : A}
        ${this._draft ? this._renderReview(this._draft) : A}
        ${this._saved.length || this._savedError ? b`
          <section class="surface" aria-label="Already on the calendar">
            <h2>Already on the calendar</h2>
            ${this._savedError ? b`<p class="error" role="alert">${this._savedError}</p>` : A}
            <ul class="saved">
              ${this._saved.map((event) => b`<li>${this._friendlyDate(event.start)} · ${event.title}</li>`)}
            </ul>
          </section>
        ` : A}
      </main>
    `;
  }
};
CaleeMealPlanPage.styles = i$6`
    :host { display: block; height: 100%; overflow: auto; background: var(--primary-background-color, #f5f6f7); }
    :host { --ink: var(--primary-text-color, #16212a); --muted: var(--secondary-text-color, #445365); --line: var(--divider-color, #ddd); --paper: var(--card-background-color, white); --accent: var(--primary-color, #08766c); }
    main { box-sizing: border-box; max-width: 1500px; margin: auto; padding: clamp(12px, 3vw, 32px); color: var(--ink); }
    header, .row, .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 9px; }
    header { justify-content: space-between; margin-bottom: 14px; }
    h1, h2, h3, p { margin: 0; }
    h1 { font-size: clamp(24px, 4vw, 34px); line-height: 1.15; }
    h2 { font-size: 18px; }
    h3 { font-size: 15px; }
    section { margin-bottom: 14px; }
    .surface { background: var(--paper); border: 1px solid var(--line); border-radius: 16px; padding: clamp(12px, 2vw, 22px); }
    .fields { display: grid; gap: 11px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr)); }
    .fields label { display: grid; align-content: start; gap: 4px; min-width: 0; }
    .row { margin: 9px 0; }
    .toggle { display: flex; align-items: center; gap: 7px; min-height: 44px; cursor: pointer; }
    input, select, button { font: inherit; }
    input[type=checkbox] { width: 18px; height: 18px; flex-shrink: 0; accent-color: var(--accent); }
    input:not([type=checkbox]), select, button {
      min-height: 44px; box-sizing: border-box; min-width: 0; padding: 7px 10px;
      background: var(--paper); color: var(--ink); border: 1px solid var(--line); border-radius: 9px;
    }
    button { cursor: pointer; font-weight: 600; }
    button:disabled { opacity: .55; cursor: default; }
    .primary { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 12%, var(--paper)); }
    fieldset { min-width: 0; margin: 0; padding: 0; border: 0; }
    fieldset > details, .actions, .days, .targets, .muted { margin-top: 10px; }
    summary { min-height: 32px; cursor: pointer; font-weight: 650; }
    .days { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 215px), 1fr)); gap: 9px; }
    .prep-summary { margin-top: 10px; padding: 10px; border: 1px solid var(--line); border-radius: 10px; }
    .prep-summary ul { margin: 4px 0 0; padding-inline-start: 20px; }
    .day { padding: 10px; border: 1px solid var(--line); border-radius: 10px; }
    .meal { display: flex; align-items: center; gap: 4px; min-width: 0; }
    .meal + .slot-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; margin: 2px 0 9px; }
    .slot-actions button { min-height: 44px; padding: 4px 9px; font-size: 13px; }
    .slot-actions button[aria-pressed="true"] { border-color: var(--accent); }
    .swap-options { display: grid; gap: 6px; margin: 6px 0 11px; }
    .swap-choice { display: flex; align-items: center; gap: 8px; width: 100%; text-align: start; }
    .swap-choice img { width: 42px; height: 42px; object-fit: cover; border-radius: 6px; }
    .swap-choice small { display: block; color: var(--muted); }
    .meal-status { color: var(--muted); font-size: 13px; display: block; }
    .meal .toggle { flex: 1; min-width: 0; overflow-wrap: anywhere; }
    .meal-kind, .muted { color: var(--muted); font-size: 13px; }
    .seasonal { display: block; color: var(--success-color, #20774f); font-size: 12px; }
    .meal-kind { display: block; text-transform: capitalize; }
    a { color: var(--accent); }
    .error { color: var(--error-color, #b42332); margin: 8px 0; }
    .saved { margin: 8px 0 0; padding-inline-start: 20px; }
    .saved li { margin: 5px 0; }
    .grocery-review { margin: 16px 0; padding: clamp(12px, 2vw, 20px); border: 1px solid var(--line); border-radius: 12px; }
    .grocery-list { list-style: none; padding: 0; margin: 0; }
    .grocery-item { display: flex; flex-wrap: wrap; align-items: center; gap: 0 16px; padding: 6px 0; border-block-start: 1px solid var(--line); }
    .grocery-copy { flex: 1 1 180px; min-width: 0; overflow-wrap: anywhere; }
    .grocery-copy small { display: block; color: var(--muted); }
    .grocery-item .toggle { min-height: 44px; align-items: center; }
  `;
__decorateClass$4([
  n2({ attribute: false })
], CaleeMealPlanPage.prototype, "hass", 2);
__decorateClass$4([
  n2({ attribute: false })
], CaleeMealPlanPage.prototype, "calendars", 2);
__decorateClass$4([
  n2({ attribute: false })
], CaleeMealPlanPage.prototype, "lists", 2);
__decorateClass$4([
  n2({ type: Number })
], CaleeMealPlanPage.prototype, "eventsVersion", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_start", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_lunch", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_dinner", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_leftovers", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_portions", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_batch", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_prepDate", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_prepTime", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_prepMinutes", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_lunchTime", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_dinnerTime", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_calendarId", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_shoppingId", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_groceries", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_busy", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_error", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_savedError", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_draft", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_selected", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_locked", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_swapMenu", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_receipt", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_shoppingReview", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_pantry", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_topUps", 2);
__decorateClass$4([
  r()
], CaleeMealPlanPage.prototype, "_saved", 2);
CaleeMealPlanPage = __decorateClass$4([
  t$2("calee-meal-plan-page")
], CaleeMealPlanPage);
var __defProp$3 = Object.defineProperty;
var __getOwnPropDesc$3 = Object.getOwnPropertyDescriptor;
var __decorateClass$3 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$3(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$3(target, key, result);
  return result;
};
let CaleeMorePage = class extends i$3 {
  constructor() {
    super(...arguments);
    this.events = [];
    this.tasks = [];
    this.lists = [];
    this.conflicts = [];
    this.calendars = /* @__PURE__ */ new Map();
    this.enabledCalendarIds = /* @__PURE__ */ new Set();
    this.selectedDate = /* @__PURE__ */ new Date();
    this.currency = "$";
    this.budget = 0;
    this.reminderCalendars = ["work_shifts"];
    this.narrow = false;
    this.initialSubView = "smart";
    this._activeSubView = "smart";
  }
  connectedCallback() {
    super.connectedCallback();
    this._activeSubView = this.initialSubView;
  }
  updated(changedProps) {
    if (changedProps.has("initialSubView") && this.initialSubView !== this._activeSubView) {
      this._activeSubView = this.initialSubView;
    }
  }
  _setSubView(view) {
    this._activeSubView = view;
    this.dispatchEvent(
      new CustomEvent("more-subview-change", {
        detail: { subView: view },
        bubbles: true,
        composed: true
      })
    );
  }
  _open(action) {
    this.dispatchEvent(
      new CustomEvent(action, {
        bubbles: true,
        composed: true
      })
    );
  }
  _renderTools() {
    return b`
      <div class="stack">
        <div class="info-card">
          <div class="info-title">Utilities</div>
          <div class="info-copy">
            Move the less-frequent workflows out of your primary navigation while keeping them one tap away.
          </div>
        </div>
      </div>
      <div class="tools">
        <button class="tool-card" @click=${() => this._open("calendar-manager")}>
          <div class="tool-title">Calendar Controls</div>
          <div class="tool-copy">Manage shared calendars, privacy, and list structure without keeping a heavy sidebar open.</div>
        </button>
        <button class="tool-card" @click=${() => this._open("deleted")}>
          <div class="tool-title">Recently Deleted</div>
          <div class="tool-copy">Restore soft-deleted events and tasks from one recovery surface.</div>
        </button>
        <button class="tool-card" @click=${() => this._open("activity")}>
          <div class="tool-title">Activity</div>
          <div class="tool-copy">Review the audit stream only when you need it, instead of leaving it in core navigation.</div>
        </button>
        <button class="tool-card" @click=${() => this._open("data-center")}>
          <div class="tool-title">Data Center</div>
          <div class="tool-copy">Imports, exports, and maintenance tools stay accessible but clearly secondary.</div>
        </button>
        <button class="tool-card" @click=${() => this._open("settings")}>
          <div class="tool-title">Settings</div>
          <div class="tool-copy">Notification routing, privacy, and planner defaults stay in one consistent place.</div>
        </button>
      </div>
    `;
  }
  _renderActiveView() {
    switch (this._activeSubView) {
      case "year":
        return b`
          <calee-year-view
            .events=${this.events}
            .calendars=${this.calendars}
            .enabledCalendarIds=${this.enabledCalendarIds}
            .selectedDate=${this.selectedDate}
          ></calee-year-view>
        `;
      case "smart":
        return b`
          <calee-smart-views
            .events=${this.events}
            .tasks=${this.tasks}
            .lists=${this.lists}
            .conflicts=${this.conflicts}
            .calendars=${this.calendars}
            .currency=${this.currency}
            .budget=${this.budget}
            .reminderCalendars=${this.reminderCalendars}
            ?narrow=${this.narrow}
          ></calee-smart-views>
        `;
      case "data-center":
      case "activity":
      case "deleted":
        return b`
          <div class="stack">
            <div class="info-card">
              <div class="info-title">Open Utility</div>
              <div class="info-copy">
                This section stays lightweight inside the page shell. Use the buttons below to open the existing dialog-based tools.
              </div>
            </div>
            ${this._renderTools()}
          </div>
        `;
      default:
        return this._renderTools();
    }
  }
  render() {
    const tabs = [
      { key: "smart", label: "Smart Views" },
      { key: "year", label: "Year" },
      { key: "data-center", label: "Tools" }
    ];
    return b`
      <div class="chrome">
        <div class="header">
          <div class="eyebrow">More</div>
          <h2 class="title">Secondary tools, not primary navigation.</h2>
          <div class="sub">
            Keep the daily planner calm. Reach for smart views, yearly planning, and maintenance tools only when you need them.
          </div>
        </div>

        <div class="tabs">
          ${tabs.map(
      (tab) => b`
              <button
                class="tab"
                ?active=${this._activeSubView === tab.key}
                @click=${() => this._setSubView(tab.key)}
              >
                ${tab.label}
              </button>
            `
    )}
        </div>

        <div class="content">
          ${this._renderActiveView() ?? A}
        </div>
      </div>
    `;
  }
};
CaleeMorePage.styles = i$6`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
      background: var(--card-background-color, #fff);
    }

    .chrome {
      display: flex;
      flex-direction: column;
      min-height: 0;
      height: 100%;
    }

    .header {
      padding: 16px 16px 12px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      background:
        linear-gradient(180deg, color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent), transparent 72%),
        var(--card-background-color, #fff);
      flex-shrink: 0;
    }

    .eyebrow {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--secondary-text-color, #727272);
      margin-bottom: 6px;
    }

    .title {
      font-size: 24px;
      font-weight: 700;
      line-height: 1.1;
      color: var(--primary-text-color, #212121);
      margin: 0;
    }

    .sub {
      margin-top: 6px;
      font-size: 14px;
      color: var(--secondary-text-color, #727272);
      max-width: 60ch;
    }

    .tabs {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding: 12px 16px 0;
      flex-shrink: 0;
    }

    .tab {
      appearance: none;
      border: none;
      border-radius: 999px;
      padding: 9px 14px;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      white-space: nowrap;
      cursor: pointer;
      color: var(--secondary-text-color, #727272);
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      transition: background 0.15s ease, color 0.15s ease, transform 0.15s ease;
    }

    .tab:hover {
      transform: translateY(-1px);
      color: var(--primary-text-color, #212121);
    }

    .tab[active] {
      color: var(--primary-color, #03a9f4);
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 12%, transparent);
    }

    .content {
      min-height: 0;
      flex: 1;
      overflow: auto;
      display: flex;
      flex-direction: column;
    }

    .tools {
      padding: 16px;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }

    .tool-card {
      appearance: none;
      border: 1px solid var(--divider-color, #e0e0e0);
      background:
        linear-gradient(180deg, color-mix(in srgb, var(--primary-color, #03a9f4) 5%, transparent), transparent 70%),
        var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      border-radius: 16px;
      padding: 16px;
      text-align: left;
      cursor: pointer;
      transition: border-color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
      font: inherit;
    }

    .tool-card:hover {
      transform: translateY(-1px);
      border-color: color-mix(in srgb, var(--primary-color, #03a9f4) 30%, var(--divider-color, #e0e0e0));
      box-shadow: 0 10px 22px rgba(0, 0, 0, 0.06);
    }

    .tool-title {
      font-size: 15px;
      font-weight: 700;
      margin-bottom: 6px;
    }

    .tool-copy {
      font-size: 13px;
      line-height: 1.45;
      color: var(--secondary-text-color, #727272);
    }

    .stack {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 16px;
    }

    .info-card {
      border-radius: 16px;
      padding: 16px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
      border: 1px solid var(--divider-color, #e8e8e8);
    }

    .info-title {
      font-size: 14px;
      font-weight: 700;
      color: var(--primary-text-color, #212121);
      margin-bottom: 6px;
    }

    .info-copy {
      font-size: 13px;
      line-height: 1.5;
      color: var(--secondary-text-color, #727272);
    }

    @media (max-width: 800px) {
      .title {
        font-size: 21px;
      }

      .tools {
        grid-template-columns: 1fr;
      }
    }
  `;
__decorateClass$3([
  n2({ type: Array })
], CaleeMorePage.prototype, "events", 2);
__decorateClass$3([
  n2({ type: Array })
], CaleeMorePage.prototype, "tasks", 2);
__decorateClass$3([
  n2({ type: Array })
], CaleeMorePage.prototype, "lists", 2);
__decorateClass$3([
  n2({ type: Array })
], CaleeMorePage.prototype, "conflicts", 2);
__decorateClass$3([
  n2({ attribute: false })
], CaleeMorePage.prototype, "calendars", 2);
__decorateClass$3([
  n2({ attribute: false })
], CaleeMorePage.prototype, "enabledCalendarIds", 2);
__decorateClass$3([
  n2({ attribute: false })
], CaleeMorePage.prototype, "selectedDate", 2);
__decorateClass$3([
  n2({ type: String })
], CaleeMorePage.prototype, "currency", 2);
__decorateClass$3([
  n2({ type: Number })
], CaleeMorePage.prototype, "budget", 2);
__decorateClass$3([
  n2({ type: Array })
], CaleeMorePage.prototype, "reminderCalendars", 2);
__decorateClass$3([
  n2({ type: Boolean, reflect: true })
], CaleeMorePage.prototype, "narrow", 2);
__decorateClass$3([
  n2({ type: String })
], CaleeMorePage.prototype, "initialSubView", 2);
__decorateClass$3([
  r()
], CaleeMorePage.prototype, "_activeSubView", 2);
CaleeMorePage = __decorateClass$3([
  t$2("calee-more-page")
], CaleeMorePage);
var __defProp$2 = Object.defineProperty;
var __getOwnPropDesc$2 = Object.getOwnPropertyDescriptor;
var __decorateClass$2 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$2(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$2(target, key, result);
  return result;
};
let CaleeTaskEditSheet = class extends i$3 {
  constructor() {
    super(...arguments);
    this.task = null;
    this.lists = [];
    this.open = false;
    this.narrow = false;
    this._title = "";
    this._note = "";
    this._listId = "";
    this._datePill = "none";
    this._customDate = "";
    this._recurrence = "none";
    this._category = "";
  }
  /* ── Lifecycle ─────────────────────────────────────────────────────── */
  updated(changed) {
    if (changed.has("task") && this.task) {
      this._populateFromTask(this.task);
    }
  }
  _populateFromTask(task) {
    this._title = task.title;
    this._note = task.note;
    this._listId = task.list_id;
    this._category = task.category;
    const { pill, customDate } = datePillFromDue(task.due);
    this._datePill = pill;
    this._customDate = customDate;
    this._recurrence = task.recurrence_rule || "none";
  }
  /* ── Events ────────────────────────────────────────────────────────── */
  _close() {
    this.dispatchEvent(new CustomEvent("sheet-close", { bubbles: true, composed: true }));
  }
  _save() {
    if (!this.task) return;
    const due = resolveDue(this._datePill, this._customDate);
    const recurrence = this._recurrence !== "none" && due ? this._recurrence : "";
    this.dispatchEvent(new CustomEvent("task-update", {
      detail: {
        taskId: this.task.id,
        version: this.task.version,
        title: this._title.trim() || this.task.title,
        note: this._note.trim(),
        due: due ?? "",
        recurrence_rule: recurrence,
        list_id: this._listId,
        category: this._category
      },
      bubbles: true,
      composed: true
    }));
    this._close();
  }
  _delete() {
    if (!this.task) return;
    this.dispatchEvent(new CustomEvent("task-delete", {
      detail: { taskId: this.task.id, title: this.task.title },
      bubbles: true,
      composed: true
    }));
    this._close();
  }
  _onKeydown(e2) {
    if (e2.key === "Escape") this._close();
  }
  /* ── Render ────────────────────────────────────────────────────────── */
  render() {
    const isOpen = this.open && this.task;
    return b`
      <div class="backdrop ${isOpen ? "open" : ""}" @click=${this._close}></div>

      <div ?data-motion-surface=${isOpen} class="sheet ${isOpen ? "open" : ""}" @keydown=${this._onKeydown}>
        <div class="sheet-handle"></div>

        <div class="sheet-header">
          <h3>Edit Task</h3>
          <button class="close-btn" @click=${this._close} aria-label="Close"><span data-motion-icon>&times;</span></button>
        </div>

        ${isOpen ? b`
          <div class="sheet-body">
            <!-- Title -->
            <div class="field">
              <label class="field-label">Title</label>
              <input type="text" .value=${this._title}
                @input=${(e2) => {
      this._title = e2.target.value;
    }} />
            </div>

            <!-- List -->
            <div class="field">
              <label class="field-label">List</label>
              <select .value=${this._listId}
                @change=${(e2) => {
      this._listId = e2.target.value;
    }}>
                ${this.lists.map((l2) => b`
                  <option value=${l2.id} ?selected=${this._listId === l2.id}>${l2.name}</option>
                `)}
              </select>
            </div>

            <!-- Due date pills -->
            <div class="field">
              <label class="field-label">Due date</label>
              <div class="pill-row">
                ${["today", "tomorrow", "nextweek", "custom", "none"].map((key) => {
      const labels = {
        today: "Today",
        tomorrow: "Tomorrow",
        nextweek: "Next week",
        custom: "Custom",
        none: "No date"
      };
      return b`
                    <button class="pill" aria-selected=${this._datePill === key}
                      @click=${() => {
        this._datePill = key;
        if (key === "none") this._recurrence = "none";
      }}>
                      ${labels[key]}
                    </button>
                  `;
    })}
                ${this._datePill === "custom" ? b`
                  <input type="date" class="custom-date-input" .value=${this._customDate}
                    @change=${(e2) => {
      this._customDate = e2.target.value;
    }} />
                ` : A}
              </div>
            </div>

            <!-- Recurrence pills (visible when a due date is set) -->
            ${this._datePill !== "none" ? b`
              <div class="field">
                <label class="field-label">Repeat</label>
                <div class="pill-row">
                  ${["none", "daily", "weekly", "biweekly", "monthly", "weekdays"].map((key) => {
      const labels = {
        none: "None",
        daily: "Daily",
        weekly: "Weekly",
        biweekly: "Fortnightly",
        monthly: "Monthly",
        weekdays: "Weekdays"
      };
      return b`
                      <button class="pill recurrence-pill" aria-selected=${this._recurrence === key}
                        @click=${() => {
        this._recurrence = key;
      }}>
                        ${labels[key]}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : A}

            <!-- Category -->
            <div class="field">
              <label class="field-label">Category</label>
              <input type="text" .value=${this._category} placeholder="e.g. Work, Home, Errands"
                @input=${(e2) => {
      this._category = e2.target.value;
    }} />
            </div>

            <!-- Note -->
            <div class="field">
              <label class="field-label">Note</label>
              <textarea .value=${this._note} placeholder="Add a note..."
                @input=${(e2) => {
      this._note = e2.target.value;
    }}></textarea>
            </div>

            <!-- Linked event info (read-only) -->
            ${this.task.related_event_id ? b`
              <div class="field">
                <label class="field-label">Linked event</label>
                <div style="font-size: 13px; color: var(--secondary-text-color);">
                  Event ID: ${this.task.related_event_id}
                </div>
              </div>
            ` : A}
          </div>

          <div class="sheet-actions">
            <button class="btn btn-cancel" @click=${this._close}>Cancel</button>
            <button class="btn btn-delete" @click=${this._delete}>Delete</button>
            <button class="btn btn-save" @click=${this._save}>Save</button>
          </div>
        ` : A}
      </div>
    `;
  }
};
CaleeTaskEditSheet.styles = [iconMotionStyles, i$6`
    :host {
      display: block;
    }

    /* ── Overlay backdrop ─────────────────────────────────────── */
    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
      z-index: 300;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.25s ease, visibility 0.25s;
    }
    .backdrop.open {
      opacity: 1;
      visibility: visible;
    }

    /* ── Sheet panel ──────────────────────────────────────────── */
    .sheet {
      position: fixed;
      z-index: 301;
      background: var(--card-background-color, #fff);
      overflow-y: auto;
      transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    /* Mobile: bottom sheet */
    :host([narrow]) .sheet {
      bottom: 0;
      left: 0;
      right: 0;
      max-height: 85vh;
      border-radius: 16px 16px 0 0;
      transform: translateY(100%);
      box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.15);
    }
    :host([narrow]) .sheet.open {
      transform: translateY(0);
    }

    /* Desktop: side panel */
    :host(:not([narrow])) .sheet {
      top: 0;
      right: 0;
      bottom: 0;
      width: 380px;
      border-left: 1px solid var(--divider-color, #e0e0e0);
      transform: translateX(100%);
      box-shadow: -4px 0 24px rgba(0, 0, 0, 0.08);
    }
    :host(:not([narrow])) .sheet.open {
      transform: translateX(0);
    }

    /* ── Handle (mobile drag indicator) ──────────────────────── */
    .sheet-handle {
      width: 36px;
      height: 4px;
      background: var(--divider-color, #ccc);
      border-radius: 2px;
      margin: 10px auto 4px;
    }
    :host(:not([narrow])) .sheet-handle {
      display: none;
    }

    /* ── Header ──────────────────────────────────────────────── */
    .sheet-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px 8px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }
    .sheet-header h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--primary-text-color, #212121);
    }
    .close-btn {
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      color: var(--secondary-text-color, #757575);
      padding: 4px;
      border-radius: 50%;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .close-btn:hover {
      background: var(--secondary-background-color, #f5f5f5);
    }

    /* ── Form fields ─────────────────────────────────────────── */
    .sheet-body {
      padding: 16px;
    }

    .field {
      margin-bottom: 16px;
    }
    .field-label {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--secondary-text-color, #757575);
      margin-bottom: 6px;
      display: block;
    }

    input[type="text"],
    textarea {
      width: 100%;
      font-size: 14px;
      padding: 8px 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      outline: none;
      box-sizing: border-box;
      font-family: inherit;
    }
    input:focus,
    textarea:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    textarea {
      resize: vertical;
      min-height: 60px;
      max-height: 160px;
    }

    select {
      width: 100%;
      font-size: 14px;
      padding: 8px 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      outline: none;
      appearance: auto;
    }
    select:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    /* ── Pill rows ────────────────────────────────────────────── */
    .pill-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .pill {
      font-size: 12px;
      font-weight: 500;
      padding: 4px 10px;
      border-radius: 12px;
      cursor: pointer;
      background: transparent;
      color: var(--secondary-text-color, #757575);
      border: 1px solid var(--divider-color, #e0e0e0);
      transition: background 0.15s, color 0.15s, border-color 0.15s;
      white-space: nowrap;
      user-select: none;
    }
    .pill:hover {
      border-color: var(--primary-color, #03a9f4);
    }
    .pill[aria-selected="true"] {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-color: var(--primary-color, #03a9f4);
    }
    .recurrence-pill[aria-selected="true"] {
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 15%, transparent);
      color: var(--primary-color, #03a9f4);
      border-color: var(--primary-color, #03a9f4);
    }
    .custom-date-input {
      font-size: 12px;
      padding: 4px 8px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      outline: none;
    }

    /* ── Actions ──────────────────────────────────────────────── */
    .sheet-actions {
      display: flex;
      gap: 8px;
      padding: 16px;
      border-top: 1px solid var(--divider-color, #e0e0e0);
    }

    .btn {
      flex: 1;
      font-size: 14px;
      font-weight: 500;
      padding: 10px;
      border-radius: 8px;
      border: none;
      cursor: pointer;
      text-align: center;
      transition: opacity 0.15s;
    }
    .btn:hover {
      opacity: 0.9;
    }
    .btn-save {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    .btn-delete {
      background: var(--error-color, #f44336);
      color: #fff;
      flex: 0;
      padding: 10px 16px;
    }
    .btn-cancel {
      background: var(--secondary-background-color, #f0f0f0);
      color: var(--primary-text-color, #212121);
      flex: 0;
      padding: 10px 16px;
    }
  `];
__decorateClass$2([
  n2({ attribute: false })
], CaleeTaskEditSheet.prototype, "task", 2);
__decorateClass$2([
  n2({ type: Array })
], CaleeTaskEditSheet.prototype, "lists", 2);
__decorateClass$2([
  n2({ type: Boolean })
], CaleeTaskEditSheet.prototype, "open", 2);
__decorateClass$2([
  n2({ type: Boolean, reflect: true })
], CaleeTaskEditSheet.prototype, "narrow", 2);
__decorateClass$2([
  r()
], CaleeTaskEditSheet.prototype, "_title", 2);
__decorateClass$2([
  r()
], CaleeTaskEditSheet.prototype, "_note", 2);
__decorateClass$2([
  r()
], CaleeTaskEditSheet.prototype, "_listId", 2);
__decorateClass$2([
  r()
], CaleeTaskEditSheet.prototype, "_datePill", 2);
__decorateClass$2([
  r()
], CaleeTaskEditSheet.prototype, "_customDate", 2);
__decorateClass$2([
  r()
], CaleeTaskEditSheet.prototype, "_recurrence", 2);
__decorateClass$2([
  r()
], CaleeTaskEditSheet.prototype, "_category", 2);
CaleeTaskEditSheet = __decorateClass$2([
  t$2("calee-task-edit-sheet")
], CaleeTaskEditSheet);
var __defProp$1 = Object.defineProperty;
var __getOwnPropDesc$1 = Object.getOwnPropertyDescriptor;
var __decorateClass$1 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$1(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$1(target, key, result);
  return result;
};
let CaleeUndoSnackbar = class extends i$3 {
  constructor() {
    super(...arguments);
    this.message = "";
    this.open = false;
    this._checkId = 0;
    this._timer = null;
  }
  /* ── Show / hide ───────────────────────────────────────────────────── */
  /** Show the snackbar with a message. Auto-hides after `duration` ms. */
  show(message2, duration = 5e3, success = false) {
    this._checkId = success ? this._checkId + 1 : 0;
    this.message = message2;
    this.open = true;
    if (this._timer) clearTimeout(this._timer);
    this._timer = setTimeout(() => this.hide(), duration);
  }
  hide() {
    this.open = false;
    if (this._timer) {
      clearTimeout(this._timer);
      this._timer = null;
    }
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._timer) clearTimeout(this._timer);
  }
  /* ── Undo action ───────────────────────────────────────────────────── */
  _onUndo() {
    this.dispatchEvent(new CustomEvent("undo", { bubbles: true, composed: true }));
    this.hide();
  }
  /* ── Render ────────────────────────────────────────────────────────── */
  render() {
    if (!this.message) return A;
    return b`
      <div class="snackbar">
        ${this.open && this._checkId ? i3(this._checkId, b`
          <svg class="success-check" data-motion-icon="check" data-motion-enter aria-hidden="true"
            width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
            <path pathLength="1" d="m5 12 4 4 10-10"></path>
          </svg>
        `) : A}
        <span class="msg" role="status">${this.open ? this.message : ""}</span>
        <button class="undo-btn" @click=${this._onUndo}>Undo</button>
      </div>
    `;
  }
};
CaleeUndoSnackbar.styles = [iconMotionStyles, i$6`
    :host {
      display: block;
      position: fixed;
      bottom: 72px; /* above bottom nav on mobile */
      left: 50%;
      transform: translateX(-50%) translateY(80px);
      z-index: 400;
      opacity: 0;
      transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
                  opacity 0.3s ease;
      pointer-events: none;
    }

    :host([open]) {
      transform: translateX(-50%) translateY(0);
      opacity: 1;
      pointer-events: auto;
    }

    .snackbar {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      background: var(--primary-text-color, #333);
      color: var(--text-primary-color, #fff);
      border-radius: 8px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
      font-size: 14px;
      min-width: 240px;
      max-width: calc(100vw - 32px);
    }

    .success-check {
      flex-shrink: 0;
      color: #5ee3af;
    }

    @media (prefers-reduced-motion: reduce) {
      :host { transition: none; }
    }

    .msg {
      flex: 1;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .undo-btn {
      font-size: 14px;
      font-weight: 600;
      color: var(--primary-color, #03a9f4);
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px 8px;
      border-radius: 4px;
      white-space: nowrap;
    }
    .undo-btn:hover {
      background: rgba(255, 255, 255, 0.1);
    }
  `];
__decorateClass$1([
  n2({ type: String })
], CaleeUndoSnackbar.prototype, "message", 2);
__decorateClass$1([
  n2({ type: Boolean, reflect: true })
], CaleeUndoSnackbar.prototype, "open", 2);
__decorateClass$1([
  r()
], CaleeUndoSnackbar.prototype, "_checkId", 2);
CaleeUndoSnackbar = __decorateClass$1([
  t$2("calee-undo-snackbar")
], CaleeUndoSnackbar);
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i4 = decorators.length - 1, decorator; i4 >= 0; i4--)
    if (decorator = decorators[i4])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};
const ALL_VIEWS = ["home", "calendar", "tasks", "shopping", "recipes", "meal-plan", "more"];
function todayISO() {
  const d2 = /* @__PURE__ */ new Date();
  const m2 = String(d2.getMonth() + 1).padStart(2, "0");
  const day = String(d2.getDate()).padStart(2, "0");
  return `${d2.getFullYear()}-${m2}-${day}`;
}
function parseHash() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  const parts = hash.split("/");
  const legacyMap = {
    month: "calendar",
    week: "calendar",
    day: "calendar",
    agenda: "calendar",
    year: "more",
    smart: "more"
  };
  let view;
  const rawView = parts[0];
  if (ALL_VIEWS.includes(rawView)) {
    view = rawView;
  } else if (legacyMap[rawView]) {
    view = legacyMap[rawView];
  } else {
    view = "home";
  }
  const date = parts[1] && /^\d{4}-\d{2}-\d{2}$/.test(parts[1]) ? parts[1] : todayISO();
  return { view, date, sub: rawView };
}
function buildHash(view, date) {
  return `#/${view}${view === "calendar" && date ? `/${date}` : ""}`;
}
let CaleePanel = class extends i$3 {
  constructor() {
    super(...arguments);
    this.narrow = false;
    this._currentView = "home";
    this._currentDate = todayISO();
    this._calendars = [];
    this._lists = [];
    this._loading = true;
    this._events = [];
    this._tasks = [];
    this._templates = [];
    this._presets = [];
    this._routines = [];
    this._rawCalendars = [];
    this._settingsWeekStart = "monday";
    this._settingsTimeFormat = "12h";
    this._settingsCurrency = "$";
    this._settingsBudget = 0;
    this._settingsReminderCalendars = ["work_shifts"];
    this._settingsStrictPrivacy = false;
    this._showPresence = true;
    this._hiddenPeople = [];
    this._foodLocaleKey = "";
    this._detailDrawerOpen = false;
    this._detailItem = null;
    this._detailItemType = null;
    this._editEvent = null;
    this._showEventDialog = false;
    this._eventDialogDefaults = {};
    this._eventNotificationDraft = {
      mode: "global",
      ruleId: null,
      reminderMinutes: 60,
      notifyService: "",
      includeActions: true
    };
    this._notifyServices = [];
    this._showTemplatePicker = false;
    this._templatePickerDate = "";
    this._templatePickerTime = "";
    this._showTemplateManager = false;
    this._showSettings = false;
    this._showDeletedItems = false;
    this._showActivityFeed = false;
    this._showRoutineManager = false;
    this._showCalendarManager = false;
    this._showDataCenter = false;
    this._showAddDialog = false;
    this._showRecurringActionDialog = false;
    this._recurringActionEvent = null;
    this._smartSubTab = "before-shift";
    this._conflicts = [];
    this._shoppingToast = "";
    this._favouritesVersion = 0;
    this._mealEventsVersion = 0;
    this._editSheetTask = null;
    this._editSheetOpen = false;
    this._undoAction = null;
    this._moreSubView = "year";
    this._subscriptionEpoch = 0;
    this._taskLoad = 0;
    this._refreshWhileVisible = () => {
      if (!document.hidden && !this._loading) {
        void this._loadTasks();
        void this._reloadLists();
        void this._reloadPresets();
        void this._loadSettings();
        if (this._currentView === "recipes") this._favouritesVersion++;
        if (this._currentView === "meal-plan") this._mealEventsVersion++;
      }
    };
    this._viewportFrame = 0;
    this._fitViewport = () => {
      cancelAnimationFrame(this._viewportFrame);
      this._viewportFrame = requestAnimationFrame(() => {
        const viewport = window.visualViewport;
        if (viewport && viewport.scale !== 1) return;
        const bottom = viewport ? viewport.height + viewport.offsetTop : window.innerHeight;
        const height = Math.floor(bottom - this.getBoundingClientRect().top);
        if (height > 0) this.style.setProperty("--calee-visible-height", `${height}px`);
      });
    };
    this._hashHandler = this._onHashChange.bind(this);
    this._keyHandler = this._handleKeydown.bind(this);
    this._tasksLoaded = false;
    this._refreshTimers = /* @__PURE__ */ new Map();
  }
  /** Guard against adoptedStyleSheets polyfill crashes in older browsers. */
  createRenderRoot() {
    try {
      return super.createRenderRoot();
    } catch {
      if (!this.shadowRoot) this.attachShadow({ mode: "open" });
      return this.shadowRoot;
    }
  }
  _defaultEventNotificationDraft() {
    return {
      mode: "global",
      ruleId: null,
      reminderMinutes: 60,
      notifyService: "",
      includeActions: true
    };
  }
  _toNotifyServiceValue(target) {
    if (!target) return "";
    return target.startsWith("notify.") ? target : `notify.${target}`;
  }
  _toStoredNotifyService(target) {
    if (!target) return "";
    return target.startsWith("notify.") ? target : `notify.${target}`;
  }
  // ── Lifecycle ────────────────────────────────────────────────────
  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("resize", this._fitViewport);
    window.addEventListener("pageshow", this._fitViewport);
    window.visualViewport?.addEventListener("resize", this._fitViewport);
    window.visualViewport?.addEventListener("scroll", this._fitViewport);
    this._fitViewport();
    window.addEventListener("hashchange", this._hashHandler);
    window.addEventListener("keydown", this._keyHandler);
    document.addEventListener("visibilitychange", this._refreshWhileVisible);
    window.addEventListener("pageshow", this._refreshWhileVisible);
    this._applyHash();
    if (this.hasUpdated) this._bindChangeConnection();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    cancelAnimationFrame(this._viewportFrame);
    window.removeEventListener("resize", this._fitViewport);
    window.removeEventListener("pageshow", this._fitViewport);
    window.visualViewport?.removeEventListener("resize", this._fitViewport);
    window.visualViewport?.removeEventListener("scroll", this._fitViewport);
    window.removeEventListener("hashchange", this._hashHandler);
    window.removeEventListener("keydown", this._keyHandler);
    document.removeEventListener("visibilitychange", this._refreshWhileVisible);
    window.removeEventListener("pageshow", this._refreshWhileVisible);
    this._disconnectChanges();
    for (const timer of this._refreshTimers.values()) clearTimeout(timer);
    this._refreshTimers.clear();
  }
  async firstUpdated(_changedProps) {
    this._bindChangeConnection();
    try {
      await Promise.all([this._loadSettings(), this._loadViaWebSocket()]);
    } finally {
      this._loading = false;
      this._refreshWhileVisible();
    }
  }
  updated(changedProps) {
    if (changedProps.has("hass")) this._bindChangeConnection();
    if (changedProps.has("_currentView") || changedProps.has("_currentDate")) {
      if (!this._loading) {
        this._loadEvents();
        if (!this._tasksLoaded) {
          this._loadTasks();
        }
      }
    }
  }
  // ── Hash Routing ─────────────────────────────────────────────────
  _applyHash() {
    const originalHash = window.location.hash;
    const { view, date } = parseHash();
    this._currentView = view;
    this._currentDate = date;
    const dateInRoute = /^#\/calendar\/\d{4}-\d{2}-\d{2}$/.test(originalHash);
    const canonical = buildHash(view, dateInRoute ? date : void 0);
    if (originalHash !== canonical) window.location.hash = canonical;
  }
  _onHashChange() {
    this._applyHash();
  }
  _navigate(view, date) {
    if (view === "home" || date) this._currentDate = date ?? todayISO();
    this._currentView = view;
    window.location.hash = buildHash(view, date);
  }
  // ── Data Loading ─────────────────────────────────────────────────
  async _loadViaWebSocket() {
    if (!this.hass) return;
    try {
      const [calendars, lists, templates, presets, routines] = await Promise.all([
        this.hass.callWS({ type: "calee/calendars" }),
        this.hass.callWS({ type: "calee/lists" }),
        this.hass.callWS({ type: "calee/templates" }),
        this.hass.callWS({ type: "calee/presets" }).catch(() => []),
        this.hass.callWS({ type: "calee/routines" }).catch(() => [])
      ]);
      this._rawCalendars = calendars ?? [];
      this._calendars = this._rawCalendars.map((c2) => ({
        id: c2.id,
        name: c2.name,
        color: c2.color ?? "#64b5f6",
        visible: true
      }));
      this._lists = lists ?? [];
      this._templates = templates ?? [];
      this._presets = presets ?? [];
      this._routines = routines ?? [];
      await this._loadTasks();
    } catch {
      this._rawCalendars = [];
      this._calendars = [];
      this._lists = [];
      this._tasks = [];
      this._templates = [];
      this._presets = [];
      this._routines = [];
    }
    await this._loadEvents();
  }
  async _loadEvents() {
    if (!this.hass) return;
    const { start, end } = this._getViewRange();
    try {
      this._events = await this.hass.callWS({
        type: "calee/expand_recurring_events",
        start,
        end
      }) ?? [];
    } catch {
      try {
        this._events = await this.hass.callWS({
          type: "calee/events",
          start,
          end
        }) ?? [];
      } catch {
      }
    }
    this._conflicts = this._detectConflicts(this._events);
  }
  _detectConflicts(events) {
    const timed = events.filter((e2) => !e2.deleted_at && !e2.all_day && e2.start && e2.end).sort((a2, b2) => a2.start.localeCompare(b2.start));
    const conflicts = [];
    for (let i4 = 0; i4 < timed.length; i4++) {
      for (let j2 = i4 + 1; j2 < timed.length; j2++) {
        const a2 = timed[i4];
        const b2 = timed[j2];
        if (b2.start >= a2.end) break;
        if (a2.calendar_id !== b2.calendar_id) {
          conflicts.push({ eventA: a2, eventB: b2 });
        }
      }
    }
    return conflicts;
  }
  _recomputeConflicts() {
    this._conflicts = this._detectConflicts(this._events);
  }
  async _loadTasks() {
    if (!this.hass) return;
    const request = ++this._taskLoad;
    try {
      const tasks = await this.hass.callWS({ type: "calee/tasks" });
      if (request === this._taskLoad) {
        this._tasks = tasks ?? [];
        this._tasksLoaded = true;
      }
    } catch {
    }
  }
  _applyTask(task, refresh = true) {
    const current = this._tasks.find((item) => item.id === task.id);
    if (!current || current.version <= task.version) {
      this._tasks = current ? this._tasks.map((item) => item.id === task.id ? task : item) : [...this._tasks, task];
    }
    if (refresh) void this._loadTasks();
    else this._taskLoad++;
  }
  _getViewRange() {
    const d2 = /* @__PURE__ */ new Date(this._currentDate + "T00:00:00");
    if (this._currentView === "calendar") {
      const start2 = new Date(d2);
      start2.setDate(start2.getDate() - 35);
      const end2 = new Date(d2);
      end2.setDate(end2.getDate() + 45);
      return {
        start: start2.toISOString().slice(0, 10),
        end: end2.toISOString().slice(0, 10)
      };
    }
    if (this._currentView === "home") {
      const start2 = new Date(d2);
      start2.setDate(start2.getDate() - 1);
      const end2 = new Date(d2);
      end2.setDate(end2.getDate() + 30);
      return {
        start: start2.toISOString().slice(0, 10),
        end: end2.toISOString().slice(0, 10)
      };
    }
    const start = new Date(d2);
    start.setDate(start.getDate() - 30);
    const end = new Date(d2);
    end.setDate(end.getDate() + 90);
    return {
      start: start.toISOString().slice(0, 10),
      end: end.toISOString().slice(0, 10)
    };
  }
  _disconnectChanges() {
    this._subscriptionEpoch++;
    this._unsubscribe?.();
    this._unsubscribe = void 0;
    this._changeConnection?.removeEventListener?.("ready", this._refreshWhileVisible);
    this._changeConnection = void 0;
  }
  _bindChangeConnection() {
    const connection = this.hass?.connection;
    if (!this.isConnected || connection === this._changeConnection) return;
    this._disconnectChanges();
    if (!connection) return;
    this._changeConnection = connection;
    connection.addEventListener?.("ready", this._refreshWhileVisible);
    const epoch = this._subscriptionEpoch;
    void connection.subscribeMessage(
      (event) => {
        if (epoch === this._subscriptionEpoch) this._onSubscriptionEvent(event);
      },
      { type: "calee/subscribe" }
    ).then((unsubscribe) => {
      if (epoch === this._subscriptionEpoch) {
        this._unsubscribe = unsubscribe;
        this._refreshWhileVisible();
      } else {
        unsubscribe();
      }
    }).catch((error) => console.warn("Calee could not subscribe to planner changes", error));
  }
  /**
   * Handle a subscription event by refreshing only the affected resource type.
   * This replaces the old _refreshAll() which reloaded everything on every change.
   */
  _onSubscriptionEvent(event) {
    const resourceType = event?.resource_type ?? "";
    if (resourceType === "recipe") {
      this._favouritesVersion++;
      return;
    }
    const reloadMap = {
      event: async () => {
        await this._loadEvents();
        if (this._currentView === "meal-plan") this._mealEventsVersion++;
      },
      task: () => this._loadTasks(),
      calendar: async () => {
        await this._reloadCalendars();
        await this._loadEvents();
      },
      list: async () => {
        await this._reloadLists();
        await this._loadTasks();
      },
      settings: () => this._loadSettings(),
      template: () => this._reloadTemplates(),
      preset: () => this._reloadPresets(),
      routine: () => this._reloadRoutines(),
      notification_rule: () => Promise.resolve()
      // no UI state to refresh
    };
    const reloadFn = reloadMap[resourceType];
    if (reloadFn) {
      const existing = this._refreshTimers.get(resourceType);
      if (existing) clearTimeout(existing);
      this._refreshTimers.set(
        resourceType,
        setTimeout(async () => {
          this._refreshTimers.delete(resourceType);
          await reloadFn();
        }, 250)
      );
    } else {
      const existing = this._refreshTimers.get("_full");
      if (existing) clearTimeout(existing);
      this._refreshTimers.set(
        "_full",
        setTimeout(async () => {
          this._refreshTimers.delete("_full");
          await this._loadViaWebSocket();
        }, 250)
      );
    }
  }
  /** Reload just calendars from the backend. */
  async _reloadCalendars() {
    if (!this.hass) return;
    try {
      const calendars = await this.hass.callWS({ type: "calee/calendars" });
      this._rawCalendars = calendars ?? [];
      const visMap = new Map(this._calendars.map((c2) => [c2.id, c2.visible]));
      this._calendars = this._rawCalendars.map((c2) => ({
        id: c2.id,
        name: c2.name,
        color: c2.color ?? "#64b5f6",
        visible: visMap.get(c2.id) ?? true
      }));
    } catch {
    }
  }
  /** Reload just lists from the backend. */
  async _reloadLists() {
    if (!this.hass) return;
    try {
      this._lists = await this.hass.callWS({ type: "calee/lists" }) ?? [];
    } catch {
    }
  }
  /** Reload just templates from the backend. */
  async _reloadTemplates() {
    if (!this.hass) return;
    try {
      this._templates = await this.hass.callWS({ type: "calee/templates" }) ?? [];
    } catch {
    }
  }
  /** Reload just presets from the backend. */
  async _reloadPresets() {
    if (!this.hass) return;
    try {
      this._presets = await this.hass.callWS({ type: "calee/presets" }) ?? [];
    } catch {
    }
  }
  /** Reload just routines from the backend. */
  async _reloadRoutines() {
    if (!this.hass) return;
    try {
      this._routines = await this.hass.callWS({ type: "calee/routines" }) ?? [];
    } catch {
    }
  }
  async _ensureNotifyServicesLoaded() {
    if (!this.hass || this._notifyServices.length > 0) return;
    try {
      this._notifyServices = await this.hass.callWS({ type: "calee/notify_services" }) ?? [];
    } catch {
      this._notifyServices = [];
    }
  }
  async _loadEventNotificationRule(eventId) {
    if (!this.hass) return null;
    try {
      const rules = await this.hass.callWS({
        type: "calee/notification_rules",
        scope: "event",
        scope_id: eventId
      }) ?? [];
      return rules[0] ?? null;
    } catch {
      return null;
    }
  }
  _notificationDraftFromRule(rule) {
    if (!rule) return this._defaultEventNotificationDraft();
    return {
      mode: rule.enabled ? "event" : "disabled",
      ruleId: rule.id,
      reminderMinutes: rule.reminder_minutes ?? 60,
      notifyService: this._toNotifyServiceValue(rule.notify_services[0] ?? ""),
      includeActions: rule.include_actions ?? true
    };
  }
  async _openEventDialog(event, defaults = {}) {
    await this._ensureNotifyServicesLoaded();
    const rule = event?.id ? await this._loadEventNotificationRule(event.id) : null;
    this._editEvent = event;
    this._eventDialogDefaults = defaults;
    this._eventNotificationDraft = this._notificationDraftFromRule(rule);
    this._showEventDialog = true;
  }
  async _syncEventNotificationRule(eventId, notification) {
    if (!this.hass || !notification) return;
    const payload = {
      reminder_minutes: notification.reminderMinutes,
      notify_services: notification.notifyService ? [this._toStoredNotifyService(notification.notifyService)] : [],
      include_actions: notification.includeActions
    };
    if (notification.mode === "global") {
      if (notification.ruleId) {
        await this.hass.callWS({
          type: "calee/delete_notification_rule",
          rule_id: notification.ruleId
        });
      }
      return;
    }
    if (notification.ruleId) {
      await this.hass.callWS({
        type: "calee/update_notification_rule",
        rule_id: notification.ruleId,
        enabled: notification.mode === "event",
        ...payload
      });
      return;
    }
    await this.hass.callWS({
      type: "calee/create_notification_rule",
      scope: "event",
      scope_id: eventId,
      enabled: notification.mode === "event",
      ...payload
    });
  }
  async _applyEventNotificationDraft(eventId, notification) {
    try {
      await this._syncEventNotificationRule(eventId, notification);
    } catch (err) {
      console.error("Failed to save event notification settings:", err);
    }
  }
  // ── Calendar Toggle ──────────────────────────────────────────────
  _toggleCalendar(id) {
    this._calendars = this._calendars.map(
      (c2) => c2.id === id ? { ...c2, visible: !c2.visible } : c2
    );
  }
  // ── Computed helpers ─────────────────────────────────────────────
  get _calendarMap() {
    const map = /* @__PURE__ */ new Map();
    for (const c2 of this._rawCalendars) map.set(c2.id, c2);
    return map;
  }
  get _enabledIds() {
    return new Set(this._calendars.filter((c2) => c2.visible).map((c2) => c2.id));
  }
  get _shoppingTasks() {
    const shoppingList = this._lists.find((l2) => l2.list_type === "shopping");
    if (!shoppingList) return this._tasks.filter((t2) => t2.list_id === "shopping");
    return this._tasks.filter((t2) => t2.list_id === shoppingList.id);
  }
  get _standardTasks() {
    const shoppingIds = new Set(
      this._lists.filter((l2) => l2.list_type === "shopping").map((l2) => l2.id)
    );
    return this._tasks.filter((t2) => !shoppingIds.has(t2.list_id));
  }
  // ── Keyboard shortcuts ──────────────────────────────────────────
  _isEditableKeyboardTarget(e2) {
    const isEditable = (value) => {
      if (!(value instanceof HTMLElement)) return false;
      const tag = value.tagName.toLowerCase();
      return tag === "input" || tag === "textarea" || tag === "select" || value.isContentEditable;
    };
    if (e2.composedPath().some((target) => isEditable(target))) return true;
    let active = document.activeElement;
    while (active && active.shadowRoot?.activeElement) {
      active = active.shadowRoot.activeElement;
    }
    return isEditable(active);
  }
  _handleKeydown(e2) {
    if (this.narrow || this._cookingEvent) return;
    if (this._isEditableKeyboardTarget(e2)) return;
    if (this._showEventDialog || this._showTemplatePicker || this._showTemplateManager || this._showSettings || this._showDeletedItems || this._showActivityFeed || this._showRoutineManager || this._showAddDialog || this._showRecurringActionDialog || this._showCalendarManager || this._showDataCenter) {
      if (e2.key === "Escape") {
        this._onDialogClose();
        this._showDeletedItems = false;
        this._showActivityFeed = false;
        this._showAddDialog = false;
        this._showRecurringActionDialog = false;
        this._showCalendarManager = false;
        this._showDataCenter = false;
      }
      return;
    }
    if (e2.ctrlKey || e2.metaKey || e2.altKey) return;
    switch (e2.key) {
      case "n":
        e2.preventDefault();
        this._onSidebarAdd();
        break;
      case "t":
        e2.preventDefault();
        this._currentDate = todayISO();
        break;
      case "h":
        e2.preventDefault();
        this._navigate("home");
        break;
      case "c":
        e2.preventDefault();
        this._navigate("calendar");
        break;
      case "1":
        e2.preventDefault();
        this._navigate("tasks");
        break;
      case "2":
        e2.preventDefault();
        this._navigate("shopping");
        break;
      case "Escape":
        if (this._detailDrawerOpen) this._closeDetailDrawer();
        break;
    }
  }
  // ── Render ──────────────────────────────────────────────────────
  render() {
    return b`
      <div class="header">
        <span class="title">Calee</span>
        <div class="spacer"></div>
      </div>

      <div class="body">
        <calee-left-rail
          .activeView=${this._currentView}
          .calendars=${this._calendars}
          .rawCalendars=${this._rawCalendars}
          .routines=${this._routines}
          .conflicts=${this._conflicts}
          @nav-change=${this._onNavChange}
          @toggle-calendar=${this._onToggleCalendar}
          @open-more=${this._onOpenMore}
          @routine-execute=${this._onRoutineExecute}
          @open-routine-manager=${() => {
      this._showRoutineManager = true;
    }}
          @open-calendar-manager=${() => {
      this._showCalendarManager = true;
    }}
          @open-settings=${() => {
      this._showSettings = true;
    }}
          @open-template-picker=${this._onSidebarAdd}
        ></calee-left-rail>

        <div class="main"
          @event-click=${this._onEventClick}
          @start-cooking=${(e2) => {
      this._cookingEvent = e2.detail.event;
    }}
          @cell-click=${this._onCellClick}
          @task-click=${this._onTaskClick}
          @task-complete=${this._onTaskComplete}
          @task-uncomplete=${this._onTaskUncomplete}
          @task-delete=${this._onTaskDelete}
          @task-quick-add=${this._onTaskQuickAdd}
          @shopping-add=${this._onShoppingAdd}
          @add-groceries=${this._onQuickAddShopping}
          @task-update=${this._onTaskUpdate}
          @task-edit-open=${this._onTaskEditOpen}
          @task-reorder=${this._onTaskReorder}
          @task-price-update=${this._onTaskPriceUpdate}
          @task-quantity-update=${this._onTaskQuantityUpdate}
          @task-unit-update=${this._onTaskUnitUpdate}
          @routine-execute=${this._onRoutineExecute}
          @preset-add=${this._onPresetAdd}
          @preset-create=${this._onPresetCreate}
          @preset-delete=${this._onPresetDelete}
          @event-select=${this._onEventSelect}
          @nav-change=${this._onNavChange}
          @calendar-date-change=${this._onCalendarDateChange}
          @calendar-subview-change=${this._onCalendarSubviewChange}
        >
          ${this._loading ? b`<div class="loading">Loading...</div>` : this._renderView()}
        </div>

        <calee-detail-drawer
          .item=${this._detailItem}
          .itemType=${this._detailItemType}
          .calendars=${this._rawCalendars}
          .lists=${this._lists}
          .events=${this._events}
          .tasks=${this._tasks}
          .conflicts=${this._conflicts}
          ?open=${this._detailDrawerOpen && !this.narrow}
          @start-cooking=${(e2) => {
      this._cookingEvent = e2.detail.event;
    }}
          @drawer-close=${this._closeDetailDrawer}
          @drawer-edit=${this._onDrawerEdit}
          @drawer-delete=${this._onDrawerDelete}
          @drawer-recurring-action=${this._onDrawerRecurringAction}
        ></calee-detail-drawer>
      </div>

      <calee-cooking-dialog .hass=${this.hass} .event=${this._cookingEvent}
        @cooking-close=${() => {
      this._cookingEvent = void 0;
    }}
        @cooking-edit=${(e2) => {
      this._cookingEvent = void 0;
      this._closeDetailDrawer();
      void this._openEventDialog(e2.detail.event);
    }}
      ></calee-cooking-dialog>

      <calee-task-edit-sheet
        .task=${this._editSheetTask}
        .lists=${this._lists.filter((l2) => l2.list_type !== "shopping")}
        ?open=${this._editSheetOpen}
        ?narrow=${this.narrow}
        @sheet-close=${this._onEditSheetClose}
        @task-update=${this._onTaskUpdate}
        @task-delete=${this._onTaskDelete}
      ></calee-task-edit-sheet>

      <calee-undo-snackbar
        @undo=${this._onUndoAction}
      ></calee-undo-snackbar>

      <calee-bottom-nav
        .activeView=${this._currentView}
        .addOpen=${this._showTemplatePicker}
        @nav-change=${this._onNavChange}
        @open-template-picker=${this._onSidebarAdd}
      ></calee-bottom-nav>

      ${this._showAddDialog ? this._renderAddDialog() : A}

      <calee-event-dialog
        .event=${this._editEvent}
        .calendars=${this._rawCalendars}
        .defaults=${this._eventDialogDefaults}
        .notifyServices=${this._notifyServices}
        .notificationDraft=${this._eventNotificationDraft}
        ?open=${this._showEventDialog}
        @event-save=${this._onEventSave}
        @event-delete=${this._onEventDelete}
        @dialog-close=${this._onDialogClose}
      ></calee-event-dialog>

      <calee-template-picker
        .templates=${this._templates}
        .selectedDate=${this._templatePickerDate || this._currentDate}
        .selectedTime=${this._templatePickerTime}
        ?open=${this._showTemplatePicker}
        @template-select=${this._onTemplateSelect}
        @custom-event=${this._onCustomEvent}
        @quick-add-task=${this._onQuickAddTask}
        @quick-add-shopping=${this._onQuickAddShopping}
        @manage-templates=${this._onManageTemplates}
        @dialog-close=${this._onDialogClose}
      ></calee-template-picker>

      <calee-template-manager
        .templates=${this._templates}
        .calendars=${this._rawCalendars}
        .hass=${this.hass}
        ?open=${this._showTemplateManager}
        @template-created=${this._onTemplateChanged}
        @template-deleted=${this._onTemplateChanged}
        @dialog-close=${this._onManagerClose}
      ></calee-template-manager>

      <calee-settings-dialog
        .hass=${this.hass}
        ?open=${this._showSettings}
        @settings-changed=${this._onSettingsChanged}
        @dialog-close=${this._onSettingsClose}
      ></calee-settings-dialog>

      <calee-deleted-items
        .hass=${this.hass}
        .calendars=${this._rawCalendars}
        .lists=${this._lists}
        ?open=${this._showDeletedItems}
        @dialog-close=${this._onDeletedItemsClose}
      ></calee-deleted-items>

      <calee-activity-feed
        .hass=${this.hass}
        ?open=${this._showActivityFeed}
        @dialog-close=${this._onActivityFeedClose}
      ></calee-activity-feed>

      <calee-routine-manager
        .hass=${this.hass}
        .routines=${this._routines}
        .templates=${this._templates}
        ?open=${this._showRoutineManager}
        @routine-changed=${this._onRoutineChanged}
        @dialog-close=${this._onRoutineManagerClose}
      ></calee-routine-manager>

      <calee-calendar-manager
        .hass=${this.hass}
        .calendars=${this._rawCalendars}
        .lists=${this._lists}
        ?open=${this._showCalendarManager}
        @calendar-changed=${this._onCalendarManagerChanged}
        @dialog-close=${this._onCalendarManagerClose}
      ></calee-calendar-manager>

      <calee-data-center
        .hass=${this.hass}
        .events=${this._events}
        .tasks=${this._tasks}
        .calendars=${this._rawCalendars}
        .lists=${this._lists}
        .templates=${this._templates}
        .routines=${this._routines}
        ?open=${this._showDataCenter}
        @dialog-close=${this._onDataCenterClose}
      ></calee-data-center>

      ${this._showRecurringActionDialog ? this._renderRecurringActionDialog() : A}
    `;
  }
  // ── View Rendering ──────────────────────────────────────────────
  _renderView() {
    switch (this._currentView) {
      case "home":
        return b`<calee-home-page
          .hass=${this.hass}
          .events=${this._events}
          .tasks=${this._tasks}
          .calendars=${this._calendarMap}
          .lists=${this._lists}
          .routines=${this._routines}
          .enabledCalendarIds=${this._enabledIds}
          .currentDate=${this._currentDate}
          ?narrow=${this.narrow}
          .weekStart=${this._settingsWeekStart}
          .showPresence=${this._showPresence}
          .hiddenPeople=${this._hiddenPeople}
        ></calee-home-page>`;
      case "calendar":
        return b`<calee-calendar-page
          .events=${this._events}
          .calendars=${this._calendarMap}
          .enabledCalendarIds=${this._enabledIds}
          .templates=${this._templates}
          .tasks=${this._tasks}
          .conflicts=${this._conflicts}
          ?narrow=${this.narrow}
          ?weekStartsMonday=${this._settingsWeekStart === "monday"}
          .currentDate=${this._currentDate}
        ></calee-calendar-page>`;
      case "tasks":
        return b`<calee-tasks-page
          .tasks=${this._standardTasks}
          .lists=${this._lists}
          .presets=${this._presets}
          ?narrow=${this.narrow}
        ></calee-tasks-page>`;
      case "shopping":
        return b`<calee-shopping-page
          .tasks=${this._tasks}
          .lists=${this._lists}
          .presets=${this._presets}
          .currency=${this._settingsCurrency}
          .budget=${this._settingsBudget}
          .toastMessage=${this._shoppingToast}
          @toast-shown=${() => {
          this._shoppingToast = "";
        }}
        ></calee-shopping-page>`;
      case "recipes":
        return b`<calee-recipes-page .hass=${this.hass} .favouritesVersion=${this._favouritesVersion} .foodLocaleKey=${this._foodLocaleKey}></calee-recipes-page>`;
      case "meal-plan":
        return b`<calee-meal-plan-page .hass=${this.hass} .calendars=${this._rawCalendars}
          .lists=${this._lists} .eventsVersion=${this._mealEventsVersion}></calee-meal-plan-page>`;
      case "more":
        return b`<calee-more-page
          .events=${this._events}
          .tasks=${this._tasks}
          .lists=${this._lists}
          .conflicts=${this._conflicts}
          .calendars=${this._calendarMap}
          .enabledCalendarIds=${this._enabledIds}
          .selectedDate=${/* @__PURE__ */ new Date(this._currentDate + "T00:00:00")}
          .currency=${this._settingsCurrency}
          .budget=${this._settingsBudget}
          .reminderCalendars=${this._settingsReminderCalendars}
          .initialSubView=${this._moreSubView}
          ?narrow=${this.narrow}
          @day-click=${this._onYearDayClick}
          @more-subview-change=${this._onMoreSubviewChange}
          @deleted=${() => {
          this._showDeletedItems = true;
        }}
          @activity=${() => {
          this._showActivityFeed = true;
        }}
          @data-center=${() => {
          this._showDataCenter = true;
        }}
          @calendar-manager=${() => {
          this._showCalendarManager = true;
        }}
          @settings=${() => {
          this._showSettings = true;
        }}
        ></calee-more-page>`;
      default:
        return b`<div class="loading">Unknown view</div>`;
    }
  }
  // ── Navigation Event Handlers ──────────────────────────────────
  _onNavChange(e2) {
    this._navigate(e2.detail.view, e2.detail.date);
  }
  _onToggleCalendar(e2) {
    this._toggleCalendar(e2.detail.id);
  }
  _onOpenMore(e2) {
    const sub = e2.detail.sub;
    switch (sub) {
      case "year":
      case "smart":
        this._moreSubView = sub;
        this._navigate("more");
        break;
      case "data-center":
        this._showDataCenter = true;
        break;
      case "activity":
        this._showActivityFeed = true;
        break;
      case "deleted":
        this._showDeletedItems = true;
        break;
    }
  }
  _onCalendarDateChange(e2) {
    this._currentDate = e2.detail.date;
  }
  _onCalendarSubviewChange(e2) {
    this._currentDate = e2.detail.date;
  }
  _onMoreSubviewChange(e2) {
    this._moreSubView = e2.detail.subView;
  }
  // ── Sidebar Add ─────────────────────────────────────────────────
  _onSidebarAdd() {
    this._templatePickerDate = this._currentDate;
    this._templatePickerTime = "";
    this._showTemplatePicker = true;
  }
  // ── Detail Drawer ───────────────────────────────────────────────
  _openDetailDrawer(item, type) {
    this._detailItem = item;
    this._detailItemType = type;
    this._detailDrawerOpen = true;
  }
  _closeDetailDrawer() {
    this._detailDrawerOpen = false;
    this._detailItem = null;
    this._detailItemType = null;
  }
  _onDrawerEdit(e2) {
    const { item, itemType } = e2.detail;
    this._closeDetailDrawer();
    if (itemType === "event") {
      void this._openEventDialog(item);
    } else {
      window.location.hash = `#/tasks/${item.id}`;
    }
  }
  async _onDrawerDelete(e2) {
    const { item, itemType } = e2.detail;
    try {
      if (itemType === "event") {
        await this.hass.callWS({ type: "calee/delete_event", event_id: item.id });
        this._events = this._events.filter((ev) => ev.id !== item.id);
      } else {
        await this.hass.callWS({ type: "calee/delete_task", task_id: item.id });
        this._tasks = this._tasks.filter((t2) => t2.id !== item.id);
      }
      this._closeDetailDrawer();
    } catch (err) {
      console.error("Failed to delete:", err);
    }
  }
  _onDrawerRecurringAction(e2) {
    const { event, action } = e2.detail;
    this._closeDetailDrawer();
    switch (action) {
      case "edit-this":
        this._onEditThisOccurrence(event);
        break;
      case "edit-all":
        this._onEditAllOccurrences(event);
        break;
      case "delete-this":
        this._onDeleteThisOccurrence(event);
        break;
      case "delete-all":
        this._onDeleteAllOccurrences(event);
        break;
    }
  }
  // ── View Event Handlers ──────────────────────────────────────────
  _onEventClick(e2) {
    const event = this._events.find((ev) => ev.id === e2.detail.eventId);
    if (event) {
      if (this.narrow) {
        if (event.source === "calee_meal_plan") {
          this._cookingEvent = event;
        } else if (event.is_recurring_instance) {
          this._recurringActionEvent = event;
          this._showRecurringActionDialog = true;
        } else {
          void this._openEventDialog(event);
        }
      } else {
        this._openDetailDrawer(event, "event");
      }
    }
  }
  _onEventSelect(e2) {
    if (this.narrow) {
      if (e2.detail.event.source === "calee_meal_plan") this._cookingEvent = e2.detail.event;
      else void this._openEventDialog(e2.detail.event);
    } else {
      this._openDetailDrawer(e2.detail.event, "event");
    }
  }
  _onTaskClick(e2) {
    if (!this.narrow) {
      this._openDetailDrawer(e2.detail.task, "task");
    }
  }
  _onTaskEditOpen(e2) {
    this._editSheetTask = e2.detail.task;
    this._editSheetOpen = true;
  }
  _onEditSheetClose() {
    this._editSheetOpen = false;
    this._editSheetTask = null;
  }
  _onCellClick(e2) {
    this._templatePickerDate = e2.detail.date;
    this._templatePickerTime = e2.detail.time ?? "";
    this._showTemplatePicker = true;
  }
  async _onTaskComplete(e2) {
    const task = this._tasks.find((item) => item.id === e2.detail.taskId);
    try {
      const updated = await this.hass.callWS({ type: "calee/complete_task", task_id: e2.detail.taskId });
      this._applyTask(updated);
      if (task) {
        this._undoAction = { type: "complete", taskId: task.id, version: updated.version };
        const verb = this._currentView === "shopping" ? "Bought" : "Done";
        this.shadowRoot?.querySelector("calee-undo-snackbar")?.show(`${verb} ${task.title}`, 5e3, true);
      }
    } catch (err) {
      if (this._currentView === "shopping") this._shoppingToast = "Couldn't check off this item. Try again.";
      console.error("Failed to complete task:", err);
    }
  }
  async _setTaskUncomplete(taskId, version) {
    const updated = await this.hass.callWS({
      type: "calee/uncomplete_task",
      task_id: taskId,
      ...version === void 0 ? {} : { version }
    });
    this._applyTask(updated);
  }
  async _onTaskUncomplete(e2) {
    try {
      await this._setTaskUncomplete(e2.detail.taskId);
    } catch (err) {
      if (this._currentView === "shopping") this._shoppingToast = "Couldn't restore this item. Try again.";
      console.error("Failed to uncomplete task:", err);
    }
  }
  async _onTaskDelete(e2) {
    const { taskId, title } = e2.detail;
    try {
      await this.hass.callWS({ type: "calee/delete_task", task_id: taskId });
      this._tasks = this._tasks.filter((t2) => t2.id !== taskId);
      void this._loadTasks();
      this._undoAction = { type: "delete", taskId };
      const snackbar = this.shadowRoot?.querySelector("calee-undo-snackbar");
      snackbar?.show(`"${title ?? "Task"}" deleted`);
    } catch (err) {
      console.error("Failed to delete task:", err);
    }
  }
  async _onTaskReorder(e2) {
    const { taskId, beforeTaskId } = e2.detail;
    const task = this._tasks.find((t2) => t2.id === taskId);
    const beforeTask = this._tasks.find((t2) => t2.id === beforeTaskId);
    if (!task || !beforeTask || task.list_id !== beforeTask.list_id) return;
    const listTasks = this._tasks.filter((t2) => t2.list_id === task.list_id);
    const reorderedList = listTasks.filter((t2) => t2.id !== taskId);
    const insertIdx = reorderedList.findIndex((t2) => t2.id === beforeTaskId);
    if (insertIdx < 0) return;
    reorderedList.splice(insertIdx, 0, { ...task, position: insertIdx });
    const renumberedList = reorderedList.map((t2, i4) => ({ ...t2, position: i4 }));
    const renumberedById = new Map(renumberedList.map((t2) => [t2.id, t2]));
    this._tasks = this._tasks.map(
      (t2) => t2.list_id === task.list_id ? renumberedById.get(t2.id) ?? t2 : t2
    );
    try {
      await this.hass.callWS({
        type: "calee/reorder_task",
        task_id: taskId,
        before_task_id: beforeTaskId,
        version: task.version
      });
    } catch (err) {
      console.error("Failed to reorder task:", err);
      this._loadTasks();
    }
  }
  async _onUndoAction() {
    const action = this._undoAction;
    this._undoAction = null;
    if (!action) return;
    try {
      if (action.type === "complete") {
        await this._setTaskUncomplete(action.taskId, action.version);
      } else {
        const restored = await this.hass.callWS({
          type: "calee/restore_task",
          task_id: action.taskId
        });
        this._applyTask(restored);
      }
    } catch (err) {
      if (this._currentView === "shopping") this._shoppingToast = "Couldn't undo this change. Try again.";
      console.error("Failed to undo task change:", err);
    }
  }
  async _onTaskPriceUpdate(e2) {
    const { taskId, price, version } = e2.detail;
    try {
      const updated = await this.hass.callWS({ type: "calee/update_task", task_id: taskId, version, price });
      if (updated) this._applyTask(updated);
    } catch (err) {
      console.error("Failed to update task price:", err);
    }
  }
  async _onTaskQuantityUpdate(e2) {
    const { taskId, quantity, version } = e2.detail;
    try {
      const updated = await this.hass.callWS({ type: "calee/update_task", task_id: taskId, version, quantity });
      if (updated) this._applyTask(updated);
    } catch (err) {
      console.error("Failed to update task quantity:", err);
    }
  }
  async _onTaskUnitUpdate(e2) {
    const { taskId, unit, version } = e2.detail;
    try {
      const updated = await this.hass.callWS({ type: "calee/update_task", task_id: taskId, version, unit });
      if (updated) this._applyTask(updated);
    } catch (err) {
      console.error("Failed to update task unit:", err);
    }
  }
  async _onShoppingAdd(e2) {
    const listId = this._lists.find((list) => list.list_type === "shopping")?.id ?? "shopping";
    const result = { tasks: [], failed: [] };
    for (const item of e2.detail.items) {
      try {
        const task = await this.hass.callWS({
          type: "calee/create_task",
          list_id: listId,
          title: item.title,
          ...item.category ? { category: item.category } : {},
          ...item.note ? { note: item.note } : {},
          merge_existing: item.addOneMore ?? false,
          use_previous: !item.addOneMore
        });
        result.tasks.push(task);
        this._applyTask(task, false);
      } catch {
        result.failed.push(item.title);
      }
    }
    if (result.tasks.length) void this._loadTasks();
    e2.detail.done(result);
  }
  async _onTaskQuickAdd(e2) {
    const listId = this._currentView === "shopping" ? this._lists.find((l2) => l2.list_type === "shopping")?.id ?? "shopping" : this._lists.find((l2) => l2.list_type === "standard")?.id ?? "inbox";
    const wsMsg = {
      type: "calee/create_task",
      list_id: listId,
      title: e2.detail.title,
      category: e2.detail.category ?? ""
    };
    if (e2.detail.due) wsMsg.due = e2.detail.due;
    if (e2.detail.recurrence_rule) wsMsg.recurrence_rule = e2.detail.recurrence_rule;
    if (e2.detail.note) wsMsg.note = e2.detail.note;
    try {
      const newTask = await this.hass.callWS(wsMsg);
      if (newTask) {
        this._applyTask(newTask);
      }
    } catch (err) {
      console.error("Failed to create task:", err);
    }
  }
  async _onTaskUpdate(e2) {
    const wsMsg = {
      type: "calee/update_task",
      task_id: e2.detail.taskId,
      version: e2.detail.version
    };
    if (e2.detail.title !== void 0) wsMsg.title = e2.detail.title;
    if (e2.detail.due !== void 0) wsMsg.due = e2.detail.due;
    if (e2.detail.recurrence_rule !== void 0) wsMsg.recurrence_rule = e2.detail.recurrence_rule;
    if (e2.detail.note !== void 0) wsMsg.note = e2.detail.note;
    if (e2.detail.list_id !== void 0) wsMsg.list_id = e2.detail.list_id;
    if (e2.detail.category !== void 0) wsMsg.category = e2.detail.category;
    try {
      const updated = await this.hass.callWS(wsMsg);
      if (updated) this._applyTask(updated);
    } catch (err) {
      console.error("Failed to update task:", err);
    }
  }
  async _onPresetAdd(e2) {
    try {
      const result = await this.hass.callWS({
        type: "calee/add_from_preset",
        preset_id: e2.detail.presetId
      });
      if (result) {
        this._applyTask(result);
      }
    } catch (err) {
      console.error("Failed to add from preset:", err);
    }
  }
  async _onPresetCreate(e2) {
    try {
      const result = await this.hass.callWS({
        type: "calee/create_preset",
        title: e2.detail.title,
        list_id: e2.detail.list_id,
        category: e2.detail.category,
        icon: e2.detail.icon
      });
      if (result) this._presets = [...this._presets, result];
    } catch (err) {
      console.error("Failed to create preset:", err);
    }
  }
  async _onPresetDelete(e2) {
    try {
      await this.hass.callWS({ type: "calee/delete_preset", preset_id: e2.detail.presetId });
      this._presets = this._presets.filter((p2) => p2.id !== e2.detail.presetId);
    } catch (err) {
      console.error("Failed to delete preset:", err);
    }
  }
  // ── Template / Event Dialog Handlers ──────────────────────────
  async _onQuickAddTask(e2) {
    if (!this._tasksLoaded) await this._loadTasks();
    const listId = this._lists.find((l2) => l2.list_type === "standard")?.id ?? "inbox";
    try {
      const newTask = await this.hass.callWS({ type: "calee/create_task", list_id: listId, title: "New task", due: e2.detail.date });
      if (newTask) {
        this._applyTask(newTask);
        window.location.hash = `#/tasks/${newTask.id}`;
      } else {
        this._navigate("tasks");
      }
    } catch (err) {
      console.error("Failed to create task:", err);
    }
  }
  async _onQuickAddShopping() {
    this._showTemplatePicker = false;
    this._navigate("shopping");
    await this.updateComplete;
    await this.shadowRoot?.querySelector("calee-shopping-page")?.focusQuickAdd();
  }
  async _onTemplateSelect(e2) {
    try {
      const newEvent = await this.hass.callWS({
        type: "calee/add_shift_from_template",
        template_id: e2.detail.templateId,
        date: e2.detail.date
      });
      if (newEvent) this._events = [...this._events, newEvent];
    } catch (err) {
      console.error("Failed to add shift from template:", err);
    }
  }
  _onCustomEvent(e2) {
    const nonWorkCal = this._rawCalendars.find((c2) => c2.id === "family_shared") ?? this._rawCalendars.find((c2) => c2.id === "personal") ?? this._rawCalendars.find((c2) => c2.id !== "work_shifts") ?? this._rawCalendars[0];
    this._showTemplatePicker = false;
    void this._openEventDialog(null, {
      date: e2.detail.date,
      time: e2.detail.time,
      calendar_id: nonWorkCal?.id
    });
  }
  _onManageTemplates() {
    this._showTemplatePicker = false;
    this._showTemplateManager = true;
  }
  async _onTemplateChanged() {
    try {
      this._templates = await this.hass.callWS({ type: "calee/templates" }) ?? [];
    } catch {
    }
  }
  _onManagerClose() {
    this._showTemplateManager = false;
    this._showTemplatePicker = true;
  }
  async _onEventSave(e2) {
    const detail = e2.detail;
    try {
      const occParentId = this._editEvent?._occurrenceParentId;
      const occDate = this._editEvent?._occurrenceDate;
      if (occParentId && occDate) {
        const standalone = await this.hass.callWS({
          type: "calee/edit_event_occurrence",
          event_id: occParentId,
          date: occDate,
          title: detail.title,
          start: detail.start,
          end: detail.end,
          note: detail.note,
          calendar_id: detail.calendar_id
        });
        if (standalone) {
          this._events = this._events.filter((ev) => ev.id !== `${occParentId}_${occDate}`);
          this._events = [...this._events, standalone];
          await this._applyEventNotificationDraft(standalone.id, detail.notification);
        }
      } else if (detail.id) {
        const updated = await this.hass.callWS({
          type: "calee/update_event",
          event_id: detail.id,
          version: detail.version,
          title: detail.title,
          start: detail.start,
          end: detail.end,
          note: detail.note,
          recurrence_rule: detail.recurrence_rule ?? void 0
        });
        if (updated) {
          this._events = this._events.map((ev) => ev.id === detail.id ? updated : ev);
          await this._applyEventNotificationDraft(detail.id, detail.notification);
        }
      } else {
        const created = await this.hass.callWS({
          type: "calee/create_event",
          calendar_id: detail.calendar_id,
          title: detail.title,
          start: detail.start,
          end: detail.end,
          note: detail.note,
          recurrence_rule: detail.recurrence_rule ?? void 0,
          template_id: detail.template_id ?? void 0
        });
        if (created) {
          this._events = [...this._events, created];
          await this._applyEventNotificationDraft(created.id, detail.notification);
        }
      }
      this._recomputeConflicts();
    } catch (err) {
      console.error("Failed to save event:", err);
    }
  }
  async _onEventDelete(e2) {
    const eventId = e2.detail.eventId;
    const event = this._events.find((ev) => ev.id === eventId);
    if (event && event.is_recurring_instance) {
      this._recurringActionEvent = event;
      this._showRecurringActionDialog = true;
      return;
    }
    try {
      await this.hass.callWS({ type: "calee/delete_event", event_id: eventId });
      this._events = this._events.filter((ev) => ev.id !== eventId);
      this._recomputeConflicts();
    } catch (err) {
      console.error("Failed to delete event:", err);
    }
  }
  _onDialogClose() {
    this._showEventDialog = false;
    this._showTemplatePicker = false;
    this._showTemplateManager = false;
    this._showSettings = false;
    this._editEvent = null;
    this._eventDialogDefaults = {};
    this._eventNotificationDraft = this._defaultEventNotificationDraft();
    this._templatePickerDate = "";
    this._templatePickerTime = "";
  }
  // ── Year View ────────────────────────────────────────────────────
  _onYearDayClick(e2) {
    this._navigate("calendar", e2.detail.date);
  }
  // ── Settings ────────────────────────────────────────────────────
  async _loadSettings() {
    if (!this.hass) return;
    try {
      const result = await this.hass.callWS({ type: "calee/get_settings" });
      this._settingsWeekStart = result.week_start ?? "monday";
      this._settingsTimeFormat = result.time_format ?? "12h";
      this._settingsCurrency = result.currency ?? "$";
      this._settingsBudget = result.budget ?? 0;
      this._settingsReminderCalendars = result.reminder_calendars ?? ["work_shifts"];
      this._settingsStrictPrivacy = result.strict_privacy ?? false;
      this._showPresence = result.show_presence ?? true;
      this._hiddenPeople = result.hidden_people ?? [];
      this._foodLocaleKey = `${result.food_country || result.home_country || ""}:${result.prefer_seasonal ?? true}`;
    } catch {
    }
  }
  _onSettingsClose() {
    this._showSettings = false;
  }
  _onSettingsChanged(_e) {
    this._showSettings = false;
    this._loadSettings();
  }
  // ── Recently Deleted ──────────────────────────────────────────────
  _onDeletedItemsClose() {
    this._showDeletedItems = false;
  }
  // ── Activity Feed ─────────────────────────────────────────────────
  _onActivityFeedClose() {
    this._showActivityFeed = false;
  }
  // ── Routines ─────────────────────────────────────────────────────
  async _executeRoutine(routineId) {
    if (!this.hass) return;
    const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    try {
      await this.hass.callWS({ type: "calee/execute_routine", routine_id: routineId, date: today });
      await Promise.all([this._loadEvents(), this._loadTasks()]);
    } catch (err) {
      console.error("Failed to execute routine:", err);
    }
  }
  async _onRoutineExecute(e2) {
    await this._executeRoutine(e2.detail.routineId);
  }
  async _onRoutineChanged() {
    if (!this.hass) return;
    try {
      this._routines = await this.hass.callWS({ type: "calee/routines" }) ?? [];
    } catch {
    }
  }
  _onRoutineManagerClose() {
    this._showRoutineManager = false;
  }
  // ── Recurring event actions ────────────────────────────────────────
  _getOccurrenceDate(event) {
    const parentId = event.parent_event_id;
    if (parentId && event.id.startsWith(parentId + "_")) {
      return event.id.slice(parentId.length + 1);
    }
    return event.start.slice(0, 10);
  }
  async _onEditThisOccurrence(event) {
    const parentId = event.parent_event_id || event.id.split("_").slice(0, -1).join("_");
    const occDate = this._getOccurrenceDate(event);
    const standalone = { ...event, id: "", recurrence_rule: null, exceptions: [] };
    standalone._occurrenceParentId = parentId;
    standalone._occurrenceDate = occDate;
    await this._openEventDialog(standalone);
  }
  _onEditAllOccurrences(event) {
    const parentId = event.parent_event_id || event.id.split("_").slice(0, -1).join("_");
    this._loadParentAndEdit(parentId);
  }
  async _loadParentAndEdit(parentId) {
    try {
      const allEvents = await this.hass.callWS({ type: "calee/events" });
      const parent = allEvents.find((e2) => e2.id === parentId);
      if (parent) {
        await this._openEventDialog(parent);
      }
    } catch {
      console.error("Failed to load parent event");
    }
  }
  async _onDeleteThisOccurrence(event) {
    const parentId = event.parent_event_id || event.id.split("_").slice(0, -1).join("_");
    const occDate = this._getOccurrenceDate(event);
    try {
      await this.hass.callWS({ type: "calee/add_event_exception", event_id: parentId, date: occDate });
      this._events = this._events.filter((ev) => ev.id !== event.id);
      this._recomputeConflicts();
    } catch (err) {
      console.error("Failed to delete occurrence:", err);
    }
  }
  async _onDeleteAllOccurrences(event) {
    const parentId = event.parent_event_id || event.id.split("_").slice(0, -1).join("_");
    try {
      await this.hass.callWS({ type: "calee/delete_event", event_id: parentId });
      this._events = this._events.filter(
        (ev) => ev.id !== parentId && !(ev.parent_event_id === parentId)
      );
      this._recomputeConflicts();
    } catch (err) {
      console.error("Failed to delete all occurrences:", err);
    }
  }
  _renderRecurringActionDialog() {
    const event = this._recurringActionEvent;
    if (!event) return A;
    return b`
      <div class="dialog-backdrop" @click=${this._closeRecurringActionDialog}>
        <div class="dialog-card" @click=${(e2) => e2.stopPropagation()} style="max-width:360px;">
          <h2 style="font-size:16px;margin:0 0 6px;">Recurring Event</h2>
          <p style="font-size:13px;color:var(--secondary-text-color,#757575);margin:0 0 16px;">${event.title}</p>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button class="btn-save" style="text-align:center;" @click=${() => {
      this._closeRecurringActionDialog();
      this._onEditThisOccurrence(event);
    }}>Edit this occurrence</button>
            <button class="btn-cancel" style="text-align:center;" @click=${() => {
      this._closeRecurringActionDialog();
      this._onEditAllOccurrences(event);
    }}>Edit all occurrences</button>
            <button class="btn-cancel" style="text-align:center;color:var(--error-color,#f44336);" @click=${() => {
      this._closeRecurringActionDialog();
      this._onDeleteThisOccurrence(event);
    }}>Delete this occurrence</button>
            <button class="btn-cancel" style="text-align:center;color:var(--error-color,#f44336);" @click=${() => {
      this._closeRecurringActionDialog();
      this._onDeleteAllOccurrences(event);
    }}>Delete all occurrences</button>
            <button class="btn-cancel" style="text-align:center;" @click=${this._closeRecurringActionDialog}>Cancel</button>
          </div>
        </div>
      </div>
    `;
  }
  _closeRecurringActionDialog() {
    this._showRecurringActionDialog = false;
    this._recurringActionEvent = null;
  }
  // ── Calendar Manager ────────────────────────────────────────────────
  async _onCalendarManagerChanged() {
    try {
      const [calendars, lists] = await Promise.all([
        this.hass.callWS({ type: "calee/calendars" }),
        this.hass.callWS({ type: "calee/lists" })
      ]);
      this._rawCalendars = calendars ?? [];
      this._calendars = this._rawCalendars.map((c2) => ({
        id: c2.id,
        name: c2.name,
        color: c2.color ?? "#64b5f6",
        visible: this._calendars.find((existing) => existing.id === c2.id)?.visible ?? true
      }));
      this._lists = lists ?? [];
    } catch {
    }
  }
  _onCalendarManagerClose() {
    this._showCalendarManager = false;
  }
  // ── Data Center ──────────────────────────────────────────────────
  _onDataCenterClose() {
    this._showDataCenter = false;
  }
  // ── Quick Add Dialog ──────────────────────────────────────────────
  _renderAddDialog() {
    const now = /* @__PURE__ */ new Date();
    const hour = now.getHours();
    const startH = String(hour).padStart(2, "0");
    const endH = String(Math.min(hour + 1, 23)).padStart(2, "0");
    const defaultStart = `${this._currentDate}T${startH}:00`;
    const defaultEnd = `${this._currentDate}T${endH}:00`;
    return b`
      <div class="dialog-backdrop" @click=${this._closeAddDialog}>
        <div class="dialog-card" @click=${(e2) => e2.stopPropagation()}>
          <h2>New event</h2>
          <form @submit=${this._handleAddSubmit}>
            <label>
              Title
              <input type="text" name="title" required autofocus placeholder="e.g. Early Shift" />
            </label>
            <label>
              Calendar
              <select name="calendar_id">
                ${this._calendars.map((c2) => b`<option value=${c2.id}>${c2.name}</option>`)}
              </select>
            </label>
            <div class="row">
              <label class="flex">
                Start
                <input type="datetime-local" name="start" value=${defaultStart} required />
              </label>
              <label class="flex">
                End
                <input type="datetime-local" name="end" value=${defaultEnd} required />
              </label>
            </div>
            <label>
              Note
              <textarea name="note" rows="2" placeholder="Optional note"></textarea>
            </label>
            <div class="dialog-actions">
              <button type="button" class="btn-cancel" @click=${this._closeAddDialog}>Cancel</button>
              <button type="submit" class="btn-save">Save</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }
  _closeAddDialog() {
    this._showAddDialog = false;
  }
  async _handleAddSubmit(e2) {
    e2.preventDefault();
    const form = e2.target;
    const data = new FormData(form);
    const title = data.get("title");
    const calendarId = data.get("calendar_id");
    const start = data.get("start");
    const end = data.get("end");
    const note = data.get("note");
    if (!title || !start || !end) return;
    try {
      const created = await this.hass.callWS({
        type: "calee/create_event",
        calendar_id: calendarId,
        title,
        start: new Date(start).toISOString(),
        end: new Date(end).toISOString(),
        note: note || ""
      });
      if (created) this._events = [...this._events, created];
      this._showAddDialog = false;
    } catch (err) {
      console.error("Failed to create event:", err);
    }
  }
};
CaleePanel.styles = i$6`
    :host {
      display: flex;
      flex-direction: column;
      /*
       * Home Assistant's panel host (ha-panel-custom) has no definite
       * height, so a percentage height resolves to "auto" and the panel
       * grows to its content: nothing inside can scroll and the bottom
       * nav ends up below the fold. Size the panel to the viewport so
       * each page owns one bounded scroll region.
       */
      height: 100vh;
      height: min(100dvh, var(--calee-visible-height, 100dvh));
      box-sizing: border-box;
      overflow: hidden;
      font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
      color: var(--primary-text-color, #212121);
      background: var(--primary-background-color, #fafafa);
      font-size: 14px;
      font-weight: 400;
      line-height: 1.5;
    }

    .header {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 0 12px;
      height: 44px;
      min-height: 44px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      z-index: 4;
    }

    .title {
      font-size: 15px;
      font-weight: 600;
      white-space: nowrap;
      color: var(--primary-text-color, #212121);
      letter-spacing: 0.2px;
    }

    .spacer { flex: 1; }

    .body {
      display: flex;
      flex: 1;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
      position: relative;
    }

    .main {
      flex: 1;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
      position: relative;
      background: var(--card-background-color, #fff);
    }

    .loading {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: var(--secondary-text-color, #727272);
      font-size: 14px;
      font-weight: 400;
    }

    :host([narrow]) calee-left-rail {
      display: none;
    }

    :host(:not([narrow])) calee-bottom-nav {
      display: none;
    }

    /* Dialog styles */
    .dialog-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
    }

    .dialog-card {
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      border-radius: 16px;
      padding: 28px;
      width: 90%;
      max-width: 480px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
    }

    .dialog-card h2 {
      margin: 0 0 20px;
      font-size: 18px;
      font-weight: 500;
    }

    .dialog-card label {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-bottom: 14px;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.2px;
      color: var(--secondary-text-color, #727272);
    }

    .dialog-card input,
    .dialog-card select,
    .dialog-card textarea {
      padding: 10px 12px;
      border: 2px solid transparent;
      border-radius: 8px;
      font-size: 14px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      color: var(--primary-text-color, #212121);
      font-family: inherit;
      transition: border-color 0.15s, background 0.15s;
      outline: none;
    }

    .dialog-card input:focus,
    .dialog-card select:focus,
    .dialog-card textarea:focus {
      border-color: var(--primary-color, #03a9f4);
      background: var(--card-background-color, #fff);
    }

    .dialog-card .row {
      display: flex;
      gap: 12px;
    }

    .dialog-card .flex { flex: 1; }

    .dialog-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 20px;
    }

    .btn-cancel {
      padding: 8px 16px;
      border: none;
      border-radius: 8px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      color: var(--primary-text-color, #212121);
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: background 0.15s;
    }

    .btn-cancel:hover {
      background: var(--divider-color, #e0e0e0);
    }

    .btn-save {
      padding: 8px 20px;
      border: none;
      border-radius: 8px;
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: opacity 0.15s;
    }

    .btn-save:hover { opacity: 0.9; }
  `;
__decorateClass([
  n2({ attribute: false })
], CaleePanel.prototype, "hass", 2);
__decorateClass([
  n2({ type: Boolean, reflect: true })
], CaleePanel.prototype, "narrow", 2);
__decorateClass([
  n2({ attribute: false })
], CaleePanel.prototype, "panel", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_currentView", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_currentDate", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_calendars", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_lists", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_loading", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_events", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_tasks", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_templates", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_presets", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_routines", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_rawCalendars", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_settingsWeekStart", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_settingsTimeFormat", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_settingsCurrency", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_settingsBudget", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_settingsReminderCalendars", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_settingsStrictPrivacy", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_showPresence", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_hiddenPeople", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_foodLocaleKey", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_detailDrawerOpen", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_detailItem", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_detailItemType", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_editEvent", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_showEventDialog", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_eventDialogDefaults", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_eventNotificationDraft", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_notifyServices", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_showTemplatePicker", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_templatePickerDate", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_templatePickerTime", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_showTemplateManager", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_showSettings", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_cookingEvent", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_showDeletedItems", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_showActivityFeed", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_showRoutineManager", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_showCalendarManager", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_showDataCenter", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_showAddDialog", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_showRecurringActionDialog", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_recurringActionEvent", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_smartSubTab", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_conflicts", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_shoppingToast", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_favouritesVersion", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_mealEventsVersion", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_editSheetTask", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_editSheetOpen", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_undoAction", 2);
__decorateClass([
  r()
], CaleePanel.prototype, "_moreSubView", 2);
CaleePanel = __decorateClass([
  t$2("calee-panel")
], CaleePanel);
export {
  CaleePanel
};
