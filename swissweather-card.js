// node_modules/lit/node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce(((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1]), e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map(((e) => e instanceof CSSStyleSheet ? e : e.styleSheet));
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, h = globalThis, g = h.trustedTypes, _ = g ? g.emptyScript : "", ee = h.reactiveElementPolyfillSupport, v = (e, t) => e, te = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? _ : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, ne = (e, t) => !l(e, t), re = {
	attribute: !0,
	type: String,
	converter: te,
	reflect: !1,
	useDefault: !1,
	hasChanged: ne
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var ie = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = re) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? re;
	}
	static _$Ei() {
		if (this.hasOwnProperty(v("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(v("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(v("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise(((e) => this.enableUpdating = e)), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach(((e) => e(this)));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach(((e) => e.hostConnected?.()));
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach(((e) => e.hostDisconnected?.()));
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? te : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? te : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n) {
		if (e !== void 0) {
			let r = this.constructor, i = this[e];
			if (n ??= r.getPropertyOptions(e), !((n.hasChanged ?? ne)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			(e = this.shouldUpdate(t)) ? (this.willUpdate(t), this._$EO?.forEach(((e) => e.hostUpdate?.())), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach(((e) => e.hostUpdated?.())), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach(((e) => this._$ET(e, this[e]))), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
ie.elementStyles = [], ie.shadowRootOptions = { mode: "open" }, ie[v("elementProperties")] = /* @__PURE__ */ new Map(), ie[v("finalized")] = /* @__PURE__ */ new Map(), ee?.({ ReactiveElement: ie }), (h.reactiveElementVersions ??= []).push("2.1.1");
// node_modules/lit/node_modules/lit-html/lit-html.js
var ae = globalThis, y = ae.trustedTypes, oe = y ? y.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, se = "$lit$", ce = `lit$${Math.random().toFixed(9).slice(2)}$`, le = "?" + ce, ue = `<${le}>`, b = document, de = () => b.createComment(""), fe = (e) => e === null || typeof e != "object" && typeof e != "function", pe = Array.isArray, me = (e) => pe(e) || typeof e?.[Symbol.iterator] == "function", x = "[ 	\n\f\r]", S = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, he = /-->/g, ge = />/g, _e = RegExp(`>|${x}(?:([^\\s"'>=/]+)(${x}*=${x}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), et = /'/g, tt = /"/g, nt = /^(?:script|style|textarea|title)$/i, rt = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), C = rt(1), w = rt(2), it = Symbol.for("lit-noChange"), T = Symbol.for("lit-nothing"), at = /* @__PURE__ */ new WeakMap(), ot = b.createTreeWalker(b, 129);
function st(e, t) {
	if (!pe(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return oe === void 0 ? t : oe.createHTML(t);
}
var ct = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = S;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === S ? c[1] === "!--" ? o = he : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = _e) : (nt.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = _e) : o = ge : o === _e ? c[0] === ">" ? (o = i ?? S, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? _e : c[3] === "\"" ? tt : et) : o === tt || o === et ? o = _e : o === he || o === ge ? o = S : (o = _e, i = void 0);
		let d = o === _e && e[t + 1].startsWith("/>") ? " " : "";
		a += o === S ? n + ue : l >= 0 ? (r.push(s), n.slice(0, l) + se + n.slice(l) + ce + d) : n + ce + (l === -2 ? t : d);
	}
	return [st(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, lt = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = ct(t, n);
		if (this.el = e.createElement(l, r), ot.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = ot.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(se)) {
					let t = u[o++], n = i.getAttribute(e).split(ce), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? mt : r[1] === "?" ? ht : r[1] === "@" ? gt : pt
					}), i.removeAttribute(e);
				} else e.startsWith(ce) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (nt.test(i.tagName)) {
					let e = i.textContent.split(ce), t = e.length - 1;
					if (t > 0) {
						i.textContent = y ? y.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], de()), ot.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], de());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === le) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(ce, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += ce.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = b.createElement("template");
		return n.innerHTML = e, n;
	}
};
function ut(e, t, n = e, r) {
	if (t === it) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = fe(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = ut(e, i._$AS(e, t.values), i, r)), t;
}
var dt = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? b).importNode(t, !0);
		ot.currentNode = r;
		let i = ot.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new ft(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new _t(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = ot.nextNode(), a++);
		}
		return ot.currentNode = b, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, ft = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = T, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = ut(this, e, t), fe(e) ? e === T || e == null || e === "" ? (this._$AH !== T && this._$AR(), this._$AH = T) : e !== this._$AH && e !== it && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? me(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== T && fe(this._$AH) ? this._$AA.nextSibling.data = e : this.T(b.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = lt.createElement(st(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new dt(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = at.get(e.strings);
		return t === void 0 && at.set(e.strings, t = new lt(e)), t;
	}
	k(t) {
		pe(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(de()), this.O(de()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = e.nextSibling;
			e.remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, pt = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = T, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = T;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = ut(this, e, t, 0), (a = !fe(e) || e !== this._$AH && e !== it) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = ut(this, r[n + o], t, o)) === it && (s = this._$AH[o]), a ||= !fe(s) || s !== this._$AH[o], s === T ? e = T : e !== T && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === T ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, mt = class extends pt {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === T ? void 0 : e;
	}
}, ht = class extends pt {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== T);
	}
}, gt = class extends pt {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = ut(this, e, t, 0) ?? T) === it) return;
		let n = this._$AH, r = e === T && n !== T || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== T && (n === T || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, _t = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		ut(this, e);
	}
};
(0, ae.litHtmlPolyfillSupport)?.(lt, ft), (ae.litHtmlVersions ??= []).push("3.3.1");
var en = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new ft(t.insertBefore(de(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, tn = globalThis, E = class extends ie {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = en(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return it;
	}
};
E._$litElement$ = !0, E.finalized = !0, tn.litElementHydrateSupport?.({ LitElement: E }), (0, tn.litElementPolyfillSupport)?.({ LitElement: E }), (tn.litElementVersions ??= []).push("4.2.1");
// node_modules/lit/node_modules/@lit/reactive-element/decorators/custom-element.js
var D = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer((() => {
		customElements.define(e, t);
	}));
}, nn = {
	attribute: !0,
	type: String,
	converter: te,
	reflect: !1,
	hasChanged: ne
}, rn = (e = nn, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function O(e) {
	return (t, n) => typeof n == "object" ? rn(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/lit/node_modules/@lit/reactive-element/decorators/state.js
function k(e) {
	return O({
		...e,
		state: !0,
		attribute: !1
	});
}
// src/utils/forecast-temperature.ts
function an(e, t, n) {
	let r = [{
		kind: "high",
		value: e
	}, {
		kind: "low",
		value: t
	}];
	return n === "low_high" ? r.reverse() : r;
}
// \0@oxc-project+runtime@0.163.0/helpers/esm/decorateMetadata.js
function A(e, t) {
	if (typeof Reflect == "object" && typeof Reflect.metadata == "function") return Reflect.metadata(e, t);
}
// \0@oxc-project+runtime@0.163.0/helpers/esm/decorate.js
function j(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// src/charts/daily-forecast-chart.ts
var M = class extends E {
	constructor(...e) {
		super(...e), this.forecast = [], this.forecastLoading = !1, this.show_forecast = !0, this.config = {}, this.compact = !1, this.startTomorrow = !1, this.maxDays = 7, this.alignRight = !1;
	}
	static {
		this.styles = o`
    .wrapper {
      display: block;
      width: 100%;
    }
    .wrapper.align-right {
      display: flex;
      justify-content: flex-end;
    }

    .forecast-section {
      margin-top: 20px;
    }
    .forecast-section.compact {
      margin-top: 8px;
      padding: 0;
    }

    .section-title {
      font-weight: bold;
      font-size: 16px;
      margin-bottom: 10px;
      color: var(--primary-text-color, #fff);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .section-title ha-icon {
      color: var(--primary-text-color, #fff);
      font-size: 20px;
    }

    .forecast-7days {
      background: var(--code-editor-background-color, #f8f8f8);
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      margin-bottom: 8px;
    }

    .forecast-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
      gap: 10px;
    }
    .forecast-grid.compact {
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      justify-content: flex-end;
      align-items: stretch;
      gap: 8px;
      overflow: hidden; /* keep within BG card */
      padding: 0;
      margin: 0;
    }

    .forecast-day {
      background: var(--card-background-color, rgba(255, 255, 255, 0.6));
      border-radius: 10px;
      padding: 12px 8px;
      text-align: center;
      border: 1px solid var(--border-color, rgba(220, 20, 60, 0.1));
    }
    .forecast-day.compact {
      border-radius: 8px;
      padding: 8px 6px;
      width: 64px;
      min-width: 64px;
      box-sizing: border-box;
    }

    .forecast-date {
      font-size: 12px;
      color: var(--secondary-text-color, #7f8c8d);
      margin-bottom: 8px;
    }
    .forecast-date.compact {
      font-size: 10px;
      margin-bottom: 4px;
    }

    .forecast-icon {
      font-size: 24px;
      margin: 8px 0;
    }
    .forecast-icon.compact {
      font-size: 18px;
      margin: 4px 0;
    }

    .forecast-temps {
      display: flex;
      justify-content: space-between;
      font-size: 14px;
    }
    .forecast-temps.compact {
      font-size: 11px;
    }

    .temp-high {
      font-weight: bold;
      color: var(--material-error-text-color, #e74c3c);
    }

    .temp-low {
      color: var(--secondary-text-color, #00aaff);
    }
    @media (max-width: 768px) {
      .forecast-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    /* Extra compact on very small screens to keep margins */
    @media (max-width: 400px) {
      .forecast-grid.compact {
        gap: 6px;
      }
      .forecast-day.compact {
        width: 56px;
        min-width: 56px;
      }
      .forecast-icon.compact {
        font-size: 16px;
      }
      .forecast-temps.compact {
        font-size: 10px;
      }
    }
  `;
	}
	render() {
		let e = /* @__PURE__ */ new Date();
		e.setHours(0, 0, 0, 0);
		let t = Array.isArray(this.forecast) ? [...this.forecast] : [];
		this.startTomorrow && t.length > 0 && (t = t.filter((t) => {
			try {
				let n = new Date(t.datetime ?? t.date ?? "");
				return isNaN(n.getTime()) ? !0 : (n.setHours(0, 0, 0, 0), n.getTime() > e.getTime());
			} catch {
				return !0;
			}
		})), typeof this.maxDays == "number" && this.maxDays > 0 && (t = t.slice(0, this.maxDays));
		let n = ["forecast-section", this.compact ? "compact" : ""].filter(Boolean).join(" "), r = ["forecast-grid", this.compact ? "compact" : ""].filter(Boolean).join(" ");
		return this.config.show_forecast === !1 ? C`` : this.forecastLoading && this.forecast.length === 0 ? C`
            <div class="${n}">
              <div class="section-title">
                <ha-icon icon="mdi:calendar"></ha-icon>
                ${this._t("hourly_charts.7d_forecast")}
                <small
                  style="font-size: 12px; color: var(--secondary-text-color, #666); margin-left: 10px;"
                  >${this._t("hourly_charts.loading")}</small
                >
              </div>
              <div
                style="text-align: center; padding: 20px; color: var(--secondary-text-color, #666); font-style: italic;"
              >
                ⏳ ${this._t("hourly_charts.loading_forecast")}<br />
                <small>Service: weather.get_forecasts</small>
              </div>
            </div>
          ` : t.length > 0 ? C`
              <div class="wrapper ${this.alignRight ? "align-right" : ""}">
                <div class="${n}">
                  ${this.compact ? C`` : C`
                          <div class="section-title">
                            <ha-icon icon="mdi:calendar"></ha-icon>
                            ${t.length === 7 ? this._t("hourly_charts.7d_forecast") : this._t("hourly_charts.xd_forecast", { days: t.length })}
                            <small
                              style="font-size: 12px; color: var(--secondary-text-color, #666); margin-left: 10px;"
                            >
                              (${t.length} ${this._t("hourly_charts.days_available")})
                            </small>
                          </div>
                        `}
                  <div class="${r}">
                    ${t.map((e) => C`
                        <div class="forecast-day ${this.compact ? "compact" : ""}">
                          <div class="forecast-date ${this.compact ? "compact" : ""}">
                            ${this.formatDate(e.datetime ?? e.date)}
                          </div>
                          <div class="forecast-icon ${this.compact ? "compact" : ""}">
                            ${this.getWeatherIcon(e.condition, this.config.enable_animate_weather_icons ? "animated" : "mdi", this.compact ? "20px" : "24px", !0)}
                          </div>
                          <div class="forecast-temps ${this.compact ? "compact" : ""}">
                            ${an(Math.round(e.temperature), Math.round(e.templow ?? e.temperature - 5), this.config.temperature_order).map((e) => C`<span class="temp-${e.kind}"
                                  >${e.value}°</span
                                >`)}
                          </div>
                        </div>
                      `)}
                  </div>
                </div>
              </div>
            ` : C`
              <div class="${n}">
                <div class="section-title">
                  <ha-icon icon="mdi:calendar"></ha-icon>
                  ${this._t("hourly_charts.7d_forecast")}
                  <small style="font-size: 12px; color: #666; margin-left: 10px;">
                    (0 ${this._t("hourly_charts.days_available")})
                  </small>
                </div>
                <div style="text-align: center; padding: 20px; color: #666; font-style: italic;">
                  ⚠️ ${this._t("hourly_charts.no_forecast_data")}<br />
                  <small>Entity: ${this.config.entity}</small><br />
                  <small>${this._t("hourly_charts.check_devtools")}</small><br />
                  <small style="color: #999;">${this._t("hourly_charts.try_other_entity")}</small>
                </div>
              </div>
            `;
	}
};
j([O({ type: Array }), A("design:type", Array)], M.prototype, "forecast", void 0), j([O({ type: Boolean }), A("design:type", Object)], M.prototype, "forecastLoading", void 0), j([O({ type: Boolean }), A("design:type", Object)], M.prototype, "show_forecast", void 0), j([O({ type: Object }), A("design:type", Object)], M.prototype, "config", void 0), j([O({ type: Function }), A("design:type", Function)], M.prototype, "_t", void 0), j([O({ type: Function }), A("design:type", Function)], M.prototype, "getWeatherIcon", void 0), j([O({ type: Function }), A("design:type", Function)], M.prototype, "formatDate", void 0), j([O({ type: Boolean }), A("design:type", Boolean)], M.prototype, "compact", void 0), j([O({ type: Boolean }), A("design:type", Boolean)], M.prototype, "startTomorrow", void 0), j([O({ type: Number }), A("design:type", Number)], M.prototype, "maxDays", void 0), j([O({ type: Boolean }), A("design:type", Boolean)], M.prototype, "alignRight", void 0), M = j([D("daily-forecast-chart")], M);
// src/charts/element-size-controller.ts
var on = class {
	constructor(e, t) {
		this._width = 0, this._height = 0, this.host = e, this.getElement = t, e.addController(this);
	}
	get width() {
		return this._width;
	}
	get height() {
		return this._height;
	}
	hostConnected() {
		this.host.requestUpdate();
	}
	hostUpdated() {
		let e = this.getElement();
		e ? e !== this._observedElement && (this._observer?.disconnect(), this._observer = new ResizeObserver((e) => {
			let { width: t, height: n } = e[0].contentRect, r = Math.floor(t), i = Math.floor(n);
			(r > 0 && r !== this._width || i > 0 && i !== this._height) && (r > 0 && (this._width = r), i > 0 && (this._height = i), this.host.requestUpdate());
		}), this._observedElement = e, this._observer.observe(e)) : (this._observer?.disconnect(), this._observedElement = void 0);
	}
	hostDisconnected() {
		this._observer?.disconnect(), this._observer = void 0, this._observedElement = void 0;
	}
}, sn = o`
  .chart-tooltip-target.is-active {
    fill: var(--primary-color, #03a9f4);
    fill-opacity: 0.16;
  }

  .chart-tooltip-target:focus-visible {
    outline: none;
    stroke: var(--primary-text-color, #222);
    stroke-width: 1;
    stroke-dasharray: 3 2;
  }

  #chart-tooltip {
    position: absolute;
    z-index: 2;
    top: 4px;
    left: 4px;
    right: 4px;
    width: fit-content;
    max-width: calc(100% - 24px);
    padding: 6px 8px;
    border-radius: 6px;
    background: var(--primary-background-color, #fff);
    color: var(--primary-text-color, #222);
    box-shadow: 0 2px 8px rgb(0 0 0 / 28%);
    font-size: 12px;
    pointer-events: auto;
  }
`, cn = class {
	constructor(e) {
		this._focusDismissed = !1, this._documentKeydown = (e) => {
			this._label && "key" in e && e.key === "Escape" && (e.preventDefault(), this.dismiss());
		}, this.dismiss = () => {
			this._focusDismissed = !0, this._label !== void 0 && (this._label = void 0, this._activeTarget = void 0, this._removeEscapeListener(), this.host.requestUpdate());
		}, this.show = (e) => {
			let t = e.target, n = t && "getAttribute" in t && typeof t.getAttribute == "function" ? t.getAttribute("data-tooltip") : void 0;
			if (typeof n != "string") {
				e.type === "pointerover" ? this._focusedLabel !== void 0 && this.pointerLeave() : this.dismiss();
				return;
			}
			this._label = n;
			let r = t && "getAttribute" in t && typeof t.getAttribute == "function" ? t.getAttribute("data-tooltip-key") : void 0;
			this._activeTarget = typeof r == "string" ? r : void 0, this.host.requestUpdate();
		}, this.focus = (e) => {
			this.show(e), this._focusedLabel = this._label, this._focusedTarget = this._activeTarget, this._focusDismissed = !1;
		}, this.blur = () => {
			this._focusedLabel = void 0, this._focusedTarget = void 0, this.dismiss();
		}, this.pointerLeave = () => {
			this._label = this._focusDismissed ? void 0 : this._focusedLabel, this._activeTarget = this._focusDismissed ? void 0 : this._focusedTarget, this.host.requestUpdate();
		}, this.activate = (e) => {
			this._focusDismissed = !1, this.show(e);
		}, this.preserveTooltip = (e) => {
			e.stopPropagation();
		}, this.preserveFocus = (e) => {
			e.preventDefault(), e.stopPropagation();
		}, this.keydown = (e) => {
			e.key === "Escape" ? (e.preventDefault(), this.dismiss()) : (e.key === "Enter" || e.key === " ") && (e.preventDefault(), this.activate(e));
		}, this.host = e, e.addController(this);
	}
	hostDisconnected() {
		this.blur(), this._removeEscapeListener();
	}
	hostUpdated() {
		let e = this._label ? this.host.ownerDocument : void 0;
		e !== this._escapeDocument && (this._removeEscapeListener(), this._escapeDocument = e, e?.addEventListener("keydown", this._documentKeydown, !0));
	}
	_removeEscapeListener() {
		this._escapeDocument?.removeEventListener("keydown", this._documentKeydown, !0), this._escapeDocument = void 0;
	}
	target(e, t, n, r, i, a) {
		return w`<rect
      class=${this._label === i && this._activeTarget === a ? "chart-tooltip-target is-active" : "chart-tooltip-target"}
      x=${e} y=${t} width=${n} height=${r}
      fill="transparent" pointer-events="all"
      tabindex="0" role="button" aria-label=${i}
      aria-describedby="chart-tooltip" data-tooltip=${i} data-tooltip-key=${a}
    />`;
	}
	render(e, t = "chart-svg-area") {
		return C`<div
      class=${t}
      @pointerover=${this.show}
      @pointerleave=${this.pointerLeave}
      @click=${this.activate}
      @focusin=${this.focus}
      @focusout=${this.blur}
      @keydown=${this.keydown}
    >
      ${e}
      <div
        id="chart-tooltip"
        role="tooltip"
        ?hidden=${!this._label}
        @pointerdown=${this.preserveFocus}
        @pointerover=${this.preserveTooltip}
        @click=${this.preserveTooltip}
      >
        ${this._label}
      </div>
    </div>`;
	}
}, ln = o`
  :host {
    display: block;
    width: 100%;
    height: 100%;
    min-height: 0;
  }

  .section-title {
    font-weight: bold;
    font-size: 16px;
    margin-bottom: 10px;
    color: var(--primary-text-color, #fff);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .section-title ha-icon {
    color: var(--primary-text-color, #fff);
    font-size: 20px;
  }

  .chart {
    background: var(--card-background-color, #fff);
    border-radius: 12px;
    padding: var(--chart-padding, 15px);
    margin-top: var(--chart-margin-top, 15px);
    margin-bottom: var(--chart-margin-bottom, 0);
    border: var(--chart-inner-border, 1px solid var(--border-color, rgba(220, 20, 60, 0.1)));
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  .chart-svg-area {
    position: relative;
    width: 100%;
    overflow: hidden;
    border-radius: 4px;
    flex: 1;
    min-height: var(--chart-svg-min-height, 100px);
  }

  ${sn}
`, un = class extends E {
	constructor(...e) {
		super(...e), this.hourlyForecast = [], this.forecastHours = 12, this.show_temperature = !0, this._chartSize = new on(this, () => this.renderRoot.querySelector(".chart-svg-area")), this._tooltip = new cn(this);
	}
	static {
		this.styles = ln;
	}
	render() {
		if (this.show_temperature === !1) return C``;
		let e = this.hourlyForecast.slice(0, this.forecastHours), t = e.map((e) => typeof e.temperature == "number" && !isNaN(e.temperature) ? e.temperature : null), n = t.filter((e) => e !== null);
		return C`
      <div class="chart">
        <div class="section-title">
          <ha-icon icon="mdi:thermometer"></ha-icon>
          ${this._t("hourly_charts.temperature_hours", { hours: this.forecastHours })}
          <span style="font-size:12px; font-weight:normal; color:var(--secondary-text-color, #888);"
            >°C</span
          >
        </div>
        ${this._tooltip.render((() => {
			if (n.length < 2) return C``;
			let r = t.length, i = this._chartSize.width > 0 ? this._chartSize.width : 600, a = this._chartSize.height > 0 ? this._chartSize.height : 100, o = i - 28 - 6, s = a - 8 - 18, c = Math.floor(Math.min(...n) / 5) * 5, l = Math.ceil(Math.max(...n) / 5) * 5;
			c === l && (c -= 5, l += 5);
			let u = l - c, d = o / (r - 1), f = (e) => 28 + e * d, p = (e) => 8 + s - (e - c) / u * s, m = [];
			for (let e = c; e <= l; e += 5) {
				let t = p(e), n = e % 10 == 0;
				m.push(w`
                <line x1="${28}" y1="${t}" x2="${i - 6}" y2="${t}"
                  stroke="#888" stroke-width="${n ? 1 : .6}"
                  stroke-dasharray="${n ? "4,3" : "2,3"}" opacity="0.6"/>
                <text x="${25}" y="${t}" text-anchor="end" dominant-baseline="middle"
                  font-size="8" fill="#888" opacity="0.8">${e}°</text>
              `);
			}
			let h = [];
			for (let e = 0; e < r; e++) {
				let t = f(e), n = this.hourlyForecast[e], i = n?.datetime ? new Date(n.datetime) : null;
				(i && i.getHours() % 3 == 0 || r <= 8) && h.push(w`
                  <line x1="${t}" y1="${8}" x2="${t}" y2="${8 + s}"
                    stroke="#888" stroke-width="0.4" stroke-dasharray="2,3" opacity="0.3"/>
                  <text x="${t}" y="${a - 2}" text-anchor="middle"
                    font-size="8" fill="#888" opacity="0.7">
                    ${i ? i.getHours() + "h" : ""}
                  </text>
                `);
			}
			return w`<svg width="100%" height="100%" viewBox="0 0 ${i} ${a}" style="display:block;">
              ${m}
              ${h}
              <polyline points="${t.map((e, t) => e === null ? "" : `${f(t)},${p(e)}`).filter(Boolean).join(" ")}" fill="none" stroke="#db4a34" stroke-width="2.5"
                stroke-linecap="round" stroke-linejoin="round"/>
              ${t.map((t, n) => t === null ? null : this._tooltip.target(Math.max(28, f(n) - d / 2), 8, n === 0 || n === r - 1 ? d / 2 : d, s, `${new Date(e[n].datetime).toLocaleString()}: ${t} °C`, e[n].datetime))}
            </svg>`;
		})())}
      </div>
    `;
	}
};
j([O({ type: Array }), A("design:type", Array)], un.prototype, "hourlyForecast", void 0), j([O({ type: Number }), A("design:type", Object)], un.prototype, "forecastHours", void 0), j([O({ type: Boolean }), A("design:type", Object)], un.prototype, "show_temperature", void 0), j([O({ type: Function }), A("design:type", Function)], un.prototype, "_t", void 0), un = j([D("forecast-temperature-chart")], un);
// src/charts/precipitation-values.ts
function dn(e) {
	return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function fn(e) {
	let t = dn(e.precipitation) ?? dn(e.rain), n = dn(e.pop), r = dn(e.precipitation_probability) ?? dn(e.probability_of_precipitation) ?? (n === void 0 ? void 0 : n <= 1 ? n * 100 : n);
	return {
		amount: t,
		probability: r === void 0 ? void 0 : Math.max(0, Math.min(100, r))
	};
}
// src/charts/precipitation-chart.ts
var pn = class extends E {
	constructor(...e) {
		super(...e), this.hourlyForecast = [], this.forecastHours = 12, this.show_precipitation = !0, this._chartSize = new on(this, () => this.renderRoot.querySelector(".chart-svg-area")), this._tooltip = new cn(this);
	}
	static {
		this.styles = ln;
	}
	render() {
		if (this.show_precipitation === !1) return C``;
		let e = this.hourlyForecast.slice(0, this.forecastHours), t = e.map(fn), n = t.some((e) => e.amount !== void 0 || e.probability !== void 0);
		return this.hourlyForecast.length === 0 || !n ? C`
        <div class="chart">
          <div class="section-title">
            <ha-icon icon="mdi:weather-pouring"></ha-icon>
            ${this._t("hourly_charts.precipitation_hours", { hours: this.forecastHours })}
          </div>
          <div style="text-align:center; color:#888; padding:16px; font-size:14px;">
            ${this._t("hourly_charts.no_precipitation_data")}
          </div>
        </div>
      ` : C`
      <div class="chart">
        <div class="section-title">
          <ha-icon icon="mdi:weather-pouring"></ha-icon>
          ${this._t("hourly_charts.precipitation_hours", { hours: this.forecastHours })}
          <span style="font-size:12px; font-weight:normal; color:var(--secondary-text-color, #888);"
            >mm</span
          >
        </div>
        ${this._tooltip.render((() => {
			let n = e.length;
			if (n === 0) return C``;
			let r = this._chartSize.width > 0 ? this._chartSize.width : 600, i = this._chartSize.height > 0 ? this._chartSize.height : 100, a = r - 28 - 6, o = i - 8 - 18, s = t.map((e) => e.amount ?? 0), c = Math.max(5, Math.ceil(Math.max(...s))), l = c, u = (e) => 8 + o - e / l * o, d = a / n, f = (e) => 28 + e * d + d / 2, p = [
				1,
				2,
				3,
				5,
				8,
				10,
				15,
				20
			].filter((e) => e <= c);
			p.includes(c) || p.push(c);
			let m = [];
			for (let e of p) {
				let t = u(e), n = e % 5 == 0;
				m.push(w`
                <line x1="${28}" y1="${t}" x2="${r - 6}" y2="${t}"
                  stroke="#888" stroke-width="${n ? 1 : .6}"
                  stroke-dasharray="${n ? "4,3" : "2,3"}" opacity="0.6"/>
                <text x="${25}" y="${t}" text-anchor="end" dominant-baseline="middle"
                  font-size="8" fill="#888" opacity="0.8">${e}</text>
              `);
			}
			m.push(w`
              <line x1="${28}" y1="${u(0)}" x2="${r - 6}" y2="${u(0)}"
                stroke="#888" stroke-width="1" opacity="0.5"/>
              <text x="${25}" y="${u(0)}" text-anchor="end" dominant-baseline="middle"
                font-size="8" fill="#888" opacity="0.8">0</text>
            `);
			let h = [];
			for (let t = 0; t < n; t++) {
				let r = f(t), a = e[t]?.datetime ? new Date(e[t].datetime) : null;
				(a ? a.getHours() % 3 == 0 : n <= 8) && h.push(w`
                  <line x1="${r}" y1="${8}" x2="${r}" y2="${8 + o}"
                    stroke="#888" stroke-width="0.4" stroke-dasharray="2,3" opacity="0.3"/>
                  <text x="${r}" y="${i - 2}" text-anchor="middle"
                    font-size="8" fill="#888" opacity="0.7">
                    ${a ? a.getHours() + "h" : ""}
                  </text>
                `);
			}
			let g = [], _ = [], ee = [], v = Math.max(2, d * .55);
			for (let r = 0; r < n; r++) {
				let n = e[r], i = f(r) - v / 2, a = t[r], s = a.probability ?? 0, c = a.amount ?? 0, p = s / 100 * 5 / l * o;
				if (s > 0 && g.push(w`
                  <rect x="${i}" y="${u(0) - p}" width="${v}" height="${p}"
                    fill="#87898e" opacity="0.35" rx="1.5"/>
                `), c > 0) {
					let e = c / l * o;
					_.push(w`
                  <rect x="${i}" y="${u(0) - e}" width="${v}" height="${e}"
                    fill="url(#precip-grad)" opacity="1" rx="1.5"/>
                `);
				}
				let m = [];
				a.amount !== void 0 && m.push(`${a.amount} mm`), a.probability !== void 0 && m.push(`${a.probability}%`), m.length > 0 && ee.push(this._tooltip.target(28 + r * d, 8, d, o, `${new Date(n.datetime).toLocaleString()}: ${m.join(" · ")}`, n.datetime));
			}
			return w`<svg width="100%" height="100%" viewBox="0 0 ${r} ${i}" style="display:block;">
              <defs>
                <linearGradient id="precip-grad" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stop-color="#3498db"/>
                  <stop offset="100%" stop-color="#85c5e5"/>
                </linearGradient>
              </defs>
              ${m}
              ${h}
              ${g}
              ${_}
              ${ee}
            </svg>`;
		})())}
      </div>
    `;
	}
};
j([O({ type: Array }), A("design:type", Array)], pn.prototype, "hourlyForecast", void 0), j([O({ type: Number }), A("design:type", Object)], pn.prototype, "forecastHours", void 0), j([O({ type: Boolean }), A("design:type", Object)], pn.prototype, "show_precipitation", void 0), j([O({ type: Function }), A("design:type", Function)], pn.prototype, "_t", void 0), pn = j([D("precipitation-chart")], pn);
// src/charts/sunshine-chart.ts
var mn = class extends E {
	constructor(...e) {
		super(...e), this.hourlyForecast = [], this.forecastHours = 12, this.show_sunshine = !0;
	}
	static {
		this.styles = o`
    :host {
      display: block;
      width: 100%;
      height: 100%;
      min-height: 0;
    }

    .chart {
      background: var(--card-background-color, #fff);
      border-radius: 12px;
      padding: var(--chart-padding, 15px);
      margin-top: var(--chart-margin-top, 15px);
      margin-bottom: var(--chart-margin-bottom, 0);
      border: var(--chart-inner-border, 1px solid var(--border-color, rgba(220, 20, 60, 0.1)));
      width: 100%;
      box-sizing: border-box;
      height: 100%;
      display: flex;
      flex-direction: column;
    }
    .chart-sunshine {
      background: var(--card-background-color, #fff);
      border-radius: 12px;
      padding: var(--chart-padding, 15px);
      margin-top: var(--chart-margin-top, 15px);
      margin-bottom: var(--chart-margin-bottom, 0);
      border: var(--chart-inner-border, 1px solid var(--border-color, rgba(220, 20, 60, 0.1)));
      width: 100%;
      box-sizing: border-box;
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .chart-bars {
      display: flex;
      justify-content: space-between;
      height: 80px;
      margin-bottom: 10px;
    }

    .chart-bar-sunshine {
      width: 18px;
      background: linear-gradient(to top, #ffe082, #fbc02d);
      border-radius: 2px 2px 0 0;
      min-height: 2px;
    }

    .chart-line {
      display: flex;
      justify-content: space-between;
      height: 60px;
      margin-bottom: 10px;
    }

    .chart-labels {
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: var(--secondary-text-color, #000);
    }

    .section-title {
      font-weight: bold;
      font-size: 16px;
      margin-bottom: 10px;
      color: var(--primary-text-color, #fff);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .section-title ha-icon {
      color: var(--primary-text-color, #fff);
      font-size: 20px;
    }

    .forecast-section {
      margin-top: 20px;
    }

    .section-title {
      font-size: 18px;
      font-weight: bold;
      color: var(--primary-text-color, #fff);
      margin-bottom: 15px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
  `;
	}
	render() {
		return this.show_sunshine === !1 ? C`` : this.hourlyForecast.length > 0 && this.hourlyForecast.slice(0, this.forecastHours).some((e) => {
			let t = e;
			return typeof t.sunshine == "number" && !isNaN(t.sunshine) || typeof t.sunshine_duration == "number" && !isNaN(t.sunshine_duration);
		}) ? C`
            <div class="chart-sunshine" style="position:relative;">
              <div class="section-title">
                <ha-icon icon="mdi:white-balance-sunny"></ha-icon>
                ${this._t("hourly_charts.sunshine_hours", { hours: this.forecastHours })}
                <span
                  style="font-size:12px; font-weight:normal; color:var(--secondary-text-color, #888);"
                  >min</span
                >
              </div>
              <div class="chart-bars" style="position:relative;">
                ${(() => {
			let e = this.weatherEntity?.attributes?.sunrise ? new Date(this.weatherEntity.attributes.sunrise) : this.sun_entity?.attributes?.next_rising ? new Date((this.sun_entity?.attributes).next_rising) : null, t = this.weatherEntity?.attributes?.sunset ? new Date(this.weatherEntity.attributes.sunset) : this.sun_entity?.attributes?.next_setting ? new Date((this.sun_entity?.attributes).next_setting) : null, n = this.hourlyForecast[0]?.datetime ? new Date(this.hourlyForecast[0].datetime) : null, r = -1, i = -1;
			return e && n && (r = Math.round((e.getTime() - n.getTime()) / 36e5)), t && n && (i = Math.round((t.getTime() - n.getTime()) / 36e5)), C`
                    ${r >= 0 && r < this.forecastHours ? C`
                            <div
                              style="position:absolute;left:calc(${r / this.forecastHours * 100}% - 10px);top:0;height:100%;width:20px;pointer-events:none;z-index:2;display:flex;flex-direction:column;align-items:center;"
                            >
                              <ha-icon
                                icon="mdi:weather-sunset-up"
                                style="color:#fbc02d;font-size:18px;"
                              ></ha-icon>
                              <span style="font-size:10px;color:#fbc02d">
                                ${e ? e.toLocaleTimeString([], {
				hour: "2-digit",
				minute: "2-digit"
			}) : ""}</span
                              >
                            </div>
                          ` : ""}
                    ${i >= 0 && i < this.forecastHours ? C`
                            <div
                              style="position:absolute;left:calc(${i / this.forecastHours * 100}% - 10px);top:0;height:100%;width:20px;pointer-events:none;z-index:2;display:flex;flex-direction:column;align-items:center;"
                            >
                              <ha-icon
                                icon="mdi:weather-sunset-down"
                                style="color:#fbc02d;font-size:18px;"
                              ></ha-icon>
                              <span style="font-size:10px;color:#fbc02d;">
                                ${t ? t.toLocaleTimeString([], {
				hour: "2-digit",
				minute: "2-digit"
			}) : ""}</span
                              >
                            </div>
                          ` : ""}
                  `;
		})()}
                ${this.hourlyForecast.slice(0, this.forecastHours).map((e) => {
			let t = e, n = typeof t.sunshine == "number" && !isNaN(t.sunshine) ? t.sunshine : typeof t.sunshine_duration == "number" && !isNaN(t.sunshine_duration) ? t.sunshine_duration : null, r = n === null ? 2 : Math.round(n);
			return C`
                    <div
                      style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:flex-end;"
                    >
                      <span
                        style="font-size:11px; color:#fbc02d; margin-bottom:2px; min-height:16px; font-variant-numeric:tabular-nums;"
                      >
                        ${n === null ? "" : n.toFixed(0)}
                      </span>
                      <div class="chart-bar-sunshine" style="height: ${r}px;"></div>
                    </div>
                  `;
		})}
              </div>
              <div
                style="display:flex; justify-content:space-between; font-size:11px; color:var(--secondary-text-color, #888); margin-top:4px;"
              >
                ${this.hourlyForecast.slice(0, this.forecastHours).map((e) => {
			let t = e.datetime ? new Date(e.datetime) : null;
			return C`<div style="flex:1; text-align:center; overflow:hidden;">
                    ${t && t.getHours() % 3 == 0 && t ? t.getHours() + "h" : ""}
                  </div>`;
		})}
              </div>
            </div>
          ` : C`
            <div class="chart">
              <div class="section-title">
                <ha-icon icon="mdi:white-balance-sunny"></ha-icon>
                ${this._t("hourly_charts.sunshine_hours", { hours: this.forecastHours })}
              </div>
              <div style="text-align:center; color:#888; padding:16px; font-size:14px;">
                ${this._t("hourly_charts.no_sunshine_data")}
              </div>
            </div>
          `;
	}
};
j([O({ type: Array }), A("design:type", Array)], mn.prototype, "hourlyForecast", void 0), j([O({ type: Number }), A("design:type", Object)], mn.prototype, "forecastHours", void 0), j([O({ type: Boolean }), A("design:type", Object)], mn.prototype, "show_sunshine", void 0), j([O({ type: Object }), A("design:type", Object)], mn.prototype, "weatherEntity", void 0), j([O({ type: Object }), A("design:type", Object)], mn.prototype, "sun_entity", void 0), j([O({ type: Function }), A("design:type", Function)], mn.prototype, "_t", void 0), mn = j([D("sunshine-chart")], mn);
// src/charts/wind-chart.ts
var hn = class extends E {
	constructor(...e) {
		super(...e), this.hourlyForecast = [], this.forecastHours = 12, this.show_wind = !0, this._chartSize = new on(this, () => this.renderRoot.querySelector(".chart-svg-area")), this._tooltip = new cn(this);
	}
	static {
		this.styles = [ln, o`
      :host {
        --chart-svg-min-height: 122px;
      }
    `];
	}
	render() {
		if (this.show_wind === !1) return C``;
		let e = this.hourlyForecast.slice(0, this.forecastHours), t = e.some((e) => typeof e.wind_speed == "number" && !isNaN(e.wind_speed));
		return e.length === 0 || !t ? C`` : C`
      <div class="chart">
        <div class="section-title">
          <ha-icon icon="mdi:weather-windy"></ha-icon>
          ${this._t("hourly_charts.wind_hours", { hours: this.forecastHours })}
          <span style="font-size:12px; font-weight:normal; color:var(--secondary-text-color, #888);"
            >km/h</span
          >
        </div>
        ${this._tooltip.render((() => {
			let t = e.length;
			if (t < 2) return C``;
			let n = this._chartSize.width > 0 ? this._chartSize.width : 600, r = this._chartSize.height > 0 ? this._chartSize.height : 122, i = n - 28 - 6, a = r - 8 - 40, o = e.map((e) => typeof e.wind_speed == "number" && !isNaN(e.wind_speed) ? e.wind_speed : null), s = o.filter((e) => e !== null), c = Math.max(10, Math.ceil(Math.max(...s) / 5) * 5), l = c, u = (e) => 8 + a - e / l * a, d = i / (t - 1), f = (e) => 28 + e * d, p = [];
			for (let e = 0; e <= c; e += 5) {
				let t = u(e), r = e % 10 == 0;
				p.push(w`
                <line x1="${28}" y1="${t}" x2="${n - 6}" y2="${t}"
                  stroke="#888" stroke-width="${r ? 1 : .6}"
                  stroke-dasharray="${r ? "4,3" : "2,3"}" opacity="0.6"/>
                <text x="${25}" y="${t}" text-anchor="end" dominant-baseline="middle"
                  font-size="8" fill="#888" opacity="0.8">${e}</text>
              `);
			}
			let m = [];
			for (let n = 0; n < t; n++) {
				let i = f(n), o = e[n]?.datetime ? new Date(e[n].datetime) : null;
				(o ? o.getHours() % 3 == 0 : t <= 8) && m.push(w`
                  <line x1="${i}" y1="${8}" x2="${i}" y2="${8 + a}"
                    stroke="#888" stroke-width="0.4" stroke-dasharray="2,3" opacity="0.3"/>
                  <text x="${i}" y="${r - 22 - 2}" text-anchor="middle"
                    font-size="8" fill="#888" opacity="0.7">
                    ${o ? o.getHours() + "h" : ""}
                  </text>
                `);
			}
			let h = o.map((e, t) => e === null ? "" : `${f(t)},${u(e)}`).filter(Boolean).join(" "), g = o.map((n, r) => n === null ? null : this._tooltip.target(Math.max(28, f(r) - d / 2), 8, r === 0 || r === t - 1 ? d / 2 : d, a, `${new Date(e[r].datetime).toLocaleString()}: ${n} km/h${typeof e[r].wind_bearing == "number" ? ` · ${e[r].wind_bearing}°` : ""}`, e[r].datetime)), _ = r - 11 + 2;
			return w`<svg width="100%" height="100%" viewBox="0 0 ${n} ${r}" style="display:block;">
              ${p}
              ${m}
              <polyline points="${h}" fill="none" stroke="#44739e" stroke-width="2.5"
                stroke-linecap="round" stroke-linejoin="round"/>
              ${g}
              ${e.map((e, t) => {
				let n = typeof e.wind_bearing == "number" && !isNaN(e.wind_bearing) ? e.wind_bearing : null;
				if (n === null) return null;
				let r = f(t), i = _;
				return w`
                <circle cx="${r}" cy="${i}" r="${7}" fill="none" stroke="#44739e" stroke-width="0.8" opacity="0.5"/>
                <g transform="translate(${r} ${i}) rotate(${n})" fill="#44739e">
                  <path d="M 0 -6 L 3.5 0 L -3.5 0 Z"/>
                  <line x1="0" y1="-1" x2="0" y2="4"
                    stroke="#44739e" stroke-width="1.5" stroke-linecap="round"/>
                </g>
              `;
			})}
            </svg>`;
		})())}
      </div>
    `;
	}
};
j([O({ type: Array }), A("design:type", Array)], hn.prototype, "hourlyForecast", void 0), j([O({ type: Number }), A("design:type", Object)], hn.prototype, "forecastHours", void 0), j([O({ type: Boolean }), A("design:type", Object)], hn.prototype, "show_wind", void 0), j([O({ type: Function }), A("design:type", Function)], hn.prototype, "_t", void 0), hn = j([D("wind-chart")], hn);
// src/charts/forecast-date.ts
function gn(e) {
	let t = new Date(e);
	if (!Number.isNaN(t.getTime())) return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
}
function _n(e, t) {
	let n = new Set(t);
	return e.filter((e) => {
		let t = gn(e.datetime);
		return t !== void 0 && n.has(t);
	});
}
var er = {
	config: {
		entity_suggestions: "Passende Sensoren",
		entity_selector_loading: "Entity-Auswahl wird geladen…",
		entity_selector_error: "Die Home-Assistant-Entity-Auswahl konnte nicht geladen werden. Stattdessen steht die einfache Auswahl zur Verfügung.",
		entity_selector_retry: "Erneut versuchen",
		entity_selection_error: "Die Entity-Auswahl konnte nicht übernommen werden. Bitte versuche es erneut.",
		entity: "Wetter Entity *",
		location: "Standort",
		show_location: "Standort anzeigen",
		sun_entity: "Sonnen Entity für Sonnenaufgang und Sonnenuntergang",
		wind_entity: "Windgeschwindigkeit",
		wind_direction_entity: "Windrichtung",
		sunshine_entity: "Sonnenscheindauer",
		precipitation_entity: "Niederschlagsprognose",
		show_forecast: "Wettervorhersage anzeigen",
		temperature_order: "Reihenfolge der Tages-Min-/Max-Temperaturen",
		temperature_order_high_low: "Links Hoch, rechts Tief",
		temperature_order_low_high: "Links Tief, rechts Hoch",
		show_temperature: "Temperaturdiagramm anzeigen",
		show_precipitation: "Niederschlagsdiagramm anzeigen",
		show_sunshine: "Sonnenscheindauerdiagramm anzeigen",
		show_wind: "Winddiagramm anzeigen",
		enable_animate_weather_icons: "Animierte Wetter-Icons aktivieren",
		forecast_hours: "Prognose Stunden (Standard: 6)",
		compact_mode: "Kompakter Modus",
		group_general: "Allgemeineinstellungen",
		group_current: "Aktuelles Wetter",
		group_forecast: "Wettervorhersage",
		group_charts: "Diagramme",
		group_sensors: "Sensoren",
		group_display: "Anzeigeeinstellungen",
		group_chart_order: "Reihenfolge der Diagramme",
		chart_order: "Reihenfolge der Diagramme (z.B. temperature,precipitation,sunshine,wind)",
		chart_temperature: "Temperatur",
		chart_precipitation: "Niederschlag",
		chart_sunshine: "Sonnenschein",
		chart_wind: "Wind",
		chart_forecast: "Prognose-Diagramm",
		move_up: "Nach oben",
		move_down: "Nach unten",
		descr: {
			entity: "Die Wetter-Entity ist erforderlich und sollte von der Integration SwissWeather sein. Wenn eine andere Wetter Entity genutzt wird kann es passieren, das nicht alle Daten korrekt angezeigt werden.",
			location: "Zeigt diesen Namen als Standort an.",
			show_location: "Zeige den Standortnamen über dem aktuellen Wetter an",
			sun_entity: "Die Sonnen-Entity ist erforderlich, um Sonnenaufgangs- und Sonnenuntergangszeiten anzuzeigen.",
			wind_entity: "Die Wind-Entity wird benötigt, um die Windgeschwindigkeit anzuzeigen.",
			wind_direction_entity: "Die Windrichtungs-Entity wird benötigt, um die Windrichtung anzuzeigen.",
			sunshine_entity: "Die Sonnenscheindauer-Entity wird benötigt, um die Sonnenscheindauer anzuzeigen.",
			precipitation_entity: "Die Niederschlags-Entity wird benötigt, um die Niederschlagsprognose anzuzeigen.",
			show_forecast: "Blende den Wettervorhersage-Bereich ein oder aus. Die Vorhersage zeigt bis zu 7 Tage an, je nach dem was der Wetterdienst liefert.",
			temperature_order: "Legt fest, ob die Tageshöchst- oder -tiefsttemperatur links steht. Gilt für alle drei SwissWeather-Karten.",
			show_temperature: "Zeige das Temperaturdiagramm an, mit den Vorhersage anhand der eingestellten Stunden",
			show_precipitation: "Zeige das Niederschlags an, mit den Vorhersage anhand der eingestellten Stunden",
			show_sunshine: "Zeige das Sonnenscheindauerdiagramm an, mit den Vorhersage anhand der eingestellten Stunden",
			show_wind: "Zeige das Winddiagramm an mit den Vorhersage anhand der eingestellten Stunden",
			enable_animate_weather_icons: "Zeige animierte Icons an. Wenn ausgeschaltet, werden statische Icons angezeigt.",
			compact_mode: "Im kompakten Modus werden weniger Details angezeigt für die Tagesvorhersage und den aktuellen Daten (z.B. Windrichtung)",
			forecast_hours: "Anzahl der Stunden für die Anzeige der stündlichen Vorhersage (Standard: 6, maximal 18)"
		}
	},
	warning: {
		config: {
			show_warnings: "Wetterwarnungen anzeigen",
			warning_entity: "Wetterwarnungen (Legacy, veraltet)",
			primary_warning_entity: "Primäre Wetterwarnung",
			secondary_warning_entity: "Sekundäre Wetterwarnung",
			tertiary_warning_entity: "Tertiäre Wetterwarnung",
			descr: {
				show_warnings: "Zeige Wetterwarnungen an, wenn die Wetterwarnung Entity gesetzt ist und aktuelle Warnungen existieren.",
				warning_entity: "Veraltet, aber weiterhin unterstützt: Warnsensor von izacus/hass-swissweather. Für neue Konfigurationen werden gerankte Sensoren von MeteoSwiss Forecast & Warnings empfohlen. Erst umstellen, wenn Ersatzsensoren verfügbar sind. Wird bei konfigurierten gerankten Warnsensoren ignoriert.",
				primary_warning_entity: "Primäre Wetterwarnung (*_primary_weather_warning) von MeteoSwiss Forecast & Warnings. Wenn gesetzt, wird das neue Ranked-Model aktiviert.",
				secondary_warning_entity: "Sekundäre Wetterwarnung (*_secondary_weather_warning) von MeteoSwiss Forecast & Warnings.",
				tertiary_warning_entity: "Tertiäre Wetterwarnung (*_tertiary_weather_warning) von MeteoSwiss Forecast & Warnings."
			}
		},
		weather_warning: "Wetterwarnung aktiv",
		weather_warnings: "{{count}} Wetterwarnungen aktiv",
		warnings: "Wetterwarnungen",
		warnings_none: "Keine aktiven Wetterwarnungen",
		warnings_additional: "+{{count}} weitere",
		valid_from: "Gültig ab",
		valid_to: "Gültig bis"
	},
	hourly_charts: {
		precipitation: "Niederschlag",
		precipitation_probability: "Niederschlagswahrscheinlichkeit",
		config: {
			entity: "Wetter Entity *",
			forecast_hours: "Prognose Stunden (Standard: 6)",
			sun_entity: "Sonnen Entity für Sonnenaufgang und Sonnenuntergang",
			sunshine_entity: "Sonnenscheindauer",
			descr: {
				entity: "Die Wetter-Entity ist erforderlich und sollte von der Integration SwissWeather sein.",
				forecast_hours: "Anzahl der Stunden für die Anzeige der stündlichen Vorhersage (Standard: 6, maximal 18)",
				sun_entity: "Die Sonnen-Entity wird für Sonnenaufgangs-/Untergangsmarkierungen im Diagramm benötigt.",
				sunshine_entity: "Die Sonnenscheindauer-Entity wird benötigt, um die Sonnenscheindauer anzuzeigen."
			}
		},
		forecast_hours: "Prognose (nächste {{hours}}h)",
		temperature_chart: "Temperatur (nächste 6h)",
		temperature_hours: "Temperatur (nächste {{hours}}h)",
		temperature_none: "Keine Temperaturdaten vorhanden",
		precipitation_hours: "Niederschlag (nächste {{hours}}h)",
		precipitation_none: "Keine Niederschlagsdaten vorhanden",
		no_precipitation_data: "Keine Niederschlagsdaten vorhanden",
		sunshine_chart: "Sonnenschein (nächste 6h)",
		sunshine_hours: "Sonnenschein (nächste {{hours}}h)",
		sunshine_none: "Keine Sonnenscheindaten vorhanden",
		no_sunshine_data: "Keine Sonnenscheindaten vorhanden",
		wind_hours: "Wind (nächste {{hours}}h)",
		wind_compass: "Richtung",
		loading: "Lädt...",
		loading_forecast: "Vorhersagedaten werden geladen...",
		check_devtools: "Prüfen Sie die Developer Tools → Services → weather.get_forecasts",
		try_other_entity: "Versuchen Sie eine andere Wetter-Entity",
		no_forecast_data: "Keine Vorhersagedaten verfügbar",
		no_forecast_data_hint: "Prüfen Sie die Developer Tools → Services → weather.get_forecasts",
		forecast_request_failed: "Vorhersage konnte nicht geladen werden. Details stehen in der Browser-Konsole.",
		retry_forecast: "Erneut versuchen",
		forecast_none: "Keine Forecast-Daten verfügbar",
		forecast_none_hint: "Prüfen Sie die Developer Tools → Services → weather.get_forecasts",
		forecast_loading: "Lädt...",
		forecast_days: "{{count}}-Tage-Prognose",
		forecast_days_7: "7-Tage-Prognose",
		"7d_forecast": "7-Tage-Prognose",
		xd_forecast: "Tages Prognose",
		days_available: "Verfügbare Tage",
		now: "Jetzt",
		hour: "{{h}}h"
	},
	bg_card: {
		config: {
			entity: "Wetter Entity *",
			sun_entity: "Sonnen Entity für Sonnenaufgang und Sonnenuntergang",
			forecast_mode: "Vorhersage-Modus",
			photo_mode: "Fotorealistischer Hintergrund (PoC)",
			show_day_temps: "Tages-Min/Max anzeigen",
			show_sun_times: "Sonnenauf-/-untergang anzeigen",
			temperature_font_size: "Temperatur Schriftgröße (px)",
			group_general: "Allgemeineinstellungen",
			group_display: "Anzeigeeinstellungen",
			descr: {
				entity: "Die Wetter-Entity ist erforderlich und sollte von der Integration SwissWeather sein.",
				sun_entity: "Die Sonnen-Entity ist erforderlich, um Sonnenaufgangs- und Sonnenuntergangszeiten anzuzeigen.",
				forecast_mode: "Wähle, ob in der BG-Card die Tages- oder Stunden-Vorhersage (oder keine) angezeigt wird.",
				show_day_temps: "Blende die Tages-Min/Max-Anzeige ein oder aus.",
				show_sun_times: "Blende die Anzeige von Sonnenaufgang/-untergang ein oder aus.",
				photo_mode: "Experimenteller fotorealistischer Hintergrund mit atmosphärischen Overlays (PoC).",
				temperature_font_size: "Schriftgröße der Temperaturanzeige in Pixel. Standard: 36"
			}
		},
		forecast_mode: {
			daily: "Täglich",
			hourly: "Stündlich",
			none: "Keine"
		},
		sunrise: "Sonnenaufgang",
		sunset: "Sonnenuntergang"
	},
	forecast_diagram: { config: {
		entity: "Wetter Entity *",
		sun_entity: "Sonnen Entity für Sonnenaufgang und Sonnenuntergang",
		group_general: "Allgemeineinstellungen",
		group_sensors: "Sensoren",
		descr: {
			entity: "Die Wetter-Entity ist erforderlich und sollte von der Integration SwissWeather sein.",
			sun_entity: "Die Sonnen-Entity ist erforderlich, um Sonnenaufgangs- und Sonnenuntergangszeiten anzuzeigen."
		}
	} },
	location: "Schweiz",
	wind: "Wind",
	direction: "Richtung",
	humidity: "Luftfeuchtigkeit",
	pressure: "Luftdruck",
	sunshine: "Sonnenschein",
	visibility: "Sicht",
	current_weather: "Aktuelles Wetter",
	unknown: "Unbekannt",
	collapse: "Einklappen",
	expand: "Ausklappen",
	"clear-night": "Klarer Himmel in der Nacht",
	cloudy: "Bewölkt",
	exceptional: "Aussergewöhnliches Wetter",
	fog: "Nebel",
	hail: "Hagel",
	lightning: "Gewitter",
	"lightning-rainy": "Gewitter, regnerisch",
	partlycloudy: "Teilweise bewölkt",
	pouring: "Strömender Regen",
	rainy: "Regnerisch",
	snowy: "Schneefall",
	"snowy-rainy": "Schnee mit Regen",
	sunny: "Sonnig",
	windy: "Windig",
	"windy-variant": "Windige Variante",
	"windy-variant-cloudy": "Windig mit Wolken",
	"windy-variant-partlycloudy": "Windig mit teilweiser Bewölkung",
	"windy-variant-rainy": "Windig mit Regen",
	"windy-variant-snowy": "Windig mit Schnee",
	"windy-variant-snowy-rainy": "Windig mit Schnee und Regen",
	"windy-variant-sunny": "Windig mit Sonne",
	"windy-variant-clear-night": "Windig mit klarem Himmel in der Nacht",
	"windy-variant-fog": "Windig mit Nebel",
	"windy-variant-hail": "Windig mit Hagel",
	"windy-variant-lightning": "Windig mit Blitz",
	"windy-variant-lightning-rainy": "Windig mit Blitz und Regen",
	"windy-variant-pouring": "Windig mit starkem Regen",
	"windy-variant-exceptional": "Windig mit aussergewöhnlichem Wetter",
	uv: {
		title: "UV-Index",
		current: "Aktueller UV-Index",
		daily_max: "Tagesmaximum",
		scale: "UV-Intensitätsskala",
		about: "Über den UV-Index (MeteoSchweiz)",
		updated: "Sensor aktualisiert: {{time}}",
		not_configured: "Kein UV-Sensor konfiguriert. Wähle einen numerischen UV-Index-Sensor.",
		status: {
			missing: "UV-Sensor nicht gefunden. Prüfe die ausgewählte Entität.",
			unavailable: "UV-Sensor ist nicht verfügbar oder unbekannt.",
			invalid: "Ungültiger UV-Wert. Ein nicht negativer numerischer Index ist erforderlich."
		},
		levels: {
			low: "Niedrig",
			moderate: "Mässig",
			high: "Hoch",
			very_high: "Sehr hoch",
			extreme: "Extrem"
		},
		config: {
			entity: "UV-Index-Sensor",
			max_entity: "UV-Tagesmaximum-Sensor (optional)",
			reading_type: "Hauptwert",
			show_uv: "UV-Index anzeigen",
			entity_hint: "Numerischer UV-Index-Sensor, zum Beispiel von OpenUV. SwissWeather liefert derzeit keine UV-Daten.",
			max_entity_hint: "Optionaler Sensor für das Tagesmaximum, getrennt vom aktuellen UV-Index.",
			reading_type_hint: "Wähle, ob der Hauptsensor den aktuellen UV-Index oder das Tagesmaximum meldet.",
			show_uv_hint: "UV-Bereich in der Full Card anzeigen. Standardmässig deaktiviert."
		}
	},
	pollen: {
		title: "Pollenbelastung",
		no_data: "Keine Pollen-Typen aktiviert",
		not_configured: "Keine Pollen-Sensoren konfiguriert. Bitte Karte einrichten und Stufen-Sensoren aus hass-swissweather zuweisen.",
		config: {
			level_sensor: "Stufen-Sensor",
			level_sensor_hint: "Pollen-Stufen-Sensor (SwissPollenLevelSensor aus izacus/hass-swissweather). Mögliche Werte: NONE / LOW / MEDIUM / STRONG / VERY_STRONG",
			raw_sensor: "Rohwert-Sensor (optional)",
			raw_sensor_hint: "Optionaler Rohwert-Sensor in Partikel/m³"
		},
		types: {
			birch: "Birke",
			grasses: "Gräser",
			alder: "Erle",
			hazel: "Hasel",
			beech: "Buche",
			ash: "Esche",
			oak: "Eiche"
		},
		levels: {
			none: "Keine",
			low: "Gering",
			medium: "Mittel",
			strong: "Stark",
			very_strong: "Sehr stark"
		}
	}
}, tr = {
	config: {
		entity_suggestions: "Suggested sensors",
		entity_selector_loading: "Loading entity selector…",
		entity_selector_error: "The Home Assistant entity selector could not be loaded. The basic selector is available instead.",
		entity_selector_retry: "Retry",
		entity_selection_error: "The entity selection could not be applied. Please try again.",
		entity: "Weather Entity *",
		location: "Location",
		show_location: "Show Location",
		sun_entity: "Sun Entity to display sunrise and sunset times",
		wind_entity: "Wind Speed",
		wind_direction_entity: "Wind Direction",
		sunshine_entity: "Sunshine Duration",
		precipitation_entity: "Precipitation Forecast",
		show_forecast: "Show Weather Forecast",
		temperature_order: "Daily Min/Max temperature order",
		temperature_order_high_low: "High left, Low right",
		temperature_order_low_high: "Low left, High right",
		show_temperature: "Show Temperature Chart",
		show_precipitation: "Show Precipitation Chart",
		show_sunshine: "Show Sunshine Duration Chart",
		show_wind: "Show Wind Chart",
		enable_animate_weather_icons: "Enable Animated Weather Icons",
		forecast_hours: "Forecast Hours (default: 6)",
		compact_mode: "Compact Mode",
		group_general: "General Settings",
		group_current: "Current Weather",
		group_forecast: "Weather Forecast",
		group_charts: "Charts",
		group_sensors: "Sensors",
		group_display: "Display Settings",
		group_chart_order: "Chart Order",
		chart_order: "Chart order (e.g. temperature,precipitation,sunshine,wind)",
		chart_temperature: "Temperature",
		chart_precipitation: "Precipitation",
		chart_sunshine: "Sunshine",
		chart_wind: "Wind",
		chart_forecast: "Forecast Chart",
		move_up: "Move up",
		move_down: "Move down",
		descr: {
			entity: "The weather entity is required and should be from the SwissWeather integration. If another weather entity is used, not all data may be displayed correctly.",
			location: "Displays this name as location.",
			show_location: "Show the location name above the current weather",
			sun_entity: "The sun entity is required to display sunrise and sunset times.",
			wind_entity: "The wind entity is required to display wind speed.",
			wind_direction_entity: "The wind direction entity is required to display wind direction.",
			sunshine_entity: "The sunshine entity is required to display sunshine duration.",
			precipitation_entity: "The precipitation entity is required to display the precipitation forecast.",
			show_forecast: "Toggle the weather forecast section on or off. The forecast shows up to 7 days depending on what the weather service provides.",
			temperature_order: "Choose whether the daily high or low temperature appears on the left. Applies to all three SwissWeather cards.",
			show_temperature: "Show the temperature chart with the forecast based on the set hours",
			show_precipitation: "Show the precipitation chart with the forecast based on the set hours",
			show_sunshine: "Show the sunshine duration chart with the forecast based on the set hours",
			show_wind: "Show the wind chart with the forecast based on the set hours",
			enable_animate_weather_icons: "Show animated icons. If disabled, static icons are displayed.",
			compact_mode: "In compact mode, fewer details are displayed for the daily forecast and current data (e.g. wind direction)",
			forecast_hours: "Number of hours to show in the hourly forecast (default: 6, maximum 18)"
		}
	},
	warning: {
		config: {
			show_warnings: "Show Weather Warnings",
			warning_entity: "Weather Warnings (Legacy, deprecated)",
			primary_warning_entity: "Primary Weather Warning",
			secondary_warning_entity: "Secondary Weather Warning",
			tertiary_warning_entity: "Tertiary Weather Warning",
			descr: {
				show_warnings: "Show weather warnings if the weather warning entity is set and the actual warning exists.",
				warning_entity: "Deprecated, but still supported: warning sensor from izacus/hass-swissweather. Prefer ranked sensors from MeteoSwiss Forecast & Warnings for new setups. Switch only after replacement sensors are available. Ignored when ranked warning sensors are configured.",
				primary_warning_entity: "Primary weather warning entity (*_primary_weather_warning) from MeteoSwiss Forecast & Warnings. When set, the new ranked model is activated.",
				secondary_warning_entity: "Secondary weather warning entity (*_secondary_weather_warning) from MeteoSwiss Forecast & Warnings.",
				tertiary_warning_entity: "Tertiary weather warning entity (*_tertiary_weather_warning) from MeteoSwiss Forecast & Warnings."
			}
		},
		weather_warning: "Weather warning active",
		weather_warnings: "{{count}} weather warnings active",
		warnings: "Weather warnings",
		warnings_none: "No active weather warnings",
		warnings_additional: "+{{count}} more",
		valid_from: "Valid from",
		valid_to: "Valid to"
	},
	hourly_charts: {
		precipitation: "precipitation",
		precipitation_probability: "precipitation probability",
		config: {
			entity: "Weather Entity *",
			forecast_hours: "Forecast Hours (default: 6)",
			sun_entity: "Sun Entity to display sunrise and sunset times",
			sunshine_entity: "Sunshine Duration",
			descr: {
				entity: "The weather entity is required and should be from the SwissWeather integration.",
				forecast_hours: "Number of hours to show in the hourly forecast (default: 6, maximum 18)",
				sun_entity: "The sun entity is required for sunrise/sunset markers in the chart.",
				sunshine_entity: "The sunshine entity is required to display sunshine duration."
			}
		},
		forecast_hours: "Forecast (next {{hours}}h)",
		temperature_chart: "Temperature (next 6h)",
		temperature_hours: "Temperature (next {{hours}}h)",
		temperature_none: "No temperature data available",
		precipitation_hours: "Precipitation (next {{hours}}h)",
		precipitation_none: "No precipitation data available",
		no_precipitation_data: "No precipitation data available",
		sunshine_chart: "Sunshine (next 6h)",
		sunshine_hours: "Sunshine (next {{hours}}h)",
		sunshine_none: "No sunshine data available",
		no_sunshine_data: "No sunshine data available",
		wind_hours: "Wind (next {{hours}}h)",
		wind_compass: "Direction",
		loading: "Loading...",
		loading_forecast: "Loading forecast data...",
		check_devtools: "Check Developer Tools → Services → weather.get_forecasts",
		try_other_entity: "Try a different weather entity",
		no_forecast_data: "No forecast data available",
		no_forecast_data_hint: "Check Developer Tools → Services → weather.get_forecasts",
		forecast_request_failed: "Could not load forecast. See the browser console for details.",
		retry_forecast: "Retry",
		forecast_none: "No forecast data available",
		forecast_none_hint: "Check Developer Tools → Services → weather.get_forecasts",
		forecast_loading: "Loading...",
		forecast_days: "{{count}}-day forecast",
		forecast_days_7: "7-day forecast",
		"7d_forecast": "7-day forecast",
		xd_forecast: "Daily forecast",
		days_available: "Available Days",
		now: "Now",
		hour: "{{h}}h"
	},
	bg_card: {
		config: {
			entity: "Weather Entity *",
			sun_entity: "Sun Entity to display sunrise and sunset times",
			forecast_mode: "Forecast Mode",
			photo_mode: "Photorealistic Background (PoC)",
			show_day_temps: "Show Day Min/Max",
			show_sun_times: "Show Sunrise/Sunset",
			temperature_font_size: "Temperature font size (px)",
			group_general: "General Settings",
			group_display: "Display Settings",
			descr: {
				entity: "The weather entity is required and should be from the SwissWeather integration.",
				sun_entity: "The sun entity is required to display sunrise and sunset times.",
				forecast_mode: "Choose whether the BG card shows the daily or hourly forecast (or none).",
				show_day_temps: "Toggle the per-day min/max display on or off.",
				show_sun_times: "Toggle the sunrise/sunset display on or off.",
				photo_mode: "Experimental photorealistic background with atmospheric overlays (PoC).",
				temperature_font_size: "Font size for the temperature label in pixels. Default: 36"
			}
		},
		forecast_mode: {
			daily: "Daily",
			hourly: "Hourly",
			none: "None"
		},
		sunrise: "Sunrise",
		sunset: "Sunset"
	},
	forecast_diagram: { config: {
		entity: "Weather Entity *",
		sun_entity: "Sun Entity to display sunrise and sunset times",
		group_general: "General Settings",
		group_sensors: "Sensors",
		descr: {
			entity: "The weather entity is required and should be from the SwissWeather integration.",
			sun_entity: "The sun entity is required to display sunrise and sunset times."
		}
	} },
	location: "Switzerland",
	wind: "Wind",
	direction: "Direction",
	humidity: "Humidity",
	pressure: "Pressure",
	sunshine: "Sunshine",
	visibility: "Visibility",
	current_weather: "Current Weather",
	unknown: "Unknown",
	collapse: "Collapse",
	expand: "Expand",
	"clear-night": "Clear night sky",
	cloudy: "Cloudy",
	exceptional: "Exceptional weather",
	fog: "Foggy",
	hail: "Hail",
	lightning: "Lightning",
	"lightning-rainy": "Lightning with rain",
	partlycloudy: "Partly cloudy",
	pouring: "Pouring rain",
	rainy: "Rainy",
	snowy: "Snowy",
	"snowy-rainy": "Snowy with rain",
	sunny: "Sunny",
	windy: "Windy",
	"windy-variant": "Windy variant",
	"windy-variant-cloudy": "Windy with clouds",
	"windy-variant-partlycloudy": "Windy with partial clouds",
	"windy-variant-rainy": "Windy with rain",
	"windy-variant-snowy": "Windy with snow",
	"windy-variant-snowy-rainy": "Windy with snowy rain",
	"windy-variant-sunny": "Windy with sun",
	"windy-variant-clear-night": "Windy with clear night",
	"windy-variant-fog": "Windy with fog",
	"windy-variant-hail": "Windy with hail",
	"windy-variant-lightning": "Windy with lightning",
	"windy-variant-lightning-rainy": "Windy with lightning and rain",
	"windy-variant-pouring": "Windy with pouring rain",
	"windy-variant-exceptional": "Windy with exceptional weather",
	uv: {
		title: "UV Index",
		current: "Current UV index",
		daily_max: "Daily maximum",
		scale: "UV intensity scale",
		about: "About the UV index (MeteoSwiss)",
		updated: "Sensor updated: {{time}}",
		not_configured: "No UV sensor configured. Select a numeric UV index sensor.",
		status: {
			missing: "UV sensor not found. Check the selected entity.",
			unavailable: "UV sensor is unavailable or unknown.",
			invalid: "Invalid UV value. A non-negative numeric index is required."
		},
		levels: {
			low: "Low",
			moderate: "Moderate",
			high: "High",
			very_high: "Very high",
			extreme: "Extreme"
		},
		config: {
			entity: "UV index sensor",
			max_entity: "Daily maximum UV sensor (optional)",
			reading_type: "Primary reading",
			show_uv: "Show UV Index",
			entity_hint: "Numeric UV index sensor, for example from OpenUV. SwissWeather does not currently supply UV data.",
			max_entity_hint: "Optional daily maximum sensor. It is separate from the current UV index.",
			reading_type_hint: "Choose whether the primary sensor reports the current UV index or the daily maximum.",
			show_uv_hint: "Show the UV section in the Full Card. Disabled by default."
		}
	},
	pollen: {
		title: "Pollen levels",
		no_data: "No pollen types enabled",
		not_configured: "No pollen sensors configured. Please edit the card and assign level sensors from hass-swissweather.",
		config: {
			level_sensor: "Level sensor",
			level_sensor_hint: "Pollen level sensor (SwissPollenLevelSensor from izacus/hass-swissweather). Values: NONE / LOW / MEDIUM / STRONG / VERY_STRONG",
			raw_sensor: "Raw value sensor (optional)",
			raw_sensor_hint: "Optional raw value sensor in particles/m³"
		},
		types: {
			birch: "Birch",
			grasses: "Grasses",
			alder: "Alder",
			hazel: "Hazel",
			beech: "Beech",
			ash: "Ash",
			oak: "Oak"
		},
		levels: {
			none: "None",
			low: "Low",
			medium: "Medium",
			strong: "Strong",
			very_strong: "Very strong"
		}
	}
}, nr = {
	de: er,
	en: tr,
	fr: {
		config: {
			entity_suggestions: "Capteurs suggérés",
			entity_selector_loading: "Chargement du sélecteur d'entités…",
			entity_selector_error: "Impossible de charger le sélecteur d'entités Home Assistant. Le sélecteur simple reste disponible.",
			entity_selector_retry: "Réessayer",
			entity_selection_error: "Impossible d'appliquer la sélection d'entité. Veuillez réessayer.",
			entity: "Entité météo *",
			location: "Localisation",
			show_location: "Afficher la localisation",
			sun_entity: "Entité soleil pour lever/coucher du soleil",
			wind_entity: "Vitesse du vent",
			wind_direction_entity: "Direction du vent",
			sunshine_entity: "Durée d'ensoleillement",
			precipitation_entity: "Prévisions de précipitations",
			show_forecast: "Afficher les prévisions météo",
			temperature_order: "Ordre des températures min/max journalières",
			temperature_order_high_low: "Maximum à gauche, minimum à droite",
			temperature_order_low_high: "Minimum à gauche, maximum à droite",
			show_temperature: "Afficher le graphique de température",
			show_precipitation: "Afficher le graphique de précipitations",
			show_sunshine: "Afficher le graphique d'ensoleillement",
			show_wind: "Afficher le graphique de vent",
			enable_animate_weather_icons: "Activer les icônes météo animées",
			forecast_hours: "Heures de prévision (défaut : 6)",
			compact_mode: "Mode compact",
			group_general: "Paramètres généraux",
			group_current: "Météo actuelle",
			group_forecast: "Prévisions météo",
			group_charts: "Graphiques",
			group_sensors: "Capteurs",
			group_display: "Paramètres d'affichage",
			group_chart_order: "Ordre des graphiques",
			chart_order: "Ordre des graphiques (ex. temperature,precipitation,sunshine,wind)",
			chart_temperature: "Température",
			chart_precipitation: "Précipitations",
			chart_sunshine: "Ensoleillement",
			chart_wind: "Vent",
			chart_forecast: "Graphique de prévisions",
			move_up: "Monter",
			move_down: "Descendre",
			descr: {
				entity: "L'entité météo est requise et doit provenir de l'intégration SwissWeather. Si une autre entité est utilisée, certaines données pourraient ne pas s'afficher correctement.",
				location: "Affiche ce nom comme localisation.",
				show_location: "Afficher le nom de la localisation au-dessus de la météo actuelle",
				sun_entity: "L'entité soleil est requise pour afficher les heures de lever et coucher du soleil.",
				wind_entity: "L'entité vent est requise pour afficher la vitesse du vent.",
				wind_direction_entity: "L'entité direction du vent est requise pour afficher la direction du vent.",
				sunshine_entity: "L'entité ensoleillement est requise pour afficher la durée d'ensoleillement.",
				precipitation_entity: "L'entité précipitations est requise pour afficher les prévisions de précipitations.",
				show_forecast: "Activer/désactiver la section des prévisions météo. Les prévisions affichent jusqu'à 7 jours selon le service météo.",
				temperature_order: "Choisissez si la température maximale ou minimale du jour apparaît à gauche. S'applique aux trois cartes SwissWeather.",
				show_temperature: "Afficher le graphique de température avec les prévisions selon les heures configurées",
				show_precipitation: "Afficher le graphique de précipitations avec les prévisions selon les heures configurées",
				show_sunshine: "Afficher le graphique d'ensoleillement avec les prévisions selon les heures configurées",
				show_wind: "Afficher le graphique de vent avec les prévisions selon les heures configurées",
				enable_animate_weather_icons: "Afficher des icônes animées. Si désactivé, des icônes statiques sont affichées.",
				compact_mode: "En mode compact, moins de détails sont affichés pour les prévisions journalières et les données actuelles (ex. direction du vent)",
				forecast_hours: "Nombre d'heures pour les prévisions horaires (défaut : 6, maximum 18)"
			}
		},
		warning: {
			config: {
				show_warnings: "Afficher les alertes météo",
				warning_entity: "Alertes météo (ancien modèle, obsolète)",
				primary_warning_entity: "Alerte météo principale",
				secondary_warning_entity: "Alerte météo secondaire",
				tertiary_warning_entity: "Alerte météo tertiaire",
				descr: {
					show_warnings: "Afficher les alertes météo si l'entité d'alerte est configurée et qu'une alerte est active.",
					warning_entity: "Obsolète, mais toujours pris en charge : capteur d'alerte de izacus/hass-swissweather. Pour les nouvelles configurations, privilégiez les capteurs classés de MeteoSwiss Forecast & Warnings. Ne changez que lorsque les capteurs de remplacement sont disponibles. Ignoré si les capteurs classés sont configurés.",
					primary_warning_entity: "Alerte météo principale (*_primary_weather_warning) de MeteoSwiss Forecast & Warnings. Si configurée, le nouveau modèle classé est activé.",
					secondary_warning_entity: "Alerte météo secondaire (*_secondary_weather_warning) de MeteoSwiss Forecast & Warnings.",
					tertiary_warning_entity: "Alerte météo tertiaire (*_tertiary_weather_warning) de MeteoSwiss Forecast & Warnings."
				}
			},
			weather_warning: "Alerte météo active",
			weather_warnings: "{{count}} alertes météo actives",
			warnings: "Alertes météo",
			warnings_none: "Aucune alerte météo active",
			warnings_additional: "+{{count}} de plus",
			valid_from: "Valable dès",
			valid_to: "Valable jusqu'à"
		},
		hourly_charts: {
			precipitation: "précipitations",
			precipitation_probability: "probabilité de précipitations",
			config: {
				entity: "Entité météo *",
				forecast_hours: "Heures de prévision (défaut : 6)",
				sun_entity: "Entité soleil pour lever/coucher du soleil",
				sunshine_entity: "Durée d'ensoleillement",
				descr: {
					entity: "L'entité météo est requise et doit provenir de l'intégration SwissWeather.",
					forecast_hours: "Nombre d'heures pour les prévisions horaires (défaut : 6, maximum 18)",
					sun_entity: "L'entité soleil est requise pour les marqueurs de lever/coucher dans le graphique.",
					sunshine_entity: "L'entité ensoleillement est requise pour afficher la durée d'ensoleillement."
				}
			},
			forecast_hours: "Prévisions ({{hours}} prochaines heures)",
			temperature_chart: "Température (6 prochaines heures)",
			temperature_hours: "Température ({{hours}} prochaines heures)",
			temperature_none: "Aucune donnée de température disponible",
			precipitation_hours: "Précipitations ({{hours}} prochaines heures)",
			precipitation_none: "Aucune donnée de précipitations disponible",
			no_precipitation_data: "Aucune donnée de précipitations disponible",
			sunshine_chart: "Ensoleillement (6 prochaines heures)",
			sunshine_hours: "Ensoleillement ({{hours}} prochaines heures)",
			sunshine_none: "Aucune donnée d'ensoleillement disponible",
			no_sunshine_data: "Aucune donnée d'ensoleillement disponible",
			wind_hours: "Vent ({{hours}} prochaines heures)",
			wind_compass: "Direction",
			loading: "Chargement...",
			loading_forecast: "Chargement des prévisions...",
			check_devtools: "Vérifiez les Outils de développement → Actions → weather.get_forecasts",
			try_other_entity: "Essayez une autre entité météo",
			no_forecast_data: "Aucune donnée de prévision disponible",
			no_forecast_data_hint: "Vérifiez les Outils de développement → Actions → weather.get_forecasts",
			forecast_request_failed: "Impossible de charger les prévisions. Consultez la console du navigateur pour plus de détails.",
			retry_forecast: "Réessayer",
			forecast_none: "Aucune donnée de prévision disponible",
			forecast_none_hint: "Vérifiez les Outils de développement → Actions → weather.get_forecasts",
			forecast_loading: "Chargement...",
			forecast_days: "Prévisions sur {{count}} jours",
			forecast_days_7: "Prévisions sur 7 jours",
			"7d_forecast": "Prévisions sur 7 jours",
			xd_forecast: "Prévisions journalières",
			days_available: "Jours disponibles",
			now: "Maintenant",
			hour: "{{h}}h"
		},
		bg_card: {
			config: {
				entity: "Entité météo *",
				sun_entity: "Entité soleil pour lever/coucher du soleil",
				forecast_mode: "Mode de prévision",
				photo_mode: "Fond photoréaliste (PoC)",
				show_day_temps: "Afficher Min/Max journalier",
				show_sun_times: "Afficher lever/coucher du soleil",
				temperature_font_size: "Taille de police de la température (px)",
				group_general: "Paramètres généraux",
				group_display: "Paramètres d'affichage",
				descr: {
					entity: "L'entité météo est requise et doit provenir de l'intégration SwissWeather.",
					sun_entity: "L'entité soleil est requise pour afficher les heures de lever et coucher du soleil.",
					forecast_mode: "Choisissez si la carte BG affiche les prévisions journalières, horaires ou aucune.",
					show_day_temps: "Activer/désactiver l'affichage Min/Max journalier.",
					show_sun_times: "Activer/désactiver l'affichage du lever/coucher du soleil.",
					photo_mode: "Fond photoréaliste expérimental avec effets atmosphériques (PoC).",
					temperature_font_size: "Taille de police de la température en pixels. Défaut : 36"
				}
			},
			forecast_mode: {
				daily: "Journalier",
				hourly: "Horaire",
				none: "Aucun"
			},
			sunrise: "Lever du soleil",
			sunset: "Coucher du soleil"
		},
		forecast_diagram: { config: {
			entity: "Entité météo *",
			sun_entity: "Entité soleil pour lever/coucher du soleil",
			group_general: "Paramètres généraux",
			group_sensors: "Capteurs",
			descr: {
				entity: "L'entité météo est requise et doit provenir de l'intégration SwissWeather.",
				sun_entity: "L'entité soleil est requise pour afficher les heures de lever et coucher du soleil."
			}
		} },
		location: "Suisse",
		wind: "Vent",
		direction: "Direction",
		humidity: "Humidité",
		pressure: "Pression",
		sunshine: "Ensoleillement",
		visibility: "Visibilité",
		current_weather: "Météo actuelle",
		unknown: "Inconnu",
		collapse: "Réduire",
		expand: "Développer",
		"clear-night": "Ciel dégagé la nuit",
		cloudy: "Nuageux",
		exceptional: "Météo exceptionnelle",
		fog: "Brouillard",
		hail: "Grêle",
		lightning: "Orage",
		"lightning-rainy": "Orage pluvieux",
		partlycloudy: "Partiellement nuageux",
		pouring: "Pluie torrentielle",
		rainy: "Pluvieux",
		snowy: "Neige",
		"snowy-rainy": "Neige et pluie",
		sunny: "Ensoleillé",
		windy: "Venteux",
		"windy-variant": "Variante venteuse",
		"windy-variant-cloudy": "Venteux et nuageux",
		"windy-variant-partlycloudy": "Venteux et partiellement nuageux",
		"windy-variant-rainy": "Venteux et pluvieux",
		"windy-variant-snowy": "Venteux et neigeux",
		"windy-variant-snowy-rainy": "Venteux avec neige et pluie",
		"windy-variant-sunny": "Venteux et ensoleillé",
		"windy-variant-clear-night": "Venteux avec ciel dégagé la nuit",
		"windy-variant-fog": "Venteux et brouillard",
		"windy-variant-hail": "Venteux et grêle",
		"windy-variant-lightning": "Venteux et orageux",
		"windy-variant-lightning-rainy": "Venteux, orageux et pluvieux",
		"windy-variant-pouring": "Venteux avec pluie torrentielle",
		"windy-variant-exceptional": "Venteux avec météo exceptionnelle",
		uv: {
			title: "Indice UV",
			current: "Indice UV actuel",
			daily_max: "Maximum journalier",
			scale: "Échelle d'intensité UV",
			about: "À propos de l'indice UV (MétéoSuisse)",
			updated: "Capteur mis à jour : {{time}}",
			not_configured: "Aucun capteur UV configuré. Sélectionnez un capteur numérique d'indice UV.",
			status: {
				missing: "Capteur UV introuvable. Vérifiez l'entité sélectionnée.",
				unavailable: "Le capteur UV est indisponible ou inconnu.",
				invalid: "Valeur UV invalide. Un indice numérique positif ou nul est requis."
			},
			levels: {
				low: "Faible",
				moderate: "Modéré",
				high: "Élevé",
				very_high: "Très élevé",
				extreme: "Extrême"
			},
			config: {
				entity: "Capteur d'indice UV",
				max_entity: "Capteur du maximum UV journalier (facultatif)",
				reading_type: "Valeur principale",
				show_uv: "Afficher l'indice UV",
				entity_hint: "Capteur numérique d'indice UV, par exemple d'OpenUV. SwissWeather ne fournit actuellement pas de données UV.",
				max_entity_hint: "Capteur facultatif du maximum journalier, distinct de l'indice UV actuel.",
				reading_type_hint: "Indiquez si le capteur principal fournit l'indice UV actuel ou le maximum journalier.",
				show_uv_hint: "Afficher la section UV dans la Full Card. Désactivée par défaut."
			}
		},
		pollen: {
			title: "Niveaux de pollen",
			no_data: "Aucun type de pollen activé",
			not_configured: "Aucun capteur de pollen configuré. Veuillez éditer la carte et assigner les capteurs de niveau de hass-swissweather.",
			config: {
				level_sensor: "Capteur de niveau",
				level_sensor_hint: "Capteur de niveau de pollen (SwissPollenLevelSensor de izacus/hass-swissweather). Valeurs : NONE / LOW / MEDIUM / STRONG / VERY_STRONG",
				raw_sensor: "Capteur de valeur brute (optionnel)",
				raw_sensor_hint: "Capteur optionnel de valeur brute en particules/m³"
			},
			types: {
				birch: "Bouleau",
				grasses: "Graminées",
				alder: "Aulne",
				hazel: "Noisetier",
				beech: "Hêtre",
				ash: "Frêne",
				oak: "Chêne"
			},
			levels: {
				none: "Aucun",
				low: "Faible",
				medium: "Moyen",
				strong: "Fort",
				very_strong: "Très fort"
			}
		}
	},
	it: {
		config: {
			entity_suggestions: "Sensori suggeriti",
			entity_selector_loading: "Caricamento del selettore di entità…",
			entity_selector_error: "Impossibile caricare il selettore di entità di Home Assistant. È disponibile il selettore semplice.",
			entity_selector_retry: "Riprova",
			entity_selection_error: "Impossibile applicare la selezione dell'entità. Riprova.",
			entity: "Entità meteo *",
			location: "Località",
			show_location: "Mostra località",
			sun_entity: "Entità sole per mostrare alba e tramonto",
			wind_entity: "Velocità del vento",
			wind_direction_entity: "Direzione del vento",
			sunshine_entity: "Durata del soleggiamento",
			precipitation_entity: "Previsione precipitazioni",
			show_forecast: "Mostra previsioni meteo",
			temperature_order: "Ordine delle temperature min/max giornaliere",
			temperature_order_high_low: "Massima a sinistra, minima a destra",
			temperature_order_low_high: "Minima a sinistra, massima a destra",
			show_temperature: "Mostra grafico temperatura",
			show_precipitation: "Mostra grafico precipitazioni",
			show_sunshine: "Mostra grafico soleggiamento",
			show_wind: "Mostra grafico vento",
			enable_animate_weather_icons: "Abilita icone meteo animate",
			forecast_hours: "Ore di previsione (predefinito: 6)",
			compact_mode: "Modalità compatta",
			group_general: "Impostazioni generali",
			group_current: "Meteo attuale",
			group_forecast: "Previsioni meteo",
			group_charts: "Grafici",
			group_sensors: "Sensori",
			group_display: "Impostazioni di visualizzazione",
			group_chart_order: "Ordine dei grafici",
			chart_order: "Ordine dei grafici (es. temperature,precipitation,sunshine,wind)",
			chart_temperature: "Temperatura",
			chart_precipitation: "Precipitazioni",
			chart_sunshine: "Soleggiamento",
			chart_wind: "Vento",
			chart_forecast: "Grafico previsioni",
			move_up: "Sposta su",
			move_down: "Sposta giù",
			descr: {
				entity: "L'entità meteo è obbligatoria e dovrebbe provenire dall'integrazione SwissWeather. Se si usa un'altra entità meteo, non tutti i dati potrebbero essere visualizzati correttamente.",
				location: "Mostra questo nome come località.",
				show_location: "Mostra il nome della località sopra il meteo attuale",
				sun_entity: "L'entità sole è necessaria per mostrare gli orari di alba e tramonto.",
				wind_entity: "L'entità vento è necessaria per mostrare la velocità del vento.",
				wind_direction_entity: "L'entità direzione del vento è necessaria per mostrare la direzione del vento.",
				sunshine_entity: "L'entità soleggiamento è necessaria per mostrare la durata del soleggiamento.",
				precipitation_entity: "L'entità precipitazioni è necessaria per mostrare la previsione delle precipitazioni.",
				show_forecast: "Attiva o disattiva la sezione delle previsioni meteo. Le previsioni coprono fino a 7 giorni, a seconda di quanto fornito dal servizio meteo.",
				temperature_order: "Scegli se la temperatura massima o minima del giorno appare a sinistra. Si applica a tutte e tre le card SwissWeather.",
				show_temperature: "Mostra il grafico della temperatura con la previsione per le ore impostate",
				show_precipitation: "Mostra il grafico delle precipitazioni con la previsione per le ore impostate",
				show_sunshine: "Mostra il grafico della durata del soleggiamento con la previsione per le ore impostate",
				show_wind: "Mostra il grafico del vento con la previsione per le ore impostate",
				enable_animate_weather_icons: "Mostra icone animate. Se disattivato, vengono mostrate icone statiche.",
				compact_mode: "In modalità compatta vengono mostrati meno dettagli per le previsioni giornaliere e i dati attuali (es. direzione del vento)",
				forecast_hours: "Numero di ore da mostrare nella previsione oraria (predefinito: 6, massimo 18)"
			}
		},
		warning: {
			config: {
				show_warnings: "Mostra allerte meteo",
				warning_entity: "Allerte meteo (legacy, deprecato)",
				primary_warning_entity: "Allerta meteo primaria",
				secondary_warning_entity: "Allerta meteo secondaria",
				tertiary_warning_entity: "Allerta meteo terziaria",
				descr: {
					show_warnings: "Mostra le allerte meteo se l'entità allerte è impostata ed esiste un'allerta attiva.",
					warning_entity: "Deprecato, ma ancora supportato: sensore di allerta di izacus/hass-swissweather. Per le nuove configurazioni, preferire i sensori classificati di MeteoSwiss Forecast & Warnings. Passare ai nuovi sensori solo quando sono disponibili. Ignorato quando sono configurati i sensori classificati.",
					primary_warning_entity: "Entità allerta meteo primaria (*_primary_weather_warning) da MeteoSwiss Forecast & Warnings. Se impostata, attiva il nuovo modello a livelli.",
					secondary_warning_entity: "Entità allerta meteo secondaria (*_secondary_weather_warning) da MeteoSwiss Forecast & Warnings.",
					tertiary_warning_entity: "Entità allerta meteo terziaria (*_tertiary_weather_warning) da MeteoSwiss Forecast & Warnings."
				}
			},
			weather_warning: "Allerta meteo attiva",
			weather_warnings: "{{count}} allerte meteo attive",
			warnings: "Allerte meteo",
			warnings_none: "Nessuna allerta meteo attiva",
			warnings_additional: "+{{count}} altre",
			valid_from: "Valida dal",
			valid_to: "Valida fino al"
		},
		hourly_charts: {
			precipitation: "precipitazioni",
			precipitation_probability: "probabilità di precipitazioni",
			config: {
				entity: "Entità meteo *",
				forecast_hours: "Ore di previsione (predefinito: 6)",
				sun_entity: "Entità sole per mostrare alba e tramonto",
				sunshine_entity: "Durata del soleggiamento",
				descr: {
					entity: "L'entità meteo è obbligatoria e dovrebbe provenire dall'integrazione SwissWeather.",
					forecast_hours: "Numero di ore da mostrare nella previsione oraria (predefinito: 6, massimo 18)",
					sun_entity: "L'entità sole è necessaria per i marcatori di alba/tramonto nel grafico.",
					sunshine_entity: "L'entità soleggiamento è necessaria per mostrare la durata del soleggiamento."
				}
			},
			forecast_hours: "Previsione (prossime {{hours}}h)",
			temperature_chart: "Temperatura (prossime 6h)",
			temperature_hours: "Temperatura (prossime {{hours}}h)",
			temperature_none: "Nessun dato di temperatura disponibile",
			precipitation_hours: "Precipitazioni (prossime {{hours}}h)",
			precipitation_none: "Nessun dato sulle precipitazioni disponibile",
			no_precipitation_data: "Nessun dato sulle precipitazioni disponibile",
			sunshine_chart: "Soleggiamento (prossime 6h)",
			sunshine_hours: "Soleggiamento (prossime {{hours}}h)",
			sunshine_none: "Nessun dato sul soleggiamento disponibile",
			no_sunshine_data: "Nessun dato sul soleggiamento disponibile",
			wind_hours: "Vento (prossime {{hours}}h)",
			wind_compass: "Direzione",
			loading: "Caricamento...",
			loading_forecast: "Caricamento dati di previsione...",
			check_devtools: "Controlla Strumenti per sviluppatori → Azioni → weather.get_forecasts",
			try_other_entity: "Prova un'altra entità meteo",
			no_forecast_data: "Nessun dato di previsione disponibile",
			retry_forecast: "Riprova",
			forecast_request_failed: "Impossibile caricare le previsioni meteo",
			no_forecast_data_hint: "Controlla Strumenti per sviluppatori → Azioni → weather.get_forecasts",
			forecast_none: "Nessun dato di previsione disponibile",
			forecast_none_hint: "Controlla Strumenti per sviluppatori → Azioni → weather.get_forecasts",
			forecast_loading: "Caricamento...",
			forecast_days: "Previsione a {{count}} giorni",
			forecast_days_7: "Previsione a 7 giorni",
			"7d_forecast": "Previsione a 7 giorni",
			xd_forecast: "Previsione giornaliera",
			days_available: "giorni disponibili",
			now: "Ora",
			hour: "{{h}}h"
		},
		bg_card: {
			config: {
				entity: "Entità meteo *",
				sun_entity: "Entità sole per mostrare alba e tramonto",
				forecast_mode: "Modalità previsioni",
				photo_mode: "Sfondo fotorealistico (PoC)",
				show_day_temps: "Mostra min/max giornaliere",
				show_sun_times: "Mostra alba/tramonto",
				temperature_font_size: "Dimensione carattere temperatura (px)",
				group_general: "Impostazioni generali",
				group_display: "Impostazioni di visualizzazione",
				descr: {
					entity: "L'entità meteo è obbligatoria e dovrebbe provenire dall'integrazione SwissWeather.",
					sun_entity: "L'entità sole è necessaria per mostrare gli orari di alba e tramonto.",
					forecast_mode: "Scegli se la card sfondo mostra la previsione giornaliera, oraria o nessuna.",
					show_day_temps: "Attiva o disattiva la visualizzazione min/max per ogni giorno.",
					show_sun_times: "Attiva o disattiva la visualizzazione di alba/tramonto.",
					photo_mode: "Sfondo fotorealistico sperimentale con effetti atmosferici (PoC).",
					temperature_font_size: "Dimensione del carattere per la temperatura in pixel. Predefinito: 36"
				}
			},
			forecast_mode: {
				daily: "Giornaliera",
				hourly: "Oraria",
				none: "Nessuna"
			},
			sunrise: "Alba",
			sunset: "Tramonto"
		},
		forecast_diagram: { config: {
			entity: "Entità meteo *",
			sun_entity: "Entità sole per mostrare alba e tramonto",
			group_general: "Impostazioni generali",
			group_sensors: "Sensori",
			descr: {
				entity: "L'entità meteo è obbligatoria e dovrebbe provenire dall'integrazione SwissWeather.",
				sun_entity: "L'entità sole è necessaria per mostrare gli orari di alba e tramonto."
			}
		} },
		location: "Svizzera",
		wind: "Vento",
		direction: "Direzione",
		humidity: "Umidità",
		pressure: "Pressione",
		sunshine: "Soleggiamento",
		visibility: "Visibilità",
		current_weather: "Meteo attuale",
		unknown: "Sconosciuto",
		collapse: "Comprimi",
		expand: "Espandi",
		"clear-night": "Notte serena",
		cloudy: "Nuvoloso",
		exceptional: "Condizioni eccezionali",
		fog: "Nebbia",
		hail: "Grandine",
		lightning: "Temporale",
		"lightning-rainy": "Temporale con pioggia",
		partlycloudy: "Parzialmente nuvoloso",
		pouring: "Pioggia intensa",
		rainy: "Pioggia",
		snowy: "Neve",
		"snowy-rainy": "Neve mista a pioggia",
		sunny: "Soleggiato",
		windy: "Ventoso",
		"windy-variant": "Ventoso (variante)",
		"windy-variant-cloudy": "Ventoso e nuvoloso",
		"windy-variant-partlycloudy": "Ventoso e parzialmente nuvoloso",
		"windy-variant-rainy": "Ventoso con pioggia",
		"windy-variant-snowy": "Ventoso con neve",
		"windy-variant-snowy-rainy": "Ventoso con neve mista a pioggia",
		"windy-variant-sunny": "Ventoso e soleggiato",
		"windy-variant-clear-night": "Ventoso con notte serena",
		"windy-variant-fog": "Ventoso con nebbia",
		"windy-variant-hail": "Ventoso con grandine",
		"windy-variant-lightning": "Ventoso con temporale",
		"windy-variant-lightning-rainy": "Ventoso con temporale e pioggia",
		"windy-variant-pouring": "Ventoso con pioggia intensa",
		"windy-variant-exceptional": "Ventoso con condizioni eccezionali",
		uv: {
			title: "Indice UV",
			current: "Indice UV attuale",
			daily_max: "Massimo giornaliero",
			scale: "Scala di intensità UV",
			about: "Informazioni sull'indice UV (MeteoSvizzera)",
			updated: "Sensore aggiornato: {{time}}",
			not_configured: "Nessun sensore UV configurato. Seleziona un sensore numerico dell'indice UV.",
			status: {
				missing: "Sensore UV non trovato. Controlla l'entità selezionata.",
				unavailable: "Il sensore UV non è disponibile o è sconosciuto.",
				invalid: "Valore UV non valido. È richiesto un indice numerico non negativo."
			},
			levels: {
				low: "Basso",
				moderate: "Moderato",
				high: "Alto",
				very_high: "Molto alto",
				extreme: "Estremo"
			},
			config: {
				entity: "Sensore dell'indice UV",
				max_entity: "Sensore del massimo UV giornaliero (facoltativo)",
				reading_type: "Valore principale",
				show_uv: "Mostra indice UV",
				entity_hint: "Sensore numerico dell'indice UV, ad esempio di OpenUV. SwissWeather attualmente non fornisce dati UV.",
				max_entity_hint: "Sensore facoltativo del massimo giornaliero, distinto dall'indice UV attuale.",
				reading_type_hint: "Scegli se il sensore principale indica l'indice UV attuale o il massimo giornaliero.",
				show_uv_hint: "Mostra la sezione UV nella Full Card. Disattivata per impostazione predefinita."
			}
		},
		pollen: {
			title: "Livelli di polline",
			no_data: "Nessun tipo di polline attivato",
			not_configured: "Nessun sensore pollini configurato. Modifica la card e assegna i sensori di livello da hass-swissweather.",
			config: {
				level_sensor: "Sensore di livello",
				level_sensor_hint: "Sensore livello pollini (SwissPollenLevelSensor da izacus/hass-swissweather). Valori: NONE / LOW / MEDIUM / STRONG / VERY_STRONG",
				raw_sensor: "Sensore valore grezzo (opzionale)",
				raw_sensor_hint: "Sensore opzionale del valore grezzo in particelle/m³"
			},
			types: {
				birch: "Betulla",
				grasses: "Graminacee",
				alder: "Ontano",
				hazel: "Nocciolo",
				beech: "Faggio",
				ash: "Frassino",
				oak: "Quercia"
			},
			levels: {
				none: "Assente",
				low: "Debole",
				medium: "Moderato",
				strong: "Forte",
				very_strong: "Molto forte"
			}
		}
	}
};
function N(e) {
	return nr[typeof e == "string" ? e.toLowerCase().replace(/_/g, "-").split("-")[0] : "en"] ?? nr.en;
}
// src/charts/daily-forecast-diagram.ts
var rr = class extends E {
	constructor(...e) {
		super(...e), this.forecast = [], this.hourlyForecast = [], this.standalone = !1, this.language = "en", this._tooltip = new cn(this), this._chartSize = new on(this, () => this);
	}
	static {
		this.styles = o`
    ${sn}
    :host {
      display: block;
      width: 100%;
      height: 100%;
      min-height: 0;
    }
    .chart-bars {
      display: flex;
      justify-content: space-between;
      height: 120px;
      margin-bottom: 10px;
    }

    .chart-line {
      display: flex;
      justify-content: space-between;
      height: 60px;
      margin-bottom: 10px;
    }

    .chart-bar-precipitation {
      width: 18px;
      background: linear-gradient(to top, #3498db, #85c5e5);
      border-radius: 2px 2px 0 0;
      min-height: 2px;
    }
    .chart-bar-precipitation-prob {
      width: 18px;
      background: #87898eff;
      border-radius: 2px 2px 0 0;
      min-height: 2px;
      opacity: 0.6;
    }

    .chart-labels {
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: var(--secondary-text-color, #000);
    }
    .weather-temp {
      fill: var(--primary-text-color, #fff);
    }
    .weather-day {
      fill: var(--primary-text-color, #fff);
    }
  `;
	}
	render() {
		let e = N(this.language).hourly_charts, t = this.forecast.slice(0, 7), n = /* @__PURE__ */ new Map();
		t.forEach((e, t) => {
			let r = gn(e.datetime);
			r && n.set(r, t);
		});
		let r = _n(this.hourlyForecast, n.keys());
		if (!r.length) return C`<div>No hourly forecast available</div>`;
		let i = t.length, a = (this.standalone ? this.config.grid_options?.rows || 3 : 2) * 64 - 8, o = this.standalone ? this._chartSize.height > 0 ? this._chartSize.height : a : 200, s = this._chartSize.width;
		if (!s) {
			let e = this.getBoundingClientRect?.();
			s = e?.width ? Math.floor(e.width) : 400;
		}
		let c = s, l = o, u = l - 32, d = c - 16, f = Math.max(0, d - 16) / i, p = Math.min(120, Math.max(80, u * .35)), m = Math.max(10, u * .05), h = u - p - m, g = Math.min(f * .7, p * .4), _ = Math.max(9, Math.round(p * .075)), ee = Math.max(11, Math.round(p * .11)), v = this.config?.diagram_labels ?? "compact", te = Math.max(8, Math.min(10, Math.round(h * .05))), ne = 26 + _, re = ne + 10, ie = re + g + 10, ae = 16 + p + m, y = f / 24, oe = r.map((e) => typeof e.temperature == "number" ? e.temperature : null), se = Math.min(...oe.filter((e) => e !== null)), ce = Math.max(...oe.filter((e) => e !== null)), le = (e) => {
			let t = r[e]?.datetime;
			return t ? new Date(t).toLocaleString(void 0, {
				weekday: "short",
				hour: "2-digit",
				minute: "2-digit"
			}) : "";
		}, ue = ae, b = ae + h, de = r.map(fn), fe = de.map((e) => e.amount ?? 0), pe = de.map((e) => e.probability ?? 0), me = {};
		for (let e = 0; e < i; e++) for (let t = 0; t < 24; t++) {
			let n = `${e}-${t}`;
			me[n] = null;
		}
		r.forEach((e, t) => {
			if (e.datetime && oe[t] !== null) {
				let { dayIdx: r, hourInDay: a } = function(e) {
					let t = gn(e.toISOString()), r = t ? n.get(t) : void 0, i = e.getHours();
					return {
						dayIdx: r === void 0 ? -1 : r,
						hourInDay: i >= 0 && i < 24 ? i : -1
					};
				}(new Date(e.datetime)), o = `${r}-${a}`;
				r >= 0 && r < i && a >= 0 && a < 24 && (me[o] = {
					temp: oe[t],
					precip: fe[t],
					precipProb: pe[t],
					originalIndex: t
				});
			}
		});
		let x = Math.floor(se / 5) * 5, S = Math.ceil(ce / 5) * 5;
		x > 0 && (x = 0), S < 0 && (S = 0);
		let he = S - x, ge = [], _e = [];
		for (let e = 0; e < i; e++) for (let t = 0; t < 24; t++) {
			let n = me[`${e}-${t}`];
			if (n && n.temp !== null) {
				let r = 16 + e * f + t * y + y / 2, i = b - (n.temp - x) / he * (b - ue);
				_e.push(`${r},${i}`);
			}
		}
		_e.length > 0 && ge.push(w`
          <!-- Main temperature line -->
          <polyline points="${_e.join(" ")}" fill="none" stroke="#e74c3c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" pointer-events="none" />
        `);
		let et = Math.max(3, Math.floor(y) - 2), tt = b, nt = 5 / he * (b - ue) / 5;
		function rt(e) {
			if (e <= 0) return "transparent";
			let t = [
				{
					val: 0,
					color: {
						r: 89,
						g: 148,
						b: 177
					}
				},
				{
					val: 5,
					color: {
						r: 33,
						g: 150,
						b: 243
					}
				},
				{
					val: 10,
					color: {
						r: 0,
						g: 100,
						b: 0
					}
				},
				{
					val: 15,
					color: {
						r: 76,
						g: 175,
						b: 80
					}
				},
				{
					val: 20,
					color: {
						r: 255,
						g: 224,
						b: 102
					}
				}
			], n = t[0], r = t[t.length - 1];
			for (let i = 1; i < t.length; i++) if (e < t[i].val) {
				r = t[i], n = t[i - 1];
				break;
			}
			let i = (e - n.val) / (r.val - n.val);
			return `rgb(${Math.round(n.color.r + (r.color.r - n.color.r) * i)},${Math.round(n.color.g + (r.color.g - n.color.g) * i)},${Math.round(n.color.b + (r.color.b - n.color.b) * i)})`;
		}
		let it = [];
		for (let t = 0; t < i; t++) for (let n = 0; n < 24; n++) {
			let r = me[`${t}-${n}`];
			if (r && r.precipProb > 0) {
				let i = 16 + t * f + n * y + y / 2 - et / 2, a = 16 + t * f, o = 16 + (t + 1) * f - et, s = Math.max(a, Math.min(o, i)), c = r.precipProb / 100 * 5 * nt, l = `${le(r.originalIndex)}: ${r.precipProb}% ${e.precipitation_probability}`;
				it.push(w`<rect x="${s}" y="${tt - c}" width="${et}" height="${c}" fill="#988d8dff" opacity="0.4" rx="1.5"><title>${l}</title></rect>`);
			}
		}
		let T = [];
		for (let t = 0; t < i; t++) for (let n = 0; n < 24; n++) {
			let r = me[`${t}-${n}`];
			if (r && r.precip > 0) {
				let i = 16 + t * f + n * y + y / 2 - et / 2, a = 16 + t * f, o = 16 + (t + 1) * f - et, s = Math.max(a, Math.min(o, i)), c = r.precip * nt, l = rt(r.precip), u = `${le(r.originalIndex)}: ${r.precip} mm ${e.precipitation}`;
				T.push(w`<rect x="${s}" y="${tt - c}" width="${et}" height="${c}"
              fill="${l}" opacity="1" rx="1.5"><title>${u}</title></rect>`);
			}
		}
		let at = [];
		for (let t = 0; t < i; t++) for (let n = 0; n < 24; n++) {
			let i = me[`${t}-${n}`];
			if (!i) continue;
			let a = de[i.originalIndex], o = [`${i.temp} °C`];
			a.amount !== void 0 && o.push(`${a.amount} mm ${e.precipitation}`), a.probability !== void 0 && o.push(`${a.probability}% ${e.precipitation_probability}`);
			let s = `${le(i.originalIndex)}: ${o.join(", ")}`, c = 16 + t * f + n * y;
			at.push(this._tooltip.target(c, ue, y, Math.max(0, b - ue), s, r[i.originalIndex].datetime));
		}
		let ot = [];
		if (r.length > 0) for (let e = 0; e <= i; e++) {
			let t = 16 + e * f;
			ot.push(w`<line x1="${t}" y1="${ue}" x2="${t}" y2="${b}" stroke="#ddd" stroke-width="0.5" stroke-dasharray="2,2" opacity="0.4"/>`);
		}
		let st = [];
		if (i > 0) for (let e = 0; e < i; e++) {
			let n = 16 + e * f + f / 2, r = typeof t[e].temperature == "number" ? Math.round(t[e].temperature) : "", i = t[e].templow, a = an(r, typeof i == "number" ? Math.round(i) : "", this.config?.temperature_order);
			st.push(w`
        <g>
          <!-- Weekday -->
          <text x="${n}" y="${ne}" text-anchor="middle" font-size="${_}" class="weather-day">
            ${new Date(t[e].datetime).toLocaleDateString(void 0, { weekday: "short" })}
          </text>
          <!-- Icon -->
          <foreignObject x="${n - g / 2}" y="${re}" width="${g}" height="${g}">
              ${this.getWeatherIcon(t[e].condition || "", this.config.enable_animate_weather_icons ? "animated" : "mdiAsSVG", g + "px", !0)}
          </foreignObject>
          <!-- Min/Max temp -->
          <text class="weather-temp" x="${n}" y="${ie}" text-anchor="middle" font-size="${ee}">${a[0].value}°<tspan fill="#aaa"> | </tspan><tspan class="weather-temp">${a[1].value}°</tspan></text>
        </g>
      `);
		}
		let ct = [], lt = /* @__PURE__ */ new Set();
		lt.add(x), x < 0 && S > 0 && lt.add(0), lt.add(S);
		for (let e = x; e <= S; e += 5) if (e % 5 == 0) {
			let t = ue + (S - e) / he * (b - ue);
			if (t >= ue && t <= b) {
				let n = e % 10 == 0;
				ct.push(w`
            <line x1="${16}" y1="${t}" x2="${d}" y2="${t}"
              stroke="#ddd" stroke-width="${n ? 1 : .5}"
              stroke-dasharray="${n ? "none" : "2,2"}" opacity="0.6"/>
            ${v === "none" ? w`` : v === "full" ? n ? w`<text x="${20}" y="${t}" font-size="${te}" fill="#888" opacity="0.9" text-anchor="start" dominant-baseline="middle">${e}°</text>` : w`` : lt.has(e) ? w`<text x="${20}" y="${t}" font-size="${te}" fill="#888" opacity="0.9" text-anchor="start" dominant-baseline="middle">${e}°</text>` : w``}
          `);
			}
		}
		let ut = w``;
		return C`
      <style>
        .chart {
        ${this.standalone === !1 ? "background: var(--card-background-color, #fff);margin-top: 15px;" : ""}
          border-radius: 12px;
          padding: 0;
          margin-bottom: var(--chart-margin-bottom, 0);
          border: var(--chart-inner-border, 1px solid var(--border-color, rgba(220, 20, 60, 0.1)));
          overflow: hidden;
          position: relative;
          width: 100%;
          height: 100%;
          box-sizing: border-box;
        }
        .chart svg {
          width: 100%;
          height: 100%;
        }
      </style>
      ${this._tooltip.render(C`
          <svg width="100%" height="100%" viewBox="0 0 ${c} ${l}" style="display:block;">
            <!-- Background grid lines (behind everything) -->
            ${ct} ${ot}
            <!-- Day groups (labels and icons) -->
            ${st}
            <!-- Precipitation bars -->
            ${it} ${T} ${at}
            <!-- Right-side labels for mm and % -->
            ${ut}
          </svg>

          <!-- Temperature lines in completely separate SVG overlay (continuous line, always on top) -->
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 ${c} ${l}"
            style="display:block; position: absolute; top: 0; left: 0; pointer-events: none;"
          >
            ${ge}
          </svg>
        `, "chart")}
    `;
	}
};
j([O({ type: Array }), A("design:type", Array)], rr.prototype, "forecast", void 0), j([O({ type: Array }), A("design:type", Array)], rr.prototype, "hourlyForecast", void 0), j([O({ type: Object }), A("design:type", Object)], rr.prototype, "config", void 0), j([O({ type: Function }), A("design:type", Function)], rr.prototype, "getWeatherIcon", void 0), j([O({ type: Boolean }), A("design:type", Object)], rr.prototype, "standalone", void 0), j([O({ type: String }), A("design:type", Object)], rr.prototype, "language", void 0), rr = j([D("daily-forecast-diagram")], rr);
// node_modules/lit-translate/config.js
var ir = "langChanged";
function ar(e) {
	return typeof e == "function" ? e() : e;
}
var or = {
	loader: () => Promise.resolve({}),
	empty: (e) => `[${e}]`,
	lookup: function(e, t) {
		let n = e.split("."), r = t.strings;
		for (; r != null && n.length > 0;) r = r[n.shift()];
		return r == null ? null : r.toString();
	},
	interpolate: 
	// node_modules/lit-translate/helpers.js
	function(e, t, n) {
		return Object.entries(ar(t || {})).reduce((e, [t, n]) => e.replace(RegExp(`{{[  ]*${t}[  ]*}}`, "gm"), String(ar(n))), e);
	},
	translationCache: {}
};
function P(e) {
	return or = Object.assign(Object.assign({}, or), e);
}
function sr(e, t, n = or) {
	{
		let r = {
			previousStrings: n.strings,
			previousLang: n.lang,
			lang: n.lang = e,
			strings: n.strings = t
		};
		window.dispatchEvent(new CustomEvent(ir, { detail: r }));
	}
}
function cr(e, t) {
	let n = (t) => e(t.detail);
	return window.addEventListener(ir, n, t), () => window.removeEventListener(ir, n);
}
async function F(e, t = or) {
	let n = await t.loader(e, t);
	t.translationCache = {}, sr(e, n, t);
}
function I(e, t, n = or) {
	let r = n.translationCache[e] || (n.translationCache[e] = n.lookup(e, n) || n.empty(e, n));
	return (t = t == null ? null : ar(t)) == null ? r : n.interpolate(r, t, n);
}
// node_modules/lit-html/directive.js
var lr = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, ur = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), dr = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, fr = window, pr = fr.trustedTypes, mr = pr ? pr.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, hr = "$lit$", gr = `lit$${(Math.random() + "").slice(9)}$`, _r = "?" + gr, ei = `<${_r}>`, ti = document, ni = () => ti.createComment(""), ri = (e) => e === null || typeof e != "object" && typeof e != "function", ii = Array.isArray, ai = (e) => ii(e) || typeof e?.[Symbol.iterator] == "function", oi = "[ 	\n\f\r]", si = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ci = /-->/g, li = />/g, ui = RegExp(`>|${oi}(?:([^\\s"'>=/]+)(${oi}*=${oi}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), di = /'/g, fi = /"/g, pi = /^(?:script|style|textarea|title)$/i, mi = Symbol.for("lit-noChange"), L = Symbol.for("lit-nothing"), hi = /* @__PURE__ */ new WeakMap(), gi = ti.createTreeWalker(ti, 129, null, !1);
function _i(e, t) {
	if (!Array.isArray(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return mr === void 0 ? t : mr.createHTML(t);
}
var ea = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : "", o = si;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === si ? c[1] === "!--" ? o = ci : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = ui) : (pi.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = ui) : o = li : o === ui ? c[0] === ">" ? (o = i ?? si, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? ui : c[3] === "\"" ? fi : di) : o === fi || o === di ? o = ui : o === ci || o === li ? o = si : (o = ui, i = void 0);
		let d = o === ui && e[t + 1].startsWith("/>") ? " " : "";
		a += o === si ? n + ei : l >= 0 ? (r.push(s), n.slice(0, l) + hr + n.slice(l) + gr + d) : n + gr + (l === -2 ? (r.push(void 0), t) : d);
	}
	return [_i(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : "")), r];
}, ta = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = ea(t, n);
		if (this.el = e.createElement(l, r), gi.currentNode = this.el.content, n === 2) {
			let e = this.el.content, t = e.firstChild;
			t.remove(), e.append(...t.childNodes);
		}
		for (; (i = gi.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) {
					let e = [];
					for (let t of i.getAttributeNames()) if (t.endsWith(hr) || t.startsWith(gr)) {
						let n = u[o++];
						if (e.push(t), n !== void 0) {
							let e = i.getAttribute(n.toLowerCase() + hr).split(gr), t = /([.?@])?(.*)/.exec(n);
							c.push({
								type: 1,
								index: a,
								name: t[2],
								strings: e,
								ctor: t[1] === "." ? oa : t[1] === "?" ? ca : t[1] === "@" ? la : aa
							});
						} else c.push({
							type: 6,
							index: a
						});
					}
					for (let t of e) i.removeAttribute(t);
				}
				if (pi.test(i.tagName)) {
					let e = i.textContent.split(gr), t = e.length - 1;
					if (t > 0) {
						i.textContent = pr ? pr.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], ni()), gi.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], ni());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === _r) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(gr, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += gr.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = ti.createElement("template");
		return n.innerHTML = e, n;
	}
};
function na(e, t, n = e, r) {
	var i, a;
	if (t === mi) return t;
	let o = r === void 0 ? n._$Cl : n._$Co?.[r], s = ri(t) ? void 0 : t._$litDirective$;
	return o?.constructor !== s && ((i = o?._$AO) == null || i.call(o, !1), s === void 0 ? o = void 0 : (o = new s(e))._$AT(e, n, r), r === void 0 ? n._$Cl = o : ((a = n)._$Co ?? (a._$Co = []))[r] = o), o !== void 0 && (t = na(e, o._$AS(e, t.values), o, r)), t;
}
var ra = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? ti).importNode(t, !0);
		gi.currentNode = r;
		let i = gi.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new ia(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ua(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = gi.nextNode(), a++);
		}
		return gi.currentNode = ti, r;
	}
	v(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, ia = class e {
	constructor(e, t, n, r) {
		var i;
		this.type = 2, this._$AH = L, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cp = (i = r?.isConnected) == null || i;
	}
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cp;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = na(this, e, t), ri(e) ? e === L || e == null || e === "" ? (this._$AH !== L && this._$AR(), this._$AH = L) : e !== this._$AH && e !== mi && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ai(e) ? this.T(e) : this._(e) : this.$(e) : this.g(e);
	}
	k(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	$(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.k(e));
	}
	_(e) {
		this._$AH !== L && ri(this._$AH) ? this._$AA.nextSibling.data = e : this.$(ti.createTextNode(e)), this._$AH = e;
	}
	g(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = ta.createElement(_i(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.v(t);
		else {
			let e = new ra(r, this), n = e.u(this.options);
			e.v(t), this.$(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = hi.get(e.strings);
		return t === void 0 && hi.set(e.strings, t = new ta(e)), t;
	}
	T(t) {
		ii(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.k(ni()), this.k(ni()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		var n;
		for ((n = this._$AP) == null || n.call(this, !1, !0, t); e && e !== this._$AB;) {
			let t = e.nextSibling;
			e.remove(), e = t;
		}
	}
	setConnected(e) {
		var t;
		this._$AM === void 0 && (this._$Cp = e, (t = this._$AP) == null || t.call(this, e));
	}
}, aa = class {
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = L, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = L;
	}
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = na(this, e, t, 0), (a = !ri(e) || e !== this._$AH && e !== mi) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = na(this, r[n + o], t, o)) === mi && (s = this._$AH[o]), a ||= !ri(s) || s !== this._$AH[o], s === L ? e = L : e !== L && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === L ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, oa = class extends aa {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === L ? void 0 : e;
	}
}, sa = pr ? pr.emptyScript : "", ca = class extends aa {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		e && e !== L ? this.element.setAttribute(this.name, sa) : this.element.removeAttribute(this.name);
	}
}, la = class extends aa {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = na(this, e, t, 0) ?? L) === mi) return;
		let n = this._$AH, r = e === L && n !== L || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== L && (n === L || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, ua = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		na(this, e);
	}
}, da = {
	O: hr,
	P: gr,
	A: _r,
	C: 1,
	M: ea,
	L: ra,
	R: ai,
	D: na,
	I: ia,
	V: aa,
	H: ca,
	N: la,
	U: oa,
	F: ua
};
(0, fr.litHtmlPolyfillSupport)?.(ta, ia), (fr.litHtmlVersions ??= []).push("2.8.0");
// node_modules/lit-html/directive-helpers.js
var { I: fa } = da, pa = (e) => e.strings === void 0, ma = (e, t) => {
	var n, r;
	let i = e._$AN;
	if (i === void 0) return !1;
	for (let e of i) (r = (n = e)._$AO) == null || r.call(n, t, !1), ma(e, t);
	return !0;
}, ha = (e) => {
	let t, n;
	do {
		if ((t = e._$AM) === void 0) break;
		(n = t._$AN).delete(e), e = t;
	} while (n?.size === 0);
}, ga = (e) => {
	for (let t; t = e._$AM; e = t) {
		let n = t._$AN;
		if (n === void 0) t._$AN = n = /* @__PURE__ */ new Set();
		else if (n.has(e)) break;
		n.add(e), to(t);
	}
};
function _a(e) {
	this._$AN === void 0 ? this._$AM = e : (ha(this), this._$AM = e, ga(this));
}
function eo(e, t = !1, n = 0) {
	let r = this._$AH, i = this._$AN;
	if (i !== void 0 && i.size !== 0) {
		if (t) {
			if (Array.isArray(r)) for (let e = n; e < r.length; e++) ma(r[e], !1), ha(r[e]);
			else r != null && (ma(r, !1), ha(r));
		} else ma(this, e);
	}
}
var to = (e) => {
	var t, n;
	e.type == lr.CHILD && ((t = e)._$AP ?? (t._$AP = eo), (n = e)._$AQ ?? (n._$AQ = _a));
}, no = class extends dr {
	constructor() {
		super(...arguments), this._$AN = void 0;
	}
	_$AT(e, t, n) {
		super._$AT(e, t, n), ga(this), this.isConnected = e._$AU;
	}
	_$AO(e, t = !0) {
		var n, r;
		e !== this.isConnected && (this.isConnected = e, e ? (n = this.reconnected) == null || n.call(this) : (r = this.disconnected) == null || r.call(this)), t && (ma(this, e), ha(this));
	}
	setValue(e) {
		if (pa(this._$Ct)) this._$Ct._$AI(e, this);
		else {
			let t = [...this._$Ct._$AH];
			t[this._$Ci] = e, this._$Ct._$AI(t, this, 0);
		}
	}
	disconnected() {}
	reconnected() {}
}, ro = class extends no {
	constructor() {
		super(...arguments), this.langChangedSubscription = null, this.getValue = (() => "");
	}
	renderValue(e) {
		return this.getValue = e, this.subscribe(), this.getValue();
	}
	langChanged(e) {
		this.setValue(this.getValue(e));
	}
	subscribe() {
		this.langChangedSubscription ??= cr(this.langChanged.bind(this));
	}
	unsubscribe() {
		this.langChangedSubscription != null && this.langChangedSubscription();
	}
	disconnected() {
		this.unsubscribe();
	}
	reconnected() {
		this.subscribe();
	}
}, R = ur(class extends ro {
	render(e, t, n) {
		return this.renderValue(() => I(e, t, n));
	}
}), io = class extends dr {
	constructor(e) {
		if (super(e), this.et = L, e.type !== lr.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
	}
	render(e) {
		if (e === L || e == null) return this.ft = void 0, this.et = e;
		if (e === mi) return e;
		if (typeof e != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
		if (e === this.et) return this.ft;
		this.et = e;
		let t = [e];
		return t.raw = t, this.ft = {
			_$litType$: this.constructor.resultType,
			strings: t,
			values: []
		};
	}
};
io.directiveName = "unsafeHTML", io.resultType = 1;
var ao;
{
	let e = ao ||= {};
	e.language = "language", e.system = "system", e.comma_decimal = "comma_decimal", e.decimal_comma = "decimal_comma", e.space_comma = "space_comma", e.none = "none";
}
var oo;
{
	let e = oo ||= {};
	e.language = "language", e.system = "system", e.am_pm = "12", e.twenty_four = "24";
}
var so;
{
	let e = so ||= {};
	e.local = "local", e.server = "server";
}
var co;
{
	let e = co ||= {};
	e.language = "language", e.system = "system", e.DMY = "DMY", e.MDY = "MDY", e.YMD = "YMD";
}
var lo;
{
	let e = lo ||= {};
	e.language = "language", e.monday = "monday", e.tuesday = "tuesday", e.wednesday = "wednesday", e.thursday = "thursday", e.friday = "friday", e.saturday = "saturday", e.sunday = "sunday";
}
var z = (e, t, n, r) => {
	r ||= {}, n ??= {};
	let i = new Event(t, {
		bubbles: r.bubbles === void 0 || r.bubbles,
		cancelable: !!r.cancelable,
		composed: r.composed === void 0 || r.composed
	});
	return i.detail = n, e.dispatchEvent(i), i;
}, uo = o`
  .card-config {
    padding: 16px;
  }

  .header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--card-divider-color);
  }

  .header-title {
    font-size: 24px;
    font-weight: bold;
    color: var(--primary-text-color, #dc143c);
  }

  .header-subtitle {
    font-size: 14px;
    color: var(--secondary-text-color);
    margin-top: 4px;
  }

  swissweather-editor-form {
    display: block;
    margin-bottom: 24px;
  }

  .preview {
    background: var(--card-background-color);
    border: 1px solid var(--divider-color);
    border-radius: 12px;
    padding: 20px;
    margin-top: 24px;
  }

  .preview-title {
    font-weight: 600;
    margin-bottom: 12px;
    color: var(--primary-text-color);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .preview-config {
    font-family: 'SFMono-Regular', 'Monaco', 'Consolas', monospace;
    font-size: 13px;
    color: var(--secondary-text-color);
    background: var(--code-editor-background-color, #f8f8f8);
    padding: 16px;
    border-radius: 8px;
    overflow-x: auto;
    white-space: pre-wrap;
    line-height: 1.4;
    border: 1px solid var(--divider-color);
  }
  .group {
    margin-bottom: 24px;
    padding: 16px 0 0 0;
    border-top: 1px solid var(--divider-color, #e0e0e0);
  }
  .group-title {
    font-size: 16px;
    font-weight: 600;
    color: var(--primary-text-color, #dc143c);
    margin-bottom: 8px;
    margin-top: 0;
  }
  .card-config {
    padding: 16px;
  }
  .header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--card-divider-color);
  }
  .header-title {
    font-size: 24px;
    font-weight: bold;
    color: var(--primary-text-color, #dc143c);
  }
  .header-subtitle {
    font-size: 14px;
    color: var(--secondary-text-color);
    margin-top: 4px;
  }
  swissweather-editor-form {
    display: block;
    margin-bottom: 24px;
  }
  .preview {
    background: var(--card-background-color);
    border: 1px solid var(--divider-color);
    border-radius: 12px;
    padding: 20px;
    margin-top: 24px;
  }
  .preview-title {
    font-weight: 600;
    margin-bottom: 12px;
    color: var(--primary-text-color);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .preview-config {
    font-family: 'SFMono-Regular', 'Monaco', 'Consolas', monospace;
    font-size: 13px;
    color: var(--secondary-text-color);
    background: var(--code-editor-background-color, #f8f8f8);
    padding: 16px;
    border-radius: 8px;
    overflow-x: auto;
    white-space: pre-wrap;
    line-height: 1.4;
    border: 1px solid var(--divider-color);
  }

  @media (max-width: 768px) {
    .card-config {
      padding: 12px;
    }
  }
`, fo = [
	"temperature",
	"precipitation",
	"sunshine",
	"wind",
	"forecast"
];
function po(e) {
	let t = Array.isArray(e) ? [...e] : [...fo];
	return t.includes("uv") || t.unshift("uv"), t;
}
function mo(e) {
	let t = Array.isArray(e.chartOrder) ? [...e.chartOrder] : [...fo];
	e.showUV === !0 && !t.includes("uv") && t.unshift("uv"), e.showForecast !== !1 && !t.includes("forecast") && t.push("forecast");
	let n = /* @__PURE__ */ new Set();
	e.showTemperature !== !1 && n.add("temperature"), e.showPrecipitation !== !1 && n.add("precipitation"), e.showSunshine !== !1 && n.add("sunshine"), e.showWind !== !1 && n.add("wind");
	let r = !1;
	return t.map((e) => {
		let t = n.has(e) && !r;
		return t && (r = !0), {
			chart: e,
			showHourlyTitle: t
		};
	});
}
// src/const.ts
var B = "swissweather", ho = `${B}-card`, go = `${ho}-editor`, V = [
	{
		name: "entity",
		required: !0,
		description: "config.descr.entity",
		selector: { entity: { domain: "weather" } }
	},
	{
		name: "location",
		description: "config.descr.location",
		selector: { text: {} }
	},
	{
		name: "show_location",
		description: "config.descr.show_location",
		selector: { boolean: {} }
	},
	{
		name: "wind_entity",
		description: "config.descr.wind_entity",
		selector: { entity: { domain: "sensor" } }
	},
	{
		name: "wind_direction_entity",
		description: "config.descr.wind_direction_entity",
		selector: { entity: { domain: "sensor" } }
	},
	{
		name: "sunshine_entity",
		description: "config.descr.sunshine_entity",
		selector: { entity: { domain: "sensor" } }
	},
	{
		name: "uv_entity",
		description: "uv.config.entity_hint",
		selector: { entity: { domain: "sensor" } }
	},
	{
		name: "uv_max_entity",
		description: "uv.config.max_entity_hint",
		selector: { entity: { domain: "sensor" } }
	},
	{
		name: "uv_reading_type",
		description: "uv.config.reading_type_hint",
		selector: { select: { options: [{
			value: "current",
			label: "uv.current"
		}, {
			value: "daily_max",
			label: "uv.daily_max"
		}] } }
	},
	{
		name: "show_uv",
		description: "uv.config.show_uv_hint",
		selector: { boolean: {} }
	},
	{
		name: "warning_entity",
		description: "warning.config.descr.warning_entity",
		selector: { entity: { domain: "sensor" } }
	},
	{
		name: "primary_warning_entity",
		description: "warning.config.descr.primary_warning_entity",
		selector: { entity: { domain: "sensor" } }
	},
	{
		name: "secondary_warning_entity",
		description: "warning.config.descr.secondary_warning_entity",
		selector: { entity: { domain: "sensor" } }
	},
	{
		name: "tertiary_warning_entity",
		description: "warning.config.descr.tertiary_warning_entity",
		selector: { entity: { domain: "sensor" } }
	},
	{
		name: "forecast_hours",
		description: "config.descr.forecast_hours",
		selector: { number: {
			min: 6,
			max: 18,
			step: 1
		} }
	},
	{
		name: "show_forecast",
		description: "config.descr.show_forecast",
		selector: { boolean: {} }
	},
	{
		name: "temperature_order",
		description: "config.descr.temperature_order",
		selector: { select: { options: [{
			value: "high_low",
			label: "config.temperature_order_high_low"
		}, {
			value: "low_high",
			label: "config.temperature_order_low_high"
		}] } }
	},
	{
		name: "show_precipitation",
		description: "config.descr.show_precipitation",
		selector: { boolean: {} }
	},
	{
		name: "show_temperature",
		description: "config.descr.show_temperature",
		selector: { boolean: {} }
	},
	{
		name: "show_sunshine",
		description: "config.descr.show_sunshine",
		selector: { boolean: {} }
	},
	{
		name: "show_wind",
		description: "config.descr.show_wind",
		selector: { boolean: {} }
	},
	{
		name: "enable_animate_weather_icons",
		description: "config.descr.enable_animate_weather_icons",
		selector: { boolean: {} }
	},
	{
		name: "show_warnings",
		description: "warning.config.descr.show_warnings",
		selector: { boolean: {} }
	},
	{
		name: "compact_mode",
		description: "config.descr.compact_mode",
		selector: { boolean: {} }
	},
	{
		name: "chart_order",
		description: "config.descr.chart_order",
		selector: { select: {
			multiple: !0,
			options: [
				{
					value: "temperature",
					label: "config.descr.temperature"
				},
				{
					value: "precipitation",
					label: "config.descr.precipitation"
				},
				{
					value: "sunshine",
					label: "config.descr.sunshine"
				},
				{
					value: "wind",
					label: "config.descr.wind"
				},
				{
					value: "forecast",
					label: "config.descr.forecast"
				}
			]
		} }
	}
];
// src/cards/full-card/swissweather-card-editor.ts
P({ loader: (e) => N(e) });
var _o = class extends E {
	constructor() {
		super(), this._computeLabel = (e) => ({
			entity: I("config.entity"),
			show_location: I("config.show_location"),
			sun_entity: I("config.sun_entity"),
			location: I("config.location"),
			wind_entity: I("config.wind_entity"),
			wind_direction_entity: I("config.wind_direction_entity"),
			sunshine_entity: I("config.sunshine_entity"),
			uv_entity: I("uv.config.entity"),
			uv_max_entity: I("uv.config.max_entity"),
			uv_reading_type: I("uv.config.reading_type"),
			show_uv: I("uv.config.show_uv"),
			warning_entity: I("warning.config.warning_entity"),
			primary_warning_entity: I("warning.config.primary_warning_entity"),
			secondary_warning_entity: I("warning.config.secondary_warning_entity"),
			tertiary_warning_entity: I("warning.config.tertiary_warning_entity"),
			show_forecast: I("config.show_forecast"),
			temperature_order: I("config.temperature_order"),
			forecast_hours: I("config.forecast_hours"),
			show_temperature: I("config.show_temperature"),
			show_precipitation: I("config.show_precipitation"),
			show_sunshine: I("config.show_sunshine"),
			show_warnings: I("warning.config.show_warnings"),
			show_wind: I("config.show_wind"),
			enable_animate_weather_icons: I("config.enable_animate_weather_icons"),
			compact_mode: I("config.compact_mode")
		})[e.name] || e.name, this._computeHelper = (e) => e.description ? I(e.description) : "";
	}
	setConfig(e) {
		let t = { ...e };
		for (let e of [
			"entity",
			"sun_entity",
			"wind_entity",
			"wind_direction_entity",
			"sunshine_entity",
			"uv_entity",
			"uv_max_entity",
			"warning_entity",
			"primary_warning_entity",
			"secondary_warning_entity",
			"tertiary_warning_entity"
		]) t[e] === "" && delete t[e];
		this._config = t, this.requestUpdate();
	}
	static {
		this.styles = uo;
	}
	render() {
		let e = [
			{
				key: "uv",
				label: I("uv.title")
			},
			{
				key: "temperature",
				label: I("config.chart_temperature") || "Temperature"
			},
			{
				key: "precipitation",
				label: I("config.chart_precipitation") || "Precipitation"
			},
			{
				key: "sunshine",
				label: I("config.chart_sunshine") || "Sunshine"
			},
			{
				key: "wind",
				label: I("config.chart_wind") || "Wind"
			},
			{
				key: "forecast",
				label: I("config.chart_forecast") || "Forecast"
			}
		], t = po(this._config?.chart_order);
		if (!this.hass) return C`<div>Loading...</div>`;
		F((this.hass.selectedLanguage || this.hass.language || "en").substring(0, 2));
		let n = {
			entity: typeof this._config?.entity == "string" ? this._config.entity : void 0,
			show_location: this._config?.show_location ?? !0,
			location: this._config?.location ?? "",
			sun_entity: typeof this._config?.sun_entity == "string" ? this._config.sun_entity : void 0,
			wind_entity: typeof this._config?.wind_entity == "string" ? this._config.wind_entity : void 0,
			wind_direction_entity: typeof this._config?.wind_direction_entity == "string" ? this._config.wind_direction_entity : void 0,
			sunshine_entity: typeof this._config?.sunshine_entity == "string" ? this._config.sunshine_entity : void 0,
			uv_entity: this._config?.uv_entity,
			uv_max_entity: this._config?.uv_max_entity,
			uv_reading_type: this._config?.uv_reading_type ?? "current",
			show_uv: this._config?.show_uv ?? !1,
			warning_entity: typeof this._config?.warning_entity == "string" ? this._config.warning_entity : void 0,
			primary_warning_entity: typeof this._config?.primary_warning_entity == "string" ? this._config.primary_warning_entity : void 0,
			secondary_warning_entity: typeof this._config?.secondary_warning_entity == "string" ? this._config.secondary_warning_entity : void 0,
			tertiary_warning_entity: typeof this._config?.tertiary_warning_entity == "string" ? this._config.tertiary_warning_entity : void 0,
			show_forecast: this._config?.show_forecast ?? !0,
			temperature_order: this._config?.temperature_order ?? "high_low",
			forecast_hours: this._config?.forecast_hours ?? 6,
			show_temperature: this._config?.show_temperature ?? !0,
			show_precipitation: this._config?.show_precipitation ?? !0,
			show_sunshine: this._config?.show_sunshine ?? !0,
			show_warnings: this._config?.show_warnings ?? !1,
			show_wind: this._config?.show_wind ?? !0,
			enable_animate_weather_icons: this._config?.enable_animate_weather_icons ?? !0,
			compact_mode: this._config?.compact_mode ?? !1
		}, r = V.find((e) => e.name === "temperature_order"), i = r ? {
			...r,
			selector: {
				...r.selector,
				select: {
					...r.selector.select,
					options: r.selector.select?.options.map((e) => ({
						...e,
						label: I(e.label)
					})) ?? []
				}
			}
		} : void 0;
		return C`
      <div class="card-config">
        <div class="header">
          <div>
            <div class="header-title">🌦️ SwissWeather Full Card</div>
          </div>
        </div>

        <!-- General -->
        <div class="group">
          <div class="group-title">${I("config.group_general") || "General"}</div>
          <swissweather-editor-form
            .hass=${this.hass}
            .data=${n}
            .schema=${[
			V.find((e) => e.name === "entity"),
			V.find((e) => e.name === "location"),
			V.find((e) => e.name === "show_location")
		].filter(Boolean)}
            .computeLabel=${this._computeLabel}
            .computeHelper=${this._computeHelper}
            @value-changed=${this._valueChanged}
          ></swissweather-editor-form>
        </div>

        <!-- Sensors -->
        <div class="group">
          <div class="group-title">${I("config.group_sensors") || "Sensors"}</div>
          <swissweather-editor-form
            .hass=${this.hass}
            .data=${n}
            .schema=${[
			V.find((e) => e.name === "primary_warning_entity"),
			V.find((e) => e.name === "secondary_warning_entity"),
			V.find((e) => e.name === "tertiary_warning_entity"),
			V.find((e) => e.name === "warning_entity"),
			V.find((e) => e.name === "precipitation_entity"),
			V.find((e) => e.name === "sun_entity"),
			V.find((e) => e.name === "sunshine_entity"),
			V.find((e) => e.name === "uv_entity"),
			V.find((e) => e.name === "uv_max_entity"),
			V.find((e) => e.name === "wind_entity"),
			V.find((e) => e.name === "wind_direction_entity")
		].filter(Boolean)}
            .computeLabel=${this._computeLabel}
            .computeHelper=${this._computeHelper}
            @value-changed=${this._valueChanged}
          ></swissweather-editor-form>
        </div>

        <!-- Display options -->
        <div class="group">
          <div class="group-title">${I("config.group_display") || "Display Options"}</div>
          <swissweather-editor-form
            .hass=${this.hass}
            .data=${n}
            .schema=${[
			V.find((e) => e.name === "forecast_hours"),
			V.find((e) => e.name === "show_forecast"),
			i,
			V.find((e) => e.name === "show_precipitation"),
			V.find((e) => e.name === "show_temperature"),
			V.find((e) => e.name === "show_sunshine"),
			V.find((e) => e.name === "show_wind"),
			V.find((e) => e.name === "show_uv"),
			{
				...V.find((e) => e.name === "uv_reading_type"),
				selector: { select: { options: [{
					value: "current",
					label: I("uv.current")
				}, {
					value: "daily_max",
					label: I("uv.daily_max")
				}] } }
			},
			V.find((e) => e.name === "enable_animate_weather_icons"),
			V.find((e) => e.name === "show_warnings"),
			V.find((e) => e.name === "compact_mode")
		].filter(Boolean)}
            .computeLabel=${this._computeLabel}
            .computeHelper=${this._computeHelper}
            @value-changed=${this._valueChanged}
          ></swissweather-editor-form>
        </div>
        <!-- Chart order -->
        <div class="group">
          <div class="group-title">${I("config.group_chart_order") || "Chart Order"}</div>
          <ul style="list-style:none;padding:0;margin:0;">
            ${t.map((n, r) => C` <li style="display:flex;align-items:center;margin-bottom:6px;">
                <span style="flex:1;">${e.find((e) => e.key === n)?.label || n}</span>
                <button
                  style="margin-left:8px;"
                  @click=${() => this._moveChart(r, -1)}
                  ?disabled=${r === 0}
                  title="${I("config.move_up") || "Up"}"
                >
                  ⬆️
                </button>
                <button
                  style="margin-left:2px;"
                  @click=${() => this._moveChart(r, 1)}
                  ?disabled=${r === t.length - 1}
                  title="${I("config.move_down") || "Down"}"
                >
                  ⬇️
                </button>
              </li>`)}
          </ul>
        </div>
        <!-- Configuration Preview -->
        ${this._config?.entity ? C`
                <div class="preview">
                  <div class="preview-title">📋 YAML-Config</div>
                  <div class="preview-config">${this._renderConfigPreview()}</div>
                </div>
              ` : ""}
      </div>
    `;
	}
	_moveChart(e, t) {
		if (!this._config) return;
		let n = po(this._config.chart_order), r = e + t;
		if (r < 0 || r >= n.length) return;
		let i = n[e];
		n[e] = n[r], n[r] = i, this._config = {
			...this._config,
			chart_order: n
		}, z(this, "config-changed", { config: this._config }), this.requestUpdate();
	}
	_renderConfigPreview() {
		let e = { ...this._config };
		return e.type ||= "custom:swissweather-card", Object.keys(e).forEach((t) => {
			(e[t] === void 0 || e[t] === "") && delete e[t];
		}), Object.entries(e).map(([e, t]) => typeof t == "string" ? `${e}: "${t}"` : `${e}: ${t}`).join("\n");
	}
	_valueChanged(e) {
		if (this._config ||= {
			type: ho,
			entity: "",
			location: "Schweiz",
			show_forecast: !0,
			show_temperature: !0,
			show_precipitation: !0,
			show_sunshine: !0,
			show_warnings: !0,
			show_wind: !0,
			forecast_hours: 6,
			enable_animate_weather_icons: !0,
			show_location: !0,
			sun_entity: "sun.sun",
			compact_mode: !1
		}, e.type === "value-changed") {
			let t = {};
			this._config && this._config.chart_order !== void 0 && (t.chart_order = this._config.chart_order);
			let { ...n } = e.detail.value || {}, r = {
				...this._config,
				...n,
				...t,
				type: "custom:swissweather-card"
			};
			if (r.show_forecast !== !1) {
				let e = Array.isArray(r.chart_order) ? [...r.chart_order] : [
					"temperature",
					"precipitation",
					"sunshine",
					"wind",
					"forecast"
				];
				e.includes("forecast") || e.push("forecast"), r.chart_order = e;
			}
			Object.keys(r).forEach((e) => {
				(r[e] === "" || r[e] === void 0) && delete r[e];
			}), this._config = r, z(this, "config-changed", { config: this._config });
		}
	}
};
j([O({ attribute: !1 }), A("design:type", Object)], _o.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], _o.prototype, "lovelace", void 0), j([O({ attribute: !1 }), A("design:type", Object)], _o.prototype, "_config", void 0), _o = j([D(go), A("design:paramtypes", [])], _o);
// src/utils/warnings/styles.ts
var es = o`
  .warning-section.danger,
  .warning-section.severe {
    --primary-text-color: #1f2937;
    color: var(--primary-text-color);
  }

  .warning-section.danger {
    background: linear-gradient(90deg, #f8d7da 0%, #f5c6cb 100%);
    border-color: var(--danger-border-color, #f1aeb5);
  }

  .warning-section.severe {
    background: linear-gradient(90deg, #ffeaa7 0%, #fdcb6e 100%);
    border-color: var(--severe-border-color, #e17055);
  }
`, ts = o`
  :host {
    display: block;
    background: var(--ha-card-background, var(--card-background-color, #fff));
    border-radius: 16px;
    padding: 20px;
    box-shadow: var(--ha-card-box-shadow, 0 4px 20px var(--box-shadow-color, rgba(0, 0, 0, 0.1)));
    font-family: var(
      --primary-font-family,
      -apple-system,
      BlinkMacSystemFont,
      'Segoe UI',
      Roboto,
      sans-serif
    );
    color: var(--primary-text-color, #fff);
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    border-bottom: 2px solid var(--divider-color, #dc143c);
    padding-bottom: 15px;
  }

  .hourly-forecast-title {
    display: flex;
    align-items: center;
    gap: 8px;
    padding-top: 24px;
    margin-bottom: 10px;
    font-size: 16px;
    font-weight: bold;
  }

  .location {
    font-size: 24px;
    font-weight: bold;
    color: var(--primary-text-color, #fff);
  }

  .warning-section {
    border: 1px solid var(--warning-border-color, #ffeaa7);
    border-radius: 12px;
    padding: 15px;
    margin-bottom: 20px;
  }

  ${es}

  .warning-icon {
    font-size: 24px;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
  }

  .current-weather {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 20px;
    margin-bottom: 25px;
  }

  .current-temp {
    font-size: 48px;
    font-weight: 300;
    color: var(--primary-text-color, #fff);
    line-height: 1;
  }

  .current-details {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-end;
    gap: 8px;
  }

  .weather-icon {
    font-size: 64px;
    margin-bottom: 10px;
  }

  .condition {
    font-size: 16px;
    color: var(--primary-text-color, #fff);
    text-align: right;
  }

  .metrics-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 15px;
    margin-bottom: 25px;
  }
  .metrics-table {
    display: flex;
    flex-direction: row;
    align-items: stretch;
  }
  .metrics-table .metric-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    background: none;
    border: none;
    min-width: 0;
    box-shadow: none;
    transition: none;
  }
  .metrics-table .metric-card:hover {
    background: none;
    border: none;
    box-shadow: none;
    transform: none;
  }
  .metrics-table > .metric-card > .metric-icon {
    margin-bottom: 0;
    margin-right: 8px;
  }
  .metrics-table > .metric-card > .wind-compass {
    min-width: 16px;
    width: 16px;
    height: 16px;
    margin: 13px auto 8px;
    margin-right: 8px;
  }
  .metrics-table > .metric-card > .metric-value {
    font-size: 12px;
    font-weight: bold;
    color: var(--primary-text-color, #2c3e50);
    margin-bottom: 0;
    margin-right: 8px;
  }

  .metric-card {
    background: var(--card-background-color, rgba(255, 255, 255, 0.7));
    border-radius: 12px;
    padding: 15px;
    text-align: center;
    border: 1px solid var(--border-color, rgba(220, 20, 60, 0.1));
    transition: transform 0.2s ease;
  }

  .metric-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px var(--box-shadow-color, rgba(0, 0, 0, 0.15));
  }

  .metric-icon {
    font-size: 24px;
    margin-bottom: 8px;
    color: var(--state-icon-color, #dc143c);
  }

  .metric-value {
    font-size: 20px;
    font-weight: bold;
    color: var(--primary-text-color, #2c3e50);
    margin-bottom: 4px;
  }

  .metric-label {
    font-size: 12px;
    color: var(--secondary-text-color, #7f8c8d);
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  .wind-compass {
    width: 24px;
    height: 24px;
    border: 2px solid var(--state-icon-color, #dc143c);
    border-radius: 50%;
    position: relative;
    margin: 0 auto 10px;
  }

  .wind-arrow {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 2px;
    height: 8px;
    background: var(--state-icon-color, #dc143c);
    transform-origin: bottom center;
    transform: translate(-50%, -100%);
  }

  .wind-arrow::after {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    width: 0;
    height: 0;
    border-left: 4px solid transparent;
    border-right: 4px solid transparent;
    border-bottom: 8px solid var(--state-icon-color, #dc143c);
    transform: translateX(-50%);
  }

  @media (max-width: 768px) {
    :host {
      padding: 15px;
    }

    .metrics-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
`;
// src/charts/index.ts
function ns(e, t) {
	let n = new Date(e), r = typeof t == "string" ? t.replace(/_/g, "-") : "en";
	try {
		return n.toLocaleDateString(r, { weekday: "short" });
	} catch {
		return n.toLocaleDateString("en", { weekday: "short" });
	}
}
// src/icons/clear-night.svg
var rs = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='21.92'%20x2='38.52'%20y1='18.75'%20y2='47.52'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%2386c3db'/%3e%3cstop%20offset='.45'%20stop-color='%2386c3db'/%3e%3cstop%20offset='1'%20stop-color='%235eafcf'/%3e%3canimateTransform%20attributeName='gradientTransform'%20dur='10s'%20repeatCount='indefinite'%20type='rotate'%20values='5%2032%2032;%20-15%2032%2032;%205%2032%2032'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20fill='url(%23a)'%20stroke='%2372b9d5'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='.5'%20d='M46.66%2036.2a16.66%2016.66%200%2001-16.78-16.55%2016.29%2016.29%200%2001.55-4.15A16.56%2016.56%200%201048.5%2036.1c-.61.06-1.22.1-1.84.1z'%3e%3canimateTransform%20attributeName='transform'%20dur='10s'%20repeatCount='indefinite'%20type='rotate'%20values='-5%2032%2032;%2015%2032%2032;%20-5%2032%2032'/%3e%3c/path%3e%3c/svg%3e", is = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='22.56'%20x2='39.2'%20y1='21.96'%20y2='50.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='.45'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='1'%20stop-color='%23deeafb'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20fill='url(%23a)'%20stroke='%23e6effc'%20stroke-miterlimit='10'%20stroke-width='.5'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'%3e%3canimateTransform%20attributeName='transform'%20dur='7s'%20repeatCount='indefinite'%20type='translate'%20values='-3%200;%203%200;%20-3%200'/%3e%3c/path%3e%3c/svg%3e", as = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='16.5'%20x2='21.5'%20y1='19.67'%20y2='28.33'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23fbbf24'/%3e%3cstop%20offset='.45'%20stop-color='%23fbbf24'/%3e%3cstop%20offset='1'%20stop-color='%23f59e0b'/%3e%3c/linearGradient%3e%3clinearGradient%20id='b'%20x1='22.56'%20x2='39.2'%20y1='21.96'%20y2='50.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='.45'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='1'%20stop-color='%23deeafb'/%3e%3c/linearGradient%3e%3c/defs%3e%3ccircle%20cx='19'%20cy='24'%20r='5'%20fill='url(%23a)'%20stroke='%23f8af18'%20stroke-miterlimit='10'%20stroke-width='.5'/%3e%3cpath%20fill='none'%20stroke='%23fbbf24'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M19%2015.67V12.5m0%2023v-3.17m5.89-14.22l2.24-2.24M10.87%2032.13l2.24-2.24m0-11.78l-2.24-2.24m16.26%2016.26l-2.24-2.24M7.5%2024h3.17m19.83%200h-3.17'%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2019%2024;%20360%2019%2024'/%3e%3c/path%3e%3cpath%20fill='url(%23b)'%20stroke='%23e6effc'%20stroke-miterlimit='10'%20stroke-width='.5'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3c/svg%3e", os = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='13.58'%20x2='24.15'%20y1='15.57'%20y2='33.87'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%2386c3db'/%3e%3cstop%20offset='.45'%20stop-color='%2386c3db'/%3e%3cstop%20offset='1'%20stop-color='%235eafcf'/%3e%3canimateTransform%20attributeName='gradientTransform'%20dur='10s'%20repeatCount='indefinite'%20type='rotate'%20values='10%2019.22%2024.293;%20-10%2019.22%2024.293;%2010%2019.22%2024.293'/%3e%3c/linearGradient%3e%3clinearGradient%20id='b'%20x1='22.56'%20x2='39.2'%20y1='21.96'%20y2='50.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='.45'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='1'%20stop-color='%23deeafb'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20fill='url(%23a)'%20stroke='%2372b9d5'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='.5'%20d='M29.33%2026.68a10.61%2010.61%200%2001-10.68-10.54A10.5%2010.5%200%200119%2013.5a10.54%2010.54%200%201011.5%2013.11%2011.48%2011.48%200%2001-1.17.07z'%3e%3canimateTransform%20attributeName='transform'%20dur='10s'%20repeatCount='indefinite'%20type='rotate'%20values='-10%2019.22%2024.293;%2010%2019.22%2024.293;%20-10%2019.22%2024.293'/%3e%3c/path%3e%3cpath%20fill='url(%23b)'%20stroke='%23e6effc'%20stroke-miterlimit='10'%20stroke-width='.5'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3c/svg%3e", ss = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='b'%20x1='22.56'%20x2='39.2'%20y1='21.96'%20y2='50.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='.45'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='1'%20stop-color='%23deeafb'/%3e%3c/linearGradient%3e%3clinearGradient%20id='a'%20x1='27.5'%20x2='36.5'%20y1='50.21'%20y2='65.79'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23d4d7dd'/%3e%3cstop%20offset='.45'%20stop-color='%23d4d7dd'/%3e%3cstop%20offset='1'%20stop-color='%23bec1c6'/%3e%3c/linearGradient%3e%3clinearGradient%20id='c'%20y1='44.21'%20y2='59.79'%20xlink:href='%23a'/%3e%3c/defs%3e%3cpath%20fill='url(%23b)'%20stroke='%23e6effc'%20stroke-miterlimit='10'%20stroke-width='.5'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3cpath%20fill='none'%20stroke='url(%23a)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M17%2058h30'%3e%3canimateTransform%20attributeName='transform'%20begin='0s'%20dur='5s'%20repeatCount='indefinite'%20type='translate'%20values='-4%200;%204%200;%20-4%200'/%3e%3c/path%3e%3cpath%20fill='none'%20stroke='url(%23c)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M17%2052h30'%3e%3canimateTransform%20attributeName='transform'%20begin='-4s'%20dur='5s'%20repeatCount='indefinite'%20type='translate'%20values='-4%200;%204%200;%20-4%200'/%3e%3c/path%3e%3c/svg%3e", cs = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='b'%20x1='22.56'%20x2='39.2'%20y1='21.96'%20y2='50.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='.45'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='1'%20stop-color='%23deeafb'/%3e%3c/linearGradient%3e%3clinearGradient%20id='a'%20x1='23.25'%20x2='24.75'%20y1='43.7'%20y2='46.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%2386c3db'/%3e%3cstop%20offset='.45'%20stop-color='%2386c3db'/%3e%3cstop%20offset='1'%20stop-color='%235eafcf'/%3e%3c/linearGradient%3e%3clinearGradient%20id='c'%20x1='30.25'%20x2='31.75'%20y1='43.7'%20y2='46.3'%20xlink:href='%23a'/%3e%3clinearGradient%20id='d'%20x1='37.25'%20x2='38.75'%20y1='43.7'%20y2='46.3'%20xlink:href='%23a'/%3e%3c/defs%3e%3cpath%20fill='url(%23b)'%20stroke='%23e6effc'%20stroke-miterlimit='10'%20stroke-width='.5'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3cpath%20fill='url(%23a)'%20d='M24%2043.5a1.5%201.5%200%20101.5%201.5%201.5%201.5%200%2000-1.5-1.5z'%3e%3canimateTransform%20attributeName='transform'%20dur='0.6s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2018;%20-4%2014'/%3e%3canimate%20attributeName='opacity'%20dur='0.6s'%20repeatCount='indefinite'%20values='1;1;0'/%3e%3c/path%3e%3cpath%20fill='url(%23c)'%20d='M31%2043.5a1.5%201.5%200%20101.5%201.5%201.5%201.5%200%2000-1.5-1.5z'%3e%3canimateTransform%20attributeName='transform'%20begin='-0.4s'%20dur='0.6s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2018;%20-4%2014'/%3e%3canimate%20attributeName='opacity'%20begin='-0.4s'%20dur='0.6s'%20repeatCount='indefinite'%20values='1;1;0'/%3e%3c/path%3e%3cpath%20fill='url(%23d)'%20d='M38%2043.5a1.5%201.5%200%20101.5%201.5%201.5%201.5%200%2000-1.5-1.5z'%3e%3canimateTransform%20attributeName='transform'%20begin='-0.2s'%20dur='0.6s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2018;%20-4%2014'/%3e%3canimate%20attributeName='opacity'%20begin='-0.2s'%20dur='0.6s'%20repeatCount='indefinite'%20values='1;1;0'/%3e%3c/path%3e%3c/svg%3e", ls = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='b'%20x1='22.56'%20x2='39.2'%20y1='21.96'%20y2='50.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='.45'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='1'%20stop-color='%23deeafb'/%3e%3c/linearGradient%3e%3clinearGradient%20id='a'%20x1='22.53'%20x2='25.47'%20y1='42.95'%20y2='48.05'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%234286ee'/%3e%3cstop%20offset='.45'%20stop-color='%234286ee'/%3e%3cstop%20offset='1'%20stop-color='%230950bc'/%3e%3c/linearGradient%3e%3clinearGradient%20id='c'%20x1='29.53'%20x2='32.47'%20y1='42.95'%20y2='48.05'%20xlink:href='%23a'/%3e%3clinearGradient%20id='d'%20x1='36.53'%20x2='39.47'%20y1='42.95'%20y2='48.05'%20xlink:href='%23a'/%3e%3clinearGradient%20id='e'%20x1='26.74'%20x2='35.76'%20y1='37.88'%20y2='53.52'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23f7b23b'/%3e%3cstop%20offset='.45'%20stop-color='%23f7b23b'/%3e%3cstop%20offset='1'%20stop-color='%23f59e0b'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20fill='url(%23b)'%20stroke='%23e6effc'%20stroke-miterlimit='10'%20stroke-width='.5'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3cpath%20fill='none'%20stroke='url(%23a)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M24.39%2043.03l-.78%204.94'%3e%3canimateTransform%20attributeName='transform'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/path%3e%3cpath%20fill='none'%20stroke='url(%23c)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M31.39%2043.03l-.78%204.94'%3e%3canimateTransform%20attributeName='transform'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/path%3e%3cpath%20fill='none'%20stroke='url(%23d)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M38.39%2043.03l-.78%204.94'%3e%3canimateTransform%20attributeName='transform'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/path%3e%3cpath%20fill='url(%23e)'%20stroke='%23f6a823'%20stroke-miterlimit='10'%20stroke-width='.5'%20d='M30%2036l-4%2012h4l-2%2010%2010-14h-6l4-8h-6z'%3e%3canimate%20attributeName='opacity'%20dur='2s'%20repeatCount='indefinite'%20values='1;%201;%201;%201;%201;%201;%200.1;%201;%200.1;%201;%201;%200.1;%201;%200.1;%201'/%3e%3c/path%3e%3c/svg%3e", us = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='22.56'%20x2='39.2'%20y1='21.96'%20y2='50.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='.45'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='1'%20stop-color='%23deeafb'/%3e%3c/linearGradient%3e%3clinearGradient%20id='b'%20x1='26.74'%20x2='35.76'%20y1='37.88'%20y2='53.52'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23f7b23b'/%3e%3cstop%20offset='.45'%20stop-color='%23f7b23b'/%3e%3cstop%20offset='1'%20stop-color='%23f59e0b'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20fill='url(%23a)'%20stroke='%23e6effc'%20stroke-miterlimit='10'%20stroke-width='.5'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3cpath%20fill='url(%23b)'%20stroke='%23f6a823'%20stroke-miterlimit='10'%20stroke-width='.5'%20d='M30%2036l-4%2012h4l-2%2010%2010-14h-6l4-8h-6z'%3e%3canimate%20attributeName='opacity'%20dur='2s'%20repeatCount='indefinite'%20values='1;%201;%201;%201;%201;%201;%200.1;%201;%200.1;%201;%201;%200.1;%201;%200.1;%201'/%3e%3c/path%3e%3c/svg%3e", ds = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='b'%20x1='22.56'%20x2='39.2'%20y1='21.96'%20y2='50.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='.45'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='1'%20stop-color='%23deeafb'/%3e%3c/linearGradient%3e%3clinearGradient%20id='a'%20x1='22.53'%20x2='25.47'%20y1='42.95'%20y2='48.05'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%234286ee'/%3e%3cstop%20offset='.45'%20stop-color='%234286ee'/%3e%3cstop%20offset='1'%20stop-color='%230950bc'/%3e%3c/linearGradient%3e%3clinearGradient%20id='c'%20x1='29.53'%20x2='32.47'%20y1='42.95'%20y2='48.05'%20xlink:href='%23a'/%3e%3clinearGradient%20id='d'%20x1='36.53'%20x2='39.47'%20y1='42.95'%20y2='48.05'%20xlink:href='%23a'/%3e%3c/defs%3e%3cpath%20fill='url(%23b)'%20stroke='%23e6effc'%20stroke-miterlimit='10'%20stroke-width='.5'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3cpath%20fill='none'%20stroke='url(%23a)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M24.39%2043.03l-.78%204.94'%3e%3canimateTransform%20attributeName='transform'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/path%3e%3cpath%20fill='none'%20stroke='url(%23c)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M31.39%2043.03l-.78%204.94'%3e%3canimateTransform%20attributeName='transform'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/path%3e%3cpath%20fill='none'%20stroke='url(%23d)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M38.39%2043.03l-.78%204.94'%3e%3canimateTransform%20attributeName='transform'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/path%3e%3c/svg%3e", fs = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='b'%20x1='22.56'%20x2='39.2'%20y1='21.96'%20y2='50.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='.45'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='1'%20stop-color='%23deeafb'/%3e%3c/linearGradient%3e%3clinearGradient%20id='a'%20x1='30.12'%20x2='31.88'%20y1='43.48'%20y2='46.52'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%2386c3db'/%3e%3cstop%20offset='.45'%20stop-color='%2386c3db'/%3e%3cstop%20offset='1'%20stop-color='%235eafcf'/%3e%3c/linearGradient%3e%3clinearGradient%20id='c'%20x1='29.67'%20x2='32.33'%20y1='42.69'%20y2='47.31'%20xlink:href='%23a'/%3e%3clinearGradient%20id='d'%20x1='23.12'%20x2='24.88'%20y1='43.48'%20y2='46.52'%20xlink:href='%23a'/%3e%3clinearGradient%20id='e'%20x1='22.67'%20x2='25.33'%20y1='42.69'%20y2='47.31'%20xlink:href='%23a'/%3e%3clinearGradient%20id='f'%20x1='37.12'%20x2='38.88'%20y1='43.48'%20y2='46.52'%20xlink:href='%23a'/%3e%3clinearGradient%20id='g'%20x1='36.67'%20x2='39.33'%20y1='42.69'%20y2='47.31'%20xlink:href='%23a'/%3e%3c/defs%3e%3cpath%20fill='url(%23b)'%20stroke='%23e6effc'%20stroke-miterlimit='10'%20stroke-width='.5'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3cg%3e%3ccircle%20cx='31'%20cy='45'%20r='1.25'%20fill='none'%20stroke='url(%23a)'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='url(%23c)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M33.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M31%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='-1%20-6;%201%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2031%2045;%20360%2031%2045'/%3e%3canimate%20attributeName='opacity'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='24'%20cy='45'%20r='1.25'%20fill='none'%20stroke='url(%23d)'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='url(%23e)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M26.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M24%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2024%2045;%20360%2024%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='38'%20cy='45'%20r='1.25'%20fill='none'%20stroke='url(%23f)'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='url(%23g)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M40.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M38%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2038%2045;%20360%2038%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3c/svg%3e", ps = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='c'%20x1='22.56'%20x2='39.2'%20y1='21.96'%20y2='50.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='.45'%20stop-color='%23f3f7fe'/%3e%3cstop%20offset='1'%20stop-color='%23deeafb'/%3e%3c/linearGradient%3e%3clinearGradient%20id='a'%20x1='23.12'%20x2='24.88'%20y1='43.48'%20y2='46.52'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%2386c3db'/%3e%3cstop%20offset='.45'%20stop-color='%2386c3db'/%3e%3cstop%20offset='1'%20stop-color='%235eafcf'/%3e%3c/linearGradient%3e%3clinearGradient%20id='d'%20x1='22.67'%20x2='25.33'%20y1='42.69'%20y2='47.31'%20xlink:href='%23a'/%3e%3clinearGradient%20id='e'%20x1='37.12'%20x2='38.88'%20y1='43.48'%20y2='46.52'%20xlink:href='%23a'/%3e%3clinearGradient%20id='f'%20x1='36.67'%20x2='39.33'%20y1='42.69'%20y2='47.31'%20xlink:href='%23a'/%3e%3clinearGradient%20id='b'%20x1='23.31'%20x2='24.69'%20y1='44.3'%20y2='46.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%234286ee'/%3e%3cstop%20offset='.45'%20stop-color='%234286ee'/%3e%3cstop%20offset='1'%20stop-color='%230950bc'/%3e%3c/linearGradient%3e%3clinearGradient%20id='g'%20x1='30.31'%20x2='31.69'%20y1='44.3'%20y2='46.7'%20xlink:href='%23b'/%3e%3clinearGradient%20id='h'%20x1='37.31'%20x2='38.69'%20y1='44.3'%20y2='46.7'%20xlink:href='%23b'/%3e%3c/defs%3e%3cpath%20fill='url(%23c)'%20stroke='%23e6effc'%20stroke-miterlimit='10'%20stroke-width='.5'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3cg%3e%3ccircle%20cx='24'%20cy='45'%20r='1.25'%20fill='none'%20stroke='url(%23a)'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='url(%23d)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M26.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M24%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2024%2045;%20360%2024%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='38'%20cy='45'%20r='1.25'%20fill='none'%20stroke='url(%23e)'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='url(%23f)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M40.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M38%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2038%2045;%20360%2038%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cpath%20fill='none'%20stroke='url(%23b)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M24.08%2045.01l-.16.98'%3e%3canimateTransform%20attributeName='transform'%20dur='1.5s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20dur='1.5s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/path%3e%3cpath%20fill='none'%20stroke='url(%23g)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M31.08%2045.01l-.16.98'%3e%3canimateTransform%20attributeName='transform'%20begin='-0.5s'%20dur='1.5s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.5s'%20dur='1.5s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/path%3e%3cpath%20fill='none'%20stroke='url(%23h)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M38.08%2045.01l-.16.98'%3e%3canimateTransform%20attributeName='transform'%20begin='-1s'%20dur='1.5s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-1s'%20dur='1.5s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/path%3e%3c/svg%3e", ms = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='21.97'%20x2='42.03'%20y1='14.63'%20y2='49.37'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23d4d7dd'/%3e%3cstop%20offset='.45'%20stop-color='%23d4d7dd'/%3e%3cstop%20offset='1'%20stop-color='%23bec1c6'/%3e%3canimateTransform%20attributeName='gradientTransform'%20dur='1s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2032%2032;%20360%2032%2032'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20fill='none'%20stroke='url(%23a)'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M43%2032a11%2011%200%2011-11-11%2011%2011%200%200111%2011zM25%2014.61l-.48%201a33.68%2033.68%200%2000-3.42%2017.82h0M39%2049.39l.48-1a33.68%2033.68%200%20003.42-17.82h0'%3e%3canimateTransform%20attributeName='transform'%20dur='1s'%20repeatCount='indefinite'%20type='rotate'%20values='360%2032%2032;%200%2032%2032'/%3e%3c/path%3e%3c/svg%3e", hs = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='27.56'%20x2='38.27'%20y1='17.64'%20y2='36.19'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23d4d7dd'/%3e%3cstop%20offset='.45'%20stop-color='%23d4d7dd'/%3e%3cstop%20offset='1'%20stop-color='%23bec1c6'/%3e%3c/linearGradient%3e%3clinearGradient%20id='b'%20x1='19.96'%20x2='31.37'%20y1='29.03'%20y2='48.8'%20xlink:href='%23a'/%3e%3c/defs%3e%3cpath%20fill='none'%20stroke='url(%23a)'%20stroke-dasharray='35%2022'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M43.64%2020a5%205%200%20113.61%208.46h-35.5'%3e%3canimate%20attributeName='stroke-dashoffset'%20dur='2s'%20repeatCount='indefinite'%20values='-57;%2057'/%3e%3c/path%3e%3cpath%20fill='none'%20stroke='url(%23b)'%20stroke-dasharray='24%2015'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M29.14%2044a5%205%200%20103.61-8.46h-21'%3e%3canimate%20attributeName='stroke-dashoffset'%20begin='-1.5s'%20dur='2s'%20repeatCount='indefinite'%20values='-39;%2039'/%3e%3c/path%3e%3c/svg%3e", gs = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='26.75'%20x2='37.25'%20y1='22.91'%20y2='41.09'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23fbbf24'/%3e%3cstop%20offset='.45'%20stop-color='%23fbbf24'/%3e%3cstop%20offset='1'%20stop-color='%23f59e0b'/%3e%3c/linearGradient%3e%3c/defs%3e%3ccircle%20cx='32'%20cy='32'%20r='10.5'%20fill='url(%23a)'%20stroke='%23f8af18'%20stroke-miterlimit='10'%20stroke-width='.5'/%3e%3cpath%20fill='none'%20stroke='%23fbbf24'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M32%2015.71V9.5m0%2045v-6.21m11.52-27.81l4.39-4.39M16.09%2047.91l4.39-4.39m0-23l-4.39-4.39m31.82%2031.78l-4.39-4.39M15.71%2032H9.5m45%200h-6.21'%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2032%2032;%20360%2032%2032'/%3e%3c/path%3e%3c/svg%3e", _s = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20viewBox='0%200%20512%20512'%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='52.7'%20x2='133.4'%20y1='9.6'%20y2='149.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%239ca3af'/%3e%3cstop%20offset='.5'%20stop-color='%239ca3af'/%3e%3cstop%20offset='1'%20stop-color='%236b7280'/%3e%3c/linearGradient%3e%3clinearGradient%20id='b'%20x1='99.5'%20x2='232.6'%20y1='30.7'%20y2='261.4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%236b7280'/%3e%3cstop%20offset='.5'%20stop-color='%236b7280'/%3e%3cstop%20offset='1'%20stop-color='%234b5563'/%3e%3c/linearGradient%3e%3clinearGradient%20id='c'%20x1='1381.3'%20x2='1399.5'%20y1='-1144.7'%20y2='-1097.4'%20gradientTransform='rotate(-9%208002.567%208233.063)'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%230b65ed'/%3e%3cstop%20offset='.5'%20stop-color='%230a5ad4'/%3e%3cstop%20offset='1'%20stop-color='%230950bc'/%3e%3c/linearGradient%3e%3clinearGradient%20xlink:href='%23c'%20id='d'%20x1='1436.7'%20x2='1454.9'%20y1='-1137'%20y2='-1089.7'%20gradientTransform='rotate(-9%208009.537%208233.037)'/%3e%3clinearGradient%20xlink:href='%23c'%20id='e'%20x1='1492.1'%20x2='1510.3'%20y1='-1129.3'%20y2='-1082.1'%20gradientTransform='rotate(-9%208016.566%208233.078)'/%3e%3csymbol%20id='g'%20viewBox='0%200%20200.3%20126.1'%3e%3cpath%20fill='url(%23a)'%20stroke='%23848b98'%20stroke-miterlimit='10'%20d='M.5%2093.2a32.4%2032.4%200%200032.4%2032.4h129.8v-.1l2.3.1a34.8%2034.8%200%20006.5-68.9%2032.4%2032.4%200%2000-48.5-33%2048.6%2048.6%200%2000-88.6%2037.1h-1.5A32.4%2032.4%200%2000.5%2093.1Z'/%3e%3c/symbol%3e%3csymbol%20id='h'%20viewBox='0%200%20350%20222'%3e%3cpath%20fill='url(%23b)'%20stroke='%235b6472'%20stroke-miterlimit='10'%20stroke-width='6'%20d='m291%20107-2.5.1A83.9%2083.9%200%2000135.6%2043%2056%2056%200%200051%2091a56.6%2056.6%200%2000.8%209A60%2060%200%200063%20219l4-.2v.2h224a56%2056%200%20000-112Z'/%3e%3c/symbol%3e%3csymbol%20id='f'%20overflow='visible'%20viewBox='0%200%20398%20222'%3e%3cuse%20xlink:href='%23g'%20width='200.3'%20height='126.1'%20transform='translate(198%2027)'%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='6s'%20repeatCount='indefinite'%20type='translate'%20values='-9%200;%209%200;%20-9%200'/%3e%3c/use%3e%3cuse%20xlink:href='%23h'%20width='350'%20height='222'%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='6s'%20repeatCount='indefinite'%20type='translate'%20values='-18%200;%2018%200;%20-18%200'/%3e%3c/use%3e%3c/symbol%3e%3csymbol%20id='i'%20overflow='visible'%20viewBox='0%200%20129%2057'%3e%3cpath%20fill='url(%23c)'%20stroke='%230a5ad4'%20stroke-miterlimit='10'%20d='M8.5%2056.5a8%208%200%2001-8-8v-40a8%208%200%200116%200v40a8%208%200%2001-8%208Z'%20opacity='0'%3e%3canimateTransform%20id='x1'%20additive='sum'%20attributeName='transform'%20begin='0s;%20x1.end+.33s'%20dur='.67s'%20type='translate'%20values='0%20-60;%200%2060'/%3e%3canimate%20id='y1'%20attributeName='opacity'%20begin='0s;%20y1.end+.33s'%20dur='.67s'%20keyTimes='0;%20.25;%201'%20values='0;%201;%200'/%3e%3c/path%3e%3cpath%20fill='url(%23d)'%20stroke='%230a5ad4'%20stroke-miterlimit='10'%20d='M64.5%2056.5a8%208%200%2001-8-8v-40a8%208%200%200116%200v40a8%208%200%2001-8%208Z'%20opacity='0'%3e%3canimateTransform%20id='x2'%20additive='sum'%20attributeName='transform'%20begin='.33s;%20x2.end+.33s'%20dur='.67s'%20type='translate'%20values='0%20-60;%200%2060'/%3e%3canimate%20id='y2'%20attributeName='opacity'%20begin='.33s;%20y2.end+.33s'%20dur='.67s'%20keyTimes='0;%20.25;%201'%20values='0;%201;%200'/%3e%3c/path%3e%3cpath%20fill='url(%23e)'%20stroke='%230a5ad4'%20stroke-miterlimit='10'%20d='M120.5%2056.5a8%208%200%2001-8-8v-40a8%208%200%200116%200v40a8%208%200%2001-8%208Z'%20opacity='0'%3e%3canimateTransform%20id='x3'%20additive='sum'%20attributeName='transform'%20begin='-.33s;%20x3.end+.33s'%20dur='.67s'%20type='translate'%20values='0%20-60;%200%2060'/%3e%3canimate%20id='y3'%20attributeName='opacity'%20begin='-.33s;%20y3.end+.33s'%20dur='.67s'%20keyTimes='0;%20.25;%201'%20values='0;%201;%200'/%3e%3c/path%3e%3c/symbol%3e%3c/defs%3e%3cuse%20xlink:href='%23f'%20width='398'%20height='222'%20transform='translate(68.84%20145)'/%3e%3cuse%20xlink:href='%23i'%20width='129'%20height='57'%20transform='translate(191.5%20343.5)'/%3e%3c/svg%3e", ec = "M6,19A5,5 0 0,1 1,14A5,5 0 0,1 6,9C7,6.65 9.3,5 12,5C15.43,5 18.24,7.66 18.5,11.03L19,11A4,4 0 0,1 23,15A4,4 0 0,1 19,19H6M19,13H17V12A5,5 0 0,0 12,7C9.5,7 7.45,8.82 7.06,11.19C6.73,11.07 6.37,11 6,11A3,3 0 0,0 3,14A3,3 0 0,0 6,17H19A2,2 0 0,0 21,15A2,2 0 0,0 19,13Z", tc = "M3,15H13A1,1 0 0,1 14,16A1,1 0 0,1 13,17H3A1,1 0 0,1 2,16A1,1 0 0,1 3,15M16,15H21A1,1 0 0,1 22,16A1,1 0 0,1 21,17H16A1,1 0 0,1 15,16A1,1 0 0,1 16,15M1,12A5,5 0 0,1 6,7C7,4.65 9.3,3 12,3C15.43,3 18.24,5.66 18.5,9.03L19,9C21.19,9 22.97,10.76 23,13H21A2,2 0 0,0 19,11H17V10A5,5 0 0,0 12,5C9.5,5 7.45,6.82 7.06,9.19C6.73,9.07 6.37,9 6,9A3,3 0 0,0 3,12C3,12.35 3.06,12.69 3.17,13H1.1L1,12M3,19H5A1,1 0 0,1 6,20A1,1 0 0,1 5,21H3A1,1 0 0,1 2,20A1,1 0 0,1 3,19M8,19H21A1,1 0 0,1 22,20A1,1 0 0,1 21,21H8A1,1 0 0,1 7,20A1,1 0 0,1 8,19Z", nc = "M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M10,18A2,2 0 0,1 12,20A2,2 0 0,1 10,22A2,2 0 0,1 8,20A2,2 0 0,1 10,18M14.5,16A1.5,1.5 0 0,1 16,17.5A1.5,1.5 0 0,1 14.5,19A1.5,1.5 0 0,1 13,17.5A1.5,1.5 0 0,1 14.5,16M10.5,12A1.5,1.5 0 0,1 12,13.5A1.5,1.5 0 0,1 10.5,15A1.5,1.5 0 0,1 9,13.5A1.5,1.5 0 0,1 10.5,12Z", rc = "M15,6.79C16.86,7.86 18,9.85 18,12C18,22 6,22 6,22C7.25,21.06 8.38,19.95 9.34,18.71C9.38,18.66 9.41,18.61 9.44,18.55C9.69,18.06 9.5,17.46 9,17.21C7.14,16.14 6,14.15 6,12C6,2 18,2 18,2C16.75,2.94 15.62,4.05 14.66,5.29C14.62,5.34 14.59,5.39 14.56,5.45C14.31,5.94 14.5,6.54 15,6.79M12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14Z", ic = "M6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14H7A1,1 0 0,1 8,15A1,1 0 0,1 7,16H6M12,11H15L13,15H15L11.25,22L12,17H9.5L12,11Z", ac = "M4.5,13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.44 4,15.6 3.5,15.33V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59M9.5,11H12.5L10.5,15H12.5L8.75,22L9.5,17H7L9.5,11M17.5,18.67C17.5,19.96 16.5,21 15.25,21C14,21 13,19.96 13,18.67C13,17.12 15.25,14.5 15.25,14.5C15.25,14.5 17.5,17.12 17.5,18.67Z", oc = "M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z", sc = "M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z", cc = "M9,12C9.53,12.14 9.85,12.69 9.71,13.22L8.41,18.05C8.27,18.59 7.72,18.9 7.19,18.76C6.65,18.62 6.34,18.07 6.5,17.54L7.78,12.71C7.92,12.17 8.47,11.86 9,12M13,12C13.53,12.14 13.85,12.69 13.71,13.22L11.64,20.95C11.5,21.5 10.95,21.8 10.41,21.66C9.88,21.5 9.56,20.97 9.7,20.43L11.78,12.71C11.92,12.17 12.47,11.86 13,12M17,12C17.53,12.14 17.85,12.69 17.71,13.22L16.41,18.05C16.27,18.59 15.72,18.9 15.19,18.76C14.65,18.62 14.34,18.07 14.5,17.54L15.78,12.71C15.92,12.17 16.47,11.86 17,12M17,10V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.43 4,15.6 3.5,15.32V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12C23,13.5 22.2,14.77 21,15.46V15.46C20.5,15.73 19.91,15.57 19.63,15.09C19.36,14.61 19.5,14 20,13.72V13.73C20.6,13.39 21,12.74 21,12A2,2 0 0,0 19,10H17Z", lc = "M6,14.03A1,1 0 0,1 7,15.03C7,15.58 6.55,16.03 6,16.03C3.24,16.03 1,13.79 1,11.03C1,8.27 3.24,6.03 6,6.03C7,3.68 9.3,2.03 12,2.03C15.43,2.03 18.24,4.69 18.5,8.06L19,8.03A4,4 0 0,1 23,12.03C23,14.23 21.21,16.03 19,16.03H18C17.45,16.03 17,15.58 17,15.03C17,14.47 17.45,14.03 18,14.03H19A2,2 0 0,0 21,12.03A2,2 0 0,0 19,10.03H17V9.03C17,6.27 14.76,4.03 12,4.03C9.5,4.03 7.45,5.84 7.06,8.21C6.73,8.09 6.37,8.03 6,8.03A3,3 0 0,0 3,11.03A3,3 0 0,0 6,14.03M12,14.15C12.18,14.39 12.37,14.66 12.56,14.94C13,15.56 14,17.03 14,18C14,19.11 13.1,20 12,20A2,2 0 0,1 10,18C10,17.03 11,15.56 11.44,14.94C11.63,14.66 11.82,14.4 12,14.15M12,11.03L11.5,11.59C11.5,11.59 10.65,12.55 9.79,13.81C8.93,15.06 8,16.56 8,18A4,4 0 0,0 12,22A4,4 0 0,0 16,18C16,16.56 15.07,15.06 14.21,13.81C13.35,12.55 12.5,11.59 12.5,11.59", uc = "M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M7.88,18.07L10.07,17.5L8.46,15.88C8.07,15.5 8.07,14.86 8.46,14.46C8.85,14.07 9.5,14.07 9.88,14.46L11.5,16.07L12.07,13.88C12.21,13.34 12.76,13.03 13.29,13.17C13.83,13.31 14.14,13.86 14,14.4L13.41,16.59L15.6,16C16.14,15.86 16.69,16.17 16.83,16.71C16.97,17.24 16.66,17.79 16.12,17.93L13.93,18.5L15.54,20.12C15.93,20.5 15.93,21.15 15.54,21.54C15.15,21.93 14.5,21.93 14.12,21.54L12.5,19.93L11.93,22.12C11.79,22.66 11.24,22.97 10.71,22.83C10.17,22.69 9.86,22.14 10,21.6L10.59,19.41L8.4,20C7.86,20.14 7.31,19.83 7.17,19.29C7.03,18.76 7.34,18.21 7.88,18.07Z", dc = "M18.5,18.67C18.5,19.96 17.5,21 16.25,21C15,21 14,19.96 14,18.67C14,17.12 16.25,14.5 16.25,14.5C16.25,14.5 18.5,17.12 18.5,18.67M4,17.36C3.86,16.82 4.18,16.25 4.73,16.11L7,15.5L5.33,13.86C4.93,13.46 4.93,12.81 5.33,12.4C5.73,12 6.4,12 6.79,12.4L8.45,14.05L9.04,11.8C9.18,11.24 9.75,10.92 10.29,11.07C10.85,11.21 11.17,11.78 11,12.33L10.42,14.58L12.67,14C13.22,13.83 13.79,14.15 13.93,14.71C14.08,15.25 13.76,15.82 13.2,15.96L10.95,16.55L12.6,18.21C13,18.6 13,19.27 12.6,19.67C12.2,20.07 11.54,20.07 11.15,19.67L9.5,18L8.89,20.27C8.75,20.83 8.18,21.14 7.64,21C7.08,20.86 6.77,20.29 6.91,19.74L7.5,17.5L5.26,18.09C4.71,18.23 4.14,17.92 4,17.36M1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,11.85 3.35,12.61 3.91,13.16C4.27,13.55 4.26,14.16 3.88,14.54C3.5,14.93 2.85,14.93 2.47,14.54C1.56,13.63 1,12.38 1,11Z", fc = "M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z", pc = "M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z", mc = "M6,6L6.69,6.06C7.32,3.72 9.46,2 12,2A5.5,5.5 0 0,1 17.5,7.5L17.42,8.45C17.88,8.16 18.42,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H6A4,4 0 0,1 2,10A4,4 0 0,1 6,6M6,8A2,2 0 0,0 4,10A2,2 0 0,0 6,12H19A1,1 0 0,0 20,11A1,1 0 0,0 19,10H15.5V7.5A3.5,3.5 0 0,0 12,4A3.5,3.5 0 0,0 8.5,7.5V8H6M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z", H = (e, t) => e ? (t ||= "24px", C`<ha-icon
    .icon="${e}"
    style="font-size:${t}; width: ${t}; height: ${t}"
  />`) : C`<ha-icon
      icon="mdi:weather-sunny"
      style="font-size:${t}; width: ${t}; height: ${t}"
    />`, U = (e, t) => e ? (t ||= "24px", w`<svg height=${t} width=${t} viewport="0 0 48 48"><path d="${e}" /></svg>`) : w`<svg height=${t} width=${t} viewport="0 0 48 48"><path d="${fc}" /></svg>`, hc = (e, t, n, r) => {
	if (!e) return H("mdi:weather-sunny", n);
	let i = String(e).trim().toLowerCase(), a = {
		"clear-night": U(oc, n),
		cloudy: U(ec, n),
		fog: U(tc, n),
		hail: U(nc, n),
		lightning: U(ic, n),
		"lightning-rainy": U(ac, n),
		partlycloudy: U(sc, n),
		pouring: U(cc, n),
		rainy: U(lc, n),
		snowy: U(uc, n),
		"snowy-rainy": U(dc, n),
		sunny: U(fc, n),
		windy: U(pc, n),
		"windy-variant": U(mc, n),
		exceptional: U(rc, n)
	}, o = {
		"clear-night": H("mdi:weather-night", n),
		cloudy: H("mdi:weather-cloudy", n),
		fog: H("mdi:weather-fog", n),
		hail: H("mdi:weather-hail", n),
		lightning: H("mdi:weather-lightning", n),
		"lightning-rainy": H("mdi:weather-lightning-rainy", n),
		partlycloudy: H("mdi:weather-partly-cloudy", n),
		pouring: H("mdi:weather-pouring", n),
		rainy: H("mdi:weather-rainy", n),
		snowy: H("mdi:weather-snowy", n),
		"snowy-rainy": H("mdi:weather-snowy-rainy", n),
		sunny: H("mdi:weather-sunny", n),
		windy: H("mdi:weather-windy", n),
		"windy-variant": H("mdi:weather-windy-variant", n),
		exceptional: H("mdi:weather-hurricane", n)
	}, s = {
		"clear-night": C`<img src="${rs}" style="font-size:${n}" />`,
		cloudy: C`<img src="${is}" style="font-size:${n}" />`,
		fog: C`<img src="${ss}" style="font-size:${n}" />`,
		hail: C`<img src="${cs}" style="font-size:${n}" />`,
		lightning: C`<img src="${us}" style="font-size:${n}" />`,
		"lightning-rainy": C`<img src="${ls}" style="font-size:${n}" />`,
		partlycloudy: C`<img
      src="${r ? as : os}"
      style="font-size:${n}"
    />`,
		pouring: C`<img src="${_s}" style="font-size:${n}" />`,
		rainy: C`<img src="${ds}" style="font-size:${n}" />`,
		snowy: C`<img src="${fs}" style="font-size:${n}" />`,
		"snowy-rainy": C`<img src="${ps}" style="font-size:${n}" />`,
		sunny: C`<img src="${gs}" style="font-size:${n}" />`,
		windy: C`<img src="${hs}" style="font-size:${n}" />`,
		"windy-variant": C`<img src="${hs}" style="font-size:${n}" />`,
		exceptional: C`<img src="${ms}" style="font-size:${n}" />`
	};
	return t === "mdi" ? o[i] || H("mdi:weather-sunny", n) : t === "mdiAsSVG" ? a[i] || C`<img src="${"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='26.75'%20x2='37.25'%20y1='22.91'%20y2='41.09'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23fbbf24'/%3e%3cstop%20offset='.45'%20stop-color='%23fbbf24'/%3e%3cstop%20offset='1'%20stop-color='%23f59e0b'/%3e%3c/linearGradient%3e%3c/defs%3e%3ccircle%20cx='32'%20cy='32'%20r='10.5'%20fill='url(%23a)'%20stroke='%23f8af18'%20stroke-miterlimit='10'%20stroke-width='.5'/%3e%3cpath%20fill='none'%20stroke='%23fbbf24'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M32%2015.71V9.5m0%2045v-6.21m11.52-27.81l4.39-4.39M16.09%2047.91l4.39-4.39m0-23l-4.39-4.39m31.82%2031.78l-4.39-4.39M15.71%2032H9.5m45%200h-6.21'%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2032%2032;%20360%2032%2032'/%3e%3c/path%3e%3c/svg%3e"}" />` : s[i] || C`<img src="${"data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='26.75'%20x2='37.25'%20y1='22.91'%20y2='41.09'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23fbbf24'/%3e%3cstop%20offset='.45'%20stop-color='%23fbbf24'/%3e%3cstop%20offset='1'%20stop-color='%23f59e0b'/%3e%3c/linearGradient%3e%3c/defs%3e%3ccircle%20cx='32'%20cy='32'%20r='10.5'%20fill='url(%23a)'%20stroke='%23f8af18'%20stroke-miterlimit='10'%20stroke-width='.5'/%3e%3cpath%20fill='none'%20stroke='%23fbbf24'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M32%2015.71V9.5m0%2045v-6.21m11.52-27.81l4.39-4.39M16.09%2047.91l4.39-4.39m0-23l-4.39-4.39m31.82%2031.78l-4.39-4.39M15.71%2032H9.5m45%200h-6.21'%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2032%2032;%20360%2032%2032'/%3e%3c/path%3e%3c/svg%3e"}" />`;
}, gc = (e, t) => e?.states[t], _c = (e, t) => {
	let n = /* @__PURE__ */ new Date(), r = gc(e, t.entity), i = gc(e, t.sun_entity || "sun.sun");
	if (i?.state === "above_horizon") return !0;
	if (i?.state === "below_horizon") return !1;
	let a = null, o = null;
	if (r && r.attributes && "sunrise" in r.attributes && "sunset" in r.attributes && r.attributes.sunrise && r.attributes.sunset) a = new Date(r.attributes.sunrise), o = new Date(r.attributes.sunset);
	else if (i?.attributes) {
		let e = i.attributes.next_rising ? new Date(i.attributes.next_rising) : null, t = i.attributes.next_setting ? new Date(i.attributes.next_setting) : null;
		if (e && t) {
			let r = e > n ? /* @__PURE__ */ new Date(e.getTime() - 864e5) : e, i = t;
			a = r, o = i;
		}
	}
	return !a || !o || n >= a && n < o;
};
function W(e) {
	let t = window;
	t.customCards = t.customCards || [], t.customCards.push({
		...e,
		preview: !0
	});
}
// node_modules/marked/lib/marked.esm.js
function el() {
	return {
		async: !1,
		breaks: !1,
		extensions: null,
		gfm: !0,
		hooks: null,
		pedantic: !1,
		renderer: null,
		silent: !1,
		tokenizer: null,
		walkTokens: null
	};
}
var tl = el();
function nl(e) {
	tl = e;
}
var rl = { exec: () => null };
function il(e) {
	let t = [];
	return (n) => {
		let r = Math.max(0, Math.min(3, n - 1)), i = t[r];
		return i || (i = e(r), t[r] = i), i;
	};
}
function G(e, t = "") {
	let n = typeof e == "string" ? e : e.source, r = {
		replace: (e, t) => {
			let i = typeof t == "string" ? t : t.source;
			return i = i.replace(K.caret, "$1"), n = n.replace(e, i), r;
		},
		getRegex: () => new RegExp(n, t)
	};
	return r;
}
var al = ((e = "") => {
	try {
		return !!RegExp("(?<=1)(?<!1)" + e);
	} catch {
		return !1;
	}
})(), ol = "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)", K = {
	codeRemoveIndent: /^(?: {0,3}\t| {1,4})/gm,
	listInterruptsParagraph: /^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/,
	outputLinkReplace: /\\([\[\]])/g,
	indentCodeCompensation: /^( {1,3})(?:`{3}|~{3})/,
	beginningSpace: /^[ \t]{1,3}/,
	endingHash: /#$/,
	startingSpaceChar: /^ /,
	endingSpaceChar: / $/,
	endingSpaceTabChar: /[ \t]$/,
	nonSpaceChar: /[^ ]/,
	newLineCharGlobal: /\n/g,
	tabCharGlobal: /\t/g,
	leadingSpaceTab: /^[ \t]+/,
	multipleSpaceGlobal: /\s+/g,
	multipleSpaceTabGlobal: /[ \t\r\n]+/g,
	blankLine: /^[ \t]*$/,
	doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
	textIndentedContinuation: /^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,
	blockquoteStart: /^ {0,3}>/,
	blockquoteSetextReplace: /\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,
	blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
	blockquoteMarkerWhitespace: /^( {0,3}>)(\t[ \t]*)/gm,
	blockquoteFenceOpen: /^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,
	blockquoteFenceClose: /^ {0,3}(`{3,}|~{3,})[ \t]*$/,
	blockquoteListItemStart: /^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,
	nestedBlockMarker: /^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,
	listSetextUnderline: /^ {0,3}(?:=+|-+)[ \t]*$/,
	listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
	listIsTask: /^\[[ xX]\][ \t]+\S/,
	listReplaceTask: /^\[[ xX]\][ \t]+/,
	listTaskCheckbox: /\[[ xX]\]/,
	anyLine: /\n.*\n/,
	hrefBrackets: /^<(.*)>$/,
	tableHeader: RegExp(ol + "(?:\\n|$)"),
	tableDelimiter: /[:|]/,
	tableContent: /[^ \t\r\n]/,
	tableAlignChars: /^\||\| *$/g,
	tableRowBlankLine: /\n[ \t]*$/,
	tableAlignRight: /^ *-+: *$/,
	tableAlignCenter: /^ *:-+: *$/,
	tableAlignLeft: /^ *:-+ *$/,
	startATag: /^<a /i,
	endATag: /^<\/a>/i,
	startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
	endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
	startAngleBracket: /^</,
	endAngleBracket: />$/,
	pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
	unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
	numericCharacterReference: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,
	numericCharacterReferenceOrAmpersand: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
	escapeTest: /[&<>"']/,
	escapeReplace: /[&<>"']/g,
	escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
	escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
	caret: /(^|[^\[])\^/g,
	percentDecode: /%25/g,
	findPipe: /\|/g,
	splitPipe: / \|/,
	slashPipe: /\\\|/g,
	carriageReturn: /\r\n|\r/g,
	spaceLine: /^ +$/gm,
	notSpaceStart: /^\S*/,
	endingNewline: /\n$/,
	listItemRegex: (e) => RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
	nextBulletRegex: il((e) => RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),
	hrRegex: il((e) => RegExp(`^ {0,${e}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),
	fencesBeginRegex: il((e) => RegExp(`^ {0,${e}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)),
	headingBeginRegex: il((e) => RegExp(`^ {0,${e}}#{1,6}(?:[ \\t\\n]|$)`)),
	pedanticHeadingBeginRegex: il((e) => RegExp(`^ {0,${e}}#`)),
	htmlBeginRegex: il((e) => RegExp(`^ {0,${e}}(?:</?(?:${ml})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`, "i")),
	blockquoteBeginRegex: il((e) => RegExp(`^ {0,${e}}>`)),
	nestedContainerMarkers: /^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/,
	listTextInterrupt: /^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/
}, sl = /^(?:[ \t]*(?:\n|$))+/, cl = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, ll = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/, ul = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, dl = /^ {0,3}(#{1,6})(?=[ \t\n]|$)(.*)(?:\n+|$)/, fl = / {0,3}#{1,6}(?:[ \t\n]|$)/, pl = / {0,3}(?:[*+-]|\d{1,9}[.)])/, ml = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", hl = G(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", ml).getRegex(), gl = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?![ \t]*\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/, _l = (e) => G(gl).replace(/bull/g, pl).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, e).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g, "").replace(/html/g, hl).getRegex(), eu = _l(fl), tu = G(gl).replace(/bull/g, pl).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, fl).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g, hl).getRegex(), nu = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/, ru = /^[^\n]+/, iu = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/, au = G(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", iu).replace("title", /(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(), ou = G(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g, pl).getRegex(), su = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, cu = G("^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", su).replace("tag", ml).replace("attribute", /[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(), lu = (e, t = fl) => G(nu).replace("hr", ul).replace("heading", t).replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", e).replace("html", hl).getRegex(), uu = lu(K.listInterruptsParagraph), du = / {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/, fu = lu(du), pu = / {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/, mu = (e) => G(/^(first)(?:next)*/).replace("first", G(pu).replace("blank", /[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next", G(pu).replace("blank", /[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g, e).getRegex(), hu = {
	blockquote: mu(fu),
	code: cl,
	def: au,
	fences: ll,
	heading: dl,
	hr: ul,
	html: cu,
	lheading: eu,
	lheadingAfterDef: G(eu).replace("(?: {4}| {0,3}\\t)|", "").getRegex(),
	list: ou,
	newline: sl,
	paragraph: uu,
	table: rl,
	text: ru
}, gu = G(ol + "(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", ul).replace("heading", fl).replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", " {0,3}(?:[*+-]|0{0,8}1[.)])[ \\t]").replace("html", hl).getRegex(), _u = {
	...hu,
	lheading: tu,
	lheadingAfterDef: G(tu).replace("(?: {4}| {0,3}\\t)|", "").getRegex(),
	table: gu,
	paragraph: G(nu).replace("hr", ul).replace("heading", fl).replace("|lheading", "").replace("table", K.tableHeader).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", K.listInterruptsParagraph).replace("html", hl).getRegex()
}, ed = / {0,3}#{1,6}(?:\s|$)/, td = _l(ed), nd = {
	...hu,
	blockquote: mu(lu(du, ed)),
	html: G("^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:\"[^\"]*\"|'[^']*'|\\s[^'\"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))").replace("comment", su).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
	def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
	heading: /^(#{1,6})(.*)(?:\n+|$)/,
	fences: rl,
	lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
	paragraph: G(nu).replace("hr", ul).replace("heading", " *#{1,6} *[^\n]").replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").replace("lheading", td).getRegex()
}, rd = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, id = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, ad = /^( {2,}|\\)\n(?!\s*$)[ \t]*/, od = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, sd = /[\p{P}\p{S}]/u, cd = /[\s\p{P}\p{S}]/u, ld = /[^\s\p{P}\p{S}]/u, ud = G(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, cd).getRegex(), dd = /[\p{Pi}\p{Ps}"']/u, fd = /(?!~)[\p{P}\p{S}]/u, pd = /(?!~)[\s\p{P}\p{S}]/u, md = /(?:[^\s\p{P}\p{S}]|~)/u, hd = G(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", al ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), gd = /^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/, _d = G(gd, "u").replace(/punct/g, sd).getRegex(), ef = G(gd, "u").replace(/punct/g, fd).getRegex(), tf = G(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/, "u").replace(/openQuote/g, dd).replace(/punct/g, sd).getRegex(), nf = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", rf = G(nf, "gu").replace(/notPunctSpace/g, ld).replace(/punctSpace/g, cd).replace(/punct/g, sd).getRegex(), af = G(nf, "gu").replace(/\(\?=\[\\s\]\|\$\)/g, "(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g, "(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g, `(?=~*${ld.source})`).replace(/\(\?=punct\)/g, "(?=~*punct)").replace(/notPunctSpace/g, md).replace(/punctSpace/g, pd).replace(/punct/g, fd).getRegex(), of = G("^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)", "gu").replace(/notPunctSpace/g, ld).replace(/punctSpace/g, cd).replace(/punct/g, sd).getRegex(), sf = G("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, ld).replace(/punctSpace/g, cd).replace(/punct/g, sd).getRegex(), cf = G("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)", "gu").replace(/notPunctSpace/g, ld).replace(/punctSpace/g, cd).replace(/punct/g, sd).getRegex(), lf = G(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, sd).getRegex(), uf = G("^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)", "gu").replace(/notPunctSpace/g, ld).replace(/punctSpace/g, cd).replace(/punct/g, sd).getRegex(), df = G(/\\(punct)/, "gu").replace(/punct/g, sd).getRegex(), ff = G(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/, "gu").replace(/punct/g, sd).getRegex(), pf = G(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), mf = G(su).replace("(?:-->|$)", "-->").getRegex(), hf = G("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", mf).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), gf = /\[(?:\\[\s\S]|[^\[\]\\])*\]/, _f = G(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets", gf).getRegex(), ep = /\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/, tp = G(/\((?:char)*\)/).replace("char", ep).getRegex(), np = G(/\((?:char|p1)*\)/).replace("char", ep).replace("p1", tp).getRegex(), rp = G(/\((?:char|p2)*\)/).replace("char", ep).replace("p2", np).getRegex(), ip = G(/(?!<)(?:char|p3)+/).replace("char", ep).replace("p3", rp).getRegex(), ap = G(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label", _f).replace("href", G(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref", ip).getRegex()).replace("title", /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex(), op = G(/^!?\[(label)\]\[(ref)\]/).replace("label", _f).replace("ref", iu).getRegex(), sp = G(/^!?\[(ref)\](?:\[\])?/).replace("ref", iu).getRegex(), cp = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/, lp = G(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets", gf).getRegex(), up = G("reflink|nolink(?!\\()", "g").replace("reflink", G(/^!?\[(label)\]\[(ref)\]/).replace("label", lp).replace("ref", cp).getRegex()).replace("nolink", G(/^!?\[(ref)\](?:\[\])?/).replace("ref", cp).getRegex()).getRegex(), dp = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, fp = G(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g, /[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(), pp = {
	_backpedal: rl,
	anyPunctuation: df,
	anyPunctuationOutsideCode: ff,
	autolink: pf,
	blockSkip: hd,
	br: ad,
	code: id,
	del: rl,
	delLDelim: rl,
	delRDelim: rl,
	emStrongLDelim: _d,
	emStrongRDelimAst: rf,
	emStrongRDelimUnd: sf,
	escape: rd,
	link: ap,
	nolink: sp,
	punctuation: ud,
	reflink: op,
	reflinkSearch: up,
	tag: hf,
	text: od,
	url: rl
}, mp = {
	...pp,
	emStrongLDelim: tf,
	emStrongRDelimAst: of,
	emStrongRDelimUnd: cf,
	link: G(/^!?\[(label)\]\((.*?)\)/).replace("label", _f).getRegex(),
	reflink: G(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", _f).getRegex()
}, hp = {
	...pp,
	emStrongRDelimAst: af,
	emStrongLDelim: ef,
	delLDelim: lf,
	delRDelim: uf,
	url: G(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol", fp).replace("protocol", dp).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),
	_backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
	del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,
	text: G(/^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocolStart", al ? "(?<![a-zA-Z])" : "").replace("protocol", dp).replace(/emailProtocol/g, /(?:mailto|xmpp):/).replace("wwwStart", al ? "(?<![^\\s*_~(])www\\." : "www\\.").getRegex()
}, gp = {
	...hp,
	br: G(ad).replace("{2,}", "*").getRegex(),
	text: G(hp.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, _p = {
	normal: hu,
	gfm: _u,
	pedantic: nd
}, em = {
	normal: pp,
	gfm: hp,
	breaks: gp,
	pedantic: mp
}, tm = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}, nm = (e) => tm[e];
function q(e, t) {
	if (t) {
		if (K.escapeTest.test(e)) return e.replace(K.escapeReplace, nm);
	} else if (K.escapeTestNoEncode.test(e)) return e.replace(K.escapeReplaceNoEncode, nm);
	return e;
}
function rm(e) {
	return K.numericCharacterReference.test(e) ? e.replace(K.numericCharacterReferenceOrAmpersand, (e, t, n) => {
		if (t === void 0 && n === void 0) return "&amp;";
		let r = t === void 0 ? Number.parseInt(n, 16) : Number.parseInt(t, 10);
		return r === 0 || r > 1114111 || r >= 55296 && r <= 57343 ? "�" : r === 38 ? "&amp;" : String.fromCodePoint(r);
	}) : e;
}
function im(e) {
	try {
		e = encodeURI(e).replace(K.percentDecode, "%");
	} catch {
		return null;
	}
	return e;
}
function am(e, t) {
	let n = e.replace(K.findPipe, (e, t, n) => {
		let r = !1, i = t;
		for (; --i >= 0 && n[i] === "\\";) r = !r;
		return r ? "|" : " |";
	}).split(K.splitPipe), r = 0;
	if (K.tableContent.test(n[0]) || n.shift(), n.length > 0 && !K.tableContent.test(n[n.length - 1]) && n.pop(), t) {
		if (n.length > t) n.splice(t);
		else for (; n.length < t;) n.push("");
	}
	for (; r < n.length; r++) {
		let e = n[r], t = e.search(K.tableContent);
		if (t === -1) {
			n[r] = "";
			continue;
		}
		let i = e.length;
		for (; !K.tableContent.test(e[i - 1]);) i--;
		n[r] = e.slice(t, i).replace(K.slashPipe, "|");
	}
	return n;
}
function om(e, t, n) {
	let r = e.length;
	if (r === 0) return "";
	let i = 0;
	for (; i < r;) {
		let a = e.charAt(r - i - 1);
		if (a === t && !n) i++;
		else if (a !== t && n) i++;
		else break;
	}
	return e.slice(0, r - i);
}
function sm(e) {
	let t = e.split("\n"), n = t.length - 1;
	for (; n >= 0 && K.blankLine.test(t[n]);) n--;
	return t.length - n <= 2 ? e : t.slice(0, n + 1).join("\n");
}
function cm(e, t = !1) {
	let n = t ? K.multipleSpaceGlobal : K.multipleSpaceTabGlobal;
	return e.trim().replace(n, " ").toLowerCase().toUpperCase().toLowerCase();
}
function lm(e, t) {
	if (e.indexOf(t[0]) === -1 && e.indexOf(t[1]) === -1) return -1;
	let n = 0;
	for (let r = 0; r < e.length; r++) if (e[r] === "\\") r++;
	else if (e[r] === t[0]) n++;
	else if (e[r] === t[1] && --n < 0) return r;
	return n > 0 ? -2 : -1;
}
var um = /* @__PURE__ */ new WeakMap();
function dm(e) {
	let t = {
		"*": -1,
		_: -1
	}, n = -1, r = e.length;
	for (let i = 0; i < r; i++) {
		let a = e[i];
		if (a !== "*" && a !== "_" && a !== "~") continue;
		let o = i === 0 ? "\n" : e[i - 1], s = i + 1;
		for (; s < r && e[s] === a;) s++;
		o !== " " && o !== "	" && o !== "\n" && o !== "\r" && o !== "\f" && (a === "~" ? n = i : t[a] = i), i = s - 1;
	}
	return {
		maskedSrc: e,
		lastPossibleEmStrongCloserIndex: t,
		lastPossibleDelCloserIndex: n
	};
}
function fm(e, t) {
	let n = dm(t), r = um.get(e);
	r ? r.push(n) : um.set(e, [n]);
}
function pm(e) {
	let t = um.get(e);
	t && (t.pop(), t.length === 0 && um.delete(e));
}
function mm(e, t, n) {
	let r = um.get(e)?.at(-1);
	return r && r.maskedSrc === t ? r.lastPossibleEmStrongCloserIndex[n] : dm(t).lastPossibleEmStrongCloserIndex[n];
}
function hm(e, t) {
	let n = um.get(e)?.at(-1);
	return n && n.maskedSrc === t ? n.lastPossibleDelCloserIndex : dm(t).lastPossibleDelCloserIndex;
}
function gm(e, t = 0) {
	let n = t, r = "";
	for (let t of e) if (t === "	") {
		let e = 4 - n % 4;
		r += " ".repeat(e), n += e;
	} else r += t, n++;
	return r;
}
function _m(e) {
	let t, n = !1;
	return e.map((e) => {
		if (n) return e;
		let { depth: r, expanded: i, keptIndent: a, content: o } = eh(e, t?.depth ?? 1 / 0);
		if (t?.depth !== r && (t = void 0), t) {
			let e = K.blockquoteFenceClose.exec(o)?.[1];
			return !e || e[0] !== t.marker[0] || e.length < t.marker.length ? a : (t = void 0, i);
		}
		if (n = K.blockquoteListItemStart.test(o)) return e;
		let s = K.blockquoteFenceOpen.exec(o)?.[1];
		return s && (t = {
			marker: s,
			depth: r
		}), i;
	}).join("\n");
}
function eh(e, t) {
	let n = 0, r = 0, i = 0, a = 0, o = "";
	for (; i < t;) {
		let t = n, s = r;
		for (; e[t] === " " || e[t] === "	";) s += th(e[t], s), t++;
		if (e[t] !== ">" || s - a > 3) break;
		o += " ".repeat(s - r) + ">", i++, n = t + 1, r = s + 1, a = e[n] === " " || e[n] === "	" ? r + 1 : r;
	}
	if (i === 0) return {
		depth: i,
		expanded: e,
		keptIndent: e,
		content: e
	};
	let s = "", c = "";
	for (; (e[n] === " " || e[n] === "	") && r < a + 4;) {
		let t = th(e[n], r);
		s += " ".repeat(t), c += r < a && t > 1 ? " ".repeat(t) : e[n], r += t, n++;
	}
	let l = e.slice(n);
	return {
		depth: i,
		expanded: o + s + l,
		keptIndent: o + c + l,
		content: " ".repeat(Math.max(0, r - a)) + l
	};
}
function th(e, t) {
	return e === "	" ? 4 - t % 4 : 1;
}
function nh(e, t) {
	let n = "";
	for (let r = 0; r < e.length; r++) {
		if (e[r] === "`") {
			let i = t.inline.code.exec(e.slice(r));
			if (i) {
				n += i[0], r += i[0].length - 1;
				continue;
			}
		}
		e[r] === "\\" && (e[r + 1] === "[" || e[r + 1] === "]") ? (n += e[r + 1], r++) : n += e[r];
	}
	return n;
}
function rh(e, t, n, r, i) {
	let a = t.href, o = t.title || null, s = nh(e[1], i), c = e[0].charAt(0) === "!", l = r.state.inLink, u = r.state.linkEmitted, d = r.state.inRawBlock;
	r.state.inLink = !0, r.state.linkEmitted = !1;
	let f = r.inlineTokens(s), p = r.state.linkEmitted;
	if (r.state.linkEmitted = u, r.state.inLink = l, !c) {
		if (p) {
			r.state.inRawBlock = d;
			return;
		}
		r.state.linkEmitted = !0;
	}
	return {
		type: c ? "image" : "link",
		raw: n,
		href: a,
		title: o,
		text: s,
		tokens: f
	};
}
function ih(e, t, n, r) {
	let i = e.match(n.other.indentCodeCompensation);
	if (i === null) return t;
	let a = i[1].length;
	return t.split("\n").map((t) => {
		let i = t.match(n.other.beginningSpace);
		if (i === null) return t;
		let [o] = i, s = o.indexOf("	");
		if (s !== -1 && s < a) {
			if (r) return " ".repeat(4 - a) + t.slice(s + 1);
			if (e[a] === "~") return t;
		}
		return t.slice(Math.min(o.length, a));
	}).join("\n");
}
function ah(e, t, n) {
	let r = e, i;
	for (; !t.test(r) && (i = n.other.nestedBlockMarker.exec(r));) r = r.slice(i[0].length);
	return r;
}
function oh(e, t, n, r) {
	if (!t.includes("<")) return !1;
	for (let i = 0; i < t.length; i++) {
		if (t[i] === "\\") {
			i++;
			continue;
		}
		if (t[i] === "`") {
			let e = r.inline.code.exec(t.slice(i));
			if (e) {
				i += e[0].length - 1;
				continue;
			}
		}
		if (t[i] !== "<") continue;
		let a = e.slice(n + i), o = r.inline.tag.exec(a) || r.inline.autolink.exec(a);
		if (o) {
			if (o[0].length > t.length - i) return !0;
			i += o[0].length - 1;
		}
	}
	return !1;
}
var sh = class {
	options;
	rules;
	lexer;
	constructor(e) {
		this.options = e || tl;
	}
	space(e) {
		let t = this.rules.block.newline.exec(e);
		if (t && t[0].length > 0) return {
			type: "space",
			raw: t[0]
		};
	}
	code(e) {
		if (!this.options.pedantic && this.lexer?.state.lastToken?.type === "def") return;
		let t = this.rules.block.code.exec(e);
		if (t) {
			let e = this.options.pedantic ? t[0] : sm(t[0]);
			return {
				type: "code",
				raw: e,
				codeBlockStyle: "indented",
				text: e.replace(this.rules.other.codeRemoveIndent, "")
			};
		}
	}
	fences(e) {
		let t = this.rules.block.fences.exec(e);
		if (t) {
			let e = t[0], n = ih(e, t[3] || "", this.rules, this.lexer.state.top && !this.lexer.state.inBlockquote);
			t[3] !== void 0 && (n === "" || n.endsWith("\n")) && (n += "\n");
			let r = t[2];
			if (r) {
				let e = 0, t = r.length;
				for (; e < t && (r[e] === " " || r[e] === "	");) e++;
				for (; t > e && (r[t - 1] === " " || r[t - 1] === "	");) t--;
				r = r.slice(e, t).replace(this.rules.inline.anyPunctuation, "$1");
			}
			return {
				type: "code",
				raw: e,
				lang: r,
				text: n
			};
		}
	}
	heading(e) {
		let t = this.rules.block.heading.exec(e);
		if (t) {
			let e = t[2].trim();
			if (this.rules.other.endingHash.test(e)) {
				let t = om(e, "#");
				(this.options.pedantic || !t || this.rules.other.endingSpaceTabChar.test(t)) && (e = t.trim());
			}
			return {
				type: "heading",
				raw: om(t[0], "\n"),
				depth: t[1].length,
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	hr(e) {
		let t = this.rules.block.hr.exec(e);
		if (t) return {
			type: "hr",
			raw: om(t[0], "\n")
		};
	}
	blockquote(e) {
		let t = this.rules.block.blockquote.exec(e);
		if (t) {
			let e = om(t[0], "\n").split("\n"), n = "", r = "", i = [];
			for (; e.length > 0;) {
				let t = !1, a = [], o = 0;
				for (; o < e.length; o++) if (this.rules.other.blockquoteStart.test(e[o])) a.push(e[o]), t = !0;
				else if (!t) a.push(e[o]);
				else break;
				e = e.slice(o);
				let s = a.join("\n"), c = (this.lexer.state.top && !this.lexer.state.inBlockquote && s.includes("	") ? _m(a) : s).replace(this.rules.other.blockquoteMarkerWhitespace, (e, t, n) => n.startsWith(" ") ? t + " " + n.slice(1) : t + gm(n, t.length)).replace(this.rules.other.blockquoteSetextReplace, "\n    $1").replace(this.rules.other.blockquoteSetextReplace2, "");
				n = n ? `${n}
${s}` : s, r = r ? `${r}
${c}` : c;
				let l = this.lexer.state.top, u = this.lexer.state.inBlockquote, d = this.lexer.state.lastToken;
				if (this.lexer.state.top = !0, this.lexer.state.inBlockquote = !0, this.lexer.blockTokens(c, i, !0), this.lexer.state.top = l, this.lexer.state.inBlockquote = u, e.length === 0) break;
				let f = i.length - 1;
				for (; !this.options.pedantic && f >= 0 && i[f].type === "space";) f--;
				let p = i[f], m = i.slice(f + 1).map((e) => e.raw).join("");
				if (p?.type === "code" || p?.type === "heading" || p?.type === "hr" || p?.type === "html" || p?.type === "table") break;
				if (p?.type === "blockquote") {
					let t = p, a = e.join("\n"), o = t.raw + m + "\n" + a.replace(this.rules.other.blockquoteSetextReplace2, "");
					this.lexer.state.inBlockquote = !0, this.lexer.state.lastToken = i[f - 1];
					let s = this.blockquote(o);
					this.lexer.state.inBlockquote = u, this.lexer.state.lastToken = d, i.splice(f, i.length - f, s);
					let c = o.substring(s.raw.length).replace(/^\n/, ""), l = c ? c.split("\n").length : 0, h = l ? e.slice(0, -l) : e;
					if (h.length > 0 && (n = `${n}
${h.join("\n")}`), r = r.substring(0, r.length - m.length - t.text.length) + s.text, e = e.slice(h.length), e.length > 0 && this.rules.other.blockquoteStart.test(e[0])) continue;
					break;
				}
				if (p?.type === "list") {
					let t = p, a = t.raw + m + "\n" + e.join("\n");
					this.lexer.state.inBlockquote = !0, this.lexer.state.lastToken = i[f - 1];
					let o = this.list(a);
					this.lexer.state.top = l, this.lexer.state.inBlockquote = u, this.lexer.state.lastToken = d, i.splice(f, i.length - f, o);
					let s = t.raw.length + m.length, c = o.raw.length > s ? a.slice(s + 1, o.raw.length).split("\n").length : 0;
					if (c > 0) {
						let t = e.slice(0, c).join("\n");
						n = `${n}
${t}`, r = `${r}
${t}`;
					}
					if (e = e.slice(c), e.length > 0 && !this.rules.other.blockquoteStart.test(e[0])) break;
				}
			}
			return {
				type: "blockquote",
				raw: n,
				tokens: i,
				text: r
			};
		}
	}
	list(e) {
		let t = this.rules.block.list.exec(e);
		if (t) {
			if (!this.options.pedantic && this.lexer.state.lastToken?.type === "text" && !this.rules.other.listInterruptsParagraph.test(e)) return;
			let n = e, r = () => n.length - e.length, i = t[1].trim(), a = i.length > 1, o = {
				type: "list",
				raw: "",
				ordered: a,
				start: a ? +i.slice(0, -1) : "",
				loose: !1,
				items: []
			};
			i = a ? `\\d{1,9}\\${i.slice(-1)}` : `\\${i}`, this.options.pedantic && (i = a ? i : "[*+-]");
			let s = this.rules.other.listItemRegex(i), c = !1;
			for (; e;) {
				let i = !1, a = "";
				if (!(t = s.exec(e)) || this.rules.block.hr.test(e)) break;
				let l = r();
				e = e.substring(t[0].length);
				let u = t[2].split("\n", 1)[0], d = t[1].length, f = this.options.pedantic ? gm(u, d) : u.replace(this.rules.other.leadingSpaceTab, (e) => gm(e, d)), p = e.split("\n", 1)[0], m = !f.trim(), h = 0;
				if (this.options.pedantic ? (h = 2, a = f.trimStart()) : m ? h = d + 1 : (h = f.search(this.rules.other.nonSpaceChar), h = h > 4 ? 1 : h, a = f.slice(h), f = a, h += d), m && this.rules.other.blankLine.test(p) && (e = e.substring(p.length + 1), i = !0), !i) {
					let t = this.rules.other.nextBulletRegex(h), n = this.rules.other.hrRegex(h), r = this.rules.other.fencesBeginRegex(h), i = this.options.pedantic ? this.rules.other.pedanticHeadingBeginRegex(h) : this.rules.other.headingBeginRegex(h), o = this.rules.other.htmlBeginRegex(h), s = this.rules.other.blockquoteBeginRegex(h), c = !1, l = this.options.pedantic ? -2 : -1, u = 0, d = 0;
					for (; e;) {
						let g = e.split("\n", 1)[0], _;
						if (p = g, this.options.pedantic ? (p = p.replace(this.rules.other.listReplaceNesting, "  "), _ = p) : _ = p.replace(this.rules.other.leadingSpaceTab, (e) => gm(e)), r.test(p) || i.test(p) || o.test(p) || s.test(p) || t.test(p) || n.test(p)) break;
						if (_.search(this.rules.other.nonSpaceChar) >= h || !p.trim()) a += "\n" + _.slice(h), c = !1;
						else {
							if (m) break;
							if (l > -2 && d <= a.length) {
								for (let e of a.slice(d).split("\n")) {
									let t = e.search(this.rules.other.nonSpaceChar);
									if (l >= 0 && t >= 0 && (t >= l + 4 || !this.rules.other.listTextInterrupt.test(e.slice(t)))) continue;
									l = -1;
									let r = e.includes("	") ? e : ah(e, n, this.rules), i = r.search(this.rules.other.nonSpaceChar);
									if (i < 0 || i > 3) continue;
									let a = r.slice(i);
									if (!this.rules.other.listTextInterrupt.test(a)) l = e.length - a.length, u = r === e ? l + 4 : 0;
									else if ("`~<".includes(a[0])) {
										l = -2;
										break;
									}
								}
								d = a.length + 1;
							}
							let e = f;
							if (!this.options.pedantic && !a.includes("\n") && !f.includes("	") && (e = ah(f, n, this.rules), !e.trim())) break;
							let t = e.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4;
							if (t && l < 0 || r.test(e) || i.test(e) || o.test(e) || n.test(e)) break;
							if (!this.options.pedantic && !c) {
								let e = f.replace(this.rules.other.nestedContainerMarkers, "");
								if (this.rules.block.fences.test(e) || this.rules.block.heading.test(e) || this.rules.block.hr.test(e)) break;
							}
							let s = !this.options.pedantic && this.rules.other.listSetextUnderline.test(p) && (t || !p.includes("	") && this.rules.block.lheading.test(`${f}
${p}`)) ? " ".repeat(t ? u : 4) + p.trimStart() : p, h = !this.options.pedantic && !c && _.startsWith("    ") ? this.rules.block.list.exec(f) : null;
							if (h?.[2]) {
								let e = h[1].length, t = h[2].replace(this.rules.other.leadingSpaceTab, (t) => gm(t, e)), n = t.search(this.rules.other.nonSpaceChar);
								n > 0 && n <= 4 && !this.rules.other.nestedBlockMarker.test(t.slice(n)) && _.search(this.rules.other.nonSpaceChar) >= e + n && this.rules.other.listInterruptsParagraph.test(_.slice(e + n)) && (s = `    ${_}`);
							}
							a += "\n" + s, d = a.length + 1, c = !0;
						}
						m = !p.trim(), e = e.substring(g.length + 1), f = _.slice(h);
					}
				}
				let g = n.slice(l, r());
				o.loose || (c ? o.loose = !0 : this.rules.other.doubleBlankLine.test(g) && (c = !0)), o.items.push({
					type: "list_item",
					raw: g,
					task: !!this.options.gfm && this.rules.other.listIsTask.test(a),
					loose: !1,
					text: a,
					tokens: []
				});
			}
			let l = o.items.at(-1);
			if (l) l.raw = l.raw.trimEnd(), l.text = l.text.trimEnd();
			else return;
			o.raw = n.slice(0, r()).trimEnd();
			let u = [], d = this.lexer.state.top;
			for (let e of o.items) if (this.lexer.state.top = !1, u.push(this.lexer.inlineQueue.length), e.tokens = this.lexer.blockTokens(e.text, []), !o.loose) {
				let t = e.tokens.filter((e) => e.type === "space");
				o.loose = t.length > 0 && t.some((e) => this.rules.other.anyLine.test(e.raw));
			}
			this.lexer.state.top = d;
			for (let e = 0; e < o.items.length; e++) {
				let t = o.items[e], n = t.tokens[0];
				if (t.task && (n?.type === "text" || n?.type === "paragraph")) {
					t.text = t.text.replace(this.rules.other.listReplaceTask, ""), n.raw = n.raw.replace(this.rules.other.listReplaceTask, ""), n.text = n.text.replace(this.rules.other.listReplaceTask, "");
					let r = this.lexer.inlineQueue;
					for (let t = u[e]; t < r.length; t++) if (r[t].tokens === n.tokens) {
						r[t].src = r[t].src.replace(this.rules.other.listReplaceTask, "");
						break;
					}
					let i = this.rules.other.listTaskCheckbox.exec(t.raw);
					if (i) {
						let e = {
							type: "checkbox",
							raw: i[0] + " ",
							checked: i[0] !== "[ ]"
						};
						t.checked = e.checked, o.loose ? t.tokens[0] && ["paragraph", "text"].includes(t.tokens[0].type) && "tokens" in t.tokens[0] && t.tokens[0].tokens ? (t.tokens[0].raw = e.raw + t.tokens[0].raw, t.tokens[0].text = e.raw + t.tokens[0].text, t.tokens[0].tokens.unshift(e)) : t.tokens.unshift({
							type: "paragraph",
							raw: e.raw,
							text: e.raw,
							tokens: [e]
						}) : t.tokens.unshift(e);
					}
				} else t.task &&= !1;
			}
			if (o.loose) for (let e of o.items) {
				e.loose = !0;
				for (let t of e.tokens) t.type === "text" && (t.type = "paragraph");
			}
			return o;
		}
	}
	html(e) {
		let t = this.rules.block.html.exec(e);
		if (t) {
			let n = this.lexer.state.lastToken?.type;
			if (!this.options.pedantic && (n === "paragraph" || n === "text") && !this.rules.other.htmlBeginRegex(4).test(e)) return;
			let r = sm(t[0]);
			return {
				type: "html",
				block: !0,
				raw: r,
				pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
				text: r
			};
		}
	}
	def(e) {
		let t = this.rules.block.def.exec(e);
		if (t) {
			if (!this.rules.other.startAngleBracket.test(t[2]) && lm(t[2], "()") !== -1) return;
			let e = cm(t[1], this.options.pedantic), n = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", r = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
			return {
				type: "def",
				tag: e,
				raw: om(t[0], "\n"),
				href: n,
				title: r
			};
		}
	}
	table(e) {
		let t, n;
		if (this.options.gfm && !this.options.pedantic) {
			let r = this.rules.other.tableHeader.exec(e);
			if (!r || !this.rules.other.tableDelimiter.test(r[2]) || (t = am(r[1]), n = r[2].replace(this.rules.other.tableAlignChars, "").split("|"), t.length !== n.length)) return;
		}
		let r = this.rules.block.table.exec(e);
		if (!r || !this.rules.other.tableDelimiter.test(r[2])) return;
		t ??= am(r[1]), n ??= r[2].replace(this.rules.other.tableAlignChars, "").split("|");
		let i = this.rules.other.tableContent.test(r[3] ?? "") ? r[3].replace(this.rules.other.tableRowBlankLine, "").split("\n") : [], a = {
			type: "table",
			raw: om(r[0], "\n"),
			header: [],
			align: [],
			rows: []
		};
		if (t.length === n.length) {
			for (let e of n) this.rules.other.tableAlignRight.test(e) ? a.align.push("right") : this.rules.other.tableAlignCenter.test(e) ? a.align.push("center") : this.rules.other.tableAlignLeft.test(e) ? a.align.push("left") : a.align.push(null);
			for (let e = 0; e < t.length; e++) a.header.push({
				text: t[e],
				tokens: this.lexer.inline(t[e]),
				header: !0,
				align: a.align[e]
			});
			for (let e of i) a.rows.push(am(e, a.header.length).map((e, t) => ({
				text: e,
				tokens: this.lexer.inline(e),
				header: !1,
				align: a.align[t]
			})));
			return a;
		}
	}
	lheading(e) {
		let t = (!this.options.pedantic && this.lexer?.state.lastToken?.type === "def" ? this.rules.block.lheadingAfterDef : this.rules.block.lheading).exec(e);
		if (t) {
			let e = t[1].trim();
			return {
				type: "heading",
				raw: om(t[0], "\n"),
				depth: t[2].charAt(0) === "=" ? 1 : 2,
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	paragraph(e) {
		let t = this.rules.block.paragraph.exec(e);
		if (t) {
			let e = t[1].charAt(t[1].length - 1) === "\n" ? t[1].slice(0, -1) : t[1];
			return {
				type: "paragraph",
				raw: t[0],
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	text(e) {
		let t = this.rules.block.text.exec(e);
		if (t) {
			let n = t[0], r = t[0], i = this.rules.other.textIndentedContinuation.exec(e.slice(n.length));
			return i && (n += i[0], r += i[0].replace(this.rules.other.codeRemoveIndent, "")), {
				type: "text",
				raw: n,
				text: r,
				tokens: this.lexer.inline(r)
			};
		}
	}
	escape(e) {
		if (e.charCodeAt(0) !== 92) return;
		let t = this.rules.inline.escape.exec(e);
		if (t) return {
			type: "escape",
			raw: t[0],
			text: t[1]
		};
	}
	tag(e) {
		if (e.charCodeAt(0) !== 60) return;
		let t = this.rules.inline.tag.exec(e);
		if (t) return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
			type: "html",
			raw: t[0],
			inLink: this.lexer.state.inLink,
			inRawBlock: this.lexer.state.inRawBlock,
			block: !1,
			text: t[0]
		};
	}
	link(e) {
		if (this.lexer.state.linkParenPossible === !1) return;
		let t = e.charCodeAt(0);
		if (t !== 91 && t !== 33) return;
		let n = this.rules.inline.link.exec(e);
		if (n) {
			let t = n[0].charAt(0) === "!" ? 2 : 1;
			if (!this.options.pedantic && oh(e, n[1], t, this.rules)) return;
			let r = n[2].trim();
			if (!this.options.pedantic && this.rules.other.startAngleBracket.test(r)) {
				if (!this.rules.other.endAngleBracket.test(r)) return;
				let e = om(r.slice(0, -1), "\\");
				if ((r.length - e.length) % 2 == 0) return;
			} else {
				let e = lm(n[2], "()");
				if (e === -2) return;
				if (e > -1) {
					let t = (n[0].indexOf("!") === 0 ? 5 : 4) + n[1].length + e;
					n[2] = n[2].substring(0, e), n[0] = n[0].substring(0, t).trim(), n[3] = "";
				}
			}
			let i = om(n[0].slice(0, -1), "\\");
			if ((n[0].length - i.length) % 2 == 0) return;
			let a = n[2], o = "";
			if (this.options.pedantic) {
				let e = this.rules.other.pedanticHrefTitle.exec(a);
				e && (a = e[1], o = e[3]);
			} else o = n[3] ? n[3].slice(1, -1) : "";
			return this.options.pedantic && (a = a.trim()), this.rules.other.startAngleBracket.test(a) && (a = this.options.pedantic && !this.rules.other.endAngleBracket.test(r) ? a.slice(1) : a.slice(1, -1)), rh(n, {
				href: a && a.replace(this.rules.inline.anyPunctuation, "$1"),
				title: o && o.replace(this.rules.inline.anyPunctuation, "$1")
			}, n[0], this.lexer, this.rules);
		}
	}
	reflink(e, t) {
		let n = e.charCodeAt(0), r;
		if ((n === 91 || n === 33) && ((r = this.rules.inline.reflink.exec(e)) || (r = this.rules.inline.nolink.exec(e)))) {
			let n = r[0].charAt(0) === "!" ? 2 : 1;
			if (!this.options.pedantic && oh(e, r[1], n, this.rules)) return;
			let i = t[cm(r[2] || r[1], this.options.pedantic)];
			if (!i) {
				let e = r[0].charAt(0);
				return {
					type: "text",
					raw: e,
					text: e
				};
			}
			return rh(r, i, r[0], this.lexer, this.rules);
		}
	}
	emStrong(e, t, n = "") {
		let r = this.rules.inline.emStrongLDelim.exec(e);
		if (!r || !r[1] && !r[2] && !r[3] && !r[4]) return;
		let i = r[0][0], a = n === i, o = t.length - e.length, s = o;
		for (; !this.options.pedantic && s > 0 && t[s - 1] === i;) s--;
		let c = [...t.slice(Math.max(0, s - 2), s)].at(-1) ?? "", l = c === "*" || c === "_" || !!this.rules.inline.punctuation.exec(c);
		s < o && (n = c);
		let u = s < o ? l : n === "*" || n === "_" || !!this.rules.inline.punctuation.exec(n);
		if (r[4] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
		let d = r[1] || r[3] || "";
		if (!d || !n || u) {
			let n = [...r[0]].length - 1, u, f, p = n, m = 0, h = o - s + n, g = !this.options.pedantic && !!c.trim() && (!!d || i === "*" && !l);
			if (i !== "*" && i !== "_") return;
			let _ = i === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd, ee = mm(this, t, i), v = t.length - e.length + n;
			if (ee < v) return;
			t = t.slice(-1 * e.length + n);
			let te = ee - v;
			for (_.lastIndex = 0; (r = _.exec(t)) !== null && !(r.index > te);) {
				if (!(u = r[1] || r[2] || r[3] || r[4] || r[5] || r[6])) continue;
				f = [...u].length;
				let t = f > p - n;
				if (r[3] || r[4]) {
					p += f;
					continue;
				}
				if ((r[5] || r[6] || g && t) && h % 3 && !((h + f) % 3)) {
					if (a && (r[5] || r[6])) break;
					m += f;
					continue;
				}
				if ((p -= f) > 0) continue;
				f = Math.min(f, f + p + m);
				let i = [...r[0]][0].length, o = e.slice(0, n + r.index + i + f);
				if (Math.min(n, f) % 2) {
					let e = o.slice(1, -1);
					return {
						type: "em",
						raw: o,
						text: e,
						tokens: this.lexer.inlineTokens(e)
					};
				}
				let s = o.slice(2, -2);
				return {
					type: "strong",
					raw: o,
					text: s,
					tokens: this.lexer.inlineTokens(s)
				};
			}
		}
	}
	codespan(e) {
		if (e.charCodeAt(0) !== 96) return;
		let t = this.rules.inline.code.exec(e);
		if (t) {
			let e = t[2].replace(this.rules.other.newLineCharGlobal, " "), n = this.rules.other.nonSpaceChar.test(e), r = this.rules.other.startingSpaceChar.test(e) && this.rules.other.endingSpaceChar.test(e);
			return n && r && (e = e.substring(1, e.length - 1)), {
				type: "codespan",
				raw: t[0],
				text: e
			};
		}
	}
	br(e) {
		let t = e.charCodeAt(0);
		if (t !== 32 && t !== 92 && t !== 10) return;
		let n = this.rules.inline.br.exec(e);
		if (n) return {
			type: "br",
			raw: n[0]
		};
	}
	del(e, t, n = "") {
		if (e.charCodeAt(0) !== 126) return;
		let r = this.rules.inline.delLDelim.exec(e);
		if (r && (!r[1] || !n || this.rules.inline.punctuation.exec(n))) {
			let n = [...r[0]].length - 1, i, a, o = n, s = this.rules.inline.delRDelim, c = hm(this, t), l = t.length - e.length + n;
			if (c < l) return;
			t = t.slice(-1 * e.length + n);
			let u = c - l;
			for (s.lastIndex = 0; (r = s.exec(t)) !== null && !(r.index > u);) {
				if (!(i = r[1] || r[2] || r[3] || r[4] || r[5] || r[6]) || (a = [...i].length) !== n) continue;
				if (r[3] || r[4]) {
					o += a;
					continue;
				}
				if ((o -= a) > 0) continue;
				a = Math.min(a, a + o);
				let t = [...r[0]][0].length, s = e.slice(0, n + r.index + t + a), c = s.slice(n, -n);
				return {
					type: "del",
					raw: s,
					text: c,
					tokens: this.lexer.inlineTokens(c)
				};
			}
		}
	}
	autolink(e) {
		if (e.charCodeAt(0) !== 60) return;
		let t = this.rules.inline.autolink.exec(e);
		if (t) {
			let e, n;
			return t[2] === "@" ? (e = t[1], n = "mailto:" + e) : (e = t[1], n = e), {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				autolink: !0,
				tokens: [{
					type: "text",
					raw: e,
					text: e
				}]
			};
		}
	}
	url(e) {
		let t;
		if (t = this.rules.inline.url.exec(e)) {
			let e, n;
			if (t[2] === "@") e = t[0], n = "mailto:" + e;
			else {
				let r;
				do
					r = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
				while (r !== t[0]);
				e = t[0], n = t[1] === "www." ? "http://" + t[0] : t[0];
			}
			return {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				autolink: !0,
				tokens: [{
					type: "text",
					raw: e,
					text: e
				}]
			};
		}
	}
	inlineText(e) {
		let t = this.rules.inline.text.exec(e);
		if (t) {
			let e = this.lexer.state.inRawBlock;
			return {
				type: "text",
				raw: t[0],
				text: e ? t[0] : rm(t[0]),
				escaped: e
			};
		}
	}
}, J = class e {
	tokens;
	options;
	state;
	inlineQueue;
	tokenizer;
	constructor(e) {
		this.tokens = [], this.tokens.links = Object.create(null), this.options = e || tl, this.options.tokenizer = this.options.tokenizer || new sh(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
			inLink: !1,
			inRawBlock: !1,
			linkEmitted: !1,
			linkParenPossible: !0,
			top: !0,
			inBlockquote: !1
		};
		let t = {
			other: K,
			block: _p.normal,
			inline: em.normal
		};
		this.options.pedantic ? (t.block = _p.pedantic, t.inline = em.pedantic) : this.options.gfm && (t.block = _p.gfm, t.inline = this.options.breaks ? em.breaks : em.gfm), this.tokenizer.rules = t;
	}
	static get rules() {
		return {
			block: _p,
			inline: em
		};
	}
	static lex(t, n) {
		return new e(n).lex(t);
	}
	static lexInline(t, n) {
		let r = new e(n);
		return t.includes("\r") && (t = t.replace(K.carriageReturn, "\n")), r.inlineTokens(t);
	}
	lex(e) {
		e = e.replace(K.carriageReturn, "\n"), this.blockTokens(e, this.tokens);
		for (let e = 0; e < this.inlineQueue.length; e++) {
			let t = this.inlineQueue[e];
			this.state.inRawBlock = !1, this.inlineTokens(t.src, t.tokens);
		}
		return this.inlineQueue = [], this.tokens;
	}
	blockTokens(e, t = [], n = !1) {
		this.tokenizer.lexer = this;
		let r = this.state.lastToken;
		this.options.pedantic && (e = e.replace(K.tabCharGlobal, "    ").replace(K.spaceLine, ""));
		let i = 1 / 0, a, o = this.options.gfm && !this.options.pedantic && this.tokenizer.paragraph === sh.prototype.paragraph;
		for (; e;) {
			if (e.length < i) i = e.length;
			else {
				this.infiniteLoopError(e.charCodeAt(0));
				break;
			}
			this.state.lastToken = t.at(-1);
			let r;
			if (this.options.extensions?.block?.some((n) => (r = n.call({ lexer: this }, e, t)) ? (e = e.substring(r.raw.length), t.push(r), !0) : !1)) continue;
			if (r = this.tokenizer.space(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				r.raw.length === 1 && n !== void 0 ? n.raw += "\n" : t.push(r);
				continue;
			}
			if (r = this.tokenizer.code(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (n.raw += (n.raw.endsWith("\n") ? "" : "\n") + r.raw, n.text += "\n" + r.text, this.inlineQueue.at(-1).src = n.text) : t.push(r);
				continue;
			}
			if ((r = this.tokenizer.fences(e)) || (r = this.tokenizer.heading(e)) || (r = this.tokenizer.hr(e)) || (r = this.tokenizer.blockquote(e)) || (r = this.tokenizer.list(e)) || (r = this.tokenizer.html(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.def(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (n.raw += (n.raw.endsWith("\n") ? "" : "\n") + r.raw, n.text += "\n" + r.raw, this.inlineQueue.at(-1).src = n.text) : (this.tokens.links[r.tag] || (this.tokens.links[r.tag] = {
					href: r.href,
					title: r.title
				}), t.push(r));
				continue;
			}
			if ((r = this.tokenizer.table(e)) || (r = this.tokenizer.lheading(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			let s = e;
			if (this.options.extensions?.startBlock) {
				let t = 1 / 0, n = e.slice(1), r;
				this.options.extensions.startBlock.forEach((e) => {
					typeof (r = e.call({ lexer: this }, n)) == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1 / 0 && t >= 0 && (s = e.substring(0, t + 1));
			}
			if (this.state.top && (r = this.tokenizer.paragraph(s))) {
				let i = t.at(-1);
				(n || i === a && o) && i?.type === "paragraph" ? (i.raw += (i.raw.endsWith("\n") ? "" : "\n") + r.raw, i.text += "\n" + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = i.text, a = i) : (t.push(r), a = r), n = s.length !== e.length, e = e.substring(r.raw.length);
			} else if (r = this.tokenizer.text(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "text" ? (n.raw += (n.raw.endsWith("\n") ? "" : "\n") + r.raw, n.text += "\n" + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = n.text) : t.push(r);
			} else if (e) {
				this.infiniteLoopError(e.charCodeAt(0));
				break;
			}
		}
		return this.state.top = !0, this.state.lastToken = r, t;
	}
	inline(e, t = []) {
		return this.inlineQueue.push({
			src: e,
			tokens: t
		}), t;
	}
	linkInText(e) {
		if (!e.includes("[")) return !1;
		let t = this.tokenizer.rules.inline.link;
		for (let n of e.matchAll(this.tokenizer.rules.inline.blockSkip)) if (t.test(n[0]) && e.charAt(n.index - 1) !== "!") return !0;
		for (let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
			let e = t[0], n = e.lastIndexOf("[");
			if (e.charAt(0) !== "!" && Object.hasOwn(this.tokens.links, cm(e.slice(n + 1, -1), this.options.pedantic)) && !(n > 1 && this.linkInText(e.slice(1, n - 1)))) return !0;
		}
		return !1;
	}
	inlineTokens(e, t = []) {
		this.tokenizer.lexer = this;
		let n = this.state.linkParenPossible;
		this.state.linkParenPossible = e.includes(")");
		try {
			return this.#e(e, t);
		} finally {
			this.state.linkParenPossible = n;
		}
	}
	#e(e, t) {
		let n = e.includes("*") || e.includes("_") || e.includes("~"), r = n || this.options.hooks?.emStrongMask || this.tokenizer.emStrong !== sh.prototype.emStrong || this.tokenizer.del !== sh.prototype.del ? this.#r(e) : e;
		if (!n) return this.#t(e, r, t);
		fm(this.tokenizer, r);
		try {
			return this.#t(e, r, t);
		} finally {
			pm(this.tokenizer);
		}
	}
	#t(e, t, n) {
		let r = !1, i = "", a = 1 / 0;
		for (; e;) {
			if (e.length < a) a = e.length;
			else {
				this.infiniteLoopError(e.charCodeAt(0));
				break;
			}
			r || (i = ""), r = !1;
			let o;
			if (this.options.extensions?.inline?.some((t) => (o = t.call({ lexer: this }, e, n)) ? (e = e.substring(o.raw.length), n.push(o), !0) : !1)) continue;
			if ((o = this.tokenizer.escape(e)) || (o = this.tokenizer.tag(e)) || (o = this.tokenizer.link(e))) {
				e = e.substring(o.raw.length), n.push(o);
				continue;
			}
			if (o = this.tokenizer.reflink(e, this.tokens.links)) {
				e = e.substring(o.raw.length);
				let t = n.at(-1);
				o.type === "text" && t?.type === "text" ? (t.raw += o.raw, t.text += o.text) : n.push(o);
				continue;
			}
			let s = e[0];
			if (s === "*" || s === "_") {
				let a = t.length - e.length;
				if (mm(this.tokenizer, t, s) <= a) {
					let t = 1;
					for (; t < e.length && e.charCodeAt(t) === s.charCodeAt(0);) t++;
					let a = e.substring(0, t), o = n.at(-1);
					o?.type === "text" && !!o.escaped === this.state.inRawBlock ? (o.raw += a, o.text += a) : n.push({
						type: "text",
						raw: a,
						text: a,
						escaped: this.state.inRawBlock
					}), e = e.substring(t), i = s, r = !0;
					continue;
				}
			} else if (s === "~") {
				let a = t.length - e.length;
				if (hm(this.tokenizer, t) <= a) {
					let t = 1;
					for (; t < e.length && e.charCodeAt(t) === 126;) t++;
					let a = e.substring(0, t), o = n.at(-1);
					o?.type === "text" && !!o.escaped === this.state.inRawBlock ? (o.raw += a, o.text += a) : n.push({
						type: "text",
						raw: a,
						text: a,
						escaped: this.state.inRawBlock
					}), e = e.substring(t), i = s, r = !0;
					continue;
				}
			}
			if ((o = this.tokenizer.emStrong(e, t, i)) || (o = this.tokenizer.codespan(e)) || (o = this.tokenizer.br(e)) || (o = this.tokenizer.del(e, t, i)) || (o = this.tokenizer.autolink(e)) || !this.state.inLink && (o = this.tokenizer.url(e))) {
				e = e.substring(o.raw.length), n.push(o);
				continue;
			}
			let c = e;
			if (this.options.extensions?.startInline) {
				let t = 1 / 0, n = e.slice(1), r;
				this.options.extensions.startInline.forEach((e) => {
					typeof (r = e.call({ lexer: this }, n)) == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1 / 0 && t >= 0 && (c = e.substring(0, t + 1));
			}
			if (o = this.tokenizer.inlineText(c)) {
				e = e.substring(o.raw.length), o.raw.slice(-1) !== "_" && (i = o.raw.slice(-1)), r = !0;
				let t = n.at(-1);
				t?.type === "text" ? (t.raw += o.raw, t.text += o.text) : n.push(o);
			} else if (e) {
				this.infiniteLoopError(e.charCodeAt(0));
				break;
			}
		}
		return n;
	}
	#n(e, t) {
		let { blockSkip: n, tag: r, autolink: i } = this.tokenizer.rules.inline, a = "", o = 0, s;
		for (n.lastIndex = 0; s = n.exec(e);) {
			let c = s.index + (s[2] ? s[2].length : 0), l = s.index + s[0].length;
			if (e.charAt(c) === "<") {
				let e = t.slice(c), a = r.exec(e) || i.exec(e);
				if (!a) {
					n.lastIndex = c + 1;
					continue;
				}
				l = c + a[0].length, n.lastIndex = l;
			}
			a += e.slice(o, c) + "[" + "a".repeat(l - c - 2) + "]", o = l;
		}
		return a + e.slice(o);
	}
	#r(e) {
		let t = e;
		if (this.tokens.links && e.includes("[")) {
			let e = this.tokenizer.rules.inline.reflinkSearch, n = (t) => {
				let r = t.lastIndexOf("[");
				if (!Object.hasOwn(this.tokens.links, cm(t.slice(r + 1, -1), this.options.pedantic))) return t;
				if (r > 1 && t.charAt(0) !== "!") {
					let i = t.slice(1, r - 1);
					if (this.linkInText(i)) return "[" + i.replace(e, n) + "][" + "a".repeat(t.length - r - 2) + "]";
				}
				return "[" + "a".repeat(t.length - 2) + "]";
			};
			t = t.replace(e, n);
		}
		return t = t.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode, (e, t, n) => n ? "+".repeat(e.length) : t ? t + e.slice(t.length, -t.length).replace(/`/g, "+") + t : e), t = this.#n(t, e), t = this.options.hooks?.emStrongMask?.call({ lexer: this }, t) ?? t;
	}
	infiniteLoopError(e) {
		let t = "Infinite loop on byte: " + e;
		if (this.options.silent) console.error(t);
		else throw Error(t);
	}
};
function ch(e, t = !1) {
	let n;
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = i;
		if (i.type === "codespan" || i.type === "escape" || t && i.type === "text") {
			let e = q(i.text, !0);
			e !== i.text && (a = {
				...i,
				text: e
			});
		} else if (i.type === "link" && i.autolink) {
			let e = q(i.text, !0), t = i.tokens, n = t && (t.length === 1 && t[0].type === "text" && t[0].text === i.text ? e === i.text ? t : [{
				...t[0],
				text: e
			}] : ch(t, !0));
			(e !== i.text || n !== t) && (a = n === t ? {
				...i,
				text: e
			} : {
				...i,
				text: e,
				tokens: n
			});
		} else if ("tokens" in i && i.tokens) {
			let e = ch(i.tokens, t);
			e !== i.tokens && (a = {
				...i,
				tokens: e
			});
		}
		a === i ? n && n.push(i) : (n ||= e.slice(0, r)).push(a);
	}
	return n || e;
}
var lh = class {
	options;
	parser;
	constructor(e) {
		this.options = e || tl;
	}
	space(e) {
		return "";
	}
	code({ text: e, lang: t, escaped: n }) {
		let r = (t || "").trim().match(K.notSpaceStart)?.[0], i = e ? e.replace(K.endingNewline, "") + "\n" : "";
		return r ? "<pre><code class=\"language-" + q(r) + "\">" + (n ? i : q(i, !0)) + "</code></pre>\n" : "<pre><code>" + (n ? i : q(i, !0)) + "</code></pre>\n";
	}
	blockquote({ tokens: e }) {
		return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
	}
	html({ text: e }) {
		return e;
	}
	def(e) {
		return "";
	}
	heading({ tokens: e, depth: t }) {
		return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
	}
	hr(e) {
		return "<hr>\n";
	}
	list(e) {
		let t = e.ordered, n = e.start, r = "";
		for (let t = 0; t < e.items.length; t++) {
			let n = e.items[t];
			r += this.listitem(n);
		}
		let i = t ? "ol" : "ul", a = t && n !== 1 ? " start=\"" + n + "\"" : "";
		return "<" + i + a + ">\n" + r + "</" + i + ">\n";
	}
	listitem(e) {
		return `<li>${this.parser.parse(e.tokens)}</li>
`;
	}
	checkbox({ checked: e }) {
		return "<input " + (e ? "checked=\"\" " : "") + "disabled=\"\" type=\"checkbox\"> ";
	}
	paragraph({ tokens: e }) {
		return `<p>${this.parser.parseInline(e)}</p>
`;
	}
	table(e) {
		let t = "", n = "";
		for (let t = 0; t < e.header.length; t++) n += this.tablecell(e.header[t]);
		t += this.tablerow({ text: n });
		let r = "";
		for (let t = 0; t < e.rows.length; t++) {
			let i = e.rows[t];
			n = "";
			for (let e = 0; e < i.length; e++) n += this.tablecell(i[e]);
			r += this.tablerow({ text: n });
		}
		return r &&= `<tbody>${r}</tbody>`, "<table>\n<thead>\n" + t + "</thead>\n" + r + "</table>\n";
	}
	tablerow({ text: e }) {
		return `<tr>
${e}</tr>
`;
	}
	tablecell(e) {
		let t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
		return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
	}
	strong({ tokens: e }) {
		return `<strong>${this.parser.parseInline(e)}</strong>`;
	}
	em({ tokens: e }) {
		return `<em>${this.parser.parseInline(e)}</em>`;
	}
	codespan({ text: e }) {
		return `<code>${q(e, !0)}</code>`;
	}
	br(e) {
		return "<br>";
	}
	del({ tokens: e }) {
		return `<del>${this.parser.parseInline(e)}</del>`;
	}
	link({ href: e, title: t, text: n, tokens: r, autolink: i }) {
		let a = i ? q(n, !0) : this.parser.parseInline(r), o = im(e);
		if (o === null) return a;
		e = q(o, i);
		let s = "<a href=\"" + e + "\"";
		return t && (s += " title=\"" + q(t) + "\""), s += ">" + a + "</a>";
	}
	image({ href: e, title: t, text: n, tokens: r }) {
		r && (n = this.parser.parseInline(ch(r), this.parser.textRenderer));
		let i = im(e);
		if (i === null) return q(n);
		e = i;
		let a = `<img src="${q(e)}" alt="${q(n)}"`;
		return t && (a += ` title="${q(t)}"`), a += ">";
	}
	text(e) {
		return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : q(e.text);
	}
}, uh = class {
	parser;
	strong({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	em({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	codespan({ text: e }) {
		return e;
	}
	del({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	html({ text: e }) {
		return e;
	}
	text({ text: e }) {
		return e;
	}
	link({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	image({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	br() {
		return "\n";
	}
	checkbox({ raw: e }) {
		return e;
	}
}, Y = class e {
	options;
	renderer;
	textRenderer;
	constructor(e) {
		this.options = e || tl, this.options.renderer = this.options.renderer || new lh(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new uh(), this.textRenderer.parser = this;
	}
	static parse(t, n) {
		return new e(n).parse(t);
	}
	static parseInline(t, n) {
		return new e(n).parseInline(t);
	}
	parse(e) {
		this.renderer.parser = this;
		let t = "";
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = this.options.extensions?.renderers;
			if (i && Object.hasOwn(i, r.type) && i[r.type]) {
				let e = r, n = i[e.type].call({ parser: this }, e);
				if (n !== !1 || ![
					"space",
					"hr",
					"heading",
					"code",
					"table",
					"blockquote",
					"list",
					"checkbox",
					"html",
					"def",
					"paragraph",
					"text"
				].includes(e.type)) {
					t += n === !1 ? "" : n ?? "";
					continue;
				}
			}
			let a = r;
			switch (a.type) {
				case "space":
					t += this.renderer.space(a);
					break;
				case "hr":
					t += this.renderer.hr(a);
					break;
				case "heading":
					t += this.renderer.heading(a);
					break;
				case "code":
					t += this.renderer.code(a);
					break;
				case "table":
					t += this.renderer.table(a);
					break;
				case "blockquote":
					t += this.renderer.blockquote(a);
					break;
				case "list":
					t += this.renderer.list(a);
					break;
				case "checkbox":
					t += this.renderer.checkbox(a);
					break;
				case "html":
					t += this.renderer.html(a);
					break;
				case "def":
					t += this.renderer.def(a);
					break;
				case "paragraph":
					t += this.renderer.paragraph(a);
					break;
				case "text":
					t += this.renderer.text(a);
					break;
				default: {
					let e = "Token with \"" + a.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return t;
	}
	parseInline(e, t = this.renderer) {
		t.parser = this;
		let n = "";
		for (let r = 0; r < e.length; r++) {
			let i = e[r], a = this.options.extensions?.renderers;
			if (a && Object.hasOwn(a, i.type) && a[i.type]) {
				let e = a[i.type].call({ parser: this }, i);
				if (e !== !1 || ![
					"escape",
					"html",
					"link",
					"image",
					"checkbox",
					"strong",
					"em",
					"codespan",
					"br",
					"del",
					"text"
				].includes(i.type)) {
					n += e === !1 ? "" : e ?? "";
					continue;
				}
			}
			let o = i;
			switch (o.type) {
				case "escape":
					n += t.text(o);
					break;
				case "html":
					n += t.html(o);
					break;
				case "link":
					n += t.link(o);
					break;
				case "image":
					n += t.image(o);
					break;
				case "checkbox":
					n += t.checkbox(o);
					break;
				case "strong":
					n += t.strong(o);
					break;
				case "em":
					n += t.em(o);
					break;
				case "codespan":
					n += t.codespan(o);
					break;
				case "br":
					n += t.br(o);
					break;
				case "del":
					n += t.del(o);
					break;
				case "text":
					n += t.text(o);
					break;
				default: {
					let e = "Token with \"" + o.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return n;
	}
}, dh = class {
	options;
	block;
	constructor(e) {
		this.options = e || tl;
	}
	static passThroughHooks = /* @__PURE__ */ new Set([
		"preprocess",
		"postprocess",
		"processAllTokens",
		"emStrongMask"
	]);
	static passThroughHooksRespectAsync = /* @__PURE__ */ new Set([
		"preprocess",
		"postprocess",
		"processAllTokens"
	]);
	preprocess(e) {
		return e;
	}
	postprocess(e) {
		return e;
	}
	processAllTokens(e) {
		return e;
	}
	emStrongMask(e) {
		return e;
	}
	provideLexer(e = this.block) {
		return e ? J.lex : J.lexInline;
	}
	provideParser(e = this.block) {
		return e ? Y.parse : Y.parseInline;
	}
};
function fh(e, t) {
	if (Array.isArray(t)) for (let n = 0; n < t.length; n++) e.push(t[n]);
	else e.push(t);
}
var ph = new class {
	defaults = el();
	options = this.setOptions;
	parse = this.parseMarkdown(!0);
	parseInline = this.parseMarkdown(!1);
	Parser = Y;
	Renderer = lh;
	TextRenderer = uh;
	Lexer = J;
	Tokenizer = sh;
	Hooks = dh;
	constructor(...e) {
		this.use(...e);
	}
	walkTokens(e, t) {
		let n = [];
		for (let r of e) switch (fh(n, t.call(this, r)), r.type) {
			case "table": {
				let e = r;
				for (let r of e.header) fh(n, this.walkTokens(r.tokens, t));
				for (let r of e.rows) for (let e of r) fh(n, this.walkTokens(e.tokens, t));
				break;
			}
			case "list": {
				let e = r;
				fh(n, this.walkTokens(e.items, t));
				break;
			}
			default: {
				let e = r;
				this.defaults.extensions?.childTokens?.[e.type] ? this.defaults.extensions.childTokens[e.type].forEach((r) => {
					if (e[r]) {
						let i = e[r].flat(1 / 0);
						fh(n, this.walkTokens(i, t));
					}
				}) : e.tokens && fh(n, this.walkTokens(e.tokens, t));
			}
		}
		return n;
	}
	use(...e) {
		let t = this.defaults.extensions || {
			renderers: Object.create(null),
			childTokens: Object.create(null)
		};
		return e.forEach((e) => {
			let n = { ...e };
			if (n.async = this.defaults.async || n.async || !1, e.extensions && (e.extensions.forEach((e) => {
				if (!e.name) throw Error("extension name required");
				if ("renderer" in e && e.renderer) {
					let n = e.renderer, r = t.renderers[e.name];
					r ? t.renderers[e.name] = function(...e) {
						let t = n.apply(this, e);
						return t === !1 && (t = r.apply(this, e)), t;
					} : t.renderers[e.name] = n;
				}
				if ("tokenizer" in e && e.tokenizer) {
					if (!e.level || e.level !== "block" && e.level !== "inline") throw Error("extension level must be 'block' or 'inline'");
					let n = t[e.level];
					n ? n.unshift(e.tokenizer) : t[e.level] = [e.tokenizer], e.start && (e.level === "block" ? t.startBlock ? t.startBlock.push(e.start) : t.startBlock = [e.start] : e.level === "inline" && (t.startInline ? t.startInline.push(e.start) : t.startInline = [e.start]));
				}
				"childTokens" in e && e.childTokens && (t.childTokens[e.name] = e.childTokens);
			}), n.extensions = t), e.renderer) {
				let t = this.defaults.renderer || new lh(this.defaults);
				for (let n in e.renderer) {
					if (!(n in t)) throw Error(`renderer '${n}' does not exist`);
					if (["options", "parser"].includes(n)) continue;
					let r = n, i = e.renderer[r];
					if (i === void 0) continue;
					let a = t[r];
					t[r] = (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n === !1 ? "" : n ?? "";
					};
				}
				n.renderer = t;
			}
			if (e.tokenizer) {
				let t = this.defaults.tokenizer || new sh(this.defaults);
				for (let n in e.tokenizer) {
					if (!(n in t)) throw Error(`tokenizer '${n}' does not exist`);
					if ([
						"options",
						"rules",
						"lexer"
					].includes(n)) continue;
					let r = n, i = e.tokenizer[r];
					if (i === void 0) continue;
					let a = t[r];
					t[r] = (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n;
					};
				}
				n.tokenizer = t;
			}
			if (e.hooks) {
				let t = this.defaults.hooks || new dh();
				for (let n in e.hooks) {
					if (!(n in t)) throw Error(`hook '${n}' does not exist`);
					if (["options", "block"].includes(n)) continue;
					let r = n, i = e.hooks[r];
					if (i === void 0) continue;
					let a = t[r];
					if (dh.passThroughHooks.has(n)) {
						let e = dh.passThroughHooksRespectAsync.has(n);
						t[r] = function(n) {
							let r = (this && typeof this == "object" ? "options" in this && this.options ? this : "lexer" in this ? this.lexer?.options?.hooks : void 0 : void 0) ?? t;
							if (e && r.options.async) return (async () => {
								let e = await i.call(r, n);
								return a.call(r, e);
							})();
							let o = i.call(r, n);
							return a.call(r, o);
						};
					} else t[r] = function(...e) {
						let n = this && typeof this == "object" && this.options ? this : t;
						if (n.options.async) return (async () => {
							let t = await i.apply(n, e);
							return t === !1 && (t = await a.apply(n, e)), t;
						})();
						let r = i.apply(n, e);
						return r === !1 && (r = a.apply(n, e)), r;
					};
				}
				n.hooks = t;
			}
			if (e.walkTokens) {
				let t = this.defaults.walkTokens, r = e.walkTokens;
				n.walkTokens = function(e) {
					let n = [];
					return fh(n, r.call(this, e)), t && fh(n, t.call(this, e)), n;
				};
			}
			this.defaults = {
				...this.defaults,
				...n
			};
		}), this;
	}
	setOptions(e) {
		return this.defaults = {
			...this.defaults,
			...e
		}, this;
	}
	lexer(e, t) {
		return J.lex(e, t ?? this.defaults);
	}
	parser(e, t) {
		return Y.parse(e, t ?? this.defaults);
	}
	parseMarkdown(e) {
		return (t, n) => {
			let r = { ...n }, i = {
				...this.defaults,
				...r
			}, a = this.onError(!!i.silent, !!i.async);
			if (this.defaults.async === !0 && r.async === !1) return a(/* @__PURE__ */ Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
			if (typeof t > "u" || t === null) return a(/* @__PURE__ */ Error("marked(): input parameter is undefined or null"));
			if (typeof t != "string") return a(/* @__PURE__ */ Error("marked(): input parameter is of type " + Object.prototype.toString.call(t) + ", string expected"));
			if (i.hooks && ((i.async || i.hooks !== this.defaults.hooks) && Object.getPrototypeOf(i.hooks) === dh.prototype && (i.hooks = Object.assign(Object.create(dh.prototype), i.hooks)), i.hooks.options = i, i.hooks.block = e), i.async) return (async () => {
				let n = i.hooks ? await i.hooks.preprocess(t) : t, r = await (i.hooks ? await i.hooks.provideLexer(e) : e ? J.lex : J.lexInline)(n, i), a = i.hooks ? await i.hooks.processAllTokens(r) : r;
				i.walkTokens && await Promise.all(this.walkTokens(a, i.walkTokens));
				let o = await (i.hooks ? await i.hooks.provideParser(e) : e ? Y.parse : Y.parseInline)(a, i);
				return i.hooks ? await i.hooks.postprocess(o) : o;
			})().catch(a);
			try {
				i.hooks && (t = i.hooks.preprocess(t));
				let n = (i.hooks ? i.hooks.provideLexer(e) : e ? J.lex : J.lexInline)(t, i);
				i.hooks && (n = i.hooks.processAllTokens(n)), i.walkTokens && this.walkTokens(n, i.walkTokens);
				let r = (i.hooks ? i.hooks.provideParser(e) : e ? Y.parse : Y.parseInline)(n, i);
				return i.hooks && (r = i.hooks.postprocess(r)), r;
			} catch (e) {
				return a(e);
			}
		};
	}
	onError(e, t) {
		return (n) => {
			let r = n instanceof Error ? n : Error(String(n)), i = r.message + "\nPlease report this to https://github.com/markedjs/marked.";
			if (e) {
				let e = "<p>An error occurred:</p><pre>" + q(i, !0) + "</pre>";
				return t ? Promise.resolve(e) : e;
			}
			try {
				r.message = i;
			} catch {}
			if (t) return Promise.reject(r);
			throw r;
		};
	}
}();
function X(e, t) {
	return ph.parse(e, t);
}
X.options = X.setOptions = function(e) {
	return ph.setOptions(e), X.defaults = ph.defaults, nl(X.defaults), X;
}, X.getDefaults = el, X.defaults = tl, X.use = function(...e) {
	return ph.use(...e), X.defaults = ph.defaults, nl(X.defaults), X;
}, X.walkTokens = function(e, t) {
	return ph.walkTokens(e, t);
}, X.parseInline = function(e, t) {
	return ph.parseInline(e, t);
}, X.Parser = Y, X.parser = Y.parse, X.Renderer = lh, X.TextRenderer = uh, X.Lexer = J, X.lexer = J.lex, X.Tokenizer = sh, X.Hooks = dh, X.parse = X, X.options, X.setOptions, X.walkTokens, X.parseInline, Y.parse, J.lex;
// src/utils/warnings/shared.ts
function mh(e) {
	let t = document.createElement("template");
	t.innerHTML = e, t.content.querySelectorAll("script,style,iframe,object,embed,form,meta,base").forEach((e) => e.remove()), t.content.querySelectorAll("*").forEach((e) => {
		if (Array.from(e.attributes).forEach((t) => {
			/^on/i.test(t.name) && e.removeAttribute(t.name);
		}), e.tagName === "A") {
			let t = e.getAttribute("href") ?? "";
			/^https?:\/\//i.test(t) || e.removeAttribute("href");
		}
	});
	let n = document.createElement("div");
	return n.appendChild(t.content), n.innerHTML;
}
// src/utils/warnings/legacy.ts
function hh(e, t, n) {
	let r = [];
	if (e.attributes.warning_levels && Array.isArray(e.attributes.warning_levels)) for (let t = 0; t < e.attributes.warning_levels.length; t++) r.push({
		id: `warning_${t}`,
		title: e.attributes.warning_levels[t],
		level: e.attributes.warning_levels[t],
		type: e.attributes.warning_types[t],
		description: e.attributes.warning_texts[t],
		valid_from: e.attributes.warning_valid_from[t],
		valid_to: e.attributes.warning_valid_to[t],
		link: e.attributes.warning_links[t],
		regions: [],
		phenomena: []
	});
	if (r.length === 0) return null;
	let i = Math.max(...r.map((e) => e.level || 0)), a = i >= 4 ? "danger" : i >= 3 ? "severe" : i >= 2 ? "warning" : "info", o = (e) => e >= 4 ? "#dc143c" : e >= 3 ? "#e17055" : e >= 2 ? "#f6c90e" : "var(--primary-text-color, #fff)", s = {
		storm: "mdi:weather-lightning",
		thunderstorms: "mdi:weather-lightning-rainy",
		rain: "mdi:weather-pouring",
		snow: "mdi:snowflake",
		wind: "mdi:weather-windy",
		fog: "mdi:weather-fog",
		heat: "mdi:weather-sunny-alert",
		heat_waves: "mdi:thermometer-high",
		cold: "mdi:snowflake-alert",
		frost: "mdi:snowflake-thermometer",
		thaw: "mdi:thermometer-high",
		flood: "mdi:waves-arrow-up",
		drought: "mdi:water-off",
		avalanches: "mdi:snowflake-alert",
		slippery_roads: "mdi:car-brake-alert",
		forest_fires: "mdi:fire-alert",
		earthquakes: "mdi:pulse",
		default: "mdi:alert"
	};
	return C`
    <div class="warning-section ${a}">
      <strong>${I("warning.weather_warning")}</strong>
      <ul style="margin: 6px 0 0 0; padding-left: 18px;">
        ${r.map((e) => C`
            <li style="margin-bottom: 12px;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <ha-icon
                  icon="${s[e.type?.toLowerCase?.()] || s.default}"
                  style="color: ${o(e.level)};"
                ></ha-icon>
                <span style="font-weight: bold;">${e.title}</span>
                ${e.link ? C`
                        <a
                          href="${e.link}"
                          target="_blank"
                          rel="noopener noreferrer"
                          style="color: var(--primary-text-color, #fff); text-decoration: underline; display: flex; align-items: center;"
                        >
                          <ha-icon icon="mdi:link-variant" style="font-size: 16px;"></ha-icon>
                        </a>
                      ` : ""}
                <button
                  @click=${() => n(e.id)}
                  style="background:none;border:none;cursor:pointer;color:var(--primary-text-color,#fff);font-size:16px;"
                  title="${t[e.id] ? I("collapse") : I("expand")}"
                  aria-label="${t[e.id] ? I("collapse") : I("expand")}"
                >
                  <ha-icon
                    icon="${t[e.id] ? "mdi:chevron-up" : "mdi:chevron-down"}"
                  ></ha-icon>
                </button>
              </div>
              ${t[e.id] && e.description ? C`
                      <div>
                        <strong>${I("warning.valid_from")}: </strong>
                        ${e.valid_from ? new Date(e.valid_from).toLocaleString() : I("unknown")}
                        <strong>${I("warning.valid_to")}: </strong>
                        ${e.valid_to ? new Date(e.valid_to).toLocaleString() : I("unknown")}
                      </div>
                      <div
                        style="font-size: 14px; line-height: 1.4; margin-top: 4px;"
                        .innerHTML="${mh(String(X.parse(e.description || "")))}"
                      ></div>
                    ` : ""}
            </li>
          `)}
      </ul>
    </div>
  `;
}
function gh(e, t, n, r, i, a = 0) {
	let o = e.attributes;
	if (!o.has_warning) return null;
	let s = function(e) {
		return {
			yellow: "#f6c90e",
			orange: "#e17055",
			red: "#dc143c",
			violet: "#8e44ad",
			gray: "var(--disabled-text-color, #9e9e9e)"
		}[e?.toLowerCase()] ?? "var(--primary-text-color, #fff)";
	}(o.icon_color), c = o.icon || "mdi:alert", l = i.formatEntityState(e), u = !!n[t], d = !!(o.html_text || o.text || o.links?.length);
	return C`
    <li style="margin-bottom: 12px;">
      <div style="display: flex; align-items: center; gap: 8px;">
        <ha-icon icon="${c}" style="color: ${s}; flex-shrink: 0;"></ha-icon>
        <div
          style="flex: 1; min-width: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px;"
        >
          <span style="font-weight: bold;">${l}</span>
          ${o.level_name ? C`<span style="font-size: 12px; opacity: 0.8;">(${o.level_name})</span>` : ""}
          ${a > 0 ? C`<span
                  style="font-size: 12px; opacity: 0.75;"
                  title="${I("warning.warnings_additional", { count: a })}"
                >
                  +${a}
                </span>` : ""}
        </div>
        ${d ? C`
                <button
                  @click=${() => r(t)}
                  style="background:none;border:none;cursor:pointer;color:var(--primary-text-color,#fff);font-size:16px;flex-shrink:0;"
                  title="${I(u ? "collapse" : "expand")}"
                  aria-label="${I(u ? "collapse" : "expand")}"
                >
                  <ha-icon icon="${u ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                </button>
              ` : ""}
      </div>
      ${u ? C`
              <div style="margin-top: 6px; font-size: 13px; opacity: 0.85;">
                ${o.valid_from || o.valid_to ? C`
                        <div style="margin-bottom: 4px;">
                          ${o.valid_from ? C`<strong>${I("warning.valid_from")}: </strong>${new Date(o.valid_from).toLocaleString()}&nbsp;` : ""}
                          ${o.valid_to ? C`<strong>${I("warning.valid_to")}: </strong>${new Date(o.valid_to).toLocaleString()}` : ""}
                        </div>
                      ` : ""}
                ${o.html_text ? C`<div
                        style="line-height: 1.4; margin-bottom: 4px;"
                        .innerHTML="${mh(o.html_text)}"
                      ></div>` : o.text ? C`<div style="line-height: 1.4; margin-bottom: 4px;">${o.text}</div>` : ""}
                ${o.links?.length ? C`
                        <div style="display: flex; flex-direction: column; gap: 2px;">
                          ${o.links.map((e) => C`
                              <a
                                href="${e.url.startsWith("http") ? e.url : e.alt_url ?? e.url}"
                                target="_blank"
                                rel="noopener noreferrer"
                                style="color: var(--primary-text-color, #fff); text-decoration: underline; display: flex; align-items: center; gap: 4px;"
                              >
                                <ha-icon icon="mdi:link-variant" style="font-size: 14px;"></ha-icon>
                                ${e.text}
                              </a>
                            `)}
                        </div>
                      ` : ""}
              </div>
            ` : ""}
    </li>
  `;
}
function _h(e, t, n, r, i, a) {
	let o = e.attributes;
	if (!o.has_warning) return null;
	let s = {
		red: "danger",
		violet: "danger",
		orange: "severe",
		yellow: "warning"
	}[o.icon_color?.toLowerCase()] ?? "info", c = !!t?.attributes?.has_warning, l = !!n?.attributes?.has_warning, u = o.additional_warning_count ?? 0, d = Math.max(u - +!!c - !!l, 0), f = 1 + u;
	return C`
    <div class="warning-section ${s}">
      <strong>${f === 1 ? I("warning.weather_warning") : I("warning.weather_warnings", { count: f })}</strong>
      <ul style="margin: 6px 0 0 0; padding-left: 18px;">
        ${[
		gh(e, "primary", r, i, a, d),
		t ? gh(t, "secondary", r, i, a) : null,
		n ? gh(n, "tertiary", r, i, a) : null
	].filter(Boolean)}
      </ul>
    </div>
  `;
}
// src/utils/warning-renderer.ts
function eg(e, t, n, r, i, a, o) {
	return t && t.attributes?.has_warning !== void 0 ? _h(t, n, r, i, a, o) : e ? hh(e, i, a) : null;
}
// src/utils/weather-forecast.ts
var tg = 2e4;
function ng(e, t) {
	if (typeof window < "u") {
		try {
			if (window.localStorage.getItem("swissweather-debug") !== "true") return;
		} catch (e) {
			console.warn("[SwissWeather] Cannot read forecast debug preference:", e);
			return;
		}
		console.debug(`[SwissWeather forecast] ${e}`, t);
	}
}
async function rg(e, t, n) {
	let r = {
		type: "call_service",
		domain: "weather",
		service: "get_forecasts",
		service_data: {
			entity_id: t,
			type: n
		},
		return_response: !0
	}, i, a = Date.now();
	ng("request started", {
		entityId: t,
		forecastType: n
	});
	try {
		let o = new Promise((e, t) => {
			i = setTimeout(() => t(/* @__PURE__ */ Error(`Forecast request timed out after ${tg}ms`)), tg);
		}), s = (await Promise.race([e.callWS(r), o]))?.response?.[t]?.forecast;
		return ng("request completed", {
			entityId: t,
			forecastType: n,
			count: Array.isArray(s) ? s.length : 0,
			durationMs: Date.now() - a
		}), Array.isArray(s) ? s : [];
	} catch (e) {
		throw ng("request failed", {
			entityId: t,
			forecastType: n,
			durationMs: Date.now() - a,
			error: e
		}), e;
	} finally {
		i !== void 0 && clearTimeout(i);
	}
}
async function ig(e, t) {
	let [n, r] = await Promise.allSettled([rg(e, t, "daily"), rg(e, t, "hourly")]);
	return {
		daily: n.status === "fulfilled" ? { forecast: n.value } : {
			forecast: [],
			error: n.reason
		},
		hourly: r.status === "fulfilled" ? { forecast: r.value } : {
			forecast: [],
			error: r.reason
		}
	};
}
// src/cards/uv-index/uv-data.ts
var ag = [
	{
		level: "low",
		range: "0–2",
		color: "#289500"
	},
	{
		level: "moderate",
		range: "3–5",
		color: "#f7e400"
	},
	{
		level: "high",
		range: "6–7",
		color: "#f85900"
	},
	{
		level: "very_high",
		range: "8–10",
		color: "#d8001d"
	},
	{
		level: "extreme",
		range: "11+",
		color: "#6b49c8"
	}
];
function og(e) {
	if (typeof e != "string" || !/^\+?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(e.trim())) return;
	let t = Number(e);
	return Number.isFinite(t) ? t : void 0;
}
function sg(e) {
	if (!Number.isFinite(e) || e < 0) throw Error(`Invalid UV index: ${e}`);
	return ag[e < 3 ? 0 : e < 6 ? 1 : e < 8 ? 2 : e < 11 ? 3 : 4];
}
function cg(e) {
	return e ? e.state === "unknown" || e.state === "unavailable" ? "unavailable" : og(e.state) === void 0 ? "invalid" : "available" : "missing";
}
// src/cards/uv-index/uv-index.ts
P({ loader: (e) => N(e) });
var lg = class extends E {
	constructor(...e) {
		super(...e), this.readingType = "current";
	}
	static {
		this.styles = o`
    :host {
      display: block;
      color: var(--primary-text-color, #222);
    }
    h3 {
      margin: 0 0 12px;
      font-size: 16px;
    }
    .readings {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }
    .reading {
      flex: 1 1 140px;
      min-width: 0;
      padding: 12px;
      border-radius: 12px;
      background: var(--secondary-background-color, #f5f5f5);
    }
    .label,
    time,
    .status {
      color: var(--secondary-text-color, #666);
      font-size: 12px;
      overflow-wrap: anywhere;
    }
    .value {
      font-size: 32px;
      font-weight: 600;
      margin: 4px 0;
      overflow-wrap: anywhere;
    }
    .level {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 500;
    }
    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      flex: none;
    }
    time {
      display: block;
      margin-top: 8px;
    }
    .scale {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 4px;
      margin-top: 16px;
    }
    .band {
      height: 8px;
      border-radius: 4px;
    }
    .range {
      text-align: center;
      font-size: 12px;
      padding: 4px 0;
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 6px 12px;
      margin-top: 6px;
      font-size: 12px;
    }
    .legend span {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .source {
      display: inline-block;
      margin-top: 12px;
      font-size: 12px;
      color: var(--primary-color, #03a9f4);
    }
  `;
	}
	_reading(e, t) {
		let n = e ? this.hass?.states[e] : void 0, r = cg(n), i = og(n?.state), a = (this.hass?.selectedLanguage || this.hass?.language || "en").replace(/_/g, "-"), o = n?.last_updated ? new Date(n.last_updated) : void 0, s = i === void 0 ? void 0 : sg(i);
		return C`<div class="reading">
      <div class="label">${I(`uv.${t}`)}</div>
      ${s && i !== void 0 ? C`
              <div class="value">
                ${new Intl.NumberFormat(a, { maximumFractionDigits: 20 }).format(i)}
              </div>
              <div class="level">
                <span class="dot" style=${`background:${s.color}`} aria-hidden="true"></span
                >${I(`uv.levels.${s.level}`)}
              </div>
            ` : C`<p class="status" role="status">
              ${I(e ? `uv.status.${r}` : "uv.not_configured")}
            </p>`}
      ${o && Number.isFinite(o.getTime()) ? C`<time datetime=${o.toISOString()}>
              ${I("uv.updated", { time: o.toLocaleString(a) })}
            </time>` : ""}
    </div>`;
	}
	render() {
		if (!this.hass) return C``;
		let e = this.hass.selectedLanguage || this.hass.language || "en";
		return e !== this._loadedLang && (this._loadedLang = e, F(e).then(() => this.requestUpdate())), C`<h3>${I("uv.title")}</h3>
      <div class="readings">
        ${this._reading(this.entity, this.readingType)}
        ${this.maxEntity && this.readingType !== "daily_max" ? this._reading(this.maxEntity, "daily_max") : ""}
      </div>
      <div class="scale" aria-label=${I("uv.scale")}>
        ${ag.map((e) => C`<div>
              <div class="band" style=${`background:${e.color}`}></div>
              <div class="range">${e.range}</div>
            </div>`)}
      </div>
      <div class="legend">
        ${ag.map((e) => C`<span><span class="dot" style=${`background:${e.color}`} aria-hidden="true"></span>${I(`uv.levels.${e.level}`)}</span>`)}
      </div>
      <a
        class="source"
        href="https://www.meteoswiss.admin.ch/weather/weather-and-climate-from-a-to-z/uv-index.html"
        target="_blank"
        rel="noopener noreferrer"
        >${I("uv.about")}</a
      >`;
	}
};
// src/cards/full-card/swissweather-card.ts
j([O({ attribute: !1 }), A("design:type", Object)], lg.prototype, "hass", void 0), j([O(), A("design:type", String)], lg.prototype, "entity", void 0), j([O(), A("design:type", String)], lg.prototype, "maxEntity", void 0), j([O(), A("design:type", Object)], lg.prototype, "readingType", void 0), lg = j([D("swissweather-uv-index")], lg), P({ loader: (e) => N(e) });
var Z = class extends E {
	constructor(...e) {
		super(...e), this._forecast = [], this._hourlyForecast = [], this._forecastLoading = !1, this._forecastLoaded = !1, this._hourlyForecastError = !1, this._openWarnings = {}, this._forecastRequestId = 0, this._toggleWarning = (e) => {
			this._openWarnings = {
				...this._openWarnings,
				[e]: !this._openWarnings[e]
			}, this.requestUpdate();
		}, this._formatForecastDate = (e) => ns(e, this.hass?.selectedLanguage || this.hass?.language || "en");
	}
	updated(e) {
		super.updated(e), e.has("_hourlyForecast") && ng("full card rendered", {
			entityId: this.config?.entity,
			hourlyCount: this._hourlyForecast.length,
			dailyCount: this._forecast.length
		}), this.hass && this.config && this.config.entity && this._lastEntityId !== this.config.entity && (this._lastEntityId = this.config.entity, this._loadForecast(this.config.entity));
	}
	async _loadForecast(e) {
		if (!this.hass || !e) return;
		let t = ++this._forecastRequestId;
		this._forecastLoading = !0, this._forecastLoaded = !1, this._hourlyForecastError = !1;
		try {
			let n = await ig(this.hass, e);
			if (t !== this._forecastRequestId) return;
			this._forecast = n.daily.forecast, this._hourlyForecast = n.hourly.forecast, this._hourlyForecastError = !!n.hourly.error, n.daily.error && console.warn("⚠️ Daily forecast loading failed:", n.daily.error), n.hourly.error && console.warn("⚠️ Hourly forecast loading failed:", n.hourly.error);
		} catch (e) {
			if (t !== this._forecastRequestId) return;
			console.error("⚠️ Forecast loading failed:", e), this._forecast = [], this._hourlyForecast = [], this._hourlyForecastError = !0;
		} finally {
			t === this._forecastRequestId && (this._forecastLoading = !1, this._forecastLoaded = !0);
		}
	}
	static {
		this.styles = ts;
	}
	setConfig(e) {
		if (!e.entity) throw Error("You need to define an entity");
		for (let t of [e.uv_entity, e.uv_max_entity]) if (t && !t.startsWith("sensor.")) throw Error("UV entities must be sensors");
		if (e.uv_reading_type && !["current", "daily_max"].includes(e.uv_reading_type)) throw Error("UV reading type must be current or daily_max");
		this.config = e;
	}
	getCardSize() {
		return 8;
	}
	static getStubConfig() {
		return {
			type: "custom:" + ho,
			entity: "",
			show_location: !0,
			location: "Schweiz",
			show_forecast: !0,
			forecast_hours: 6,
			show_temperature: !0,
			show_precipitation: !0,
			show_sunshine: !0,
			show_warnings: !0,
			show_wind: !0,
			enable_animate_weather_icons: !0,
			compact_mode: !1,
			chart_order: [
				"temperature",
				"precipitation",
				"sunshine",
				"wind",
				"forecast"
			]
		};
	}
	static getConfigElement() {
		return document.createElement(go);
	}
	static getConfigSchema() {
		return V;
	}
	_getEntityState(e) {
		return this.hass?.states[e];
	}
	_formatWindDirection(e) {
		return [
			"N",
			"NNO",
			"NO",
			"ONO",
			"O",
			"OSO",
			"SO",
			"SSO",
			"S",
			"SSW",
			"SW",
			"WSW",
			"W",
			"WNW",
			"NW",
			"NNW"
		][Math.round(e / 22.5) % 16];
	}
	_renderWarningSection(e, t, n, r) {
		return eg(e, t, n, r, this._openWarnings, this._toggleWarning, this.hass);
	}
	_renderForecastTemperature(e) {
		return this._hourlyForecast.length > 0 ? C`<forecast-temperature-chart
          .hourlyForecast=${this._hourlyForecast}
          .forecastHours=${e}
          .show_temperature=${this.config.show_temperature !== !1}
          ._t=${R}
        ></forecast-temperature-chart>` : C``;
	}
	_renderForecastPrecipitation(e) {
		return this._hourlyForecast.length > 0 ? C`<precipitation-chart
          .hourlyForecast=${this._hourlyForecast}
          .forecastHours=${e}
          .show_precipitation=${this.config.show_precipitation !== !1}
          ._t=${R}
        ></precipitation-chart>` : C``;
	}
	_renderForecastSunshine(e, t, n) {
		return this._hourlyForecast.length > 0 ? C`<sunshine-chart
          .hourlyForecast=${this._hourlyForecast}
          .forecastHours=${n}
          .show_sunshine=${this.config.show_sunshine !== !1}
          .weatherEntity=${e}
          .sun_entity=${t}
          ._t=${R}
        ></sunshine-chart>` : C``;
	}
	_renderForecastWind(e) {
		return this._hourlyForecast.length > 0 ? C`<wind-chart
          .hourlyForecast=${this._hourlyForecast}
          .forecastHours=${e}
          .show_wind=${this.config.show_wind !== !1}
          ._t=${R}
        ></wind-chart>` : C``;
	}
	_renderCurrentWeather(e, t, n, r, i, a) {
		return C`
      <div class="section-title">
        <ha-icon icon="mdi:calendar"></ha-icon>
        ${R("current_weather")}
      </div>
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-icon"><ha-icon icon="mdi:weather-windy"></ha-icon></div>
          <div class="metric-value">${Math.round(e)} km/h</div>
          <div class="metric-label">${R("wind")}</div>
        </div>
        <div class="metric-card">
          <div class="wind-compass">
            <div
              class="wind-arrow"
              style="transform: translate(-50%, -100%) rotate(${t}deg);"
            ></div>
          </div>
          <div class="metric-value">${this._formatWindDirection(t)}</div>
          <div class="metric-label">${R("direction")}</div>
        </div>
        <div class="metric-card">
          <div class="metric-icon"><ha-icon icon="mdi:water-percent"></ha-icon></div>
          <div class="metric-value">${n}%</div>
          <div class="metric-label">${R("humidity")}</div>
        </div>
        <div class="metric-card">
          <div class="metric-icon"><ha-icon icon="mdi:gauge"></ha-icon></div>
          <div class="metric-value">${r} hPa</div>
          <div class="metric-label">${R("pressure")}</div>
        </div>
        ${a ? C`
                <div class="metric-card">
                  <div class="metric-icon"><ha-icon icon="mdi:white-balance-sunny"></ha-icon></div>
                  <div class="metric-value">${parseFloat(a.state).toFixed(1)}h</div>
                  <div class="metric-label">${R("sunshine")}</div>
                </div>
              ` : ""}
        ${i > 0 ? C`
                <div class="metric-card">
                  <div class="metric-icon"><ha-icon icon="mdi:eye"></ha-icon></div>
                  <div class="metric-value">${i} km</div>
                  <div class="metric-label">${R("visibility")}</div>
                </div>
              ` : ""}
      </div>
    `;
	}
	_renderCurrentWeatherSection(e, t, n, r, i, a) {
		return C`
      <div class="current-weather-section">
        ${this.config.compact_mode === !0 ? C`
                ${this._renderCurrentWeatherCompactMode(e, t, n, r, i, a)}
              ` : C`
                ${this._renderCurrentWeather(e, t, n, r, i, a)}
              `}
      </div>
    `;
	}
	render() {
		if (!this.hass || !this.config) return C``;
		let e = (this.hass.selectedLanguage || this.hass.language || "en").substring(0, 2);
		e !== this._loadedLang && (this._loadedLang = e, F(e).then(() => this.requestUpdate()));
		let t = this._getEntityState(this.config.entity), n = this._getEntityState(this.config.sun_entity || "sun.sun");
		if (!t) return C`<div>Entity not found: ${this.config.entity}</div>`;
		let r = this.config.show_location !== !1, i = this.config.location || R("location"), a = t.attributes.temperature, o = t.state, s = this.config.wind_entity ? this._getEntityState(this.config.wind_entity) : null, c = this.config.wind_direction_entity ? this._getEntityState(this.config.wind_direction_entity) : null, l = this.config.sunshine_entity ? this._getEntityState(this.config.sunshine_entity) : null, u = this.config.warning_entity ? this._getEntityState(this.config.warning_entity) : null, d = this.config.primary_warning_entity ? this._getEntityState(this.config.primary_warning_entity) : null, f = this.config.secondary_warning_entity ? this._getEntityState(this.config.secondary_warning_entity) : null, p = this.config.tertiary_warning_entity ? this._getEntityState(this.config.tertiary_warning_entity) : null, m = s ? parseFloat(s.state) : t.attributes.wind_speed || 0, h = c ? parseFloat(c.state) : t.attributes.wind_bearing || 0, g = t.attributes.humidity || 0, _ = t.attributes.pressure || 0, ee = t.attributes.visibility || 0, v = this.config.forecast_hours ?? 6, te = mo({
			chartOrder: this.config.chart_order,
			showTemperature: this.config.show_temperature,
			showPrecipitation: this.config.show_precipitation,
			showSunshine: this.config.show_sunshine,
			showWind: this.config.show_wind,
			showForecast: this.config.show_forecast,
			showUV: this.config.show_uv
		}).map(({ chart: e, showHourlyTitle: r }) => {
			let i = "", a = r && this._hourlyForecast.length > 0, o = r && this._forecastLoaded && this._hourlyForecast.length === 0 && !this._forecastLoading;
			switch (e) {
				case "uv":
					i = this.config.show_uv === !0 ? C`<div style="margin:16px 0;">
                  <swissweather-uv-index
                    .hass=${this.hass}
                    .entity=${this.config.uv_entity}
                    .maxEntity=${this.config.uv_max_entity}
                    .readingType=${this.config.uv_reading_type || "current"}
                  ></swissweather-uv-index>
                </div>` : "";
					break;
				case "temperature":
					i = this._renderForecastTemperature(v);
					break;
				case "precipitation":
					i = this._renderForecastPrecipitation(v);
					break;
				case "sunshine":
					i = this._renderForecastSunshine(t, n, v);
					break;
				case "wind":
					i = this._renderForecastWind(v);
					break;
				case "forecast": i = this._showDailyForecast();
			}
			return C`
        ${a ? C`
                <div class="section-title hourly-forecast-title">
                  <ha-icon icon="mdi:clock"></ha-icon>
                  ${R("hourly_charts.forecast_hours", { hours: v })}
                </div>
              ` : ""}
        ${o ? C`<div class="forecast-error">
                ${R(this._hourlyForecastError ? "hourly_charts.forecast_request_failed" : "hourly_charts.no_forecast_data")}
              </div>` : ""}
        ${i}
      `;
		});
		return C`
      ${r ? C`
              <div class="header">
                <div class="location">${i}</div>
              </div>
            ` : ""}
      ${this.config.show_warnings ? this._renderWarningSection(u, d, f, p) : ""}

      <div class="current-weather">
        <div>
          <div class="current-temp">${a}°</div>
          <div class="condition">${R(o)}</div>
        </div>
        <div class="current-details">
          <div
            class="weather-icon"
            style="color: var(--icon-color, #fff); width: 64px; height: 64px;"
          >
            ${hc(o, this.config.enable_animate_weather_icons ? "animated" : "mdi", "64px", _c(this.hass, this.config))}
          </div>
        </div>
      </div>

      ${this._renderCurrentWeatherSection(m, h, g, _, ee, l)}
      ${te}
    `;
	}
	_renderCurrentWeatherCompactMode(e, t, n, r, i, a) {
		return C`
      <div class="metrics-table">
        <div class="metric-card">
          <div class="metric-icon"><ha-icon icon="mdi:weather-windy"></ha-icon></div>
          <div class="metric-value">${Math.round(e)} km/h</div>
        </div>
        <div class="metric-card">
          <div class="wind-compass">
            <div
              class="wind-arrow"
              style="transform: translate(-50%, -100%) rotate(${t}deg);"
            ></div>
          </div>
          <div class="metric-value">${this._formatWindDirection(t)}</div>
        </div>
        <div class="metric-card">
          <div class="metric-icon"><ha-icon icon="mdi:water-percent"></ha-icon></div>
          <div class="metric-value">${n}%</div>
        </div>
        <div class="metric-card">
          <div class="metric-icon"><ha-icon icon="mdi:gauge"></ha-icon></div>
          <div class="metric-value">${r} hPa</div>
        </div>
        ${a ? C`
                <div class="metric-card">
                  <div class="metric-icon"><ha-icon icon="mdi:white-balance-sunny"></ha-icon></div>
                  <div class="metric-value">${parseFloat(a.state).toFixed(1)}h</div>
                </div>
              ` : ""}
        ${i > 0 ? C`
                <div class="metric-card">
                  <div class="metric-icon"><ha-icon icon="mdi:eye"></ha-icon></div>
                  <div class="metric-value">${i} km</div>
                </div>
              ` : ""}
      </div>
    `;
	}
	_showDailyForecast() {
		return this.config.show_forecast === !1 ? C`` : this.config.compact_mode === !0 ? this._renderDailyForecastDiagram() : this._renderDailyForecastChart();
	}
	_renderDailyForecastChart() {
		return this._forecast.length > 0 ? C`<daily-forecast-chart
          .forecast=${this._forecast}
          .forecastLoading=${this._forecastLoading}
          .show_forecast=${this.config.show_forecast !== !1}
          .config=${this.config}
          ._t=${R}
          .getWeatherIcon=${hc}
          .formatDate=${this._formatForecastDate}
        ></daily-forecast-chart>` : C``;
	}
	_renderDailyForecastDiagram() {
		return this._forecast.length > 0 && this._hourlyForecast.length > 0 ? C`<daily-forecast-diagram
          .language=${this.hass.selectedLanguage || this.hass.language || "en"}
          .config=${this.config}
          .forecast=${[...this._forecast?.slice(0, 7) ?? []]}
          .hourlyForecast=${[...this._hourlyForecast]}
          ._t=${R}
          .getWeatherIcon=${hc}
          .standalone=${!1}
        ></daily-forecast-diagram>` : this._forecast.length > 0 ? this._renderDailyForecastChart() : C``;
	}
};
j([O({ attribute: !1 }), A("design:type", Object)], Z.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], Z.prototype, "config", void 0), j([k(), A("design:type", Array)], Z.prototype, "_forecast", void 0), j([k(), A("design:type", Array)], Z.prototype, "_hourlyForecast", void 0), j([k(), A("design:type", Object)], Z.prototype, "_forecastLoading", void 0), j([k(), A("design:type", Object)], Z.prototype, "_forecastLoaded", void 0), j([k(), A("design:type", Object)], Z.prototype, "_hourlyForecastError", void 0), j([k(), A("design:type", typeof Record > "u" ? Object : Record)], Z.prototype, "_openWarnings", void 0), Z = j([D(ho)], Z);
// src/cards/forecast-diagram/const.ts
var ug = `${B}-forecast-diagram-card`, dg = `${ug}-editor`, fg = [{
	name: "entity",
	required: !0,
	selector: { entity: { domain: "weather" } },
	description: "forecast_diagram.config.descr.entity"
}, {
	name: "temperature_order",
	required: !1,
	selector: { select: { options: [{
		value: "high_low",
		label: "config.temperature_order_high_low"
	}, {
		value: "low_high",
		label: "config.temperature_order_low_high"
	}] } },
	description: "config.descr.temperature_order"
}];
// src/cards/forecast-diagram/forecast-diagram-card-editor.ts
P({ loader: (e) => N(e) });
var pg = class extends E {
	constructor() {
		super(), this._computeLabel = (e) => ({
			entity: I("forecast_diagram.config.entity"),
			sun_entity: I("forecast_diagram.config.sun_entity"),
			temperature_order: I("config.temperature_order")
		})[e.name] || e.name, this._computeHelper = (e) => e.description ? I(e.description) : "";
	}
	setConfig(e) {
		let t = { ...e };
		for (let e of ["entity", "sun_entity"]) t[e] === "" && delete t[e];
		this._config = t, this.requestUpdate();
	}
	static get styles() {
		return o`
      .card-config {
        padding: 16px;
      }

      .header {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 24px;
        padding-bottom: 16px;
        border-bottom: 1px solid var(--card-divider-color);
      }

      .header-title {
        font-size: 24px;
        font-weight: bold;
        color: var(--primary-text-color, #dc143c);
      }

      .header-subtitle {
        font-size: 14px;
        color: var(--secondary-text-color);
        margin-top: 4px;
      }

      swissweather-editor-form {
        display: block;
        margin-bottom: 24px;
      }

      .preview {
        background: var(--card-background-color);
        border: 1px solid var(--divider-color);
        border-radius: 12px;
        padding: 20px;
        margin-top: 24px;
      }

      .preview-title {
        font-weight: 600;
        margin-bottom: 12px;
        color: var(--primary-text-color);
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .preview-config {
        font-family: 'SFMono-Regular', 'Monaco', 'Consolas', monospace;
        font-size: 13px;
        color: var(--secondary-text-color);
        background: var(--code-editor-background-color, #f8f8f8);
        padding: 16px;
        border-radius: 8px;
        overflow-x: auto;
        white-space: pre-wrap;
        line-height: 1.4;
        border: 1px solid var(--divider-color);
      }
      .group {
        margin-bottom: 24px;
        padding: 16px 0 0 0;
        border-top: 1px solid var(--divider-color, #e0e0e0);
      }
      .group-title {
        font-size: 16px;
        font-weight: 600;
        color: var(--primary-text-color, #dc143c);
        margin-bottom: 8px;
        margin-top: 0;
      }
      .card-config {
        padding: 16px;
      }
      .header {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 24px;
        padding-bottom: 16px;
        border-bottom: 1px solid var(--card-divider-color);
      }
      .header-title {
        font-size: 24px;
        font-weight: bold;
        color: var(--primary-text-color, #dc143c);
      }
      .header-subtitle {
        font-size: 14px;
        color: var(--secondary-text-color);
        margin-top: 4px;
      }
      swissweather-editor-form {
        display: block;
        margin-bottom: 24px;
      }
      .preview {
        background: var(--card-background-color);
        border: 1px solid var(--divider-color);
        border-radius: 12px;
        padding: 20px;
        margin-top: 24px;
      }
      .preview-title {
        font-weight: 600;
        margin-bottom: 12px;
        color: var(--primary-text-color);
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .preview-config {
        font-family: 'SFMono-Regular', 'Monaco', 'Consolas', monospace;
        font-size: 13px;
        color: var(--secondary-text-color);
        background: var(--code-editor-background-color, #f8f8f8);
        padding: 16px;
        border-radius: 8px;
        overflow-x: auto;
        white-space: pre-wrap;
        line-height: 1.4;
        border: 1px solid var(--divider-color);
      }

      @media (max-width: 768px) {
        .card-config {
          padding: 12px;
        }
      }
    `;
	}
	render() {
		if (!this.hass) return C`<div>Loading...</div>`;
		F((this.hass.selectedLanguage || this.hass.language || "en").substring(0, 2));
		let e = {
			entity: typeof this._config?.entity == "string" ? this._config.entity : void 0,
			sun_entity: typeof this._config?.sun_entity == "string" ? this._config.sun_entity : void 0,
			temperature_order: this._config?.temperature_order ?? "high_low"
		}, t = fg.find((e) => e.name === "temperature_order"), n = t ? {
			...t,
			selector: {
				...t.selector,
				select: {
					...t.selector.select,
					options: t.selector.select?.options.map((e) => ({
						...e,
						label: I(e.label)
					})) ?? []
				}
			}
		} : void 0;
		return C`
      <div class="card-config">
        <div class="header">
          <div>
            <div class="header-title">🌦️ SwissWeather Forecast Diagram Card</div>
          </div>
        </div>

        <!-- General -->
        <div class="group">
          <div class="group-title">${I("forecast_diagram.config.group_general") || "General"}</div>
          <swissweather-editor-form
            .hass=${this.hass}
            .data=${e}
            .schema=${[fg.find((e) => e.name === "entity"), n].filter(Boolean)}
            .computeLabel=${this._computeLabel}
            .computeHelper=${this._computeHelper}
            @value-changed=${this._valueChanged}
          ></swissweather-editor-form>
        </div>

        <!-- Sensors -->
        <div class="group">
          <div class="group-title">${I("forecast_diagram.config.group_sensors") || "Sensors"}</div>
          <swissweather-editor-form
            .hass=${this.hass}
            .data=${e}
            .schema=${[fg.find((e) => e.name === "sun_entity")].filter(Boolean)}
            .computeLabel=${this._computeLabel}
            .computeHelper=${this._computeHelper}
            @value-changed=${this._valueChanged}
          ></swissweather-editor-form>
        </div>

        <!-- Configuration Preview -->
        ${this._config?.entity ? C`
                <div class="preview">
                  <div class="preview-title">📋 YAML-Config</div>
                  <div class="preview-config">${this._renderConfigPreview()}</div>
                </div>
              ` : ""}
      </div>
    `;
	}
	_renderConfigPreview() {
		let e = { ...this._config };
		return e.type ||= "custom:" + ug, Object.keys(e).forEach((t) => {
			(e[t] === void 0 || e[t] === "") && delete e[t];
		}), Object.entries(e).map(([e, t]) => typeof t == "string" ? `${e}: "${t}"` : `${e}: ${t}`).join("\n");
	}
	_valueChanged(e) {
		if (this._config ||= {
			type: `custom:${ug}`,
			entity: "",
			sun_entity: ""
		}, e.type === "value-changed") {
			let t = {}, { ...n } = e.detail.value || {}, r = {
				...this._config,
				...n,
				...t,
				type: "custom:" + ug
			};
			Object.keys(r).forEach((e) => {
				(r[e] === "" || r[e] === void 0) && delete r[e];
			}), this._config = r, z(this, "config-changed", { config: this._config });
		}
	}
};
// src/cards/forecast-diagram/forecast-diagram-card.ts
j([O({ attribute: !1 }), A("design:type", Object)], pg.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], pg.prototype, "lovelace", void 0), j([O({ attribute: !1 }), A("design:type", Object)], pg.prototype, "_config", void 0), pg = j([D(dg), A("design:paramtypes", [])], pg), P({ loader: (e) => N(e) });
var mg = class extends E {
	constructor() {
		super(), this._forecast = [], this._hourlyForecast = [], this._forecastLoading = !1;
	}
	connectedCallback() {
		super.connectedCallback();
	}
	updated(e) {
		super.updated(e);
	}
	static get styles() {
		return o`
      :host {
        display: block;
        height: 100%;
        box-sizing: border-box;
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border-radius: 16px;
        box-shadow: var(
          --ha-card-box-shadow,
          0 4px 20px var(--box-shadow-color, rgba(0, 0, 0, 0.1))
        );
        font-family: var(
          --primary-font-family,
          -apple-system,
          BlinkMacSystemFont,
          'Segoe UI',
          Roboto,
          sans-serif
        );
        color: var(--primary-text-color, #fff);
        min-height: calc(var(--card-grid-rows, 3) * 64px - 8px);
        --chart-inner-border: none;
        --chart-padding: 0;
        --chart-margin-top: 0;
        --chart-margin-bottom: 0;
      }

      daily-forecast-diagram {
        display: block;
        width: 100%;
        height: 100%;
        min-height: 0;
      }

      .chart {
        background: var(--card-background-color, #fff);
        border-radius: 12px;
        padding: 15px;
        border: 1px solid var(--border-color, rgba(220, 20, 60, 0.1));
      }
    `;
	}
	async _loadForecast() {
		if (this.hass && this.config?.entity && !this._forecastLoading) {
			this._forecastLoading = !0;
			try {
				let [e, t] = await Promise.all([this.hass.callWS({
					type: "call_service",
					domain: "weather",
					service: "get_forecasts",
					service_data: {
						entity_id: this.config.entity,
						type: "daily"
					},
					return_response: !0
				}), this.hass.callWS({
					type: "call_service",
					domain: "weather",
					service: "get_forecasts",
					service_data: {
						entity_id: this.config.entity,
						type: "hourly"
					},
					return_response: !0
				})]), n = e?.response;
				n && n[this.config.entity] ? (this._forecast = n[this.config.entity].forecast || [], this.requestUpdate("_forecast")) : this._forecast = [];
				let r = t?.response;
				r && r[this.config.entity] ? (this._hourlyForecast = r[this.config.entity].forecast || [], this.requestUpdate("_hourlyForecast")) : this._hourlyForecast = [];
			} catch (e) {
				console.warn("⚠️ Forecast loading failed:", e), this._forecast = [], this._hourlyForecast = [];
			} finally {
				this._forecastLoading = !1;
			}
		}
	}
	setConfig(e) {
		if (!e.entity) throw Error("You need to define an entity");
		this.config = e, setTimeout(() => {
			this._loadForecast();
		}, 1e3);
	}
	static getStubConfig() {
		return {
			type: `custom:${ug}`,
			entity: ""
		};
	}
	static getConfigElement() {
		return document.createElement(dg);
	}
	static getConfigSchema() {
		return fg;
	}
	getCardSize() {
		return this.config?.grid_options?.rows ?? 3;
	}
	getGridOptions() {
		return {
			rows: this.config?.grid_options?.rows ?? 3,
			columns: this.config?.grid_options?.columns ?? 12,
			min_columns: 12,
			max_columns: 48,
			min_rows: 3,
			max_rows: 8
		};
	}
	render() {
		let e = gc(this.hass, this.config.entity), t = this.config?.grid_options?.rows ?? 3;
		return this.style.setProperty("--card-grid-rows", t.toString()), e ? !this._forecast || this._forecast.length === 0 ? C`<div>Loading forecast...</div>` : !this._hourlyForecast || this._hourlyForecast.length === 0 ? C`<div>Loading hourly forecast...</div>` : this._forecast.length > 0 && this._hourlyForecast.length > 0 ? C`<daily-forecast-diagram
          .language=${this.hass.selectedLanguage || this.hass.language || "en"}
          .config=${{
			...this.config,
			enable_animate_weather_icons: !0
		}}
          .forecast=${[...this._forecast?.slice(0, 7) ?? []]}
          .hourlyForecast=${[...this._hourlyForecast]}
          ._t=${R}
          .getWeatherIcon=${hc}
          .standalone=${!0}
        ></daily-forecast-diagram>` : C`` : C`<div>Entity not found: ${this.config.entity}</div>`;
	}
};
j([O({ attribute: !1 }), A("design:type", Object)], mg.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], mg.prototype, "config", void 0), j([k(), A("design:type", Array)], mg.prototype, "_forecast", void 0), j([k(), A("design:type", Array)], mg.prototype, "_hourlyForecast", void 0), j([k(), A("design:type", Object)], mg.prototype, "_forecastLoading", void 0), mg = j([D(ug), A("design:paramtypes", [])], mg);
// src/cards/animated-background/background/stable-random.ts
function Q(e, t) {
	let n = Math.imul(e + 1, 0x9e3779b1) + Math.imul(t + 1, 0x85ebca6b);
	return n = Math.imul(n ^ n >>> 16, 0x85ebca6b), (((n = Math.imul(n ^ n >>> 13, 0xc2b2ae35)) ^ n >>> 16) >>> 0) / 4294967296;
}
// src/cards/animated-background/background/shared.ts
var hg = (e) => w`
${Array.from({ length: Math.ceil(e / 10) }, (e, t) => t).map((e) => {
	let t = Math.floor(Q(e, 1) * 100), n = Math.floor(Q(e, 2) * 10), r = (t - 50) / 5 + e * Math.floor(Q(e, 3) * 25), i = e * 100 + n, a = Math.floor(Q(e, 4) * 2) + 1, o = 1 + Q(e, 5), s = 44 + Math.floor(Q(e, 6) * 90);
	return w`
    <g>
      <use href="#icon" x="${i}" y="${r}" width="80" height="40" transform="scale(${a})" opacity="0">
        <animate attributeName="opacity" values="0;${o};${o};0" dur="${s}s" repeatCount="indefinite"/>
      </use>
      <animateTransform attributeName="transform" type="translate" values="-150,20;450,20" dur="${s}s" repeatCount="indefinite"/>
    </g>
    `;
})}
  `, gg = (e) => w`
  <defs>
    <linearGradient id="moonGradient" x1="21.92" x2="38.52" y1="18.75" y2="47.52" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#86c3db"/>
      <stop offset=".45" stop-color="#86c3db"/>
      <stop offset="1" stop-color="#5eafcf"/>
      <animateTransform attributeName="gradientTransform" dur="10s" repeatCount="indefinite" type="rotate" values="5 32 32; -15 32 32; 5 32 32"/>
    </linearGradient>
    <linearGradient id="starGradient" x1="23.22" x2="40.78" y1="16.8" y2="47.2" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#fcd966"/>
      <stop offset=".45" stop-color="#fcd966"/>
      <stop offset="1" stop-color="#fccd34"/>
      <animateTransform attributeName="gradientTransform" dur="18s" repeatCount="indefinite" type="rotate" values="0 32 32; 360 32 32"/>
    </linearGradient>
  <!-- star -->
  <g id="starIcon">
    <path fill="url(#starGradient)" stroke="#fcd34d" stroke-linecap="round" stroke-linejoin="round" stroke-width=".5" d="M33 23l9.06-4.25a2.39 2.39 0 013.18 3.18L41 31a2.42 2.42 0 000 2l4.25 9.06a2.39 2.39 0 01-3.18 3.18L33 41a2.42 2.42 0 00-2 0l-9.06 4.25a2.39 2.39 0 01-3.18-3.18L23 33a2.42 2.42 0 000-2l-4.25-9.06a2.39 2.39 0 013.18-3.18L31 23a2.42 2.42 0 002 0z">
      <animate attributeName="opacity" dur="3s" repeatCount="indefinite" values="1; 0.4; 1"/>
      <animateTransform attributeName="transform" dur="18s" repeatCount="indefinite" type="rotate" values="360 32 32; 0 32 32"/>
    </path>
  </g>
  </defs>
  <!-- moon -->
  <g id="clearNightIcon" transform="translate(168,-30) scale(3)">
    <path fill="url(#moonGradient)" stroke="#72b9d5" stroke-linecap="round" stroke-linejoin="round" stroke-width=".5" d="M46.66 36.2a16.66 16.66 0 01-16.78-16.55 16.29 16.29 0 01.55-4.15A16.56 16.56 0 1048.5 36.1c-.61.06-1.22.1-1.84.1z">
      <animateTransform attributeName="transform" dur="10s" repeatCount="indefinite" type="rotate" values="-5 32 32; 15 32 32; -5 32 32"/>
    </path>
  </g>
  <!-- stars -->
  <g>
  ${Array.from({ length: Math.ceil(e / 100) }, (e, t) => t).map((e) => {
	let t = Math.floor(Q(e, 1) * 100), n = Math.floor(Q(e, 2) * 10), r = (t - 50) / 5 + e * Math.floor(Q(e, 3) * 25);
	return w`
    <use href="#starIcon" x="0" y="0" transform="translate(${e * 100 + n},${r}) scale(0.5)"/>
    `;
})}
  </g>
`, _g = () => w`
  <defs>
    <linearGradient id="sunshineBlueGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4fc3f7" />
      <stop offset="80%" stop-color="#4fc3f7" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="sunGradient" x1="21.92" x2="38.52" y1="18.75" y2="47.52" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#fcd966"/>
      <stop offset=".45" stop-color="#fcd966"/>
      <stop offset="1" stop-color="#fccd34"/>
      <animateTransform attributeName="gradientTransform" dur="18s" repeatCount="indefinite" type="rotate" values="0 32 32; 360 32 32"/>
    </linearGradient>
  </defs>
  <!-- background -->
  <rect width="100%" height="80%" fill="url(#sunshineBlueGradient)" />
  <!-- sun -->
  <g id="sunIcon" transform="translate(168,-30) scale(3)">
    <circle cx="32" cy="32" r="10.5" fill="url(#sunGradient)" stroke="#fcd34d" stroke-linecap="round" stroke-linejoin="round" stroke-width=".5" />
    <path fill="none" stroke="#fbbf24" stroke-linecap="round" stroke-miterlimit="10" stroke-width="3" d="M32 15.71V9.5m0 45v-6.21m11.52-27.81l4.39-4.39M16.09 47.91l4.39-4.39m0-23l-4.39-4.39m31.82 31.78l-4.39-4.39M15.71 32H9.5m45 0h-6.21">
      <animateTransform attributeName="transform" dur="45s" repeatCount="indefinite" type="rotate" values="0 32 32; 360 32 32"/>
    </path>
  </g>
`, e_ = (e) => w`
  <defs>
    <linearGradient id="sunshineBlueGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4fc3f7" />
      <stop offset="100%" stop-color="#4fc3f7" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="partlyCloudyDayGradient" x1="22.56" x2="39.2" y1="21.96" y2="50.8" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f3f7fe"/>
      <stop offset=".45" stop-color="#f3f7fe"/>
      <stop offset="1" stop-color="#deeafb"/>
    </linearGradient>
    <linearGradient id="a" x1="26.75" x2="37.25" y1="22.91" y2="41.09" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#fbbf24"/>
      <stop offset=".45" stop-color="#fbbf24"/>
      <stop offset="1" stop-color="#f59e0b"/>
    </linearGradient>
    <g id="cloudIcon">
      <path fill="url(#partlyCloudyDayGradient)" stroke="#e6effc" stroke-miterlimit="10" stroke-width=".5"
        d="M46.5 31.5h-.32a10.49 10.49 0 00-19.11-8 7 7 0 00-10.57 6 7.21 7.21 0 00.1 1.14A7.5 7.5 0 0018 45.5a4.19 4.19 0 00.5 0v0h28a7 7 0 000-14z"/>
    </g>
    <g id="icon">
      <path fill="url(#partlyCloudyDayGradient)" stroke="#e6effc" stroke-miterlimit="10" stroke-width=".5"
        d="M46.5 31.5h-.32a10.49 10.49 0 00-19.11-8 7 7 0 00-10.57 6 7.21 7.21 0 00.1 1.14A7.5 7.5 0 0018 45.5a4.19 4.19 0 00.5 0v0h28a7 7 0 000-14z"/>
    </g>
    <g id="sunIcon">
      <circle cx="32" cy="32" r="10.5" fill="url(#a)" stroke="#f8af18" stroke-miterlimit="10" stroke-width=".5"/>
      <path fill="none" stroke="#fbbf24" stroke-linecap="round" stroke-miterlimit="10" stroke-width="3" d="M32 15.71V9.5m0 45v-6.21m11.52-27.81l4.39-4.39M16.09 47.91l4.39-4.39m0-23l-4.39-4.39m31.82 31.78l-4.39-4.39M15.71 32H9.5m45 0h-6.21">
        <animateTransform attributeName="transform" dur="45s" repeatCount="indefinite" type="rotate" values="0 32 32; 360 32 32"/>
      </path>
    </g>
  </defs>
  <!-- background -->
  <rect width="100%" height="100%" fill="url(#sunshineBlueGradient)" />
  <!-- Sun -->
  <g>
    <use href="#sunIcon" x="200" y="50" width="100" height="100" opacity="0.9"/>
  </g>
  ${hg(e)}
  `, t_ = (e) => w`
  <defs>
    <linearGradient id="partlyCloudyNightGradient" x1="22.56" x2="39.2" y1="21.96" y2="50.8" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f3f7fe"/>
      <stop offset=".45" stop-color="#f3f7fe"/>
      <stop offset="1" stop-color="#deeafb"/>
    </linearGradient>
    <g id="icon">
      <path fill="url(#partlyCloudyNightGradient)" stroke="#e6effc" stroke-miterlimit="10" stroke-width=".5"
        d="M46.5 31.5h-.32a10.49 10.49 0 00-19.11-8 7 7 0 00-10.57 6 7.21 7.21 0 00.1 1.14A7.5 7.5 0 0018 45.5a4.19 4.19 0 00.5 0v0h28a7 7 0 000-14z"/>
    </g>
    <g id="moonIcon">
      <path fill="#fbbf24" stroke="#f59e0b" stroke-width="1" d="M12 2a10 10 0 1010 10A8 8 0 0112 2z"/>
      <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="60s" repeatCount="indefinite"/>
    </g>
  </defs>
  <!-- Moon -->
  <g>
    <use href="#moonIcon" x="200" y="50" width="100" height="100" opacity="0.9"/>
  </g>
  ${hg(e)}
  `, n_ = (e) => w`
  <defs>
    <linearGradient id="background" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#a3bdc9ff" />
      <stop offset="100%" stop-color="#90d4f4ff" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="a" x1="22.56" x2="39.2" y1="21.96" y2="50.8" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f3f7fe"/>
      <stop offset=".45" stop-color="#f3f7fe"/>
      <stop offset="1" stop-color="#deeafb"/>
    </linearGradient>
    <g id="icon">
      <path fill="url(#a)" stroke="#e6effc" stroke-miterlimit="10" stroke-width=".5"
        d="M46.5 31.5h-.32a10.49 10.49 0 00-19.11-8 7 7 0 00-10.57 6 7.21 7.21 0 00.1 1.14A7.5 7.5 0 0018 45.5a4.19 4.19 0 00.5 0v0h28a7 7 0 000-14z"/>
    </g>
  </defs>
  <!-- background -->
  <rect width="100%" height="80%" fill="url(#background)" />
  ${hg(e)}
  `, r_ = (e) => w`
  <defs>
    <linearGradient id="background" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#a3bdc9ff" />
      <stop offset="100%" stop-color="#90d4f4ff" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="fogCloud" x1="22.56" x2="39.2" y1="21.96" y2="50.8" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f3f7fe"/>
      <stop offset=".45" stop-color="#f3f7fe"/>
      <stop offset="1" stop-color="#deeafb"/>
    </linearGradient>
    <linearGradient id="fogLine1" x1="27.5" x2="36.5" y1="50.21" y2="65.79" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#d4d7dd"/>
      <stop offset=".45" stop-color="#d4d7dd"/>
      <stop offset="1" stop-color="#bec1c6"/>
    </linearGradient>
    <g id="icon">
      <path fill="url(#fogCloud)" stroke="#e6effc" stroke-miterlimit="10" stroke-width=".5" d="M46.5 31.5h-.32a10.49 10.49 0 00-19.11-8 7 7 0 00-10.57 6 7.21 7.21 0 00.1 1.14A7.5 7.5 0 0018 45.5a4.19 4.19 0 00.5 0v0h28a7 7 0 000-14z"/>
      <path fill="none" stroke="url(#fogLine1)" stroke-linecap="round" stroke-miterlimit="10" stroke-width="3" d="M17 58h30">
        <animateTransform attributeName="transform" begin="0s" dur="5s" repeatCount="indefinite" type="translate" values="-4 0; 4 0; -4 0"/>
      </path>
      <path fill="none" stroke="url(#fogLine1)" stroke-linecap="round" stroke-miterlimit="10" stroke-width="3" d="M17 52h30">
        <animateTransform attributeName="transform" begin="-4s" dur="5s" repeatCount="indefinite" type="translate" values="-4 0; 4 0; -4 0"/>
      </path>
    </g>
  </defs>
  <!-- background -->
  <rect width="100%" height="80%" fill="url(#background)" />
  ${hg(e)}
  `, i_ = (e) => w`
  <defs>
    <linearGradient id="hailBackground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9eb7c6" />
      <stop offset="100%" stop-color="#87b9d3" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="hailGradient" x1="22.56" x2="39.2" y1="21.96" y2="50.8" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f3f7fe"/>
      <stop offset=".45" stop-color="#f3f7fe"/>
      <stop offset="1" stop-color="#deeafb"/>
    </linearGradient>
    <radialGradient id="hailStone" cx="32" cy="32" r="12" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#d9ecff"/>
      <stop offset="1" stop-color="#8ec0df"/>
    </radialGradient>
    <g id="hailIcon">
      <path fill="url(#hailGradient)" stroke="#e6effc" stroke-miterlimit="10" stroke-width=".5"
        d="M46.5 31.5h-.32a10.49 10.49 0 00-19.11-8 7 7 0 00-10.57 6 7.21 7.21 0 00.1 1.14A7.5 7.5 0 0018 45.5a4.19 4.19 0 00.5 0v0h28a7 7 0 000-14z"/>
      <circle cx="24" cy="50" r="2.2" fill="url(#hailStone)">
        <animateTransform attributeName="transform" dur="0.9s" repeatCount="indefinite" type="translate" values="0 -7; 0 12"/>
        <animate attributeName="opacity" dur="0.9s" repeatCount="indefinite" values="1;1;0"/>
      </circle>
      <circle cx="32" cy="52" r="2.4" fill="url(#hailStone)">
        <animateTransform attributeName="transform" begin="-0.3s" dur="0.9s" repeatCount="indefinite" type="translate" values="0 -7; 0 12"/>
        <animate attributeName="opacity" begin="-0.3s" dur="0.9s" repeatCount="indefinite" values="1;1;0"/>
      </circle>
      <circle cx="40" cy="50" r="2.2" fill="url(#hailStone)">
        <animateTransform attributeName="transform" begin="-0.6s" dur="0.9s" repeatCount="indefinite" type="translate" values="0 -7; 0 12"/>
        <animate attributeName="opacity" begin="-0.6s" dur="0.9s" repeatCount="indefinite" values="1;1;0"/>
      </circle>
    </g>
  </defs>
  <rect width="100%" height="80%" fill="url(#hailBackground)" />
  ${Array.from({ length: Math.ceil(e / 100) }, (e, t) => t).map((e) => {
	let t = Math.floor(Q(e, 1) * 100), n = Math.floor(Q(e, 2) * 10), r = (t - 50) / 5 + e * Math.floor(Q(e, 3) * 25);
	return w`
  <g>
    <use href="#hailIcon" x="0" y="-10" width="80" height="40" transform="scale(2.2) translate(${e * 100 + n},${r})" opacity="0.9"/>
    <animateTransform attributeName="transform" type="translate" values="0,0;20,0;0,0" dur="18s" repeatCount="indefinite"/>
  </g>
  `;
})}
  `, a_ = (e) => w`
  <defs>
    <linearGradient id="background" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3580a39c" />
      <stop offset="80%" stop-color="#3482a79c" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="b" x1="22.56" x2="39.2" y1="21.96" y2="50.8" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f3f7fe"/>
      <stop offset=".45" stop-color="#f3f7fe"/>
      <stop offset="1" stop-color="#deeafb"/>
    </linearGradient>
    <linearGradient id="a" x1="22.53" x2="25.47" y1="42.95" y2="48.05" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#4286ee"/>
      <stop offset=".45" stop-color="#4286ee"/>
      <stop offset="1" stop-color="#0950bc"/>
    </linearGradient>
    <linearGradient id="c" x1="29.53" x2="32.47" y1="42.95" y2="48.05" xlink:href="#a"/>
    <linearGradient id="d" x1="36.53" x2="39.47" y1="42.95" y2="48.05" xlink:href="#a"/>
    <g id="icon">
    <path fill="url(#b)" stroke="#e6effc" stroke-miterlimit="10" stroke-width=".5" d="M46.5 31.5h-.32a10.49 10.49 0 00-19.11-8 7 7 0 00-10.57 6 7.21 7.21 0 00.1 1.14A7.5 7.5 0 0018 45.5a4.19 4.19 0 00.5 0v0h28a7 7 0 000-14z"/>
    <path fill="none" stroke="url(#a)" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2" d="M24.39 43.03l-.78 4.94">
      <animateTransform attributeName="transform" dur="0.7s" repeatCount="indefinite" type="translate" values="1 -5; -2 10"/>
      <animate attributeName="opacity" dur="0.7s" repeatCount="indefinite" values="0;1;1;0"/>
    </path>
    <path fill="none" stroke="url(#c)" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2" d="M31.39 43.03l-.78 4.94">
      <animateTransform attributeName="transform" begin="-0.4s" dur="0.7s" repeatCount="indefinite" type="translate" values="1 -5; -2 10"/>
      <animate attributeName="opacity" begin="-0.4s" dur="0.7s" repeatCount="indefinite" values="0;1;1;0"/>
    </path>
    <path fill="none" stroke="url(#d)" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2" d="M38.39 43.03l-.78 4.94">
      <animateTransform attributeName="transform" begin="-0.2s" dur="0.7s" repeatCount="indefinite" type="translate" values="1 -5; -2 10"/>
      <animate attributeName="opacity" begin="-0.2s" dur="0.7s" repeatCount="indefinite" values="0;1;1;0"/>
    </path>
    </g>
  </defs>
  <!-- background -->
  <rect width="100%" height="80%" fill="url(#background)" />
  ${hg(e)}

  `, o_ = (e) => w`
  <defs>
    <linearGradient id="extremeRainGradient" x1="22.56" x2="39.2" y1="21.96" y2="50.8" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f3f7fe"/>
      <stop offset=".45" stop-color="#f3f7fe"/>
      <stop offset="1" stop-color="#deeafb"/>
    </linearGradient>
    <g id="extremeRainIcon">
      <path fill="url(#extremeRainGradient)" stroke="#e6effc" stroke-miterlimit="10" stroke-width=".5"
        d="M46.5 31.5h-.32a10.49 10.49 0 00-19.11-8 7 7 0 00-10.57 6 7.21 7.21 0 00.1 1.14A7.5 7.5 0 0018 45.5a4.19 4.19 0 00.5 0v0h28a7 7 0 000-14z"/>
    </g>
    <linearGradient id="extremeRainDropGradient" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0%" stop-color="#3a86ff" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#3a86ff" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <!-- Cloud -->
  <g>
    <use href="#extremeRainIcon" x="0" y="-10" width="80" height="40" transform="scale(2.2) translate(10,20)" opacity="0.9"/>
    <animateTransform attributeName="transform" type="translate" values="0,0;20,0;0,0" dur="18s" repeatCount="indefinite"/>
  </g>

  <!-- Rain drops -->
  ${Array.from({ length: Math.ceil(e / 20) }, (e, t) => t).map((e) => {
	let t = Math.floor(Q(e, 1) * 100), n = Math.floor(Q(e, 2) * 10), r = (t - 50) / 5 + e * Math.floor(Q(e, 3) * 25), i = e * 20 + n;
	return w`
    <line x1="${i}" y1="${r}" x2="${i}" y2="${r + 10}" stroke="url(#extremeRainDropGradient)" stroke-width="2" stroke-linecap="round">
      <animate attributeName="y1" values="${r}; ${r + 20}" dur="0.5s" repeatCount="indefinite"/>
      <animate attributeName="y2" values="${r + 10}; ${r + 30}" dur="0.5s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="1; 0" dur="0.5s" repeatCount="indefinite"/>
    </line>
    `;
})}
  `, s_ = (e) => w`
  <defs>
    <linearGradient id="sleetGradient" x1="22.56" x2="39.2" y1="21.96" y2="50.8" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f3f7fe"/>
      <stop offset=".45" stop-color="#f3f7fe"/>
      <stop offset="1" stop-color="#deeafb"/>
    </linearGradient>
    <g id="icon">
      <path fill="url(#sleetGradient)" stroke="#e6effc" stroke-miterlimit="10" stroke-width=".5"
        d="M46.5 31.5h-.32a10.49 10.49 0 00-19.11-8 7 7 0 00-10.57 6 7.21 7.21 0 00.1 1.14A7.5 7.5 0 0018 45.5a4.19 4.19 0 00.5 0v0h28a7 7 0 000-14z"/>
      <circle cx="24" cy="42" r="4" fill="#a8dadc"/>
      <circle cx="40" cy="42" r="4" fill="#a8dadc"/>
      <line x1="32" y1="34" x2="32" y2="38" stroke="#3a86ff" stroke-width="2" stroke-linecap="round">
        <animate attributeName="y1" values="34; 44" dur="1s" repeatCount="indefinite"/>
        <animate attributeName="y2" values="38; 48" dur="1s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="1; 0" dur="1s" repeatCount="indefinite"/>
      </line>
    </g>
  </defs>

  ${hg(e)}
  `, c_ = (e) => w`
  <defs>
    <linearGradient id="snowGradient" x1="22.56" x2="39.2" y1="21.96" y2="50.8" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f3f7fe"/>
      <stop offset=".45" stop-color="#f3f7fe"/>
      <stop offset="1" stop-color="#deeafb"/>
    </linearGradient>
    <g id="snowIcon">
      <path fill="url(#snowGradient)" stroke="#e6effc" stroke-miterlimit="10" stroke-width=".5"
        d="M46.5 31.5h-.32a10.49 10.49 0 00-19.11-8 7 7 0 00-10.57 6 7.21 7.21 0 00.1 1.14A7.5 7.5 0 0018 45.5a4.19 4.19 0 00.5 0v0h28a7 7 0 000-14z"/>
    </g>
    <linearGradient id="snowFlakeGradient" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0%" stop-color="#dbeafe" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#dbeafe" stop-opacity="0"/>
    </linearGradient>
    <g id="snowFlakeIcon" stroke="url(#snowFlakeGradient)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
      <line x1="0" y1="-4" x2="0" y2="4"/>
      <line x1="-3" y1="-3" x2="3" y2="3"/>
      <line x1="-3" y1="3" x2="3" y2="-3"/>
    </g>
    <g id="cloudIcon">
      <use href="#snowIcon" x="0" y="-10" width="80" height="40" transform="scale(2.2) translate(10,20)" opacity="0.9"/>
      <animateTransform attributeName="transform" type="translate" values="0,0;20,0;0,0" dur="18s" repeatCount="indefinite"/>
    </g>
    <g id="icon">
      <use href="#snowFlakeIcon" x="0" y="0" width="8" height="8" opacity="1"/>
      <animateTransform attributeName="transform" type="translate" values="0,0;0,20" dur="3s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="1; 0" dur="3s" repeatCount="indefinite"/>
    </g>

  </defs>

  ${hg(e)}
  `, l_ = () => w`
  <defs>
    <radialGradient id="lwStormFlashGradient" cx="50%" cy="20%" r="90%">
      <stop offset="0%" style="stop-color:#f5f8ff;stop-opacity:0.85" />
      <stop offset="20%" style="stop-color:#dbe8ff;stop-opacity:0.65" />
      <stop offset="55%" style="stop-color:#a8c6f0;stop-opacity:0.3" />
      <stop offset="100%" style="stop-color:#7896c0;stop-opacity:0.08" />
    </radialGradient>

    <rect
      id="lwStormFlash"
      x="0"
      y="0"
      width="100%"
      height="100%"
      fill="url(#lwStormFlashGradient)"
      opacity="0"
    >
      <animate
        attributeName="opacity"
        values="0;0.48;0;0.16;0;0"
        keyTimes="0;0.42;0.43;0.46;0.47;1"
        calcMode="discrete"
        dur="12s"
        repeatCount="indefinite"
      />
    </rect>

    <rect id="lwThunderRumble" x="0" y="0" width="100%" height="100%" fill="#dbe8ff" opacity="0">
      <animate
        attributeName="opacity"
        values="0;0;0.08;0.03;0"
        keyTimes="0;0.4;0.43;0.55;1"
        dur="12s"
        repeatCount="indefinite"
      />
    </rect>
  </defs>
  <use href="#lwStormFlash"/>
  <use href="#lwThunderRumble"/>
`, u_ = (e) => w`
  <defs>
    <linearGradient id="windGradient" x1="22.56" x2="39.2" y1="21.96" y2="50.8" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f3f7fe"/>
      <stop offset=".45" stop-color="#f3f7fe"/>
      <stop offset="1" stop-color="#deeafb"/>
    </linearGradient>
    <g id="windIcon">
      <path fill="url(#windGradient)" stroke="#e6effc" stroke-miterlimit="10" stroke-width=".5"
        d="M46.5 31.5h-.32a10.49 10.49 0 00-19.11-8 7 7 0 00-10.57 6 7.21 7.21 0 00.1 1.14A7.5 7.5 0 0018 45.5a4.19 4.19 0 00.5 0v0h28a7 7 0 000-14z"/>
    </g>
    <linearGradient id="windLineGradient" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0%" stop-color="#9ca3af" stop-opacity="0"/>
      <stop offset="50%" stop-color="#9ca3af" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#9ca3af" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <!-- Cloud -->
  <g>
    <use href="#windIcon" x="0" y="-10" width="80" height="40" transform="scale(2.2) translate(10,20)" opacity="0.9"/>
    <animateTransform attributeName="transform" type="translate" values="0,0;20,0;0,0" dur="18s" repeatCount="indefinite"/>
  </g>

  <!-- Wind lines -->
  ${Array.from({ length: Math.ceil(e / 50) }, (e, t) => t).map((e) => {
	let t = Math.floor(Q(e, 1) * 100), n = Math.floor(Q(e, 2) * 10), r = (t - 50) / 5 + e * Math.floor(Q(e, 3) * 25), i = e * 50 + n;
	return w`
    <line x1="${i}" y1="${r}" x2="${i + 30}" y2="${r}" stroke="url(#windLineGradient)" stroke-width="4" stroke-linecap="round">
      <animate attributeName="x1" values="${i}; ${i + 10}; ${i}" dur="3s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="${i + 30}; ${i + 40}; ${i + 30}" dur="3s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="1; 0.4; 1" dur="3s" repeatCount="indefinite"/>
    </line>
    `;
})}
  `, d_ = (e) => w`
  <defs>
    <linearGradient id="background" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2e414aff" />
      <stop offset="100%" stop-color="#467388ff" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="thunderstormGradient" x1="22.56" x2="39.2" y1="21.96" y2="50.8" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f3f7fe"/>
      <stop offset=".45" stop-color="#f3f7fe"/>
      <stop offset="1" stop-color="#deeafb"/>
    </linearGradient>

    <linearGradient id="lightning-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#87ceeb;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#4169e1;stop-opacity:1" />
    </linearGradient>

    <g id="icon">
      <path fill="url(#thunderstormGradient)" stroke="#e6effc" stroke-miterlimit="10" stroke-width=".5"
        d="M46.5 31.5h-.32a10.49 10.49 0 00-19.11-8 7 7 0 00-10.57 6 7.21 7.21 0 00.1 1.14A7.5 7.5 0 0018 45.5a4.19 4.19 0 00.5 0v0h28a7 7 0 000-14z"/>
      <path fill="#facc15" stroke="#f6a823" stroke-miterlimit="10" stroke-width=".5" d="M30 36l-4 12h4l-2 10 10-14h-6l4-8h-6z">
        <animate attributeName="opacity" dur="2s" repeatCount="indefinite" values="1; 1; 1; 1; 1; 1; 0.1; 1; 0.1; 1; 1; 0.1; 1; 0.1; 1"/>
      </path>
    </g>
  </defs>
  <!-- background -->
  <rect width="100%" height="100%" fill="url(#background)" />

   ${hg(e)}

  <!-- Lightning flash effect that illuminates the entire background (full-size overlay) -->
  ${l_()}
  `, f_ = (e) => w`
  <defs>
    <linearGradient id="b" x1="22.56" x2="39.2" y1="21.96" y2="50.8" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f3f7fe"/>
      <stop offset=".45" stop-color="#f3f7fe"/>
      <stop offset="1" stop-color="#deeafb"/>
    </linearGradient>
    <linearGradient id="a" x1="22.53" x2="25.47" y1="42.95" y2="48.05" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#4286ee"/>
      <stop offset=".45" stop-color="#4286ee"/>
      <stop offset="1" stop-color="#0950bc"/>
    </linearGradient>
    <linearGradient id="c" x1="29.53" x2="32.47" y1="42.95" y2="48.05" xlink:href="#a"/>
    <linearGradient id="d" x1="36.53" x2="39.47" y1="42.95" y2="48.05" xlink:href="#a"/>
    <linearGradient id="e" x1="26.74" x2="35.76" y1="37.88" y2="53.52" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f7b23b"/>
      <stop offset=".45" stop-color="#f7b23b"/>
      <stop offset="1" stop-color="#f59e0b"/>
    </linearGradient>
    <g id="icon">
      <path fill="url(#b)" stroke="#e6effc" stroke-miterlimit="10" stroke-width=".5" d="M46.5 31.5h-.32a10.49 10.49 0 00-19.11-8 7 7 0 00-10.57 6 7.21 7.21 0 00.1 1.14A7.5 7.5 0 0018 45.5a4.19 4.19 0 00.5 0v0h28a7 7 0 000-14z"/>
      <path fill="none" stroke="url(#a)" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2" d="M24.39 43.03l-.78 4.94">
        <animateTransform attributeName="transform" dur="0.7s" repeatCount="indefinite" type="translate" values="1 -5; -2 10"/>
        <animate attributeName="opacity" dur="0.7s" repeatCount="indefinite" values="0;1;1;0"/></path><path fill="none" stroke="url(#c)" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2" d="M31.39 43.03l-.78 4.94"><animateTransform attributeName="transform" begin="-0.4s" dur="0.7s" repeatCount="indefinite" type="translate" values="1 -5; -2 10"/>
        <animate attributeName="opacity" begin="-0.4s" dur="0.7s" repeatCount="indefinite" values="0;1;1;0"/>
      </path>
      <path fill="none" stroke="url(#d)" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2" d="M38.39 43.03l-.78 4.94"><animateTransform attributeName="transform" begin="-0.2s" dur="0.7s" repeatCount="indefinite" type="translate" values="1 -5; -2 10"/>
        <animate attributeName="opacity" begin="-0.2s" dur="0.7s" repeatCount="indefinite" values="0;1;1;0"/>
      </path>
      <path fill="url(#e)" stroke="#f6a823" stroke-miterlimit="10" stroke-width=".5" d="M30 36l-4 12h4l-2 10 10-14h-6l4-8h-6z">
        <animate attributeName="opacity" dur="2s" repeatCount="indefinite" values="1; 1; 1; 1; 1; 1; 0.1; 1; 0.1; 1; 1; 0.1; 1; 0.1; 1"/>
      </path>
    </g>
  </defs>

  ${hg(e)}

  <!-- Lightning flash effect for rainy thunderstorms -->
  ${l_()}
  `, p_ = (e) => w`
  <defs>
    <linearGradient id="hurricaneGradient" x1="22.56" x2="39.2" y1="21.96" y2="50.8" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f3f7fe"/>
      <stop offset=".45" stop-color="#f3f7fe"/>
      <stop offset="1" stop-color="#deeafb"/>
    </linearGradient>
    <g id="icon">
      <path fill="url(#hurricaneGradient)" stroke="#e6effc" stroke-miterlimit="10" stroke-width=".5"
        d="M46.5 31.5h-.32a10.49 10.49 0 00-19.11-8 7 7 0 00-10.57 6 7.21 7.21 0 00.1 1.14A7.5 7.5 0 0018 45.5a4.19 4.19 0 00.5 0v0h28a7 7 0 000-14z"/>
      <circle cx="32" cy="36" r="6" fill="#f87171" stroke="#b91c1c" stroke-width="1"/>
      <path fill="#f87171" stroke="#b91c1c" stroke-width="1" d="M32 30a6 6 0 016 6h-6V30zM32 42a6 6 0 01-6-6h6v6zM26 36a6 6 0 016-6v6H26zM38 36a6 6 0 01-6 6v-6h6z"/>
    </g>
  </defs>

  ${hg(e)}
  `, m_ = (e, t, n) => {
	if (!e) return C``;
	let r = n || 400;
	return {
		"clear-night": () => gg(r),
		cloudy: () => n_(r),
		fog: () => r_(r),
		hail: () => i_(r),
		lightning: () => d_(r),
		"lightning-rainy": () => f_(r),
		partlycloudy: () => t ? e_(r) : t_(r),
		pouring: () => o_(r),
		rainy: () => a_(r),
		snowy: () => c_(r),
		"snowy-rainy": () => s_(r),
		sunny: () => _g(),
		windy: () => u_(r),
		"windy-variant": () => u_(r),
		exceptional: () => p_(r)
	}[e]?.() ?? C``;
}, h_ = `${B}-animated-background-card`, g_ = `${h_}-editor`, __ = [
	{
		name: "entity",
		required: !0,
		selector: { entity: { domain: "weather" } },
		description: "bg_card.config.descr.entity"
	},
	{
		name: "sun_entity",
		required: !1,
		selector: { entity: { domain: "sun" } },
		description: "bg_card.config.descr.sun_entity"
	},
	{
		name: "show_sun_times",
		required: !1,
		selector: { boolean: {} },
		description: "bg_card.config.descr.show_sun_times"
	},
	{
		name: "forecast_mode",
		required: !1,
		selector: { select: {
			mode: "dropdown",
			options: [
				{
					value: "daily",
					label: "forecast_mode.daily"
				},
				{
					value: "hourly",
					label: "forecast_mode.hourly"
				},
				{
					value: "none",
					label: "forecast_mode.none"
				}
			]
		} },
		description: "bg_card.config.descr.forecast_mode"
	},
	{
		name: "show_day_temps",
		required: !1,
		selector: { boolean: {} },
		description: "bg_card.config.descr.show_day_temps"
	},
	{
		name: "temperature_order",
		required: !1,
		selector: { select: { options: [{
			value: "high_low",
			label: "config.temperature_order_high_low"
		}, {
			value: "low_high",
			label: "config.temperature_order_low_high"
		}] } },
		description: "config.descr.temperature_order"
	},
	{
		name: "temperature_font_size",
		required: !1,
		selector: { number: {
			min: 12,
			max: 96,
			step: 1,
			mode: "box"
		} },
		description: "bg_card.config.descr.temperature_font_size"
	},
	{
		name: "photo_mode",
		required: !1,
		selector: { boolean: {} },
		description: "bg_card.config.descr.photo_mode"
	}
], e1 = o`
  @keyframes bg-pan {
    0% {
      transform: scale(1.02) translate3d(0, 0, 0);
    }
    100% {
      transform: scale(1.07) translate3d(-1.5%, -1.2%, 0);
    }
  }

  @keyframes cloud-drift {
    0% {
      transform: translate3d(-2%, 0, 0) scale(1.02);
    }
    100% {
      transform: translate3d(2%, -1%, 0) scale(1.06);
    }
  }

  @keyframes cloud-drift-depth {
    0% {
      transform: translate3d(2%, 1%, 0) scale(1.04);
    }
    100% {
      transform: translate3d(-3%, -1%, 0) scale(1.08);
    }
  }

  @keyframes cloud-drift-front {
    0% {
      transform: translate3d(-3%, 1%, 0) scale(1.03);
    }
    100% {
      transform: translate3d(4%, -1%, 0) scale(1.08);
    }
  }

  @keyframes cloud-shadow-drift {
    0% {
      transform: translate3d(-2%, 1%, 0) scale(1.01);
    }
    100% {
      transform: translate3d(2%, -1%, 0) scale(1.06);
    }
  }

  @keyframes rain-fall {
    0% {
      transform: translateY(-14px);
    }
    100% {
      transform: translateY(14px);
    }
  }

  @keyframes rain-drop-fall {
    0% {
      top: var(--start-y, -12%);
      transform: translate3d(0, 0, 0) rotate(10deg);
    }
    100% {
      top: 112%;
      transform: translate3d(var(--drift, 6px), 0, 0) rotate(10deg);
    }
  }

  @keyframes hail-stone-fall {
    0% {
      top: -14%;
      transform: translate3d(0, 0, 0) scale(0.95);
    }
    82% {
      top: 96%;
      transform: translate3d(var(--drift, 4px), 0, 0) scale(1);
    }
    100% {
      top: 112%;
      transform: translate3d(calc(var(--drift, 4px) * 1.15), 0, 0) scale(0.92);
    }
  }

  @keyframes snow-flake-fall {
    0% {
      top: var(--start-y, -12%);
      transform: translate3d(0, 0, 0) rotate(0deg);
    }
    35% {
      transform: translate3d(var(--drift, 10px), 0, 0) rotate(120deg);
    }
    70% {
      transform: translate3d(var(--drift-back, -10px), 0, 0) rotate(220deg);
    }
    100% {
      top: 112%;
      transform: translate3d(0, 0, 0) rotate(360deg);
    }
  }

  @keyframes sun-ray-sweep {
    0% {
      transform: rotate(0deg) scale(1);
      opacity: 0.55;
    }
    50% {
      transform: rotate(8deg) scale(1.04);
      opacity: 0.9;
    }
    100% {
      transform: rotate(16deg) scale(1);
      opacity: 0.58;
    }
  }

  @keyframes wind-streak-sweep {
    0% {
      background-position:
        0% 20%,
        -36% 62%;
      opacity: 0.55;
    }
    50% {
      background-position:
        76% 24%,
        46% 66%;
      opacity: 0.95;
    }
    100% {
      background-position:
        156% 28%,
        128% 70%;
      opacity: 0.45;
    }
  }

  @keyframes wind-streak-sweep-strong {
    0% {
      background-position:
        -46% 24%,
        -86% 68%;
      opacity: 0.66;
    }
    50% {
      background-position:
        72% 20%,
        38% 66%;
      opacity: 0.98;
    }
    100% {
      background-position:
        188% 16%,
        152% 62%;
      opacity: 0.62;
    }
  }

  @keyframes fog-drift {
    0% {
      transform: translate3d(-1.2%, 0.4%, 0) scale(1.01);
    }
    100% {
      transform: translate3d(1.8%, -0.6%, 0) scale(1.04);
    }
  }

  @keyframes lightning-bolt {
    0%,
    83%,
    100% {
      opacity: 0;
    }
    84% {
      opacity: 1;
    }
    85% {
      opacity: 0;
    }
    86% {
      opacity: 0.85;
    }
    87% {
      opacity: 0;
    }
  }

  @keyframes lightning-flash {
    0%,
    83%,
    100% {
      opacity: 0;
    }
    84% {
      opacity: 0.92;
    }
    85% {
      opacity: 0;
    }
    86% {
      opacity: 0.72;
    }
    87% {
      opacity: 0;
    }
  }

  @keyframes night-stars-twinkle {
    0% {
      opacity: 0.72;
      transform: translate3d(0, 0, 0) scale(1);
    }
    50% {
      opacity: 1;
      transform: translate3d(0.4%, -0.3%, 0) scale(1.01);
    }
    100% {
      opacity: 0.82;
      transform: translate3d(-0.4%, 0.2%, 0) scale(1.02);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .img-photo *,
    .img-photo *::before,
    .img-photo *::after {
      animation: none !important;
      transition: none !important;
    }

    .img-photo .photo-lightning,
    .img-photo .photo-lightning-bolt {
      display: none !important;
    }
  }
`, t1 = o`
  .condition,
  .forecast-temps,
  .sun-times,
  .forecast-mini {
    z-index: 1;
  }

  .condition {
    grid-area: 1 / 2;
    align-self: end;
    overflow-wrap: anywhere;
    font-size: 16px;
    color: var(--primary-text-color, #fff);
    text-align: right;
  }
  .weather-details {
    grid-area: 2 / 1 / 3 / -1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 16px;
  }
  .weather-details:empty {
    display: none;
  }
  .forecast-temps {
    position: relative;
    font-size: 14px;
    color: var(--primary-text-color, #fff);
    display: flex;
    flex-direction: row;
    gap: 10px;
  }
  .sun-times {
    position: relative;
    margin-left: auto;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    color: var(--primary-text-color, #fff);
    font-size: 14px;
  }
  .sun-times span,
  .forecast-temps span {
    white-space: nowrap;
  }
  .forecast-mini {
    position: relative;
    grid-area: 3 / 1 / 4 / -1;
    align-self: end;
    min-width: 0;
    isolation: isolate;
  }
  .temp-high {
    font-weight: bold;
    color: var(--primary-text-color, #fff);
  }
  .temp-low {
    color: var(--primary-text-color, #fff);
  }
  @media (max-width: 400px) {
    .temperature {
      font-size: min(calc(var(--bg-temp-font-size, 36px) * 0.8), 22cqi);
      padding: 4px 8px;
    }
    .condition {
      font-size: 14px;
    }
    .forecast-temps {
      font-size: 12px;
    }
  }
  @media (max-width: 768px) {
    .metrics-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  @container (max-width: 320px) {
    .weather-content {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto auto auto 1fr;
    }
    .condition {
      grid-area: 2 / 1;
    }
    .weather-details {
      grid-area: 3 / 1;
    }
    .forecast-mini {
      grid-area: 4 / 1;
    }
  }
`, n1 = o`
  :host {
    display: block;
    position: relative;
    isolation: isolate;
    container-type: inline-size;
    box-shadow: none;
    /* Calculate height according to HA docs: rows * 56px + (rows-1) * 8px gap */
    /* Simplified: height = rows * 64px - 8px */
    height: var(--bg-card-height, auto);
    min-height: calc(var(--card-grid-rows, 3) * 64px - 8px);
  }

  .weather-content {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-rows: auto auto 1fr;
    gap: 12px;
    box-sizing: border-box;
    min-height: calc(var(--card-grid-rows, 3) * 64px - 8px);
    height: var(--bg-card-height, auto);
    overflow-y: auto;
    padding: 0 16px 16px;
  }

  .temperature {
    text-align: center;
    border-radius: 45px;
    border: 2px solid var(--primary-text-color, #fff);
    background: var(--ha-card-background, var(--card-background-color, #fff));
    padding: 5px 10px;
    grid-area: 1 / 1;
    justify-self: start;
    align-self: start;
    box-shadow: var(
      --ha-card-box-shadow,
      0 2px 2px 0 rgba(0, 0, 0, 0.14),
      0 1px 5px 0 rgba(0, 0, 0, 0.12),
      0 3px 1px -2px rgba(0, 0, 0, 0.2)
    );
    item-align: center;
    justify-content: center;
    align-content: center;
    align-items: center;
    position: relative;
    box-sizing: border-box;
    max-width: 100%;
    min-width: 0;
    font-size: min(var(--bg-temp-font-size, 36px), 22cqi);
    font-weight: bold;
    text-align: center;
    z-index: 1;
  }

  .img-svg,
  .img-photo {
    z-index: 0;
    pointer-events: none;
  }

  .img-svg {
    position: absolute;
    margin-top: var(--bg-temp-img-top, 36px);
    inset: 0;
    width: 100%;
    border-radius: 12px;
    overflow: hidden;
    display: flex;
    flex-direction: row;
    min-height: 0;
    box-shadow: var(--ha-card-box-shadow, 0 4px 20px var(--box-shadow-color, rgba(0, 0, 0, 0.1)));
  }
`, r1 = o`
  .weather-particles {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    z-index: 4;
  }

  .weather-cluster {
    position: absolute;
    top: 14%;
    width: 28%;
    height: 86%;
  }

  .weather-cluster.c1 {
    left: 4%;
  }

  .weather-cluster.c2 {
    left: 34%;
  }

  .weather-cluster.c3 {
    left: 64%;
  }

  .rain-drop {
    position: absolute;
    top: var(--start-y, -14%);
    left: var(--x, 50%);
    width: var(--w, 2px);
    height: var(--h, 22px);
    border-radius: 999px;
    background: linear-gradient(
      to bottom,
      rgba(224, 241, 255, 0),
      rgba(224, 241, 255, 0.85) 35%,
      rgba(168, 214, 255, 0.9) 100%
    );
    filter: blur(0.2px);
    opacity: var(--opacity, 0.7);
    mix-blend-mode: screen;
    animation: rain-drop-fall var(--duration, 1.1s) linear infinite;
    animation-delay: var(--delay, 0s);
  }

  .snow-flake {
    position: absolute;
    top: -12%;
    left: var(--x, 50%);
    width: var(--size, 4px);
    height: var(--size, 4px);
    background: transparent;
    opacity: var(--opacity, 0.9);
    animation: snow-flake-fall var(--duration, 7s) linear infinite;
    animation-delay: var(--delay, 0s);
    z-index: 5;
  }

  .hail-stone {
    position: absolute;
    top: -14%;
    left: var(--x, 50%);
    width: var(--size, 4.6px);
    height: var(--size, 4.6px);
    border-radius: 999px;
    background: radial-gradient(
      circle at 28% 28%,
      rgba(248, 253, 255, 1),
      rgba(199, 224, 246, 0.95) 70%,
      rgba(136, 174, 209, 0.92) 100%
    );
    box-shadow:
      inset -1px -1px 1px rgba(97, 137, 177, 0.52),
      0 0 6px rgba(228, 241, 255, 0.6);
    opacity: var(--opacity, 0.84);
    animation: hail-stone-fall var(--duration, 0.7s) linear infinite;
    animation-delay: var(--delay, 0s);
    z-index: 5;
  }

  .img-photo.mood-cloudy .hail-stone {
    filter: contrast(1.08) brightness(1.06);
  }

  .rain-drizzle {
    position: absolute;
    top: var(--start-y, -12%);
    left: var(--x, 50%);
    width: var(--w, 1.1px);
    height: var(--h, 11px);
    border-radius: 999px;
    background: linear-gradient(
      to bottom,
      rgba(234, 245, 255, 0),
      rgba(234, 245, 255, 0.55) 40%,
      rgba(182, 216, 246, 0.7) 100%
    );
    filter: blur(0.3px);
    opacity: var(--opacity, 0.4);
    mix-blend-mode: screen;
    animation: rain-drop-fall var(--duration, 1.45s) linear infinite;
    animation-delay: var(--delay, 0s);
    z-index: 4;
  }

  .snow-flake::before,
  .snow-flake::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    background: linear-gradient(to bottom, rgba(255, 255, 255, 0.98), rgba(222, 240, 255, 0.96));
    border-radius: 999px;
  }

  .snow-flake::before {
    width: max(1px, calc(var(--size, 4px) * 0.22));
    height: var(--size, 4px);
    box-shadow:
      0 0 6px rgba(255, 255, 255, 0.8),
      0 0 2px rgba(210, 233, 255, 0.9);
  }

  .snow-flake::after {
    width: var(--size, 4px);
    height: max(1px, calc(var(--size, 4px) * 0.22));
  }

  .snow-flake i,
  .snow-flake b {
    position: absolute;
    left: 50%;
    top: 50%;
    width: max(1px, calc(var(--size, 4px) * 0.18));
    height: calc(var(--size, 4px) * 0.86);
    border-radius: 999px;
    background: linear-gradient(to bottom, rgba(255, 255, 255, 0.92), rgba(216, 236, 255, 0.88));
    transform-origin: center;
  }

  .snow-flake i {
    transform: translate(-50%, -50%) rotate(45deg);
  }

  .snow-flake b {
    transform: translate(-50%, -50%) rotate(-45deg);
  }

  .photo-sun-rays {
    background: conic-gradient(
      from 20deg at 76% 20%,
      rgba(255, 249, 189, 0.28) 0deg,
      rgba(255, 249, 189, 0) 35deg,
      rgba(255, 246, 177, 0.24) 52deg,
      rgba(255, 246, 177, 0) 90deg,
      rgba(255, 247, 181, 0.28) 116deg,
      rgba(255, 247, 181, 0) 160deg,
      rgba(255, 249, 189, 0.22) 198deg,
      rgba(255, 249, 189, 0) 240deg,
      rgba(255, 250, 200, 0.26) 280deg,
      rgba(255, 250, 200, 0) 320deg,
      rgba(255, 249, 189, 0.28) 360deg
    );
    mix-blend-mode: screen;
    opacity: 0;
    animation: sun-ray-sweep 18s linear infinite;
    z-index: 2;
  }

  .photo-night-stars {
    background-image:
      radial-gradient(circle at 8% 18%, rgba(255, 247, 201, 0.95) 0 1.2px, transparent 1.9px),
      radial-gradient(circle at 16% 34%, rgba(235, 242, 255, 0.95) 0 1px, transparent 1.7px),
      radial-gradient(circle at 24% 12%, rgba(255, 247, 201, 0.88) 0 1.4px, transparent 2.1px),
      radial-gradient(circle at 34% 28%, rgba(235, 242, 255, 0.92) 0 1.1px, transparent 1.8px),
      radial-gradient(circle at 42% 16%, rgba(255, 247, 201, 0.9) 0 1.3px, transparent 2px),
      radial-gradient(circle at 56% 24%, rgba(235, 242, 255, 0.95) 0 1px, transparent 1.8px),
      radial-gradient(circle at 68% 10%, rgba(255, 247, 201, 0.9) 0 1.5px, transparent 2.2px),
      radial-gradient(circle at 78% 22%, rgba(235, 242, 255, 0.9) 0 1.1px, transparent 1.8px),
      radial-gradient(circle at 88% 14%, rgba(255, 247, 201, 0.9) 0 1.3px, transparent 2px);
    opacity: 0;
    filter: drop-shadow(0 0 4px rgba(255, 244, 180, 0.22));
    animation: night-stars-twinkle 5.8s ease-in-out infinite alternate;
    z-index: 1;
    pointer-events: none;
  }

  .img-photo.clear-night .photo-night-stars {
    opacity: 0.92;
  }

  .photo-wind-streaks {
    background-image:
      linear-gradient(
        112deg,
        rgba(225, 239, 255, 0) 0%,
        rgba(225, 239, 255, 0.18) 26%,
        rgba(225, 239, 255, 0.34) 38%,
        rgba(225, 239, 255, 0) 54%
      ),
      linear-gradient(
        112deg,
        rgba(213, 233, 255, 0) 18%,
        rgba(213, 233, 255, 0.2) 34%,
        rgba(213, 233, 255, 0.3) 48%,
        rgba(213, 233, 255, 0) 64%
      );
    background-size:
      220% 100%,
      200% 100%;
    background-position:
      0% 20%,
      -36% 62%;
    opacity: 0;
    animation: wind-streak-sweep 2.6s linear infinite;
    z-index: 4;
    pointer-events: none;
    inset: 0 0 auto 0;
    height: 68%;
    -webkit-mask-image: linear-gradient(
      to bottom,
      rgba(0, 0, 0, 0.95) 0%,
      rgba(0, 0, 0, 0.82) 58%,
      rgba(0, 0, 0, 0) 100%
    );
    mask-image: linear-gradient(
      to bottom,
      rgba(0, 0, 0, 0.95) 0%,
      rgba(0, 0, 0, 0.82) 58%,
      rgba(0, 0, 0, 0) 100%
    );
    mix-blend-mode: screen;
  }

  .photo-lightning {
    background: radial-gradient(
      circle at var(--flash-x, 52%) var(--flash-y, 26%),
      rgba(238, 246, 255, 0.76),
      rgba(190, 213, 250, 0) 56%
    );
    opacity: 0;
    mix-blend-mode: screen;
    animation: lightning-flash var(--flash-duration, 7s) infinite;
    animation-delay: var(--delay, 0s);
    z-index: 6;
  }

  .photo-lightning-bolt {
    position: absolute;
    top: var(--bolt-top, 8%);
    left: var(--bolt-left, 54%);
    width: var(--bolt-width, 6px);
    height: var(--bolt-height, 40%);
    background: linear-gradient(
      to bottom,
      rgba(255, 255, 255, 0),
      rgba(245, 249, 255, 0.86) 22%,
      rgba(197, 218, 255, 0.92) 100%
    );
    clip-path: polygon(48% 0, 70% 0, 44% 36%, 68% 36%, 30% 100%, 44% 56%, 24% 56%);
    filter: drop-shadow(0 0 7px rgba(211, 228, 255, 0.76));
    opacity: 0;
    transform: rotate(var(--bolt-rotate, 0deg));
    animation: lightning-bolt var(--flash-duration, 7s) infinite;
    animation-delay: var(--delay, 0s);
    z-index: 7;
  }

  .photo-cloud-shadow {
    background:
      radial-gradient(ellipse at 22% 42%, rgba(42, 66, 94, 0.2), rgba(42, 66, 94, 0) 48%),
      radial-gradient(ellipse at 58% 40%, rgba(45, 70, 99, 0.16), rgba(45, 70, 99, 0) 46%),
      radial-gradient(ellipse at 85% 44%, rgba(42, 67, 96, 0.2), rgba(42, 67, 96, 0) 49%);
    animation: cloud-shadow-drift 20s ease-in-out infinite alternate;
    opacity: 0;
    mix-blend-mode: soft-light;
  }

  .img-photo.mood-cloudy .photo-cloud-shadow {
    opacity: 0.22;
  }

  .img-photo.mood-rainy .photo-cloud-shadow {
    opacity: 0.42;
  }

  .img-photo.partly-cloudy .photo-cloud-shadow {
    opacity: 0.12;
  }

  .photo-vignette {
    background: radial-gradient(circle at center, rgba(0, 0, 0, 0) 56%, rgba(0, 0, 0, 0.2) 100%);
    z-index: 3;
  }

  .photo-grain {
    background-image: radial-gradient(rgba(255, 255, 255, 0.2) 0.6px, transparent 0.8px);
    background-size: 3px 3px;
    opacity: 0.045;
    mix-blend-mode: soft-light;
    z-index: 8;
  }
`, i1 = o`
  .photo-fog {
    background:
      radial-gradient(130% 62% at 18% 74%, rgba(235, 243, 250, 0.34), rgba(235, 243, 250, 0) 72%),
      radial-gradient(136% 66% at 72% 70%, rgba(229, 239, 248, 0.3), rgba(229, 239, 248, 0) 74%),
      linear-gradient(
        180deg,
        rgba(217, 229, 240, 0.08) 0%,
        rgba(217, 229, 240, 0.24) 46%,
        rgba(217, 229, 240, 0.38) 100%
      );
    mix-blend-mode: screen;
    opacity: 0;
    animation: fog-drift 24s ease-in-out infinite alternate;
    z-index: 3;
    pointer-events: none;
  }

  .img-photo.foggy .photo-fog {
    opacity: 0.88;
  }

  .img-photo.foggy .photo-clouds {
    filter: blur(16px) saturate(0.72) brightness(0.94);
    opacity: 0.6;
  }

  .img-photo.foggy .photo-clouds-front {
    filter: blur(13px) saturate(0.68) brightness(0.92);
    opacity: 0.46;
  }

  .img-photo.foggy .photo-clouds-depth {
    filter: blur(20px) saturate(0.65) brightness(0.9);
    opacity: 0.44;
  }

  .img-photo.foggy .photo-cloud-shadow {
    opacity: 0.16;
  }

  .img-photo.foggy .photo-wind-streaks {
    opacity: 0;
  }

  .img-photo.sun-bloom.day .photo-sun-rays {
    opacity: 0.8;
  }

  .img-photo.windy .photo-wind-streaks {
    opacity: 1;
    height: 78%;
    animation-duration: 1.7s;
    background-size:
      260% 100%,
      240% 100%;
    background-position:
      -18% 18%,
      -58% 60%;
    filter: blur(0.15px);
  }

  .img-photo.windy .photo-wind-streaks::after {
    content: '';
    position: absolute;
    inset: 4% -8% 0 -8%;
    background-image:
      linear-gradient(
        114deg,
        rgba(224, 241, 255, 0) 0%,
        rgba(224, 241, 255, 0.3) 24%,
        rgba(224, 241, 255, 0.45) 38%,
        rgba(224, 241, 255, 0) 58%
      ),
      linear-gradient(
        114deg,
        rgba(204, 229, 250, 0) 14%,
        rgba(204, 229, 250, 0.24) 34%,
        rgba(204, 229, 250, 0.38) 52%,
        rgba(204, 229, 250, 0) 70%
      );
    background-size:
      280% 100%,
      250% 100%;
    background-position:
      -46% 24%,
      -86% 68%;
    animation: wind-streak-sweep-strong 1.35s linear infinite;
    opacity: 0.88;
    mix-blend-mode: screen;
    pointer-events: none;
  }

  .img-photo.windy .photo-clouds {
    animation-duration: 20s;
  }

  .img-photo.windy .photo-clouds-front {
    animation-duration: 10s;
  }

  .img-photo.windy .photo-clouds-depth {
    animation-duration: 14s;
  }

  .photo-rain {
    display: none;
  }
`, a1 = o`
  ${o`
  .img-photo {
    position: absolute;
    margin-top: var(--bg-temp-img-top, 36px);
    inset: 0;
    width: 100%;
    border-radius: 12px;
    overflow: hidden;
    min-height: 0;
    isolation: isolate;
    box-shadow: var(--ha-card-box-shadow, 0 4px 20px var(--box-shadow-color, rgba(0, 0, 0, 0.1)));
    transition:
      filter 1.1s ease,
      transform 1.1s ease;
  }

  .img-photo.day {
    filter: saturate(1.04) brightness(1.03) hue-rotate(0deg);
  }

  .img-photo.night {
    filter: saturate(0.86) brightness(0.82) hue-rotate(-8deg);
  }

  .photo-layer {
    position: absolute;
    inset: 0;
  }

  .photo-horizon {
    inset: 42% -10% -12%;
    background:
      radial-gradient(ellipse at 50% 100%, rgba(234, 243, 246, 0.42), transparent 68%),
      linear-gradient(180deg, transparent 0%, rgba(211, 227, 236, 0.16) 100%);
    opacity: 0;
    mix-blend-mode: screen;
    pointer-events: none;
    z-index: 2;
  }

  .img-photo.day .photo-horizon {
    opacity: 0.72;
  }

  .img-photo.night .photo-horizon {
    background: linear-gradient(180deg, transparent 0%, rgba(87, 118, 157, 0.2) 100%);
    opacity: 0.55;
  }

  .img-photo.mood-rainy .photo-horizon,
  .img-photo.foggy .photo-horizon {
    opacity: 0.24;
  }

  .photo-base {
    animation: bg-pan 34s ease-in-out infinite alternate;
  }

  .photo-circadian {
    opacity: 0;
    transition: opacity 1.1s ease;
    z-index: 1;
    pointer-events: none;
  }

  .img-photo.day .photo-circadian {
    background:
      radial-gradient(circle at 72% 16%, rgba(255, 239, 181, 0.26), rgba(255, 239, 181, 0) 44%),
      linear-gradient(180deg, rgba(255, 245, 209, 0.1) 0%, rgba(255, 255, 255, 0) 72%);
    mix-blend-mode: screen;
    opacity: 0.58;
  }

  .img-photo.night .photo-circadian {
    background:
      radial-gradient(circle at 26% 18%, rgba(127, 161, 214, 0.2), rgba(127, 161, 214, 0) 40%),
      linear-gradient(180deg, rgba(7, 15, 33, 0.3) 0%, rgba(4, 10, 24, 0.5) 100%);
    mix-blend-mode: multiply;
    opacity: 0.74;
  }

  .img-photo.mood-sunny.day .photo-base {
    background:
      radial-gradient(ellipse at 50% 100%, rgba(226, 238, 241, 0.55), transparent 66%),
      radial-gradient(circle at 76% 18%, rgba(255, 247, 207, 0.78), transparent 28%),
      linear-gradient(180deg, #5793be 0%, #82b8d8 54%, #b4cfdf 100%);
  }

  .img-photo.mood-sunny.night .photo-base {
    background:
      radial-gradient(circle at 78% 18%, rgba(80, 120, 160, 0.12), rgba(80, 120, 160, 0) 40%),
      linear-gradient(
        165deg,
        rgba(12, 24, 45, 0.99) 0%,
        rgba(8, 16, 32, 0.99) 58%,
        rgba(2, 6, 15, 1) 100%
      );
  }

  .img-photo.mood-sunny.clear-night .photo-base,
  .img-photo.clear-night .photo-base {
    background: linear-gradient(
      180deg,
      rgba(5, 16, 38, 0.99) 0%,
      rgba(4, 12, 28, 1) 52%,
      rgba(1, 6, 16, 1) 100%
    );
    animation: none;
  }

  .img-photo.clear-night .photo-clouds {
    opacity: 0;
  }

  .img-photo.clear-night .photo-clouds-front {
    opacity: 0;
  }

  .img-photo.clear-night .photo-clouds-depth {
    opacity: 0;
  }

  .img-photo.clear-night .photo-cloud-shadow {
    opacity: 0;
  }

  .img-photo.clear-night .photo-sun-rays {
    opacity: 0;
    animation: none;
    display: none;
  }

  .img-photo.mood-cloudy .photo-sun-rays {
    opacity: 0;
    animation: none;
    display: none;
  }

  .img-photo.partly-cloudy .photo-sun-rays {
    opacity: 0;
    animation: none;
    display: none;
  }

  .img-photo.mood-cloudy.day .photo-base {
    background:
      radial-gradient(circle at 30% 15%, rgba(226, 238, 245, 0.6), rgba(226, 238, 245, 0) 40%),
      linear-gradient(
        160deg,
        rgba(144, 168, 183, 0.95) 0%,
        rgba(122, 147, 165, 0.96) 52%,
        rgba(96, 121, 141, 0.98) 100%
      );
  }

  .img-photo.mood-cloudy.night .photo-base {
    background:
      radial-gradient(circle at 25% 12%, rgba(123, 140, 166, 0.24), rgba(123, 140, 166, 0) 44%),
      linear-gradient(
        165deg,
        rgba(40, 52, 71, 0.98) 0%,
        rgba(29, 40, 56, 0.98) 56%,
        rgba(20, 28, 40, 1) 100%
      );
  }

  .img-photo.foggy.day .photo-base {
    background: linear-gradient(
      180deg,
      rgba(158, 176, 188, 0.98) 0%,
      rgba(146, 165, 179, 0.99) 54%,
      rgba(132, 152, 168, 1) 100%
    );
  }

  .img-photo.foggy.night .photo-base {
    background: linear-gradient(
      180deg,
      rgba(41, 54, 68, 0.99) 0%,
      rgba(33, 45, 59, 1) 52%,
      rgba(24, 35, 48, 1) 100%
    );
  }

  .img-photo.mood-rainy.day .photo-base {
    background:
      radial-gradient(circle at 72% 8%, rgba(226, 239, 252, 0.35), rgba(226, 239, 252, 0) 45%),
      linear-gradient(
        168deg,
        rgba(95, 120, 139, 0.95) 0%,
        rgba(73, 97, 118, 0.97) 50%,
        rgba(54, 78, 96, 0.99) 100%
      );
  }

  .img-photo.mood-rainy.night .photo-base {
    background:
      radial-gradient(circle at 72% 12%, rgba(122, 145, 170, 0.14), rgba(122, 145, 170, 0) 42%),
      linear-gradient(
        168deg,
        rgba(25, 36, 54, 0.99) 0%,
        rgba(17, 26, 42, 1) 55%,
        rgba(10, 16, 27, 1) 100%
      );
  }
`}
  ${o`
  .photo-clouds {
    background:
      radial-gradient(
        118% 86% at 6% 24%,
        rgba(255, 255, 255, 0.5),
        rgba(255, 255, 255, 0.08) 48%,
        rgba(255, 255, 255, 0) 62%
      ),
      radial-gradient(
        120% 90% at 28% 20%,
        rgba(255, 255, 255, 0.48),
        rgba(255, 255, 255, 0.08) 50%,
        rgba(255, 255, 255, 0) 64%
      ),
      radial-gradient(
        124% 92% at 50% 22%,
        rgba(255, 255, 255, 0.5),
        rgba(255, 255, 255, 0.1) 50%,
        rgba(255, 255, 255, 0) 64%
      ),
      radial-gradient(
        118% 88% at 72% 20%,
        rgba(255, 255, 255, 0.47),
        rgba(255, 255, 255, 0.08) 48%,
        rgba(255, 255, 255, 0) 62%
      ),
      radial-gradient(
        114% 84% at 95% 25%,
        rgba(255, 255, 255, 0.52),
        rgba(255, 255, 255, 0.1) 50%,
        rgba(255, 255, 255, 0) 64%
      ),
      linear-gradient(
        180deg,
        rgba(249, 253, 255, 0.42) 0%,
        rgba(233, 243, 252, 0.2) 34%,
        rgba(210, 224, 239, 0.04) 58%,
        rgba(210, 224, 239, 0) 74%
      ),
      linear-gradient(
        180deg,
        rgba(172, 194, 220, 0.18) 0%,
        rgba(172, 194, 220, 0.08) 46%,
        rgba(183, 205, 230, 0) 72%
      );
    filter: blur(5.5px) contrast(1.08) saturate(1.06) brightness(1.03);
    animation: cloud-drift 36s ease-in-out infinite alternate;
    opacity: 0;
  }

  .photo-clouds-front {
    background:
      radial-gradient(
        94% 74% at 0% 36%,
        rgba(255, 255, 255, 0.88),
        rgba(255, 255, 255, 0.16) 52%,
        rgba(255, 255, 255, 0) 66%
      ),
      radial-gradient(
        98% 76% at 22% 30%,
        rgba(255, 255, 255, 0.86),
        rgba(255, 255, 255, 0.15) 50%,
        rgba(255, 255, 255, 0) 64%
      ),
      radial-gradient(
        102% 78% at 48% 34%,
        rgba(255, 255, 255, 0.84),
        rgba(255, 255, 255, 0.16) 50%,
        rgba(255, 255, 255, 0) 66%
      ),
      radial-gradient(
        96% 74% at 74% 30%,
        rgba(255, 255, 255, 0.82),
        rgba(255, 255, 255, 0.14) 50%,
        rgba(255, 255, 255, 0) 64%
      ),
      radial-gradient(
        92% 72% at 100% 34%,
        rgba(255, 255, 255, 0.86),
        rgba(255, 255, 255, 0.16) 50%,
        rgba(255, 255, 255, 0) 66%
      ),
      linear-gradient(
        180deg,
        rgba(255, 255, 255, 0.34) 0%,
        rgba(242, 249, 255, 0.18) 44%,
        rgba(211, 226, 242, 0.1) 64%,
        rgba(255, 255, 255, 0) 74%
      );
    filter: blur(2.8px) contrast(1.12) saturate(1.05)
      drop-shadow(0 6px 8px rgba(122, 149, 178, 0.18));
    animation: cloud-drift-front 22s ease-in-out infinite alternate;
    mix-blend-mode: normal;
    opacity: 0;
  }

  .photo-clouds-depth {
    background:
      radial-gradient(
        118% 86% at 14% 68%,
        rgba(217, 232, 248, 0.42),
        rgba(255, 255, 255, 0.08) 52%,
        rgba(255, 255, 255, 0) 68%
      ),
      radial-gradient(
        122% 90% at 46% 62%,
        rgba(210, 226, 243, 0.36),
        rgba(255, 255, 255, 0.08) 50%,
        rgba(255, 255, 255, 0) 66%
      ),
      radial-gradient(
        118% 88% at 78% 70%,
        rgba(215, 231, 247, 0.38),
        rgba(255, 255, 255, 0.08) 50%,
        rgba(255, 255, 255, 0) 66%
      ),
      linear-gradient(
        180deg,
        rgba(193, 214, 237, 0.28) 0%,
        rgba(172, 198, 225, 0.14) 44%,
        rgba(162, 189, 217, 0) 72%
      );
    filter: blur(7.5px) saturate(1.04);
    animation: cloud-drift-depth 28s ease-in-out infinite alternate;
    opacity: 0;
  }

  .img-photo.mood-cloudy .photo-clouds {
    opacity: 0.88;
  }

  .img-photo.mood-cloudy .photo-clouds-front {
    opacity: 0.8;
  }

  .img-photo.mood-cloudy .photo-clouds-depth {
    opacity: 0.62;
  }

  .img-photo.mood-rainy .photo-clouds {
    opacity: 0.94;
  }

  .img-photo.mood-rainy .photo-clouds-front {
    opacity: 0.9;
  }

  .img-photo.mood-rainy .photo-clouds-depth {
    opacity: 0.8;
  }

  .img-photo.mood-cloudy.night .photo-clouds,
  .img-photo.mood-rainy.night .photo-clouds {
    filter: blur(7px) saturate(0.9) brightness(0.88);
  }

  .img-photo.mood-cloudy.night .photo-clouds-front,
  .img-photo.mood-rainy.night .photo-clouds-front {
    mix-blend-mode: normal;
    filter: blur(4.8px) brightness(0.8);
  }

  .img-photo.mood-cloudy.night .photo-clouds-depth,
  .img-photo.mood-rainy.night .photo-clouds-depth {
    filter: blur(9px) saturate(0.86) brightness(0.78);
    opacity: 0.7;
  }

  .img-photo.partly-cloudy .photo-clouds {
    opacity: 0.62;
    filter: blur(9px) saturate(0.95);
  }

  .img-photo.partly-cloudy .photo-clouds-front {
    opacity: 0.36;
    filter: blur(7px) brightness(0.98);
  }

  .img-photo.partly-cloudy .photo-clouds-depth {
    opacity: 0.28;
    filter: blur(13px) saturate(0.9);
  }

  .img-photo.partly-cloudy.night .photo-clouds {
    opacity: 0.54;
    filter: blur(10px) saturate(0.82) brightness(0.9);
  }

  .img-photo.partly-cloudy.night .photo-clouds-front {
    opacity: 0.3;
    filter: blur(8px) brightness(0.84);
    mix-blend-mode: normal;
  }

  .img-photo.partly-cloudy.night .photo-clouds-depth {
    opacity: 0.24;
    filter: blur(14px) saturate(0.8) brightness(0.84);
  }
`}
  ${i1}
`, $ = class extends E {
	constructor(...e) {
		super(...e), this.hourlyForecast = [], this.forecastLoading = !1, this.show_forecast = !0, this.config = {}, this.compact = !0, this.maxHours = 6, this.alignRight = !0;
	}
	static {
		this.styles = o`
    .wrapper {
      display: block;
      width: 100%;
    }
    .wrapper.align-right {
      display: flex;
      justify-content: flex-end;
    }

    .section-title {
      font-weight: bold;
      font-size: 16px;
      margin-bottom: 10px;
      color: var(--primary-text-color, #fff);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .grid {
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      justify-content: flex-end;
      align-items: stretch;
      gap: 8px;
      overflow: hidden;
      padding: 0;
      margin: 0;
    }

    .tile {
      background: var(--card-background-color, rgba(255, 255, 255, 0.6));
      border-radius: 8px;
      padding: 8px 6px;
      text-align: center;
      border: 1px solid var(--border-color, rgba(220, 20, 60, 0.1));
      width: 64px;
      min-width: 64px;
      box-sizing: border-box;
    }

    .label {
      font-size: 10px;
      color: var(--secondary-text-color, #7f8c8d);
      margin-bottom: 4px;
    }
    .icon {
      font-size: 18px;
      margin: 4px 0;
    }
    .temps {
      font-size: 11px;
      display: flex;
      justify-content: center;
      gap: 6px;
    }

    @media (max-width: 400px) {
      .grid {
        gap: 6px;
      }
      .tile {
        width: 56px;
        min-width: 56px;
      }
      .icon {
        font-size: 16px;
      }
      .temps {
        font-size: 10px;
      }
    }
  `;
	}
	_fmtHour(e) {
		return new Date(e).toLocaleTimeString([], { hour: "2-digit" });
	}
	render() {
		if (this.show_forecast === !1 || this.config.show_forecast === !1) return C``;
		let e = (this.hourlyForecast || []).slice(0, Math.max(1, this.maxHours));
		return C`
      <div class="wrapper ${this.alignRight ? "align-right" : ""}">
        ${this.compact ? C`` : C`
                <div class="section-title">
                  <ha-icon icon="mdi:clock-outline"></ha-icon>
                  ${this._t("hourly_charts.forecast_hours", { hours: e.length })}
                </div>
              `}
        <div class="grid">
          ${e.map((e) => C`
              <div class="tile">
                <div class="label">${this._fmtHour(e.datetime ?? e.time)}</div>
                <div class="icon">
                  ${this.getWeatherIcon(e.condition, this.config.enable_animate_weather_icons ? "animated" : "mdi", this.compact ? "18px" : "24px", !0)}
                </div>
                <div class="temps">
                  ${typeof e.temperature == "number" ? C`<span>${Math.round(e.temperature)}°</span>` : ""}
                </div>
              </div>
            `)}
        </div>
      </div>
    `;
	}
};
j([O({ type: Array }), A("design:type", Array)], $.prototype, "hourlyForecast", void 0), j([O({ type: Boolean }), A("design:type", Object)], $.prototype, "forecastLoading", void 0), j([O({ type: Boolean }), A("design:type", Object)], $.prototype, "show_forecast", void 0), j([O({ type: Object }), A("design:type", Object)], $.prototype, "config", void 0), j([O({ type: Function }), A("design:type", Function)], $.prototype, "_t", void 0), j([O({ type: Function }), A("design:type", Function)], $.prototype, "getWeatherIcon", void 0), j([O({ type: Boolean }), A("design:type", Boolean)], $.prototype, "compact", void 0), j([O({ type: Number }), A("design:type", Number)], $.prototype, "maxHours", void 0), j([O({ type: Boolean }), A("design:type", Boolean)], $.prototype, "alignRight", void 0), $ = j([D("hourly-forecast-chart")], $);
// src/cards/animated-background/effects/weather-particles.ts
function o1(e, t, n = !1) {
	return Array.from({ length: e }, (e, r) => {
		let i = t ? 14 : 4, a = t ? 72 : 96, o = i + (r * 31 + 17) % 100 / 100 * a, s = (t ? .95 : .9 + r % 5 * .14).toFixed(2), c = (-1 * (r % 7 * .23)).toFixed(2), l = (t ? 15 : 14) + r % 4 * 5, u = (.46 + r % 4 * .11).toFixed(2), d = (r % 2 == 0 ? 5 : -5) + (r % 3 - 1) * 1.7, f = r % 3 == 0 ? 1.6 : 2.1, p = n ? `${(-8 + (r * 19 + 13) % 100).toFixed(1)}%` : "-14%";
		return C`<span
      class="rain-drop"
      style="--x:${o.toFixed(2)}%; --start-y:${p}; --duration:${s}s; --delay:${c}s; --h:${l}px; --opacity:${u}; --drift:${d.toFixed(1)}px; --w:${f}px;"
    ></span>`;
	});
}
function s1(e, t) {
	return Array.from({ length: e }, (e, n) => {
		let r = t ? 12 : 2, i = t ? 76 : 98, a = r + (n * 29 + 7) % 100 / 100 * i, o = (t ? 6.1 : 5.6 + n % 5 * 1.1).toFixed(2), s = (-1 * (n % 9 * .7)).toFixed(2), c = (t ? 2.8 : 2.4 + n % 4 * 1.1).toFixed(1), l = (.52 + n % 4 * .11).toFixed(2), u = (n % 2 == 0 ? 13 : -13) + (n % 3 - 1) * 2.6, d = -u * .7;
		return C`<span
      class="snow-flake"
      style="--x:${a.toFixed(2)}%; --duration:${o}s; --delay:${s}s; --size:${c}px; --opacity:${l}; --drift:${u}px; --drift-back:${d.toFixed(1)}px;"
      ><i></i><b></b
    ></span>`;
	});
}
function c1(e, t, n = !1) {
	return Array.from({ length: e }, (e, r) => {
		let i = t ? 12 : 2, a = t ? 76 : 98, o = i + (r * 17 + 11) % 100 / 100 * a, s = (t ? 1.25 : 1.3 + r % 4 * .14).toFixed(2), c = (-1 * (r % 8 * .17)).toFixed(2), l = (t ? 8 : 7) + r % 3 * 2, u = (.22 + r % 4 * .07).toFixed(2), d = (r % 2 == 0 ? 2.5 : -2.5) + (r % 3 - 1) * 1.1, f = r % 2 == 0 ? 1 : 1.2, p = n ? `${(-8 + (r * 23 + 5) % 100).toFixed(1)}%` : "-12%";
		return C`<span
      class="rain-drizzle"
      style="--x:${o.toFixed(2)}%; --start-y:${p}; --duration:${s}s; --delay:${c}s; --h:${l}px; --opacity:${u}; --drift:${d.toFixed(1)}px; --w:${f}px;"
    ></span>`;
	});
}
function l1(e, t) {
	return Array.from({ length: e }, (e, n) => {
		let r = t ? 14 : 4, i = t ? 72 : 96, a = r + (n * 31 + 17) % 100 / 100 * i, o = (t ? .73 : .62 + n % 5 * .075).toFixed(2), s = (-1 * (n % 7 * .19)).toFixed(2), c = (.72 + n % 4 * .09).toFixed(2), l = (n % 2 == 0 ? 3.4 : -3.4) + (n % 3 - 1) * 1.3, u = n % 2 == 0 ? 4.3 : 5.1;
		return C`<span
      class="hail-stone"
      style="--x:${a.toFixed(2)}%; --duration:${o}s; --delay:${s}s; --opacity:${c}; --drift:${l.toFixed(1)}px; --size:${u}px;"
    ></span>`;
	});
}
function u1() {
	return [{
		x: 28,
		y: 22,
		delay: "-4s",
		duration: "15s"
	}, {
		x: 72,
		y: 26,
		delay: "-11s",
		duration: "18s"
	}].map((e) => C`<div
        class="photo-layer photo-lightning"
        style="--flash-x:${e.x}%; --flash-y:${e.y}%; --delay:${e.delay}; --flash-duration:${e.duration};"
      ></div>`);
}
function d1() {
	return [{
		left: 27,
		top: 7,
		height: 38,
		width: 7,
		rotate: "-5deg",
		delay: "-4s",
		duration: "15s"
	}, {
		left: 69,
		top: 10,
		height: 42,
		width: 7,
		rotate: "4deg",
		delay: "-11s",
		duration: "18s"
	}].map((e) => C`<div
        class="photo-layer photo-lightning-bolt"
        style="--bolt-left:${e.left}%; --bolt-top:${e.top}%; --bolt-height:${e.height}%; --bolt-width:${e.width}px; --bolt-rotate:${e.rotate}; --delay:${e.delay}; --flash-duration:${e.duration};"
      ></div>`);
}
// src/cards/animated-background/swissweather-bg-card.ts
P({ loader: (e) => N(e) });
var f1 = class extends E {
	constructor(...e) {
		super(...e), this._forecast = [], this._hourly = [], this._forecastLoading = !1, this._hourlyLoading = !1, this._dailyRequestId = 0, this._hourlyRequestId = 0, this._prefersReducedMotion = !1, this._formatForecastDate = (e) => ns(e, this.hass?.selectedLanguage || this.hass?.language || "en");
	}
	connectedCallback() {
		super.connectedCallback();
		let e = window.matchMedia("(prefers-reduced-motion: reduce)"), t = () => {
			this._prefersReducedMotion = e.matches, this._syncSvgAnimations();
		};
		this._prefersReducedMotion = e.matches, e.addEventListener("change", t), this._removeMotionPreferenceListener = () => e.removeEventListener("change", t);
	}
	disconnectedCallback() {
		this._removeMotionPreferenceListener?.(), this._removeMotionPreferenceListener = void 0, super.disconnectedCallback();
	}
	static {
		this.styles = [
			n1,
			a1,
			r1,
			e1,
			t1
		];
	}
	setConfig(e) {
		if (!e.entity) throw Error("You need to define an entity");
		this.config = e;
	}
	getCardSize() {
		return this.config?.grid_options?.rows ?? 4;
	}
	getGridOptions() {
		return {
			rows: this.config?.grid_options?.rows ?? "auto",
			columns: this.config?.grid_options?.columns ?? 12,
			min_columns: 12,
			max_columns: 48
		};
	}
	static getStubConfig() {
		return {
			type: `custom:${h_}`,
			entity: ""
		};
	}
	static getConfigElement() {
		return document.createElement(g_);
	}
	static getConfigSchema() {
		return __;
	}
	updated(e) {
		if (super.updated(e), this._syncSvgAnimations(), this.hass && this.config?.entity) {
			this._lastEntityId !== this.config.entity && (this._lastEntityId = this.config.entity, this._dailyRequestedEntityId = void 0, this._hourlyRequestedEntityId = void 0, this._dailyRequestId++, this._hourlyRequestId++, this._forecastLoading = !1, this._hourlyLoading = !1, this._forecast = [], this._hourly = []);
			let e = this.config.forecast_mode || "daily";
			(e === "daily" || this.config.show_day_temps !== !1) && this._loadDailyForecast(), e === "hourly" && this._loadHourlyForecast();
		}
	}
	_syncSvgAnimations() {
		for (let e of this.renderRoot.querySelectorAll(".img-svg svg")) "setCurrentTime" in e && typeof e.setCurrentTime == "function" && "pauseAnimations" in e && typeof e.pauseAnimations == "function" && "unpauseAnimations" in e && typeof e.unpauseAnimations == "function" && (this._prefersReducedMotion ? (e.setCurrentTime(30), e.pauseAnimations()) : e.unpauseAnimations());
	}
	render() {
		if (F((this.hass.selectedLanguage || this.hass.language || "en").substring(0, 2)), !this.hass || !this.config) return C``;
		let e = this.config?.grid_options?.rows ?? 3;
		this.style.setProperty("--card-grid-rows", e.toString()), this.style.setProperty("--bg-card-height", this.config.grid_options?.rows === void 0 ? "auto" : `${e * 64 - 8}px`);
		let t = gc(this.hass, this.config.entity), n = t.attributes.temperature, r = t.state, i = _c(this.hass, this.config), a = this.clientWidth || 300, o = e * 64 - 8, s = this.config?.temperature_font_size, c = typeof s == "number" && s > 0 ? `${s}px` : "36px";
		this.style.setProperty("--bg-temp-font-size", c), this.style.setProperty("--bg-temp-img-top", `calc(${c})`);
		let l = this._forecast && this._forecast.length > 0 ? this._forecast[0] : t.attributes.forecast ? t.attributes.forecast[0] : null, u = this.config.sun_entity, d = u ? this.hass.states[u] : void 0, f = d?.attributes?.next_rising ? new Date(d.attributes.next_rising) : void 0, p = d?.attributes?.next_setting ? new Date(d.attributes.next_setting) : void 0, m = (this.hass.selectedLanguage || this.hass.language || "en").replace("_", "-"), h = (e) => e ? e.toLocaleTimeString(m, {
			hour: "2-digit",
			minute: "2-digit"
		}) : "--:--";
		return C`
      <div class="weather-content">
        <div class="temperature">
          ${typeof n == "number" && !isNaN(n) ? n : "--"}°
        </div>
        ${r ? C`${this.config.photo_mode === !0 ? this._renderPhotoLikeBackground(r, i) : C`<div class="img-svg">
                        <svg
                          viewBox="0 0 ${a} ${o}"
                          width="100%"
                          xmlns="http://www.w3.org/2000/svg"
                          xmlns:xlink="http://www.w3.org/1999/xlink"
                          preserveAspectRatio="xMidYMid slice"
                        >
                          ${a > 0 ? m_(r, i, a) : w``}
                        </svg>
                      </div>`}
                <div class="weather-details">
                  ${l && this.config.show_day_temps !== !1 ? C`
                          <div class="forecast-temps">
                            ${an(Math.round(l.temperature), Math.round(l.templow ?? l.temperature - 5), this.config.temperature_order).map((e) => C`<span class="temp-${e.kind}">
                                  <ha-icon
                                    icon="mdi:arrow-${e.kind === "high" ? "up" : "down"}-bold"
                                  ></ha-icon>
                                  ${e.value}°
                                </span>`)}
                          </div>
                        ` : ""}
                  ${u && this.config.show_sun_times !== !1 && r !== "clear-night" ? C`
                          <div class="sun-times">
                            <span title="${R("bg_card.sunrise")}">
                              <ha-icon icon="mdi:weather-sunset-up"></ha-icon> ${h(f)}
                            </span>
                            <span title="${R("bg_card.sunset")}">
                              <ha-icon icon="mdi:weather-sunset-down"></ha-icon> ${h(p)}
                            </span>
                          </div>
                        ` : ""}
                </div>
                ${(this.config.forecast_mode || "daily") === "daily" && this._forecast.length > 0 ? C`
                        <div class="forecast-mini">
                          <daily-forecast-chart
                            .forecast=${this._forecast}
                            .forecastLoading=${this._forecastLoading}
                            .show_forecast=${!0}
                            .config=${{
			...this.config,
			enable_animate_weather_icons: !0
		}}
                            .compact=${!0}
                            .startTomorrow=${!0}
                            .maxDays=${5}
                            .alignRight=${!0}
                            ._t=${R}
                            .getWeatherIcon=${hc}
                            .formatDate=${this._formatForecastDate}
                          ></daily-forecast-chart>
                        </div>
                      ` : C``}
                ${(this.config.forecast_mode || "daily") === "hourly" && this._hourly.length > 0 ? C`
                        <div class="forecast-mini">
                          <hourly-forecast-chart
                            .hourlyForecast=${this._hourly}
                            .forecastLoading=${this._hourlyLoading}
                            .show_forecast=${!0}
                            .config=${{
			...this.config,
			enable_animate_weather_icons: !0
		}}
                            .compact=${!0}
                            .maxHours=${5}
                            .alignRight=${!0}
                            ._t=${R}
                            .getWeatherIcon=${hc}
                          ></hourly-forecast-chart>
                        </div>
                      ` : C``}
                <div class="condition">${R(r)}</div> ` : C``}
      </div>
    `;
	}
	_resolvePhotoMood(e) {
		return [
			"rainy",
			"pouring",
			"lightning",
			"lightning-rainy",
			"snowy-rainy",
			"exceptional"
		].includes(e) ? "rainy" : [
			"cloudy",
			"fog",
			"windy",
			"windy-variant",
			"snowy",
			"hail"
		].includes(e) ? "cloudy" : "sunny";
	}
	_renderPhotoLikeBackground(e, t) {
		let n = this._resolvePhotoMood(e), r = e === "clear-night", i = e === "fog", a = e === "partlycloudy", o = r || !t, s = e === "windy" || e === "windy-variant", c = t && (e === "sunny" || e === "partlycloudy"), l = n === "rainy" || e === "snowy-rainy" || e === "rainy" || e === "pouring", u = e === "snowy" || e === "snowy-rainy", d = e === "hail", f = e === "lightning" || e === "lightning-rainy", p = e === "snowy-rainy";
		return C`
      <div
        class="img-photo mood-${n} ${o ? "night" : "day"} ${r ? "clear-night" : ""} ${i ? "foggy" : ""} ${a ? "partly-cloudy" : ""} ${s ? "windy" : ""} ${c ? "sun-bloom" : ""}"
      >
        <div class="photo-layer photo-base"></div>
        <div class="photo-layer photo-circadian"></div>
        <div class="photo-layer photo-sun-rays"></div>
        ${r ? C`<div class="photo-layer photo-night-stars"></div>` : C``}
        <div class="photo-layer photo-clouds"></div>
        <div class="photo-layer photo-clouds-front"></div>
        <div class="photo-layer photo-clouds-depth"></div>
        <div class="photo-layer photo-horizon"></div>
        <div class="photo-layer photo-fog"></div>
        <div class="photo-layer photo-wind-streaks"></div>
        <div class="photo-layer photo-cloud-shadow"></div>
        ${l || u || d ? C`<div class="photo-layer weather-particles">
                ${p ? C`${[
			"c1",
			"c2",
			"c3"
		].map((e) => C`<div class="weather-cluster ${e}">
                            ${l ? o1(6, !0) : C``}
                            ${u ? s1(10, !0) : C``}
                          </div>`)}` : C`${e === "pouring" ? o1(68, !1, !0) : C``}
                      ${e === "pouring" ? c1(28, !1, !0) : C``}
                      ${e === "rainy" ? o1(66, !1, !0) : C``}
                      ${e === "rainy" ? c1(22, !1, !0) : C``}
                      ${e === "lightning-rainy" ? o1(54, !1) : C``}
                      ${e === "lightning-rainy" ? c1(18, !1) : C``}
                      ${l && e !== "pouring" && e !== "rainy" && e !== "lightning-rainy" ? o1(28, !1) : C``}
                      ${u ? s1(36, !1) : C``}
                      ${d ? l1(58, !1) : C``}`}
              </div>` : C``}
        ${f ? C`${u1()} ${d1()}` : C``}
        <div class="photo-layer photo-vignette"></div>
        <div class="photo-layer photo-grain"></div>
      </div>
    `;
	}
	async _loadDailyForecast() {
		let e = this.config?.entity;
		if (!this.hass || !e || this._dailyRequestedEntityId === e) return;
		this._dailyRequestedEntityId = e;
		let t = ++this._dailyRequestId;
		this._forecastLoading = !0;
		try {
			let n = await rg(this.hass, e, "daily");
			t === this._dailyRequestId && (this._forecast = n);
		} catch (e) {
			console.warn("⚠️ BG Daily forecast loading failed:", e), t === this._dailyRequestId && (this._forecast = []);
		} finally {
			t === this._dailyRequestId && (this._forecastLoading = !1);
		}
	}
	async _loadHourlyForecast() {
		let e = this.config?.entity;
		if (!this.hass || !e || this._hourlyRequestedEntityId === e) return;
		this._hourlyRequestedEntityId = e;
		let t = ++this._hourlyRequestId;
		this._hourlyLoading = !0;
		try {
			let n = await rg(this.hass, e, "hourly");
			t === this._hourlyRequestId && (this._hourly = n);
		} catch (e) {
			console.warn("⚠️ BG Hourly forecast loading failed:", e), t === this._hourlyRequestId && (this._hourly = []);
		} finally {
			t === this._hourlyRequestId && (this._hourlyLoading = !1);
		}
	}
};
j([O({ attribute: !1 }), A("design:type", Object)], f1.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], f1.prototype, "config", void 0), j([k(), A("design:type", Array)], f1.prototype, "_forecast", void 0), j([k(), A("design:type", Array)], f1.prototype, "_hourly", void 0), f1 = j([D(h_)], f1);
// src/cards/animated-background/swissweather-bg-card-editor.styles.ts
var p1 = o`
  .card-config {
    padding: 16px;
  }

  .header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--card-divider-color);
  }

  .header-title {
    font-size: 24px;
    font-weight: bold;
    color: var(--primary-text-color, #dc143c);
  }

  .header-subtitle {
    font-size: 14px;
    color: var(--secondary-text-color);
    margin-top: 4px;
  }

  swissweather-editor-form {
    display: block;
    margin-bottom: 24px;
  }

  .preview {
    background: var(--card-background-color);
    border: 1px solid var(--divider-color);
    border-radius: 12px;
    padding: 20px;
    margin-top: 24px;
  }

  .preview-title {
    font-weight: 600;
    margin-bottom: 12px;
    color: var(--primary-text-color);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .preview-config {
    font-family: 'SFMono-Regular', 'Monaco', 'Consolas', monospace;
    font-size: 13px;
    color: var(--secondary-text-color);
    background: var(--code-editor-background-color, #f8f8f8);
    padding: 16px;
    border-radius: 8px;
    overflow-x: auto;
    white-space: pre-wrap;
    line-height: 1.4;
    border: 1px solid var(--divider-color);
  }
  .group {
    margin-bottom: 24px;
    padding: 16px 0 0 0;
    border-top: 1px solid var(--divider-color, #e0e0e0);
  }
  .group-title {
    font-size: 16px;
    font-weight: 600;
    color: var(--primary-text-color, #dc143c);
    margin-bottom: 8px;
    margin-top: 0;
  }
  .card-config {
    padding: 16px;
  }
  .header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--card-divider-color);
  }
  .header-title {
    font-size: 24px;
    font-weight: bold;
    color: var(--primary-text-color, #dc143c);
  }
  .header-subtitle {
    font-size: 14px;
    color: var(--secondary-text-color);
    margin-top: 4px;
  }
  swissweather-editor-form {
    display: block;
    margin-bottom: 24px;
  }
  .preview {
    background: var(--card-background-color);
    border: 1px solid var(--divider-color);
    border-radius: 12px;
    padding: 20px;
    margin-top: 24px;
  }
  .preview-title {
    font-weight: 600;
    margin-bottom: 12px;
    color: var(--primary-text-color);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .preview-config {
    font-family: 'SFMono-Regular', 'Monaco', 'Consolas', monospace;
    font-size: 13px;
    color: var(--secondary-text-color);
    background: var(--code-editor-background-color, #f8f8f8);
    padding: 16px;
    border-radius: 8px;
    overflow-x: auto;
    white-space: pre-wrap;
    line-height: 1.4;
    border: 1px solid var(--divider-color);
  }

  @media (max-width: 768px) {
    .card-config {
      padding: 12px;
    }
  }
`;
// src/cards/animated-background/swissweather-bg-card-editor.ts
P({ loader: (e) => N(e) });
var m1 = class extends E {
	constructor() {
		super(), this._computeLabel = (e) => ({
			entity: I("bg_card.config.entity"),
			sun_entity: I("bg_card.config.sun_entity"),
			forecast_mode: I("bg_card.config.forecast_mode"),
			show_day_temps: I("bg_card.config.show_day_temps"),
			temperature_order: I("config.temperature_order"),
			show_sun_times: I("bg_card.config.show_sun_times"),
			temperature_font_size: I("bg_card.config.temperature_font_size"),
			photo_mode: I("bg_card.config.photo_mode")
		})[e.name] || e.name, this._computeHelper = (e) => e.description ? I(e.description) : "";
	}
	setConfig(e) {
		let t = { ...e };
		for (let e of ["entity", "sun_entity"]) t[e] === "" && delete t[e];
		this._config = t, this.requestUpdate();
	}
	static {
		this.styles = p1;
	}
	render() {
		if (!this.hass) return C`<div>Loading...</div>`;
		F((this.hass.selectedLanguage || this.hass.language || "en").substring(0, 2));
		let e = {
			entity: typeof this._config?.entity == "string" ? this._config.entity : void 0,
			sun_entity: typeof this._config?.sun_entity == "string" ? this._config.sun_entity : void 0,
			forecast_mode: this._config?.forecast_mode ?? "daily",
			temperature_order: this._config?.temperature_order ?? "high_low",
			show_sun_times: this._config?.show_sun_times ?? !0,
			show_day_temps: this._config?.show_day_temps ?? !0,
			temperature_font_size: this._config?.temperature_font_size ?? 36,
			photo_mode: this._config?.photo_mode ?? !1
		}, t = __.find((e) => e.name === "forecast_mode"), n = t ? {
			...t,
			selector: {
				...t.selector,
				select: {
					...t.selector.select,
					options: [
						{
							value: "daily",
							label: I("bg_card.forecast_mode.daily")
						},
						{
							value: "hourly",
							label: I("bg_card.forecast_mode.hourly")
						},
						{
							value: "none",
							label: I("bg_card.forecast_mode.none")
						}
					]
				}
			}
		} : void 0, r = __.find((e) => e.name === "temperature_order"), i = r ? {
			...r,
			selector: {
				...r.selector,
				select: {
					...r.selector.select,
					options: r.selector.select?.options.map((e) => ({
						...e,
						label: I(e.label)
					})) ?? []
				}
			}
		} : void 0;
		return C`
      <div class="card-config">
        <div class="header">
          <div>
            <div class="header-title">🌦️ SwissWeather Animated Background Card (Experimental)</div>
          </div>
        </div>

        <!-- General -->
        <div class="group">
          <div class="group-title">${I("bg_card.config.group_general") || "General"}</div>
          <swissweather-editor-form
            .hass=${this.hass}
            .data=${e}
            .schema=${[
			__.find((e) => e.name === "entity"),
			__.find((e) => e.name === "sun_entity"),
			__.find((e) => e.name === "temperature_font_size")
		].filter(Boolean)}
            .computeLabel=${this._computeLabel}
            .computeHelper=${this._computeHelper}
            @value-changed=${this._valueChanged}
          ></swissweather-editor-form>
        </div>

        <!-- Display -->
        <div class="group">
          <div class="group-title">${I("bg_card.config.group_display") || "Display"}</div>
          <swissweather-editor-form
            .hass=${this.hass}
            .data=${e}
            .schema=${[
			n,
			__.find((e) => e.name === "show_day_temps"),
			i,
			__.find((e) => e.name === "show_sun_times"),
			__.find((e) => e.name === "photo_mode")
		].filter(Boolean)}
            .computeLabel=${this._computeLabel}
            .computeHelper=${this._computeHelper}
            @value-changed=${this._valueChanged}
          ></swissweather-editor-form>
        </div>

        <!-- Configuration Preview -->
        ${this._config?.entity ? C`
                <div class="preview">
                  <div class="preview-title">📋 YAML-Config</div>
                  <div class="preview-config">${this._renderConfigPreview()}</div>
                </div>
              ` : ""}
      </div>
    `;
	}
	_renderConfigPreview() {
		let e = { ...this._config };
		return e.type ||= `custom:${h_}`, Object.keys(e).forEach((t) => {
			(e[t] === void 0 || e[t] === "") && delete e[t];
		}), Object.entries(e).map(([e, t]) => typeof t == "string" ? `${e}: "${t}"` : `${e}: ${t}`).join("\n");
	}
	_valueChanged(e) {
		if (this._config ||= {
			type: `custom:${h_}`,
			entity: ""
		}, e.type === "value-changed") {
			let t = {}, { ...n } = e.detail.value || {}, r = {
				...this._config,
				...n,
				...t,
				type: `custom:${h_}`
			};
			delete r.show_forecast, Object.keys(r).forEach((e) => {
				(r[e] === "" || r[e] === void 0) && delete r[e];
			}), this._config = r, z(this, "config-changed", { config: this._config });
		}
	}
};
j([O({ attribute: !1 }), A("design:type", Object)], m1.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], m1.prototype, "lovelace", void 0), j([O({ attribute: !1 }), A("design:type", Object)], m1.prototype, "_config", void 0), m1 = j([D(g_), A("design:paramtypes", [])], m1);
// src/cards/hourly-charts/const.ts
var h1 = `${B}-temperature-card`, g1 = `${h1}-editor`, _1 = `${B}-precipitation-card`, e0 = `${_1}-editor`, t0 = `${B}-sunshine-card`, n0 = `${t0}-editor`, r0 = `${B}-wind-card`, i0 = `${r0}-editor`, a0 = [{
	name: "entity",
	required: !0,
	selector: { entity: { domain: "weather" } },
	description: "hourly_charts.config.descr.entity"
}, {
	name: "forecast_hours",
	required: !1,
	selector: { number: {
		min: 6,
		max: 48,
		step: 1,
		mode: "box"
	} },
	description: "hourly_charts.config.descr.forecast_hours"
}], o0 = [{
	name: "entity",
	required: !0,
	selector: { entity: { domain: "weather" } },
	description: "hourly_charts.config.descr.entity"
}, {
	name: "forecast_hours",
	required: !1,
	selector: { number: {
		min: 6,
		max: 48,
		step: 1,
		mode: "box"
	} },
	description: "hourly_charts.config.descr.forecast_hours"
}], s0 = [
	{
		name: "entity",
		required: !0,
		selector: { entity: { domain: "weather" } },
		description: "hourly_charts.config.descr.entity"
	},
	{
		name: "forecast_hours",
		required: !1,
		selector: { number: {
			min: 6,
			max: 48,
			step: 1,
			mode: "box"
		} },
		description: "hourly_charts.config.descr.forecast_hours"
	},
	{
		name: "sun_entity",
		required: !1,
		selector: { entity: { domain: "sun" } },
		description: "hourly_charts.config.descr.sun_entity"
	},
	{
		name: "sunshine_entity",
		required: !1,
		selector: { entity: { domain: "sensor" } },
		description: "hourly_charts.config.descr.sunshine_entity"
	}
], c0 = class extends E {
	constructor(...e) {
		super(...e), this._hourlyForecast = [], this._forecastLoading = !1, this._forecastLoaded = !1, this._forecastError = !1, this._forecastRequestId = 0, this._chartTranslate = (e, t) => I(e, t);
	}
	_retryForecast() {
		!this._forecastLoading && this.config?.entity && this._loadForecast(this.config.entity);
	}
	async _loadForecast(e) {
		if (!this.hass || !e) return;
		let t = ++this._forecastRequestId;
		this._forecastLoading = !0, this._forecastLoaded = !1, this._forecastError = !1, ng("card loading", {
			card: this.localName,
			entityId: e,
			requestId: t
		});
		try {
			let n = await rg(this.hass, e, "hourly");
			t === this._forecastRequestId && (this._hourlyForecast = n);
		} catch (n) {
			console.error(`[SwissWeather] Forecast load failed for ${e}:`, n), t === this._forecastRequestId && (this._forecastError = !0, this._hourlyForecast = []);
		} finally {
			t === this._forecastRequestId && (this._forecastLoading = !1, this._forecastLoaded = !0, ng("card settled", {
				card: this.localName,
				entityId: e,
				requestId: t,
				count: this._hourlyForecast.length,
				error: this._forecastError
			}));
		}
	}
	updated(e) {
		if (super.updated(e), this.hass) {
			let e = this.hass.selectedLanguage || this.hass.language || "en";
			e !== this._loadedLang && (this._loadedLang = e, F(e).then(() => {
				this._loadedLang === e && (this._chartTranslate = (e, t) => I(e, t), this.requestUpdate());
			}).catch((t) => {
				console.error(`[SwissWeather] Failed to load language ${e}:`, t);
			}));
		}
		(e.has("_hourlyForecast") || e.has("_forecastLoaded")) && ng("card rendered", {
			card: this.localName,
			entityId: this.config?.entity,
			count: this._hourlyForecast.length,
			loading: this._forecastLoading,
			loaded: this._forecastLoaded
		}), this.hass && this.config?.entity && this._requestedEntityId !== this.config.entity && (this._requestedEntityId = this.config.entity, this._hourlyForecast = [], this._forecastLoaded = !1, this._loadForecast(this.config.entity));
	}
	setBaseConfig(e) {
		this.config = e, this._requestedEntityId !== e.entity && (this._requestedEntityId = void 0, this._hourlyForecast = [], this._forecastLoaded = !1);
	}
	_renderForecastStatus() {
		return C`<div class="card-content">
      ${this._forecastLoading || !this._forecastLoaded ? I("hourly_charts.forecast_loading") : this._forecastError ? I("hourly_charts.forecast_request_failed") : I("hourly_charts.no_forecast_data")}
      ${this._forecastLoaded && !this._forecastLoading ? C`<button type="button" @click=${this._retryForecast}>
              ${I("hourly_charts.retry_forecast")}
            </button>` : ""}
    </div>`;
	}
	getDefaultRows() {
		return 3;
	}
	setCardGridRows() {
		let e = this.config?.grid_options?.rows ?? this.getDefaultRows();
		this.style.setProperty("--card-grid-rows", e.toString());
	}
};
// src/cards/hourly-charts/temperature-card.ts
j([O({ attribute: !1 }), A("design:type", Object)], c0.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], c0.prototype, "config", void 0), j([k(), A("design:type", Array)], c0.prototype, "_hourlyForecast", void 0), j([k(), A("design:type", Object)], c0.prototype, "_forecastLoading", void 0), j([k(), A("design:type", Object)], c0.prototype, "_forecastLoaded", void 0), j([k(), A("design:type", Object)], c0.prototype, "_forecastError", void 0), P({ loader: (e) => N(e) });
var l0 = class extends c0 {
	static get styles() {
		return o`
      :host {
        display: block;
        height: 100%;
        box-sizing: border-box;
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border-radius: 16px;
        box-shadow: var(--ha-card-box-shadow, 0 4px 20px rgba(0, 0, 0, 0.1));
        font-family: var(
          --primary-font-family,
          -apple-system,
          BlinkMacSystemFont,
          'Segoe UI',
          Roboto,
          sans-serif
        );
        color: var(--primary-text-color, #fff);
        min-height: calc(var(--card-grid-rows, 3) * 64px - 8px);
        --chart-inner-border: none;
        --chart-padding: 8px 8px 4px;
        --chart-margin-top: 0;
        --chart-margin-bottom: 0;
      }
      .card-content {
        padding: 0;
        height: 100%;
        display: flex;
      }

      forecast-temperature-chart {
        display: block;
        flex: 1;
        min-height: 0;
      }
    `;
	}
	setConfig(e) {
		if (!e.entity) throw Error("You need to define an entity");
		this.setBaseConfig(e);
	}
	static getStubConfig() {
		return {
			type: `custom:${h1}`,
			entity: ""
		};
	}
	static getConfigElement() {
		return document.createElement(g1);
	}
	static getConfigSchema() {
		return a0;
	}
	getCardSize() {
		return this.config?.grid_options?.rows ?? 3;
	}
	getGridOptions() {
		return {
			rows: this.config?.grid_options?.rows ?? 3,
			columns: this.config?.grid_options?.columns ?? 12,
			min_columns: 6,
			max_columns: 48,
			min_rows: 3,
			max_rows: 6
		};
	}
	getDefaultRows() {
		return 3;
	}
	render() {
		if (!this.hass || !this.config) return C``;
		if (this.setCardGridRows(), !gc(this.hass, this.config.entity)) return C`<div class="card-content">Entity not found: ${this.config.entity}</div>`;
		if (this._hourlyForecast.length === 0) return this._renderForecastStatus();
		let e = this.config.forecast_hours ?? 12;
		return C`
      <div class="card-content">
        <forecast-temperature-chart
          .hourlyForecast=${this._hourlyForecast}
          .forecastHours=${e}
          .show_temperature=${!0}
          ._t=${this._chartTranslate}
        ></forecast-temperature-chart>
      </div>
    `;
	}
};
// src/cards/hourly-charts/temperature-card-editor.ts
l0 = j([D(h1)], l0), P({ loader: (e) => N(e) });
var u0 = class extends E {
	setConfig(e) {
		let t = { ...e };
		t.entity === "" && delete t.entity, this._config = t, this.requestUpdate();
	}
	static get styles() {
		return o`
      .card-config {
        padding: 16px;
      }
      .header {
        margin-bottom: 16px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--card-divider-color);
      }
      .header-title {
        font-size: 20px;
        font-weight: bold;
        color: var(--primary-text-color, #dc143c);
      }
      swissweather-editor-form {
        display: block;
      }
    `;
	}
	render() {
		if (!this.hass) return C`<div>Loading...</div>`;
		F((this.hass.selectedLanguage || this.hass.language || "en").substring(0, 2));
		let e = {
			entity: typeof this._config?.entity == "string" ? this._config.entity : void 0,
			forecast_hours: this._config?.forecast_hours ?? 12
		};
		return C`
      <div class="card-config">
        <div class="header">
          <div class="header-title">🌡️ SwissWeather Temperature Card</div>
        </div>
        <swissweather-editor-form
          .hass=${this.hass}
          .data=${e}
          .schema=${a0}
          .computeLabel=${(e) => ({
			entity: I("hourly_charts.config.entity"),
			forecast_hours: I("hourly_charts.config.forecast_hours") ?? "Forecast hours"
		})[e.name] ?? e.name}
          @value-changed=${this._valueChanged}
        ></swissweather-editor-form>
      </div>
    `;
	}
	_valueChanged(e) {
		this._config ||= {
			type: `custom:${h1}`,
			entity: ""
		};
		let t = {
			...this._config,
			...e.detail.value
		};
		z(this, "config-changed", { config: t });
	}
};
// src/cards/hourly-charts/precipitation-card.ts
j([O({ attribute: !1 }), A("design:type", Object)], u0.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], u0.prototype, "_config", void 0), u0 = j([D(g1)], u0), P({ loader: (e) => N(e) });
var d0 = class extends c0 {
	static get styles() {
		return o`
      :host {
        display: block;
        height: 100%;
        box-sizing: border-box;
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border-radius: 16px;
        box-shadow: var(--ha-card-box-shadow, 0 4px 20px rgba(0, 0, 0, 0.1));
        font-family: var(
          --primary-font-family,
          -apple-system,
          BlinkMacSystemFont,
          'Segoe UI',
          Roboto,
          sans-serif
        );
        color: var(--primary-text-color, #fff);
        min-height: calc(var(--card-grid-rows, 3) * 64px - 8px);
        --chart-inner-border: none;
        --chart-padding: 8px 8px 4px;
        --chart-margin-top: 0;
        --chart-margin-bottom: 0;
      }
      .card-content {
        padding: 0;
        height: 100%;
        display: flex;
      }

      precipitation-chart {
        display: block;
        flex: 1;
        min-height: 0;
      }
    `;
	}
	setConfig(e) {
		if (!e.entity) throw Error("You need to define an entity");
		this.setBaseConfig(e);
	}
	static getStubConfig() {
		return {
			type: `custom:${_1}`,
			entity: ""
		};
	}
	static getConfigElement() {
		return document.createElement(e0);
	}
	static getConfigSchema() {
		return a0;
	}
	getCardSize() {
		return this.config?.grid_options?.rows ?? 3;
	}
	getGridOptions() {
		return {
			rows: this.config?.grid_options?.rows ?? 3,
			columns: this.config?.grid_options?.columns ?? 12,
			min_columns: 6,
			max_columns: 48,
			min_rows: 3,
			max_rows: 6
		};
	}
	getDefaultRows() {
		return 3;
	}
	render() {
		if (!this.hass || !this.config) return C``;
		if (this.setCardGridRows(), !gc(this.hass, this.config.entity)) return C`<div class="card-content">Entity not found: ${this.config.entity}</div>`;
		if (this._hourlyForecast.length === 0) return this._renderForecastStatus();
		let e = this.config.forecast_hours ?? 12;
		return C`
      <div class="card-content">
        <precipitation-chart
          .hourlyForecast=${this._hourlyForecast}
          .forecastHours=${e}
          .show_precipitation=${!0}
          ._t=${this._chartTranslate}
        ></precipitation-chart>
      </div>
    `;
	}
};
// src/cards/hourly-charts/precipitation-card-editor.ts
d0 = j([D(_1)], d0), P({ loader: (e) => N(e) });
var f0 = class extends E {
	setConfig(e) {
		let t = { ...e };
		t.entity === "" && delete t.entity, this._config = t, this.requestUpdate();
	}
	static get styles() {
		return o`
      .card-config {
        padding: 16px;
      }
      .header {
        margin-bottom: 16px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--card-divider-color);
      }
      .header-title {
        font-size: 20px;
        font-weight: bold;
        color: var(--primary-text-color, #dc143c);
      }
      swissweather-editor-form {
        display: block;
      }
    `;
	}
	render() {
		if (!this.hass) return C`<div>Loading...</div>`;
		F((this.hass.selectedLanguage || this.hass.language || "en").substring(0, 2));
		let e = {
			entity: typeof this._config?.entity == "string" ? this._config.entity : void 0,
			forecast_hours: this._config?.forecast_hours ?? 12
		};
		return C`
      <div class="card-config">
        <div class="header">
          <div class="header-title">🌧️ SwissWeather Precipitation Card</div>
        </div>
        <swissweather-editor-form
          .hass=${this.hass}
          .data=${e}
          .schema=${a0}
          .computeLabel=${(e) => ({
			entity: I("hourly_charts.config.entity"),
			forecast_hours: I("hourly_charts.config.forecast_hours") ?? "Forecast hours"
		})[e.name] ?? e.name}
          @value-changed=${this._valueChanged}
        ></swissweather-editor-form>
      </div>
    `;
	}
	_valueChanged(e) {
		this._config ||= {
			type: `custom:${_1}`,
			entity: ""
		};
		let t = {
			...this._config,
			...e.detail.value
		};
		z(this, "config-changed", { config: t });
	}
};
// src/cards/hourly-charts/sunshine-card.ts
j([O({ attribute: !1 }), A("design:type", Object)], f0.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], f0.prototype, "_config", void 0), f0 = j([D(e0)], f0), P({ loader: (e) => N(e) });
var p0 = class extends c0 {
	static get styles() {
		return o`
      :host {
        display: block;
        height: 100%;
        box-sizing: border-box;
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border-radius: 16px;
        box-shadow: var(--ha-card-box-shadow, 0 4px 20px rgba(0, 0, 0, 0.1));
        font-family: var(
          --primary-font-family,
          -apple-system,
          BlinkMacSystemFont,
          'Segoe UI',
          Roboto,
          sans-serif
        );
        color: var(--primary-text-color, #fff);
        min-height: calc(var(--card-grid-rows, 3) * 64px - 8px);
        --chart-inner-border: none;
        --chart-padding: 8px 8px 4px;
        --chart-margin-top: 0;
        --chart-margin-bottom: 0;
      }
      .card-content {
        padding: 0;
        height: 100%;
        display: flex;
      }

      sunshine-chart {
        display: block;
        flex: 1;
        min-height: 0;
      }
    `;
	}
	setConfig(e) {
		if (!e.entity) throw Error("You need to define an entity");
		this.setBaseConfig(e);
	}
	static getStubConfig() {
		return {
			type: `custom:${t0}`,
			entity: ""
		};
	}
	static getConfigElement() {
		return document.createElement(n0);
	}
	static getConfigSchema() {
		return s0;
	}
	getCardSize() {
		return this.config?.grid_options?.rows ?? 3;
	}
	getGridOptions() {
		return {
			rows: this.config?.grid_options?.rows ?? 3,
			columns: this.config?.grid_options?.columns ?? 12,
			min_columns: 6,
			max_columns: 48,
			min_rows: 3,
			max_rows: 6
		};
	}
	render() {
		if (!this.hass || !this.config) return C``;
		this.setCardGridRows();
		let e = gc(this.hass, this.config.entity);
		if (!e) return C`<div class="card-content">Entity not found: ${this.config.entity}</div>`;
		if (this._hourlyForecast.length === 0) return this._renderForecastStatus();
		let t = this.config.forecast_hours ?? 12, n = this.config.sun_entity ? gc(this.hass, this.config.sun_entity) : null;
		return C`
      <div class="card-content">
        <sunshine-chart
          .hourlyForecast=${this._hourlyForecast}
          .forecastHours=${t}
          .show_sunshine=${!0}
          .weatherEntity=${e}
          .sun_entity=${n}
          ._t=${this._chartTranslate}
        ></sunshine-chart>
      </div>
    `;
	}
};
// src/cards/hourly-charts/sunshine-card-editor.ts
p0 = j([D(t0)], p0), P({ loader: (e) => N(e) });
var m0 = class extends E {
	setConfig(e) {
		let t = { ...e };
		t.entity === "" && delete t.entity, t.sun_entity === "" && delete t.sun_entity, t.sunshine_entity === "" && delete t.sunshine_entity, this._config = t, this.requestUpdate();
	}
	static get styles() {
		return o`
      .card-config {
        padding: 16px;
      }
      .header {
        margin-bottom: 16px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--card-divider-color);
      }
      .header-title {
        font-size: 20px;
        font-weight: bold;
        color: var(--primary-text-color, #dc143c);
      }
      swissweather-editor-form {
        display: block;
      }
    `;
	}
	render() {
		if (!this.hass) return C`<div>Loading...</div>`;
		F((this.hass.selectedLanguage || this.hass.language || "en").substring(0, 2));
		let e = {
			entity: typeof this._config?.entity == "string" ? this._config.entity : void 0,
			forecast_hours: this._config?.forecast_hours ?? 12,
			sun_entity: typeof this._config?.sun_entity == "string" ? this._config.sun_entity : void 0,
			sunshine_entity: typeof this._config?.sunshine_entity == "string" ? this._config.sunshine_entity : void 0
		};
		return C`
      <div class="card-config">
        <div class="header">
          <div class="header-title">☀️ SwissWeather Sunshine Card</div>
        </div>
        <swissweather-editor-form
          .hass=${this.hass}
          .data=${e}
          .schema=${s0}
          .computeLabel=${(e) => ({
			entity: I("hourly_charts.config.entity"),
			forecast_hours: I("hourly_charts.config.forecast_hours") ?? "Forecast hours",
			sun_entity: I("hourly_charts.config.sun_entity") ?? "Sun entity (sunrise/sunset markers)",
			sunshine_entity: I("hourly_charts.config.sunshine_entity") ?? "Sunshine duration sensor (optional)"
		})[e.name] ?? e.name}
          @value-changed=${this._valueChanged}
        ></swissweather-editor-form>
      </div>
    `;
	}
	_valueChanged(e) {
		this._config ||= {
			type: `custom:${t0}`,
			entity: ""
		};
		let t = {
			...this._config,
			...e.detail.value
		};
		z(this, "config-changed", { config: t });
	}
};
// src/cards/hourly-charts/wind-card.ts
j([O({ attribute: !1 }), A("design:type", Object)], m0.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], m0.prototype, "_config", void 0), m0 = j([D(n0)], m0), P({ loader: (e) => N(e) });
var h0 = class extends c0 {
	static get styles() {
		return o`
      :host {
        display: block;
        height: 100%;
        box-sizing: border-box;
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border-radius: 16px;
        box-shadow: var(--ha-card-box-shadow, 0 4px 20px rgba(0, 0, 0, 0.1));
        font-family: var(
          --primary-font-family,
          -apple-system,
          BlinkMacSystemFont,
          'Segoe UI',
          Roboto,
          sans-serif
        );
        color: var(--primary-text-color, #fff);
        min-height: calc(var(--card-grid-rows, 3) * 64px - 8px);
        --chart-inner-border: none;
        --chart-padding: 8px 8px 4px;
        --chart-margin-top: 0;
        --chart-margin-bottom: 0;
      }
      .card-content {
        padding: 0;
        height: 100%;
        display: flex;
      }

      wind-chart {
        display: block;
        flex: 1;
        min-height: 0;
      }
    `;
	}
	setConfig(e) {
		if (!e.entity) throw Error("You need to define an entity");
		this.setBaseConfig(e);
	}
	static getStubConfig() {
		return {
			type: `custom:${r0}`,
			entity: ""
		};
	}
	static getConfigElement() {
		return document.createElement(i0);
	}
	static getConfigSchema() {
		return o0;
	}
	getCardSize() {
		return this.config?.grid_options?.rows ?? 3;
	}
	getGridOptions() {
		return {
			rows: this.config?.grid_options?.rows ?? 3,
			columns: this.config?.grid_options?.columns ?? 12,
			min_columns: 6,
			max_columns: 48,
			min_rows: 3,
			max_rows: 6
		};
	}
	getDefaultRows() {
		return 3;
	}
	render() {
		if (this.setCardGridRows(), !this.hass || !this.config) return C``;
		let e = this.config.forecast_hours ?? 12;
		return this._hourlyForecast.length === 0 ? this._renderForecastStatus() : C`
      <div class="card-content">
        <wind-chart
          .hourlyForecast=${this._hourlyForecast}
          .forecastHours=${e}
          .show_wind=${!0}
          ._t=${this._chartTranslate}
        ></wind-chart>
      </div>
    `;
	}
};
// src/cards/hourly-charts/wind-card-editor.ts
h0 = j([D(r0)], h0), P({ loader: (e) => N(e) });
var g0 = class extends E {
	setConfig(e) {
		let t = { ...e };
		t.entity === "" && delete t.entity, this._config = t, this.requestUpdate();
	}
	static get styles() {
		return o`
      .card-config {
        padding: 16px;
      }
      .header {
        margin-bottom: 16px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--card-divider-color);
      }
      .header-title {
        font-size: 20px;
        font-weight: bold;
        color: var(--primary-text-color, #dc143c);
      }
      swissweather-editor-form {
        display: block;
      }
    `;
	}
	render() {
		if (!this.hass) return C`<div>Loading...</div>`;
		F((this.hass.selectedLanguage || this.hass.language || "en").substring(0, 2));
		let e = {
			entity: typeof this._config?.entity == "string" ? this._config.entity : void 0,
			forecast_hours: this._config?.forecast_hours ?? 12
		};
		return C`
      <div class="card-config">
        <div class="header">
          <div class="header-title">💨 SwissWeather Wind Card</div>
        </div>
        <swissweather-editor-form
          .hass=${this.hass}
          .data=${e}
          .schema=${o0}
          .computeLabel=${(e) => ({
			entity: I("hourly_charts.config.entity"),
			forecast_hours: I("hourly_charts.config.forecast_hours") ?? "Forecast hours"
		})[e.name] ?? e.name}
          @value-changed=${this._valueChanged}
        ></swissweather-editor-form>
      </div>
    `;
	}
	_valueChanged(e) {
		this._config ||= {
			type: `custom:${r0}`,
			entity: ""
		};
		let t = {
			...this._config,
			...e.detail.value
		};
		z(this, "config-changed", { config: t });
	}
};
j([O({ attribute: !1 }), A("design:type", Object)], g0.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], g0.prototype, "_config", void 0), g0 = j([D(i0)], g0);
// src/cards/warnings/const.ts
var _0 = `${B}-warning-card`, ev = `${_0}-editor`, tv = [
	{
		name: "primary_warning_entity",
		required: !1,
		selector: { entity: { domain: "sensor" } },
		description: "warning.config.descr.primary_warning_entity"
	},
	{
		name: "secondary_warning_entity",
		required: !1,
		selector: { entity: { domain: "sensor" } },
		description: "warning.config.descr.secondary_warning_entity"
	},
	{
		name: "tertiary_warning_entity",
		required: !1,
		selector: { entity: { domain: "sensor" } },
		description: "warning.config.descr.tertiary_warning_entity"
	},
	{
		name: "warning_entity",
		required: !1,
		selector: { entity: { domain: "sensor" } },
		description: "warning.config.descr.warning_entity"
	}
];
// src/cards/warnings/warning-card.ts
P({ loader: (e) => N(e) });
var nv = class extends E {
	constructor(...e) {
		super(...e), this._openWarnings = {}, this._toggle = (e) => {
			this._openWarnings = {
				...this._openWarnings,
				[e]: !this._openWarnings[e]
			}, this.requestUpdate();
		};
	}
	static get styles() {
		return o`
      :host {
        display: block;
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border-radius: 16px;
        padding: 16px;
        box-shadow: var(--ha-card-box-shadow, 0 4px 20px rgba(0, 0, 0, 0.1));
        font-family: var(
          --primary-font-family,
          -apple-system,
          BlinkMacSystemFont,
          'Segoe UI',
          Roboto,
          sans-serif
        );
        color: var(--primary-text-color, #fff);
      }

      .warning-section {
        border: 1px solid var(--warning-border-color, #ffeaa7);
        border-radius: 12px;
        padding: 15px;
        margin-bottom: 8px;
      }

      ${es}

      .no-warnings {
        opacity: 0.6;
        font-size: 14px;
        text-align: center;
        padding: 8px 0;
      }
    `;
	}
	setConfig(e) {
		this.config = e;
	}
	getCardSize() {
		return 2;
	}
	static getStubConfig() {
		return {
			type: `custom:${_0}`,
			primary_warning_entity: "",
			secondary_warning_entity: "",
			tertiary_warning_entity: ""
		};
	}
	static getConfigElement() {
		return document.createElement(ev);
	}
	static getConfigSchema() {
		return tv;
	}
	_getEntityState(e) {
		return this.hass?.states[e];
	}
	render() {
		if (!this.hass || !this.config) return C``;
		let e = (this.hass.selectedLanguage || this.hass.language || "en").substring(0, 2);
		e !== this._loadedLang && (this._loadedLang = e, F(e).then(() => this.requestUpdate()));
		let t = this.config.primary_warning_entity ? this._getEntityState(this.config.primary_warning_entity) : null, n = this.config.secondary_warning_entity ? this._getEntityState(this.config.secondary_warning_entity) : null, r = this.config.tertiary_warning_entity ? this._getEntityState(this.config.tertiary_warning_entity) : null, i = this.config.warning_entity ? this._getEntityState(this.config.warning_entity) : null;
		return t && t.attributes?.has_warning !== void 0 && !t.attributes.has_warning ? C`<div class="no-warnings">${I("warning.warnings_none")}</div>` : eg(i, t, n, r, this._openWarnings, this._toggle, this.hass) || C`<div class="no-warnings">${I("warning.warnings_none")}</div>`;
	}
};
// src/cards/warnings/warning-card-editor.ts
j([O({ attribute: !1 }), A("design:type", Object)], nv.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], nv.prototype, "config", void 0), j([k(), A("design:type", typeof Record > "u" ? Object : Record)], nv.prototype, "_openWarnings", void 0), nv = j([D(_0)], nv), P({ loader: (e) => N(e) });
var rv = class extends E {
	setConfig(e) {
		this._config = { ...e }, this.requestUpdate();
	}
	static get styles() {
		return o`
      .card-config {
        padding: 16px;
      }
      .header {
        margin-bottom: 16px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--card-divider-color);
      }
      .header-title {
        font-size: 20px;
        font-weight: bold;
        color: var(--primary-text-color, #dc143c);
      }
      .section-label {
        font-size: 12px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: var(--secondary-text-color);
        margin: 16px 0 4px;
      }
      swissweather-editor-form {
        display: block;
      }
    `;
	}
	render() {
		if (!this.hass) return C`<div>Loading...</div>`;
		F((this.hass.selectedLanguage || this.hass.language || "en").substring(0, 2));
		let e = {
			primary_warning_entity: this._config?.primary_warning_entity,
			secondary_warning_entity: this._config?.secondary_warning_entity,
			tertiary_warning_entity: this._config?.tertiary_warning_entity,
			warning_entity: this._config?.warning_entity
		};
		return C`
      <div class="card-config">
        <div class="header">
          <div class="header-title">⚠️ SwissWeather Warning Card</div>
        </div>
        <swissweather-editor-form
          .hass=${this.hass}
          .data=${e}
          .schema=${tv}
          .computeLabel=${(e) => ({
			primary_warning_entity: I("warning.config.primary_warning_entity"),
			secondary_warning_entity: I("warning.config.secondary_warning_entity"),
			tertiary_warning_entity: I("warning.config.tertiary_warning_entity"),
			warning_entity: I("warning.config.warning_entity")
		})[e.name] ?? e.name}
          .computeHelper=${(e) => ({
			primary_warning_entity: I("warning.config.descr.primary_warning_entity"),
			secondary_warning_entity: I("warning.config.descr.secondary_warning_entity"),
			tertiary_warning_entity: I("warning.config.descr.tertiary_warning_entity"),
			warning_entity: I("warning.config.descr.warning_entity")
		})[e.name] ?? ""}
          @value-changed=${this._valueChanged}
        ></swissweather-editor-form>
      </div>
    `;
	}
	_valueChanged(e) {
		this._config ||= {
			type: `custom:${_0}`,
			entity: ""
		};
		let t = {
			...this._config,
			...e.detail.value
		};
		z(this, "config-changed", { config: t });
	}
};
j([O({ attribute: !1 }), A("design:type", Object)], rv.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], rv.prototype, "_config", void 0), rv = j([D(ev)], rv);
// src/cards/pollen/const.ts
var iv = `${B}-pollen-card`, av = `${iv}-editor`, ov = [
	"birch",
	"grasses",
	"alder",
	"hazel",
	"beech",
	"ash",
	"oak"
], sv = [
	"NONE",
	"LOW",
	"MEDIUM",
	"STRONG",
	"VERY_STRONG"
];
// src/cards/pollen/pollen-card.ts
P({ loader: (e) => N(e) });
var cv = {
	NONE: "var(--pollen-none-color, #9e9e9e)",
	LOW: "var(--pollen-low-color, #4caf50)",
	MEDIUM: "var(--pollen-medium-color, #ff9800)",
	STRONG: "var(--pollen-strong-color, #f44336)",
	VERY_STRONG: "var(--pollen-very-strong-color, #9c27b0)"
};
function lv(e) {
	let t = e.toUpperCase().replace(/ /g, "_");
	return sv.includes(t) ? t : "NONE";
}
function uv(e) {
	return e.length === 0 ? "NONE" : e.reduce((e, t) => sv.indexOf(t) > sv.indexOf(e) ? t : e);
}
var dv = class extends E {
	constructor(...e) {
		super(...e), this._expanded = !1, this._toggle = () => {
			this._expanded = !this._expanded, this.requestUpdate();
		};
	}
	static get styles() {
		return o`
      :host {
        display: block;
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border-radius: 16px;
        padding: 16px;
        box-shadow: var(--ha-card-box-shadow, 0 4px 20px rgba(0, 0, 0, 0.1));
        font-family: var(
          --primary-font-family,
          -apple-system,
          BlinkMacSystemFont,
          'Segoe UI',
          Roboto,
          sans-serif
        );
        color: var(--primary-text-color);
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
        user-select: none;
        background: none;
        border: none;
        padding: 0;
        width: 100%;
        text-align: left;
        color: inherit;
        font: inherit;
      }

      .header-left {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .title {
        font-size: 16px;
        font-weight: 600;
      }

      .overall-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 10px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 600;
        color: #fff;
      }

      .chevron {
        font-size: 18px;
        transition: transform 0.2s ease;
        color: var(--secondary-text-color);
      }

      .chevron.open {
        transform: rotate(180deg);
      }

      .no-data {
        opacity: 0.6;
        font-size: 14px;
        text-align: center;
        padding: 8px 0;
      }

      .pollen-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
        gap: 8px;
        margin-top: 12px;
      }

      .pollen-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
        border-radius: 10px;
        padding: 8px 6px 6px;
        gap: 4px;
      }

      .pollen-name {
        font-size: 12px;
        font-weight: 500;
        text-align: center;
        opacity: 0.85;
      }

      .pollen-level-dot {
        width: 18px;
        height: 18px;
        border-radius: 50%;
      }

      .pollen-level-label {
        font-size: 11px;
        font-weight: 600;
        text-align: center;
      }

      .pollen-raw {
        font-size: 10px;
        opacity: 0.6;
        text-align: center;
      }
    `;
	}
	setConfig(e) {
		this.config = e;
	}
	getCardSize() {
		return 2;
	}
	static getStubConfig() {
		return { type: `custom:${iv}` };
	}
	static getConfigElement() {
		return document.createElement(av);
	}
	static getConfigSchema() {
		return [];
	}
	_getEntityState(e) {
		if (e) return this.hass?.states[e];
	}
	render() {
		if (!this.hass || !this.config) return C``;
		let e = (this.hass.selectedLanguage || this.hass.language || "en").substring(0, 2);
		e !== this._loadedLang && (this._loadedLang = e, F(e).then(() => this.requestUpdate()));
		let t = [], n = ov.some((e) => !!this.config[`${e}_entity`]);
		for (let e of ov) {
			if (this.config[`${e}_enabled`] === !1) continue;
			let n = this.config[`${e}_entity`], r = this._getEntityState(n);
			if (!r) continue;
			let i = lv(r.state), a = this._getEntityState(this.config[`${e}_raw_entity`]);
			t.push({
				type: e,
				level: i,
				raw: a ? a.state : void 0,
				unit: a?.attributes?.unit_of_measurement
			});
		}
		if (t.length === 0) return C`<div class="no-data">${I(n ? "pollen.no_data" : "pollen.not_configured")}</div>`;
		let r = uv(t.map((e) => e.level)), i = cv[r];
		return C`
      <button class="header" @click=${this._toggle} aria-expanded=${this._expanded}>
        <div class="header-left">
          <span class="title">🌿 ${I("pollen.title")}</span>
          <span class="overall-badge" style="background: ${i};">
            ${I(`pollen.levels.${r.toLowerCase()}`)}
          </span>
        </div>
        <span class="chevron ${this._expanded ? "open" : ""}">⌄</span>
      </button>

      ${this._expanded ? C`
              <div class="pollen-grid">
                ${t.map(({ type: e, level: t, raw: n, unit: r }) => C`
                    <div class="pollen-item">
                      <div class="pollen-name">${I(`pollen.types.${e}`)}</div>
                      <div
                        class="pollen-level-dot"
                        style="background: ${cv[t]};"
                      ></div>
                      <div class="pollen-level-label" style="color: ${cv[t]};">
                        ${I(`pollen.levels.${t.toLowerCase()}`)}
                      </div>
                      ${n === void 0 ? "" : C`<div class="pollen-raw">${n}${r ? "\xA0" + r : ""}</div>`}
                    </div>
                  `)}
              </div>
            ` : ""}
    `;
	}
};
// src/cards/pollen/pollen-card-editor.ts
j([O({ attribute: !1 }), A("design:type", Object)], dv.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], dv.prototype, "config", void 0), j([k(), A("design:type", Object)], dv.prototype, "_expanded", void 0), dv = j([D(iv)], dv), P({ loader: (e) => N(e) });
var fv = class extends E {
	setConfig(e) {
		this._config = { ...e }, this.requestUpdate();
	}
	static get styles() {
		return o`
      .card-config {
        padding: 16px;
      }
      .header {
        margin-bottom: 16px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--card-divider-color);
      }
      .header-title {
        font-size: 20px;
        font-weight: bold;
        color: var(--primary-text-color);
      }
      .pollen-type-block {
        margin-bottom: 12px;
        border: 1px solid var(--card-divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 10px;
        overflow: hidden;
      }
      .pollen-type-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px;
        background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
        user-select: none;
      }
      .pollen-type-toggle {
        background: none;
        border: none;
        padding: 0;
        flex: 1;
        text-align: left;
        cursor: pointer;
        color: inherit;
        font: inherit;
      }
      .pollen-type-name {
        font-size: 14px;
        font-weight: 600;
      }
      .pollen-type-fields {
        padding: 8px 14px 4px;
      }
      .field-label {
        font-size: 11px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.4px;
        color: var(--secondary-text-color);
        margin: 8px 0 2px;
      }
      swissweather-editor-form {
        display: block;
      }
    `;
	}
	render() {
		return this.hass ? (F((this.hass.selectedLanguage || this.hass.language || "en").substring(0, 2)), C`
      <div class="card-config">
        <div class="header">
          <div class="header-title">🌿 SwissWeather Pollen Card</div>
        </div>
        ${ov.map((e) => this._renderTypeBlock(e))}
      </div>
    `) : C`<div>Loading...</div>`;
	}
	_renderTypeBlock(e) {
		let t = this._config?.[`${e}_enabled`] !== !1, n = `${e}_entity`, r = `${e}_raw_entity`, i = this._config?.[n] ?? void 0, a = this._config?.[r] ?? void 0;
		return C`
      <div class="pollen-type-block">
        <div class="pollen-type-header">
          <button class="pollen-type-toggle" @click=${() => this._toggleType(e, !t)}>
            <span class="pollen-type-name">${I(`pollen.types.${e}`)}</span>
          </button>
          <input
            type="checkbox"
            aria-label=${I(`pollen.types.${e}`)}
            .checked=${t}
            @change=${(t) => this._toggleType(e, t.target.checked)}
          />
        </div>
        ${t ? C`
                <div class="pollen-type-fields">
                  <div class="field-label">${I("pollen.config.level_sensor")}</div>
                  <swissweather-editor-form
                    .hass=${this.hass}
                    .data=${{ [n]: i }}
                    .schema=${[{
			name: n,
			required: !1,
			selector: { entity: { domain: "sensor" } }
		}]}
                    .computeLabel=${() => I("pollen.config.level_sensor")}
                    .computeHelper=${() => I("pollen.config.level_sensor_hint")}
                    @value-changed=${this._valueChanged}
                  ></swissweather-editor-form>
                  <div class="field-label">${I("pollen.config.raw_sensor")}</div>
                  <swissweather-editor-form
                    .hass=${this.hass}
                    .data=${{ [r]: a }}
                    .schema=${[{
			name: r,
			required: !1,
			selector: { entity: { domain: "sensor" } }
		}]}
                    .computeLabel=${() => I("pollen.config.raw_sensor")}
                    .computeHelper=${() => I("pollen.config.raw_sensor_hint")}
                    @value-changed=${this._valueChanged}
                  ></swissweather-editor-form>
                </div>
              ` : ""}
      </div>
    `;
	}
	_toggleType(e, t) {
		let n = {
			...this._config,
			[`${e}_enabled`]: t
		};
		this._config = n, z(this, "config-changed", { config: n }), this.requestUpdate();
	}
	_valueChanged(e) {
		this._config ||= { type: `custom:${iv}` };
		let t = {
			...this._config,
			...e.detail.value
		};
		this._config = t, z(this, "config-changed", { config: t });
	}
};
j([O({ attribute: !1 }), A("design:type", Object)], fv.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], fv.prototype, "_config", void 0), fv = j([D(av)], fv);
// node_modules/@kipk/load-ha-components/dist/load-ha-components.js
var pv = 1e4, mv = class extends Error {
	result;
	cause;
	constructor(e, t) {
		super(e.missing.length > 0 ? `Unable to load Home Assistant components: ${e.missing.join(", ")}` : "Unable to load Home Assistant components"), this.name = "HaComponentsLoadError", this.result = ny(e), this.cause = t;
	}
}, hv = [
	"ha-form",
	"ha-icon",
	"ha-icon-button",
	"ha-selector",
	"ha-input",
	"ha-entity-picker",
	"ha-select",
	"ha-dialog",
	"ha-sortable",
	"ha-svg-icon",
	"ha-alert",
	"ha-button"
], gv = {
	"ha-target-picker": ["history"],
	"ha-date-range-picker": ["history"],
	"ha-time-input": ["history"],
	"ha-textarea": ["history"],
	"ha-country-picker": ["config-general"],
	"ha-currency-picker": ["config-general"],
	"ha-language-picker": ["config-general"],
	"ha-timezone-picker": ["config-general"],
	"ha-map": ["config-general"],
	"ha-entity-marker": ["config-general"],
	"ha-select-box": ["config-general"],
	"ha-label-picker": ["config-labels"],
	"ha-media-player-picker": ["media-browser"],
	"ha-tts-voice-picker": ["media-browser"],
	"ha-media-player-browse": ["media-browser"],
	"ha-media-browser-thumbnail": ["media-browser"],
	"ha-media-manage-button": ["media-browser"],
	"ha-browse-media-manual": ["media-browser"],
	"ha-browse-media-tts": ["media-browser"]
}, _v = [
	"config-automation",
	"history",
	"config-general",
	"config-labels",
	"media-browser"
], ey = /* @__PURE__ */ new Map(), ty;
function ny(e) {
	return {
		requested: [...e.requested],
		alreadyDefined: [...e.alreadyDefined],
		loaded: [...e.loaded],
		missing: [...e.missing],
		attemptedStrategies: [...e.attemptedStrategies]
	};
}
function ry(e) {
	let t = e ?? hv, n = /* @__PURE__ */ new Set();
	for (let e of t) {
		let t = e.trim();
		t && n.add(t);
	}
	return [...n];
}
function iy(e, t) {
	let n = Error(e);
	return t !== void 0 && (n.cause = t), n;
}
function ay(e, t, n) {
	let r, i = Promise.resolve(e).catch((e) => {
		throw iy(`Failed while ${n}`, e);
	}), a = new Promise((e, i) => {
		r = setTimeout(() => {
			i(iy(`Timed out while ${n}`));
		}, t);
	});
	return Promise.race([i, a]).finally(() => {
		r !== void 0 && clearTimeout(r);
	});
}
function oy() {
	return typeof window < "u" && typeof document < "u" && sy();
}
function sy() {
	return typeof customElements < "u" && customElements !== null && typeof customElements.get == "function" && typeof customElements.whenDefined == "function";
}
function cy(e) {
	return customElements.get(e) !== void 0;
}
function ly(e) {
	return gv[e] ?? ["config-automation"];
}
function uy(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let e of ly(n)) t.add(e);
	return [...t];
}
function dy(e, t, n) {
	let r = e?.routes?.[t]?.load;
	if (typeof r != "function") throw iy(`No load() route for ${t} in ${n}`);
	return r;
}
async function fy(e, t, n) {
	if (!oy()) throw iy("A DOM environment is required to load Home Assistant components");
	await ay(customElements.whenDefined("partial-panel-resolver"), n, "waiting for partial-panel-resolver");
	let r = document.createElement("partial-panel-resolver");
	if (!r) throw iy("Failed to create partial-panel-resolver");
	let i = { [t]: {
		url_path: t,
		component_name: e
	} }, a;
	if (typeof r._getRoutes == "function") a = r._getRoutes(i);
	else if (typeof r._updateRoutes == "function") {
		r.hass = { panels: i };
		let e = r._updateRoutes();
		typeof e == "object" && e && "then" in e && typeof e.then == "function" && Promise.resolve(e).catch(() => void 0), a = r.routerOptions;
	} else throw iy("partial-panel-resolver exposes neither _getRoutes() nor _updateRoutes()");
	await ay(dy(a, t, "partial-panel-resolver").call(a?.routes?.[t]), n, `loading ${e} panel`);
}
function py(e) {
	if (ty) return ty;
	let t;
	return ty = t = (async () => {
		await fy("config", "tmp", e), await ay(customElements.whenDefined("ha-panel-config"), e, "waiting for ha-panel-config");
		let t = document.createElement("ha-panel-config");
		if (!t) throw iy("Failed to create ha-panel-config");
		if (!t.routerOptions?.routes) throw iy("ha-panel-config exposes no routes");
		return t.routerOptions;
	})().catch((e) => {
		throw ty === t && (ty = void 0), e;
	}), t;
}
async function my(e, t) {
	let n = await py(t);
	await ay(dy(n, e, "ha-panel-config").call(n.routes?.[e]), t, `loading ${e} route`);
}
var hy = {
	"config-automation": (e) => my("automation", e),
	history: function(e) {
		return fy("history", "history", e);
	},
	"config-general": (e) => my("general", e),
	"config-labels": (e) => my("labels", e),
	"media-browser": function(e) {
		return fy("media-browser", "media-browser", e);
	}
};
function gy(e, t) {
	let n = ey.get(e);
	if (n) return n;
	let r;
	return r = hy[e](t).catch((t) => {
		throw ey.get(e) === r && ey.delete(e), t;
	}), ey.set(e, r), r;
}
function _y(e, t, n) {
	let r = e.filter((e) => !cy(e)), i = new Set(t);
	return {
		requested: [...e],
		alreadyDefined: [...t],
		loaded: e.filter((e) => !i.has(e) && !r.includes(e)),
		missing: r,
		attemptedStrategies: [...n]
	};
}
async function e2(e, t) {
	var n;
	let r = ry(e), i = [], a = sy() ? r.filter(cy) : [];
	if (a.length === r.length) return _y(r, a, i);
	if (!oy()) {
		let e = new Set(a);
		throw new mv({
			requested: [...r],
			alreadyDefined: [...a],
			loaded: [],
			missing: r.filter((t) => !e.has(t)),
			attemptedStrategies: i
		}, iy("A DOM environment is required to load Home Assistant components"));
	}
	let o = typeof (n = t?.timeoutMs) == "number" && Number.isFinite(n) && n > 0 ? n : pv, s = t?.discovery === "card" ? "card" : "targeted", c = /* @__PURE__ */ new Map(), l;
	try {
		for (let e of uy(r.filter((e) => !a.includes(e)))) {
			if (!r.filter((e) => !cy(e)).some((t) => ly(t).includes(e))) continue;
			i.push(e);
			let t = gy(e, o);
			c.set(e, t), await t;
		}
		if (s === "card") for (let e of _v) {
			if (c.has(e)) continue;
			if (r.every(cy)) break;
			i.push(e);
			let t = gy(e, o);
			c.set(e, t), await t;
		}
	} catch (e) {
		l = e;
	}
	let u = _y(r, a, i);
	if (l !== void 0 || u.missing.length > 0) throw function(e, t, n) {
		for (let [r, i] of t) (n === "card" || e.some((e) => ly(e).includes(r))) && ey.get(r) === i && ey.delete(r);
	}(u.missing, c, s), new mv(u, l);
	return u;
}
// src/components/entity-options.ts
function t2(e) {
	return Object.entries({
		uv: ["uv", "ultraviolet"],
		wind: [
			"wind",
			"gust",
			"breeze"
		],
		sunshine: [
			"sunshine",
			"sunlight",
			"sonnenschein"
		],
		warning: [
			"warning",
			"warnung",
			"alert"
		],
		birch: ["birch", "birke"],
		grasses: [
			"grass",
			"grasses",
			"graeser",
			"gräser"
		],
		alder: ["alder", "erle"],
		hazel: ["hazel", "hasel"],
		beech: ["beech", "buche"],
		ash: ["ash", "esche"],
		oak: ["oak", "eiche"]
	}).find(([t]) => e.split("_").includes(t))?.[1] || [];
}
function n2(e, t) {
	if (!t.length) return e;
	let n = [], r = [];
	for (let i of e) (r2(i, t) ? n : r).push(i);
	return [...n, ...r];
}
function r2(e, t) {
	let n = `${e.value} ${e.label}`.toLowerCase();
	return t.some((e) => n.includes(e.toLowerCase()));
}
var i2, a2 = [], o2 = /* @__PURE__ */ new Map();
function s2(e, t) {
	if (e !== i2) {
		i2 = e;
		let t = Object.keys(e);
		(t.length !== a2.length || a2.some((t) => !e[t.value] || t.label !== `${e[t.value].attributes.friendly_name || t.value} (${t.value})`)) && (a2 = t.sort().map((t) => ({
			value: t,
			label: `${e[t].attributes.friendly_name || t} (${t})`
		})), o2.clear());
	}
	let n = typeof t == "string" ? [t] : t;
	if (!n) return a2;
	let r = JSON.stringify([...n].sort()), i = o2.get(r);
	return i || (i = a2.filter((e) => n.includes(e.value.split(".")[0])), o2.set(r, i)), i;
}
// src/components/editor-form.ts
var c2 = class extends E {
	constructor(...e) {
		super(...e), this.data = {}, this.schema = [], this.computeLabel = (e) => e.name, this.computeHelper = (e) => "", this._selectorStatus = "idle", this._selectionError = !1, this._openSuggestions = /* @__PURE__ */ new Set(), this._selectors = /* @__PURE__ */ new Map(), this._entityTemplates = /* @__PURE__ */ new Map();
	}
	_entityOptions(e, t, n = !1) {
		if (!this.hass) return [];
		let r = s2(this.hass.states, e.selector.entity?.domain), i = e.suggested || t2(e.name), a = JSON.stringify(i), o = `${e.name}:${n}`, s = this._entityTemplates.get(o);
		if (s?.options === r && s.value === t && s.suggestions === a) return s.templates;
		let c = !n && typeof t == "string" && t && !r.some((e) => e.value === t) ? [...r, {
			value: t,
			label: `${t} (${t})`
		}].sort((e, t) => e.value.localeCompare(t.value)) : r, l = (n ? c.filter((e) => r2(e, i)) : n2(c, i)).map((e) => C`<option value=${e.value} .selected=${t === e.value}>
          ${e.label}
        </option>`);
		return this._entityTemplates.set(o, {
			options: r,
			value: t,
			suggestions: a,
			templates: l
		}), l;
	}
	updated() {
		this.hass && this._selectorStatus === "idle" && this.schema.some((e) => e?.selector.entity) && this._loadEntitySelector();
	}
	async _loadEntitySelector() {
		this._selectorStatus = "loading";
		try {
			await e2(["ha-selector"]), this._selectorStatus = "ready";
		} catch (e) {
			console.error("[SwissWeather] Unable to load the Home Assistant entity selector", e), this._selectorStatus = "error";
		}
	}
	_entitySelector(e) {
		let t = e.selector.entity?.domain, n = t ? Array.isArray(t) ? t : [t] : [], r = JSON.stringify(n), i = this._selectors.get(r);
		return i || (i = { entity: n.length ? { filter: [{ domain: n }] } : {} }, this._selectors.set(r, i)), i;
	}
	_setFieldValue(e, t) {
		this.data = {
			...this.data,
			[e.name]: t
		}, this.dispatchEvent(new CustomEvent("value-changed", {
			detail: { value: this.data },
			bubbles: !0,
			composed: !0
		}));
	}
	_entityChanged(e, t) {
		if (t.stopPropagation(), !("detail" in t) || typeof t.detail != "object" || t.detail === null || !("value" in t.detail) || typeof t.detail.value != "string" && t.detail.value !== void 0) {
			console.error("[SwissWeather] Invalid Home Assistant entity selector event", t), this._selectionError = !0;
			return;
		}
		this._selectionError = !1;
		let n = t.detail.value || void 0;
		this.data[e.name] !== n && this._setFieldValue(e, n);
	}
	_toggleSuggestions(e, t) {
		let n = t.currentTarget;
		if (!(n instanceof HTMLElement) || n.tagName !== "DETAILS") return;
		let r = new Set(this._openSuggestions);
		n.hasAttribute("open") ? r.add(e.name) : r.delete(e.name), this._openSuggestions = r;
	}
	_text(e) {
		return N(this.hass?.selectedLanguage || this.hass?.language).config[e];
	}
	static {
		this.styles = o`
    :host {
      display: block;
      color: var(--primary-text-color, #222);
    }
    .field {
      display: grid;
      gap: 6px;
      margin: 12px 0;
      min-width: 0;
    }
    label {
      font-size: 14px;
      font-weight: 500;
    }
    input,
    select {
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
      min-height: 44px;
      padding: 10px;
      border: 1px solid var(--divider-color, #888);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: inherit;
      font: inherit;
    }
    input[type='checkbox'] {
      width: 24px;
      min-height: 24px;
      accent-color: var(--primary-color, #03a9f4);
    }
    .boolean {
      grid-template-columns: 1fr auto;
      align-items: center;
      min-height: 44px;
    }
    .helper {
      grid-column: 1 / -1;
      font-size: 12px;
      color: var(--secondary-text-color, #666);
    }
    ha-selector {
      display: block;
      min-width: 0;
    }
    summary {
      cursor: pointer;
      color: var(--secondary-text-color, #666);
    }
    details select {
      margin-top: 6px;
    }
    input:focus-visible,
    select:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
  `;
	}
	_change(e, t) {
		let n = t.currentTarget;
		if (!(n instanceof HTMLInputElement || n instanceof HTMLSelectElement) || !n.reportValidity()) return;
		let r = n.value || void 0;
		e.selector.boolean && n instanceof HTMLInputElement ? r = n.checked : e.selector.number && n.value !== "" ? r = Number(n.value) : e.selector.select?.multiple && n instanceof HTMLSelectElement && (r = Array.from(n.selectedOptions, (e) => e.value)), this._setFieldValue(e, r);
	}
	_field(e) {
		let { name: t, selector: n, required: r } = e, i = this.data[t], a = this.computeHelper(e), o = (t) => this._change(e, t), s;
		if (n.boolean) s = C`<input
        id=${t}
        type="checkbox"
        aria-describedby=${a ? `${t}-help` : ""}
        .checked=${i === !0}
        @change=${o}
      />`;
		else if (n.entity && this._selectorStatus === "ready") {
			let c = e.suggested || t2(t), l = !!this.hass && c.length > 0 && s2(this.hass.states, n.entity.domain).some((e) => r2(e, c));
			s = C`
        <ha-selector
          .hass=${this.hass}
          .selector=${this._entitySelector(e)}
          .value=${typeof i == "string" && i ? i : void 0}
          .label=${this.computeLabel(e)}
          .helper=${a}
          .required=${r ?? !1}
          @value-changed=${(t) => this._entityChanged(e, t)}
        ></ha-selector>
        ${l ? C`<details @toggle=${(t) => this._toggleSuggestions(e, t)}>
                <summary>${this._text("entity_suggestions")}</summary>
                ${this._openSuggestions.has(t) ? C`<select
                        aria-label=${`${this.computeLabel(e)}: ${this._text("entity_suggestions")}`}
                        ?required=${r}
                        @change=${o}
                      >
                        <option value="" .selected=${!i}>—</option>
                        ${this._entityOptions(e, i, !0)}
                      </select>` : ""}
              </details>` : ""}
      `;
		} else if (n.entity && this._selectorStatus !== "error") s = C`<input
        id=${t}
        .value=${typeof i == "string" ? i : ""}
        aria-describedby=${a ? `${t}-help` : ""}
        disabled
      />`;
		else if (n.entity || n.select) {
			let c = n.select?.options.map((e) => typeof e == "string" ? {
				value: e,
				label: e
			} : e) || [];
			s = C`<select
        id=${t}
        ?required=${r}
        ?multiple=${n.select?.multiple}
        aria-describedby=${a ? `${t}-help` : ""}
        @change=${o}
      >
        ${n.select?.multiple ? "" : C`<option value="" .selected=${!i}>—</option>`}
        ${n.entity ? this._entityOptions(e, i) : c.map((e) => C`<option
                    value=${e.value}
                    .selected=${Array.isArray(i) ? i.includes(e.value) : i === e.value}
                  >
                    ${e.label}
                  </option>`)}
      </select>`;
		} else if (n.number || n.text) s = C`<input
        id=${t}
        type=${n.number ? "number" : "text"}
        .value=${i === void 0 ? "" : String(i)}
        ?required=${r}
        min=${n.number?.min ?? ""}
        max=${n.number?.max ?? ""}
        step=${n.number?.step ?? "any"}
        aria-describedby=${a ? `${t}-help` : ""}
        @change=${o}
      />`;
		else throw Error(`Unsupported editor selector: ${t}`);
		let c = n.entity && this._selectorStatus === "ready";
		return C`<div class="field ${n.boolean ? "boolean" : ""}">
      ${c ? "" : C`<label for=${t}>${this.computeLabel(e)}</label>`}${s}
      ${a && !c ? C`<div class="helper" id=${`${t}-help`}>${a}</div>` : ""}
    </div>`;
	}
	render() {
		let e = this.schema.some((e) => e?.selector.entity);
		return C`
      ${e && (this._selectorStatus === "idle" || this._selectorStatus === "loading") ? C`<div role="status">${this._text("entity_selector_loading")}</div>` : ""}
      ${e && this._selectorStatus === "error" ? C`<div role="alert">
              ${this._text("entity_selector_error")}
              <button @click=${this._loadEntitySelector}>
                ${this._text("entity_selector_retry")}
              </button>
            </div>` : ""}
      ${this._selectionError ? C`<div role="alert">${this._text("entity_selection_error")}</div>` : ""}
      ${this.schema.filter((e) => !!e).map((e) => this._field(e))}
    `;
	}
};
j([O({ attribute: !1 }), A("design:type", Object)], c2.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", typeof Record > "u" ? Object : Record)], c2.prototype, "data", void 0), j([O({ attribute: !1 }), A("design:type", typeof Array > "u" ? Object : Array)], c2.prototype, "schema", void 0), j([O({ attribute: !1 }), A("design:type", Object)], c2.prototype, "computeLabel", void 0), j([O({ attribute: !1 }), A("design:type", Object)], c2.prototype, "computeHelper", void 0), j([k(), A("design:type", String)], c2.prototype, "_selectorStatus", void 0), j([k(), A("design:type", Object)], c2.prototype, "_selectionError", void 0), j([k(), A("design:type", Object)], c2.prototype, "_openSuggestions", void 0), c2 = j([D("swissweather-editor-form")], c2);
// src/cards/uv-index/const.ts
var l2 = `${B}-uv-index-card`, u2 = `${l2}-editor`, d2 = [
	{
		name: "entity",
		suggested: ["uv", "ultraviolet"],
		required: !0,
		description: "uv.config.entity_hint",
		selector: { entity: { domain: "sensor" } }
	},
	{
		name: "max_entity",
		suggested: ["uv", "ultraviolet"],
		description: "uv.config.max_entity_hint",
		selector: { entity: { domain: "sensor" } }
	},
	{
		name: "reading_type",
		description: "uv.config.reading_type_hint",
		selector: { select: { options: [{
			value: "current",
			label: "uv.current"
		}, {
			value: "daily_max",
			label: "uv.daily_max"
		}] } }
	}
], f2 = class extends E {
	static {
		this.styles = o`
    :host {
      display: block;
    }
    ha-card {
      display: block;
      padding: 16px;
    }
  `;
	}
	setConfig(e) {
		if (!e.entity || !e.entity.startsWith("sensor.")) throw Error("UV Index requires a numeric sensor entity");
		if (e.max_entity && !e.max_entity.startsWith("sensor.")) throw Error("UV maximum must be a sensor entity");
		if (e.reading_type && !["current", "daily_max"].includes(e.reading_type)) throw Error("UV reading_type must be current or daily_max");
		this.config = { ...e };
	}
	getCardSize() {
		return 4;
	}
	getGridOptions() {
		return {
			columns: 12,
			rows: "auto",
			min_columns: 6
		};
	}
	static getStubConfig() {
		return {
			type: `custom:${l2}`,
			entity: ""
		};
	}
	static getConfigElement() {
		return document.createElement(u2);
	}
	render() {
		return !this.hass || !this.config ? C`` : C`<ha-card
      ><swissweather-uv-index
        .hass=${this.hass}
        .entity=${this.config.entity}
        .maxEntity=${this.config.max_entity}
        .readingType=${this.config.reading_type || "current"}
      ></swissweather-uv-index
    ></ha-card>`;
	}
};
j([O({ attribute: !1 }), A("design:type", Object)], f2.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], f2.prototype, "config", void 0), f2 = j([D(l2)], f2);
// src/cards/uv-index/uv-index-card-editor.ts
var p2 = class extends E {
	static {
		this.styles = o`
    :host {
      display: block;
      padding: 16px;
    }
  `;
	}
	setConfig(e) {
		this._config = { ...e };
	}
	render() {
		if (!this.hass) return C``;
		let e = this.hass.selectedLanguage || this.hass.language || "en";
		return e !== this._loadedLang && (this._loadedLang = e, F(e).then(() => this.requestUpdate())), C`<h3>${I("uv.title")}</h3>
      <swissweather-editor-form
        .hass=${this.hass}
        .data=${{
			...this._config,
			reading_type: this._config?.reading_type || "current"
		}}
        .schema=${d2.map((e) => e.name === "reading_type" ? {
			...e,
			selector: { select: { options: [{
				value: "current",
				label: I("uv.current")
			}, {
				value: "daily_max",
				label: I("uv.daily_max")
			}] } }
		} : e)}
        .computeLabel=${(e) => I(`uv.config.${e.name}`)}
        .computeHelper=${(e) => e.description ? I(e.description) : ""}
        @value-changed=${(e) => {
			this._config = {
				entity: "",
				...this._config,
				...e.detail.value,
				type: `custom:${l2}`
			}, this.dispatchEvent(new CustomEvent("config-changed", {
				detail: { config: this._config },
				bubbles: !0,
				composed: !0
			}));
		}}
      ></swissweather-editor-form>`;
	}
};
// src/index.ts
j([O({ attribute: !1 }), A("design:type", Object)], p2.prototype, "hass", void 0), j([O({ attribute: !1 }), A("design:type", Object)], p2.prototype, "_config", void 0), p2 = j([D(u2)], p2), P({ empty: function(e) {
	let t = tr;
	for (let n of e.split(".")) t = typeof t == "object" && t ? Reflect.get(t, n) : void 0;
	return typeof t == "string" && t.length > 0 ? t : (console.warn(`[SwissWeather] Missing English translation: ${e}`), `[${e}]`);
} });
var m2 = (e) => (t, n) => n.split(".")[0] === "weather" ? { config: {
	type: `custom:${e}`,
	entity: n
} } : null;
W({
	type: l2,
	name: "SwissWeather UV Index Card",
	description: "Current UV index and optional daily maximum from numeric sensors",
	getEntitySuggestion: (e, t) => !t.startsWith("sensor.") || !/uv.*index|uv_index/i.test(t) ? null : { config: {
		type: `custom:${l2}`,
		entity: t,
		reading_type: /max.*uv|uv.*max/i.test(t) ? "daily_max" : "current"
	} }
}), W({
	type: ho,
	name: "SwissWeather Diagram Card",
	description: "A comprehensive weather card for Home Assistant with Swiss weather warnings and forecasts",
	getEntitySuggestion: m2(ho)
}), W({
	type: ug,
	name: "SwissWeather Daily Forecast Diagram Card",
	description: "A card to show daily weather forecast as diagram",
	getEntitySuggestion: m2(ug)
}), W({
	type: h_,
	name: "SwissWeather Animated Background Card (Experimental) Editor",
	description: "the SwissWeather Animated Background Card (Experimental)",
	getEntitySuggestion: m2(h_)
}), W({
	type: h1,
	name: "SwissWeather Temperature Chart Card",
	description: "Hourly temperature forecast chart as standalone card",
	getEntitySuggestion: m2(h1)
}), W({
	type: _1,
	name: "SwissWeather Precipitation Chart Card",
	description: "Hourly precipitation forecast chart as standalone card",
	getEntitySuggestion: m2(_1)
}), W({
	type: t0,
	name: "SwissWeather Sunshine Chart Card",
	description: "Hourly sunshine duration chart as standalone card",
	getEntitySuggestion: m2(t0)
}), W({
	type: r0,
	name: "SwissWeather Wind Chart Card",
	description: "Hourly wind speed & direction chart as standalone card",
	getEntitySuggestion: m2(r0)
}), W({
	type: _0,
	name: "SwissWeather Warning Card",
	description: "Standalone weather warning card supporting ranked and legacy warning models",
	getEntitySuggestion: (e, t) => {
		if (t.split(".")[0] !== "sensor") return null;
		let n = t.toLowerCase(), r;
		return n.includes("warning") ? (r = n.includes("primary") ? "primary_warning_entity" : n.includes("secondary") ? "secondary_warning_entity" : n.includes("tertiary") ? "tertiary_warning_entity" : "warning_entity", { config: {
			type: `custom:${_0}`,
			[r]: t
		} }) : null;
	}
}), W({
	type: iv,
	name: "SwissWeather Pollen Card",
	description: "Displays current pollen levels for up to 7 pollen types from SwissWeather integration",
	getEntitySuggestion: (e, t) => {
		if (t.split(".")[0] !== "sensor") return null;
		let n = t.toLowerCase();
		if (!n.includes("pollen")) return null;
		let r = [
			"birch",
			"grasses",
			"alder",
			"hazel",
			"beech",
			"ash",
			"oak"
		].find((e) => n.includes(e));
		return r ? { config: {
			type: `custom:${iv}`,
			[`${r}_entity`]: t
		} } : null;
	}
});
export { M as DailyForecastChart, rr as DailyForecastDiagram, mg as ForecastDiagramCard, pg as ForecastDiagramCardEditor, un as ForecastTemperatureChart, dv as PollenCard, fv as PollenCardEditor, d0 as PrecipitationCard, f0 as PrecipitationCardEditor, pn as PrecipitationChart, p0 as SunshineCard, m0 as SunshineCardEditor, mn as SunshineChart, f1 as SwissWeatherBGCard, m1 as SwissWeatherBGCardEditor, Z as SwissWeatherCard, _o as SwissWeatherCardEditor, l0 as TemperatureCard, u0 as TemperatureCardEditor, f2 as UVIndexCard, p2 as UVIndexCardEditor, nv as WarningCard, rv as WarningCardEditor, h0 as WindCard, g0 as WindCardEditor, hn as WindChart };

//# sourceMappingURL=swissweather-card.js.map