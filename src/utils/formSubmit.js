/**
 * FormSubmit Utility for Jay AMBE Industries
 * Submits form entries directly to milkcan@ssmilkcan.com
 * FormSubmit Endpoint: https://formsubmit.co/ajax/milkcan@ssmilkcan.com
 */

export const FORMSUBMIT_EMAIL = 'milkcan@ssmilkcan.com';
export const FORMSUBMIT_ACTION = `https://formsubmit.co/${FORMSUBMIT_EMAIL}`;
export const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`;

/**
 * Submits form data asynchronously to FormSubmit.
 * Handles both plain JavaScript objects and FormData instances (for file attachments).
 *
 * @param {Object|FormData} data - Form key-value pairs or FormData instance
 * @param {string} subject - Email subject line
 * @returns {Promise<{success: boolean, message?: string}>}
 */
export async function submitToFormSubmit(data, subject = 'New Inquiry - Jay AMBE Industries') {
  try {
    if (data instanceof FormData) {
      if (!data.has('_subject')) data.append('_subject', subject);
      if (!data.has('_template')) data.append('_template', 'table');
      if (!data.has('_captcha')) data.append('_captcha', 'false');

      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: data
      });

      const result = await response.json().catch(() => ({}));
      return { success: response.ok, ...result };
    } else {
      const payload = {
        ...data,
        _subject: subject,
        _template: 'table',
        _captcha: 'false'
      };

      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json().catch(() => ({}));
      return { success: response.ok, ...result };
    }
  } catch (error) {
    console.warn('FormSubmit AJAX failed (falling back gracefully):', error);
    return { success: false, error: error.message };
  }
}
