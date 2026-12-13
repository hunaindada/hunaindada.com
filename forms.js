// Offline copies of the three original form layouts. No processing endpoints or analytics.
(() => {
  "use strict";
  const templates = {
  "/contact": "<form autocomplete=\"on\" class=\"react-form-contents\" novalidate=\"\"><div tabindex=\"-1\"></div><div class=\"field-list\"><div class=\"form-item field text required\" id=\"text-yui_3_17_2_1_1566930290437_160917\"><label class=\"title YB_rseKyzcQ64VtF\" for=\"text-yui_3_17_2_1_1566930290437_160917-field\"><div class=\"KBeHkQJXlg4N1Ujt\"><div class=\"SP08ZLkhAnk2Rqaf\"><span>Name</span><span class=\"description required\">(required)</span></div></div></label><input aria-invalid=\"false\" aria-required=\"true\" autocomplete=\"off\" class=\"ngonnDl0lqs7ZArA\" id=\"text-yui_3_17_2_1_1566930290437_160917-field\" placeholder=\"\" required=\"\" type=\"text\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div><div class=\"form-item field email\" id=\"email-7066d787-992e-4b9e-8afe-459f5c16f65e\"><label class=\"title YB_rseKyzcQ64VtF\" for=\"email-7066d787-992e-4b9e-8afe-459f5c16f65e-field\"><div class=\"KBeHkQJXlg4N1Ujt\"><div class=\"SP08ZLkhAnk2Rqaf\"><span>Email</span></div></div></label><input aria-invalid=\"false\" aria-required=\"false\" autocomplete=\"off\" class=\"ngonnDl0lqs7ZArA\" id=\"email-7066d787-992e-4b9e-8afe-459f5c16f65e-field\" placeholder=\"\" type=\"email\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div><div class=\"form-item field text\" id=\"text-yui_3_17_2_1_1566930290437_201710\"><label class=\"title YB_rseKyzcQ64VtF\" for=\"text-yui_3_17_2_1_1566930290437_201710-field\"><div class=\"KBeHkQJXlg4N1Ujt\"><div class=\"SP08ZLkhAnk2Rqaf\"><span>PHONE</span></div></div></label><p class=\"description\">(Optional)</p><input aria-invalid=\"false\" aria-required=\"false\" autocomplete=\"off\" class=\"ngonnDl0lqs7ZArA\" id=\"text-yui_3_17_2_1_1566930290437_201710-field\" placeholder=\"Address\" type=\"text\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div><div class=\"form-item field text\" id=\"text-897e5f3a-895e-44a3-962a-1b3adcc8e22a\"><label class=\"title YB_rseKyzcQ64VtF\" for=\"text-897e5f3a-895e-44a3-962a-1b3adcc8e22a-field\"><div class=\"KBeHkQJXlg4N1Ujt\"><div class=\"SP08ZLkhAnk2Rqaf\"><span>ADDRESS</span></div></div></label><p class=\"description\">(Optional)</p><input aria-invalid=\"false\" aria-required=\"false\" autocomplete=\"off\" class=\"ngonnDl0lqs7ZArA\" id=\"text-897e5f3a-895e-44a3-962a-1b3adcc8e22a-field\" placeholder=\"\" type=\"text\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div><div class=\"form-item field text\" id=\"text-03260236-ea64-4bab-bb1b-bb8cff2e9c83\"><label class=\"title YB_rseKyzcQ64VtF\" for=\"text-03260236-ea64-4bab-bb1b-bb8cff2e9c83-field\"><div class=\"KBeHkQJXlg4N1Ujt\"><div class=\"SP08ZLkhAnk2Rqaf\"><span>Wedding Date or Season</span></div></div></label><p class=\"description\">A date if you have one, or season and year, i.e. Fall 2027</p><input aria-invalid=\"false\" aria-required=\"false\" autocomplete=\"off\" class=\"ngonnDl0lqs7ZArA\" id=\"text-03260236-ea64-4bab-bb1b-bb8cff2e9c83-field\" placeholder=\"\" type=\"text\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div><div class=\"form-item field text\" id=\"text-7c64d770-448e-4082-8c8b-9200df897843\"><label class=\"title YB_rseKyzcQ64VtF\" for=\"text-7c64d770-448e-4082-8c8b-9200df897843-field\"><div class=\"KBeHkQJXlg4N1Ujt\"><div class=\"SP08ZLkhAnk2Rqaf\"><span>Where will the wedding take place?</span></div></div></label><p class=\"description\">A venue, a country, or \"still deciding\"</p><input aria-invalid=\"false\" aria-required=\"false\" autocomplete=\"off\" class=\"ngonnDl0lqs7ZArA\" id=\"text-7c64d770-448e-4082-8c8b-9200df897843-field\" placeholder=\"\" type=\"text\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div><div class=\"form-item field select\" id=\"select-1670a90b-2961-44d8-b7b3-1f98594e1f39\"><label class=\"title YB_rseKyzcQ64VtF\" for=\"select-1670a90b-2961-44d8-b7b3-1f98594e1f39-field\"><div class=\"KBeHkQJXlg4N1Ujt\"><div class=\"SP08ZLkhAnk2Rqaf\"><span>Estimate Guest Count</span></div></div></label><div class=\"AqFl_fiEKw4guqD2\"><select aria-invalid=\"false\" aria-label=\"Estimate Guest Count\" class=\"WRQLXcvkXgAPo369 show-placeholder\" id=\"select-1670a90b-2961-44d8-b7b3-1f98594e1f39-field\"><option disabled=\"\" hidden=\"\" selected=\"\" value=\"\">Select an option</option><option value=\"Under 75\">Under 75</option><option value=\"75 - 150\">75 - 150</option><option value=\"150 - 250\">150 - 250</option><option value=\"250+\">250+</option></select><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span><div class=\"QeVRMFrE3dDozGvZ\"><svg height=\"12\" width=\"18\" xmlns=\"http://www.w3.org/2000/svg\"><path clip-rule=\"evenodd\" d=\"M0.439453 1.49825L1.56057 0.501709L9.00001 8.87108L16.4395 0.501709L17.5606 1.49825L9.00001 11.1289L0.439453 1.49825Z\" fill=\"currentColor\" fill-rule=\"evenodd\"></path></svg></div></div></div><div class=\"form-item field text\" id=\"text-4b28a84d-bca3-48ea-a30c-c7ba8895b4ca\"><label class=\"title YB_rseKyzcQ64VtF\" for=\"text-4b28a84d-bca3-48ea-a30c-c7ba8895b4ca-field\"><div class=\"KBeHkQJXlg4N1Ujt\"><div class=\"SP08ZLkhAnk2Rqaf\"><span>Estimated Budget</span></div></div></label><input aria-invalid=\"false\" aria-required=\"false\" autocomplete=\"off\" class=\"ngonnDl0lqs7ZArA\" id=\"text-4b28a84d-bca3-48ea-a30c-c7ba8895b4ca-field\" placeholder=\"\" type=\"text\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div><div class=\"form-item field text\" id=\"text-d83e5cce-5b7c-496f-873d-99d018975a6c\"><label class=\"title YB_rseKyzcQ64VtF\" for=\"text-d83e5cce-5b7c-496f-873d-99d018975a6c-field\"><div class=\"KBeHkQJXlg4N1Ujt\"><div class=\"SP08ZLkhAnk2Rqaf\"><span>How did you hear about us?</span></div></div></label><input aria-invalid=\"false\" aria-required=\"false\" autocomplete=\"off\" class=\"ngonnDl0lqs7ZArA\" id=\"text-d83e5cce-5b7c-496f-873d-99d018975a6c-field\" placeholder=\"\" type=\"text\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div><div class=\"form-item field textarea required\" id=\"textarea-yui_3_17_2_1_1518026413691_458748\"><label class=\"title YB_rseKyzcQ64VtF\" for=\"textarea-yui_3_17_2_1_1518026413691_458748-field\"><div class=\"KBeHkQJXlg4N1Ujt\"><div class=\"SP08ZLkhAnk2Rqaf\"><span>Tell us about your wedding weekend.</span><span class=\"description required\">(required)</span></div></div></label><textarea aria-invalid=\"false\" aria-required=\"true\" class=\"qj2U4ppWTRohr5rP\" id=\"textarea-yui_3_17_2_1_1518026413691_458748-field\" placeholder=\"\" required=\"\"></textarea><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div></div><div class=\"form-button-wrapper form-button-wrapper--align-center\"><button class=\"button sqs-system-button sqs-editable-button form-submit-button sqs-button-element--primary none vj3vrvqNhcUOo_Bm\" data-sqsp-button=\"true\" type=\"submit\"><span class=\"form-submit-button-label\">Submit Inquiry</span><span aria-label=\"Submit Inquiry\" class=\"LiqISyL3YVgi1SgG form-submit-button-state\"><span aria-hidden=\"true\">Submit Inquiry</span><span aria-hidden=\"true\"><span></span></span><span aria-hidden=\"true\"><span></span></span></span></button></div></form>",
  "/registration-sonora": "<form autocomplete=\"on\" class=\"react-form-contents\" novalidate=\"\"><div tabindex=\"-1\"></div><div class=\"field-list\"><div class=\"form-item field email required\" id=\"email-yui_3_17_2_1_1457471315566_9780\"><label class=\"title YB_rseKyzcQ64VtF\" for=\"email-yui_3_17_2_1_1457471315566_9780-field\"><div class=\"KBeHkQJXlg4N1Ujt\"><div class=\"SP08ZLkhAnk2Rqaf\"><span>Email Address</span><span class=\"description required\">(required)</span></div></div></label><input aria-invalid=\"false\" aria-required=\"true\" autocomplete=\"off\" class=\"ngonnDl0lqs7ZArA\" id=\"email-yui_3_17_2_1_1457471315566_9780-field\" placeholder=\"\" required=\"\" type=\"email\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div><fieldset class=\"form-item fields Dvz7hGDGST0ttUYu name\" id=\"name-yui_3_17_2_1_1457471315566_9441\"><legend id=\"name-yui_3_17_2_1_1457471315566_9441-field-wrapper\"><div class=\"title\"><div class=\"s9aw5DV2uY72CSBH\" style=\"white-space: nowrap;\"><span>Name</span></div></div></legend><div class=\"field first-name\"><label class=\"Jr20Ov74P4k3VW22 caption\" for=\"name-yui_3_17_2_1_1457471315566_9441-fname-field\"><div class=\"EdVesee9jAEAfynd\"><div class=\"caption-text ryFh_rqF4tQDtSkj\">First Name<span class=\"description required\">(required)</span></div></div></label><input aria-invalid=\"false\" aria-required=\"true\" autocomplete=\"given-name\" class=\"ngonnDl0lqs7ZArA\" id=\"name-yui_3_17_2_1_1457471315566_9441-fname-field\" required=\"\" type=\"text\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div><div class=\"field last-name\"><label class=\"Jr20Ov74P4k3VW22 caption\" for=\"name-yui_3_17_2_1_1457471315566_9441-lname-field\"><div class=\"EdVesee9jAEAfynd\"><div class=\"caption-text ryFh_rqF4tQDtSkj\">Last Name<span class=\"description required\">(required)</span></div></div></label><input aria-invalid=\"false\" aria-required=\"true\" autocomplete=\"family-name\" class=\"ngonnDl0lqs7ZArA\" id=\"name-yui_3_17_2_1_1457471315566_9441-lname-field\" required=\"\" type=\"text\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div></fieldset><fieldset class=\"form-item field checkbox\" id=\"checkbox-yui_3_17_2_1_1457471315566_24188\"><legend id=\"checkbox-yui_3_17_2_1_1457471315566_24188-field-wrapper\"><div class=\"title\"><div class=\"s9aw5DV2uY72CSBH\" style=\"white-space: nowrap;\"><span>Who are you?</span></div></div></legend><div class=\"option\"><label class=\"NyhiP5suSp03OhA1\"><input class=\"wIoTXuBC0lMFtpfY\" type=\"checkbox\" value=\"Artist / Vendor\"/><span>Artist / Vendor</span></label></div><div class=\"option\"><label class=\"NyhiP5suSp03OhA1\"><input class=\"wIoTXuBC0lMFtpfY\" type=\"checkbox\" value=\"Buyer\"/><span>Buyer</span></label></div><div class=\"option\"><label class=\"NyhiP5suSp03OhA1\"><input class=\"wIoTXuBC0lMFtpfY\" type=\"checkbox\" value=\"Press\"/><span>Press</span></label></div></fieldset><div class=\"form-item field website\" id=\"website-yui_3_17_2_1_1457471315566_21376\"><label class=\"title YB_rseKyzcQ64VtF\" for=\"website-yui_3_17_2_1_1457471315566_21376-field\"><div class=\"KBeHkQJXlg4N1Ujt\"><div class=\"SP08ZLkhAnk2Rqaf\"><span>Website</span></div></div></label><input aria-invalid=\"false\" aria-required=\"false\" autocomplete=\"off\" class=\"ngonnDl0lqs7ZArA\" id=\"website-yui_3_17_2_1_1457471315566_21376-field\" placeholder=\"\" style=\"padding-left: 69px;\" type=\"text\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span><span class=\"bN4KfH7U8eEWXndY FQUnwX1b3AJSQ01z form-input-prefix\">http://</span></div></div><div class=\"form-button-wrapper form-button-wrapper--align-left\"><button class=\"button sqs-system-button sqs-editable-button form-submit-button sqs-button-element--primary none vj3vrvqNhcUOo_Bm\" data-sqsp-button=\"true\" type=\"submit\"><span class=\"form-submit-button-label\">Submit</span><span aria-label=\"Submit\" class=\"LiqISyL3YVgi1SgG form-submit-button-state\"><span aria-hidden=\"true\">Submit</span><span aria-hidden=\"true\"><span></span></span><span aria-hidden=\"true\"><span></span></span></span></button></div></form>",
  "/new-page-2-1": "<form autocomplete=\"on\" class=\"react-form-contents\" novalidate=\"\"><div tabindex=\"-1\"></div><div class=\"field-list\"><fieldset class=\"form-item fields Dvz7hGDGST0ttUYu name\" id=\"name-yui_3_17_2_1_1567011763996_23518\"><legend id=\"name-yui_3_17_2_1_1567011763996_23518-field-wrapper\"><div class=\"title\"><div class=\"s9aw5DV2uY72CSBH\" style=\"white-space: nowrap;\"><span>Name</span></div></div></legend><div class=\"field first-name\"><label class=\"Jr20Ov74P4k3VW22 caption\" for=\"name-yui_3_17_2_1_1567011763996_23518-fname-field\"><div class=\"EdVesee9jAEAfynd\"><div class=\"caption-text ryFh_rqF4tQDtSkj\">First Name<span class=\"description required\">(required)</span></div></div></label><input aria-invalid=\"false\" aria-required=\"true\" autocomplete=\"given-name\" class=\"ngonnDl0lqs7ZArA\" id=\"name-yui_3_17_2_1_1567011763996_23518-fname-field\" required=\"\" type=\"text\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div><div class=\"field last-name\"><label class=\"Jr20Ov74P4k3VW22 caption\" for=\"name-yui_3_17_2_1_1567011763996_23518-lname-field\"><div class=\"EdVesee9jAEAfynd\"><div class=\"caption-text ryFh_rqF4tQDtSkj\">Last Name<span class=\"description required\">(required)</span></div></div></label><input aria-invalid=\"false\" aria-required=\"true\" autocomplete=\"family-name\" class=\"ngonnDl0lqs7ZArA\" id=\"name-yui_3_17_2_1_1567011763996_23518-lname-field\" required=\"\" type=\"text\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div></fieldset><div class=\"form-item field email required\" id=\"email-yui_3_17_2_1_1567011763996_23519\"><label class=\"title YB_rseKyzcQ64VtF\" for=\"email-yui_3_17_2_1_1567011763996_23519-field\"><div class=\"KBeHkQJXlg4N1Ujt\"><div class=\"SP08ZLkhAnk2Rqaf\"><span>Email</span><span class=\"description required\">(required)</span></div></div></label><input aria-invalid=\"false\" aria-required=\"true\" autocomplete=\"off\" class=\"ngonnDl0lqs7ZArA\" id=\"email-yui_3_17_2_1_1567011763996_23519-field\" placeholder=\"\" required=\"\" type=\"email\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div><div class=\"form-item field text required\" id=\"text-yui_3_17_2_1_1567011763996_23520\"><label class=\"title YB_rseKyzcQ64VtF\" for=\"text-yui_3_17_2_1_1567011763996_23520-field\"><div class=\"KBeHkQJXlg4N1Ujt\"><div class=\"SP08ZLkhAnk2Rqaf\"><span>Subject</span><span class=\"description required\">(required)</span></div></div></label><input aria-invalid=\"false\" aria-required=\"true\" autocomplete=\"off\" class=\"ngonnDl0lqs7ZArA\" id=\"text-yui_3_17_2_1_1567011763996_23520-field\" placeholder=\"\" required=\"\" type=\"text\" value=\"\"/><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div><div class=\"form-item field textarea required\" id=\"textarea-yui_3_17_2_1_1567011763996_23521\"><label class=\"title YB_rseKyzcQ64VtF\" for=\"textarea-yui_3_17_2_1_1567011763996_23521-field\"><div class=\"KBeHkQJXlg4N1Ujt\"><div class=\"SP08ZLkhAnk2Rqaf\"><span>Message</span><span class=\"description required\">(required)</span></div></div></label><textarea aria-invalid=\"false\" aria-required=\"true\" class=\"qj2U4ppWTRohr5rP\" id=\"textarea-yui_3_17_2_1_1567011763996_23521-field\" placeholder=\"\" required=\"\"></textarea><span aria-hidden=\"true\" class=\"V60Xg8ZMr2Q9qLks form-input-effects\"><span class=\"form-input-effects-border\"></span></span></div></div><div class=\"form-button-wrapper form-button-wrapper--align-left\"><button class=\"button sqs-system-button sqs-editable-button form-submit-button sqs-button-element--primary none vj3vrvqNhcUOo_Bm\" data-sqsp-button=\"true\" type=\"submit\"><span class=\"form-submit-button-label\">Submit</span><span aria-label=\"Submit\" class=\"LiqISyL3YVgi1SgG form-submit-button-state\"><span aria-hidden=\"true\">Submit</span><span aria-hidden=\"true\"><span></span></span><span aria-hidden=\"true\"><span></span></span></span></button></div></form>"
};
  const path = location.pathname.replace(/(?:\/index)?\.html$/, '').replace(/\/$/, '');

  function node(tag, className, value) {
    const el = document.createElement(tag);
    el.className = className;
    if (value) el.textContent = value;
    return el;
  }

  function mountForm(wrapper) {
    // Markup comes only from templates above. User input is never interpreted as HTML.
    wrapper.innerHTML = templates[path];
    const form = wrapper.querySelector('form');
    const status = node('div', 'local-notice');
    status.setAttribute('role', 'status');
    form.append(status);
    function validate(el) {
      const group = el.closest('.field');
      const value = el.value.trim();
      const label = group.querySelector('label')?.textContent.replace('(required)', '').trim();
      let message = '';
      if (el.required && !value) message = label + ' is required.';
      else if (el.type === 'email' && value && (el.validity.typeMismatch || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value))) {
        message = 'Email addresses should follow the format user@domain.com.';
      } else if (group.classList.contains('website') && value && !/^(https?:\/\/)?[^\s./]+(?:\.[^\s./]+)+(?:\/\S*)?$/i.test(value)) {
        message = 'Must be a valid URL.';
      }
      const id = el.id + '-error';
      document.getElementById(id)?.remove();
      el.setCustomValidity(message);
      el.setAttribute('aria-invalid', String(!!message));
      if (message) {
        const alert = node('div', 'hawrxS_zLJ4CZHlM', message);
        alert.id = id;
        alert.setAttribute('role', 'alert');
        group.prepend(alert);
        el.setAttribute('aria-describedby', id);
      } else el.removeAttribute('aria-describedby');
      return !message;
    }
    form.addEventListener('input', event => {
      const field = event.target;
      if (field.getAttribute('aria-invalid') === 'true') validate(field);
      if (field.tagName === 'SELECT') field.classList.toggle('show-placeholder', !field.value);
      status.textContent = '';
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      event.stopPropagation();
      const invalid = [...form.querySelectorAll('input:not([type=checkbox]), textarea, select')]
        .filter(el => !validate(el));
      if (invalid.length) return invalid[0].focus();
      // This is the original demo-mode message, not a claim that an inquiry was sent.
      status.textContent = 'This is a demo form and cannot be submitted.';
    });
  }

  const wrapper = document.querySelector('.form-wrapper');
  if (wrapper && templates[path]) mountForm(wrapper);

  for (const header of document.querySelectorAll('.Header-search-form')) {
    header.addEventListener('submit', event => {
      event.preventDefault();
      const q = header.querySelector('input').value.trim();
      location.assign('/search' + (q ? '?' + new URLSearchParams({q}) : ''));
    });
  }

  const search = document.querySelector('.sqs-search-page');
  if (!search) return;
  search.classList.add('sqs-search-container');
  const field = node('input', '');
  field.type = 'text';
  field.autocomplete = 'off';
  field.spellcheck = false;
  field.placeholder = 'Type to search…';
  field.setAttribute('aria-label', 'Search');
  const form = node('form', '');
  form.setAttribute('role', 'search');
  form.append(field);
  search.querySelector('.sqs-search-page-input').replaceChildren(form);
  const more = search.querySelector('.sqs-search-page-more');
  const resultBox = search.querySelector('.search-results');
  const notice = search.querySelector('.sqs-search-page-notice');
  const output = search.querySelector('.sqs-search-page-output');
  notice.setAttribute('role','status');
  let index, hits = [], shown = 0;
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function next() {
    for (const item of hits.slice(shown, shown + 10)) {
      const result = node('div', 'search-result');
      const link = node('a', 'sqs-search-page-item sqs-search-container-item');
      link.href = item.url;
      if (item.image) {
        const container = node('div', 'sqs-main-image-container');
        const square = node('div', 'sqs-main-image-intrinsic');
        const img = node('img', 'sqs-main-image');
        img.loading = 'lazy';
        img.alt = '';
        img.src = item.image;
        square.append(img);
        container.append(square);
        link.append(container);
      }
      const content = node('div', 'sqs-main-content');
      const excerpt = item.body.length > 250 ? item.body.slice(0,250).replace(/\s+\S*$/, '') + '…' : item.body;
      content.append(node('div','sqs-title',item.title), node('div','sqs-content',excerpt));
      link.append(content);
      result.append(link);
      resultBox.append(result);
      shown++;
    }
    more.classList.toggle('hide', shown >= hits.length);
  }
  async function update() {
    const query = field.value.trim();
    const words = normalize(query).match(/[\p{L}\p{N}]+/gu) || [];
    resultBox.replaceChildren();
    shown = 0;
    more.classList.add('hide');
    resultBox.classList.add('empty');
    output.classList.toggle('hide', !words.length);
    notice.classList.add('hide');
    if (!words.length) return;
    if (!index) {
      index = fetch('/search-index.json').then(response => response.json());
    }
    const pages = await index;
    if (field.value.trim() !== query) return;
    hits = pages.map(page => {
      const title = normalize(page.title);
      const full = title + ' ' + normalize(page.body);
      if (!words.every(word => full.includes(word))) return null;
      const score = (title.includes(normalize(query)) ? 10 : 0) +
        words.filter(word => title.includes(word)).length;
      return {...page, score};
    }).filter(Boolean).sort((a,b) => b.score - a.score);
    if (!hits.length) {
      notice.textContent = 'No results found.';
      notice.classList.remove('hide');
    } else {
      resultBox.classList.remove('empty');
      next();
    }
  }
  function restore() {
    field.value = new URLSearchParams(location.search).get('q') || '';
    update();
  }
  function submit(event) {
    event.preventDefault();
    const q = field.value.trim();
    const url = location.pathname + (q ? '?' + new URLSearchParams({q}) : '');
    if (url !== location.pathname + location.search) history.pushState(null,'',url);
    update();
  }
  form.addEventListener('submit', submit);
  field.addEventListener('input', update);
  window.addEventListener('popstate', restore);
  more.addEventListener('click', next);
  more.addEventListener('keydown', event => {
    if (event.key === ' ' || event.key === 'Enter') {event.preventDefault(); next();}
  });
  restore();
  if (!field.value) field.focus({preventScroll:true});
})();
