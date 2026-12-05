import { LitElement, html, css, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { loadHaComponents } from '@kipk/load-ha-components';
import type { HomeAssistant } from '../types/home-assistant';
import { getTranslations } from '../translations';
import {
  getEntityChoices,
  matchesEntityTerms,
  prioritizeEntityChoices,
  suggestedEntityTerms,
  type EntityChoice,
} from './entity-options';

export interface EditorField {
  name: string;
  required?: boolean;
  description?: string;
  suggested?: string[];
  selector: {
    entity?: { domain?: string | string[] };
    boolean?: object;
    number?: { min?: number; max?: number; step?: number; mode?: string };
    text?: object;
    select?: { multiple?: boolean; options: Array<string | { value: string; label: string }> };
  };
}

@customElement('swissweather-editor-form')
export class SwissWeatherEditorForm extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ attribute: false }) data: Record<string, unknown> = {};
  @property({ attribute: false }) schema: Array<EditorField | undefined> = [];
  @property({ attribute: false }) computeLabel = (field: EditorField): string => field.name;
  @property({ attribute: false }) computeHelper = (_field: EditorField): string => '';
  @state() private _selectorStatus: 'idle' | 'loading' | 'ready' | 'error' = 'idle';
  @state() private _selectionError = false;
  @state() private _openSuggestions = new Set<string>();
  private readonly _selectors = new Map<string, { entity: { filter?: { domain: string[] }[] } }>();
  private readonly _entityTemplates = new Map<
    string,
    {
      options: EntityChoice[];
      value: unknown;
      suggestions: string;
      templates: TemplateResult[];
    }
  >();

  private _entityOptions(
    field: EditorField,
    value: unknown,
    suggestionsOnly = false
  ): TemplateResult[] {
    if (!this.hass) return [];
    const options = getEntityChoices(this.hass.states, field.selector.entity?.domain);
    const terms = field.suggested || suggestedEntityTerms(field.name);
    const suggestions = JSON.stringify(terms);
    const cacheKey = `${field.name}:${suggestionsOnly}`;
    const cached = this._entityTemplates.get(cacheKey);
    if (cached?.options === options && cached.value === value && cached.suggestions === suggestions)
      return cached.templates;
    const renderedOptions =
      !suggestionsOnly &&
      typeof value === 'string' &&
      value &&
      !options.some(option => option.value === value)
        ? [...options, { value, label: `${value} (${value})` }].sort((a, b) =>
            a.value.localeCompare(b.value)
          )
        : options;
    const choices = suggestionsOnly
      ? renderedOptions.filter(option => matchesEntityTerms(option, terms))
      : prioritizeEntityChoices(renderedOptions, terms);
    const templates = choices.map(
      option =>
        html`<option value=${option.value} .selected=${value === option.value}>
          ${option.label}
        </option>`
    );
    this._entityTemplates.set(cacheKey, { options, value, suggestions, templates });
    return templates;
  }

  protected updated(): void {
    if (
      this.hass &&
      this._selectorStatus === 'idle' &&
      this.schema.some(field => field?.selector.entity)
    ) {
      void this._loadEntitySelector();
    }
  }

  private async _loadEntitySelector(): Promise<void> {
    this._selectorStatus = 'loading';
    try {
      await loadHaComponents(['ha-selector']);
      this._selectorStatus = 'ready';
    } catch (error) {
      console.error('[SwissWeather] Unable to load the Home Assistant entity selector', error);
      this._selectorStatus = 'error';
    }
  }

  private _entitySelector(field: EditorField): { entity: { filter?: { domain: string[] }[] } } {
    const domain = field.selector.entity?.domain;
    const domains = domain ? (Array.isArray(domain) ? domain : [domain]) : [];
    const key = JSON.stringify(domains);
    let selector = this._selectors.get(key);
    if (!selector) {
      selector = { entity: domains.length ? { filter: [{ domain: domains }] } : {} };
      this._selectors.set(key, selector);
    }
    return selector;
  }

  private _setFieldValue(field: EditorField, value: unknown): void {
    this.data = { ...this.data, [field.name]: value };
    this.dispatchEvent(
      new CustomEvent('value-changed', {
        detail: { value: this.data },
        bubbles: true,
        composed: true,
      })
    );
  }

  private _entityChanged(field: EditorField, event: Event): void {
    event.stopPropagation();
    if (
      !('detail' in event) ||
      typeof event.detail !== 'object' ||
      event.detail === null ||
      !('value' in event.detail) ||
      (typeof event.detail.value !== 'string' && event.detail.value !== undefined)
    ) {
      console.error('[SwissWeather] Invalid Home Assistant entity selector event', event);
      this._selectionError = true;
      return;
    }
    this._selectionError = false;
    const value = event.detail.value || undefined;
    if (this.data[field.name] !== value) this._setFieldValue(field, value);
  }

  private _toggleSuggestions(field: EditorField, event: Event): void {
    const details = event.currentTarget;
    if (!(details instanceof HTMLElement) || details.tagName !== 'DETAILS') return;
    const open = new Set(this._openSuggestions);
    if (details.hasAttribute('open')) open.add(field.name);
    else open.delete(field.name);
    this._openSuggestions = open;
  }

  private _text(key: string): string {
    return getTranslations(this.hass?.selectedLanguage || this.hass?.language).config[key];
  }

  static styles = css`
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

  private _change(field: EditorField, event: Event): void {
    const input = event.currentTarget;
    if (!(input instanceof HTMLInputElement || input instanceof HTMLSelectElement)) return;
    if (!input.reportValidity()) return;
    let value: unknown = input.value || undefined;
    if (field.selector.boolean && input instanceof HTMLInputElement) {
      value = input.checked;
    } else if (field.selector.number && input.value !== '') {
      value = Number(input.value);
    } else if (field.selector.select?.multiple && input instanceof HTMLSelectElement) {
      value = Array.from(input.selectedOptions, option => option.value);
    }
    this._setFieldValue(field, value);
  }

  private _field(field: EditorField): TemplateResult {
    const { name, selector, required } = field;
    const value = this.data[name];
    const helper = this.computeHelper(field);
    const change = (event: Event): void => this._change(field, event);
    let control: TemplateResult;
    if (selector.boolean) {
      control = html`<input
        id=${name}
        type="checkbox"
        aria-describedby=${helper ? `${name}-help` : ''}
        .checked=${value === true}
        @change=${change}
      />`;
    } else if (selector.entity && this._selectorStatus === 'ready') {
      const terms = field.suggested || suggestedEntityTerms(name);
      const hasSuggestions =
        !!this.hass &&
        terms.length > 0 &&
        getEntityChoices(this.hass.states, selector.entity.domain).some(option =>
          matchesEntityTerms(option, terms)
        );
      control = html`
        <ha-selector
          .hass=${this.hass}
          .selector=${this._entitySelector(field)}
          .value=${typeof value === 'string' && value ? value : undefined}
          .label=${this.computeLabel(field)}
          .helper=${helper}
          .required=${required ?? false}
          @value-changed=${(event: Event) => this._entityChanged(field, event)}
        ></ha-selector>
        ${
          hasSuggestions
            ? html`<details @toggle=${(event: Event) => this._toggleSuggestions(field, event)}>
                <summary>${this._text('entity_suggestions')}</summary>
                ${
                  this._openSuggestions.has(name)
                    ? html`<select
                        aria-label=${`${this.computeLabel(field)}: ${this._text('entity_suggestions')}`}
                        ?required=${required}
                        @change=${change}
                      >
                        <option value="" .selected=${!value}>—</option>
                        ${this._entityOptions(field, value, true)}
                      </select>`
                    : ''
                }
              </details>`
            : ''
        }
      `;
    } else if (selector.entity && this._selectorStatus !== 'error') {
      control = html`<input
        id=${name}
        .value=${typeof value === 'string' ? value : ''}
        aria-describedby=${helper ? `${name}-help` : ''}
        disabled
      />`;
    } else if (selector.entity || selector.select) {
      const options =
        selector.select?.options.map(option =>
          typeof option === 'string' ? { value: option, label: option } : option
        ) || [];
      control = html`<select
        id=${name}
        ?required=${required}
        ?multiple=${selector.select?.multiple}
        aria-describedby=${helper ? `${name}-help` : ''}
        @change=${change}
      >
        ${selector.select?.multiple ? '' : html`<option value="" .selected=${!value}>—</option>`}
        ${
          selector.entity
            ? this._entityOptions(field, value)
            : options.map(
                option =>
                  html`<option
                    value=${option.value}
                    .selected=${Array.isArray(value) ? value.includes(option.value) : value === option.value}
                  >
                    ${option.label}
                  </option>`
              )
        }
      </select>`;
    } else if (selector.number || selector.text) {
      control = html`<input
        id=${name}
        type=${selector.number ? 'number' : 'text'}
        .value=${value === undefined ? '' : String(value)}
        ?required=${required}
        min=${selector.number?.min ?? ''}
        max=${selector.number?.max ?? ''}
        step=${selector.number?.step ?? 'any'}
        aria-describedby=${helper ? `${name}-help` : ''}
        @change=${change}
      />`;
    } else {
      throw new Error(`Unsupported editor selector: ${name}`);
    }
    const nativeSelector = selector.entity && this._selectorStatus === 'ready';
    return html`<div class="field ${selector.boolean ? 'boolean' : ''}">
      ${nativeSelector ? '' : html`<label for=${name}>${this.computeLabel(field)}</label>`}${control}
      ${helper && !nativeSelector ? html`<div class="helper" id=${`${name}-help`}>${helper}</div>` : ''}
    </div>`;
  }

  protected render(): TemplateResult {
    const hasEntity = this.schema.some(field => field?.selector.entity);
    return html`
      ${
        hasEntity && (this._selectorStatus === 'idle' || this._selectorStatus === 'loading')
          ? html`<div role="status">${this._text('entity_selector_loading')}</div>`
          : ''
      }
      ${
        hasEntity && this._selectorStatus === 'error'
          ? html`<div role="alert">
              ${this._text('entity_selector_error')}
              <button @click=${this._loadEntitySelector}>
                ${this._text('entity_selector_retry')}
              </button>
            </div>`
          : ''
      }
      ${this._selectionError ? html`<div role="alert">${this._text('entity_selection_error')}</div>` : ''}
      ${this.schema.filter((field): field is EditorField => !!field).map(field => this._field(field))}
    `;
  }
}
