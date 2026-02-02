/**
 * Validates an email address using pragmatic rules
 * @param {string} email - The email address to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function validateEmail(email) {
  // Normalize input
  if (typeof email !== 'string') {
    return false;
  }
  
  const trimmed = email.trim();
  
  // Reject empty or whitespace-containing strings
  if (!trimmed || trimmed !== email || /\s/.test(email)) {
    return false;
  }
  
  // Check for exactly one @
  const atIndex = email.indexOf('@');
  if (atIndex === -1 || email.indexOf('@', atIndex + 1) !== -1) {
    return false;
  }
  
  // Split into local and domain parts
  const localPart = email.substring(0, atIndex);
  const domainPart = email.substring(atIndex + 1);
  
  // Check lengths
  if (localPart.length === 0 || localPart.length > 64) {
    return false;
  }
  if (domainPart.length === 0 || email.length > 254) {
    return false;
  }
  
  // Validate local part
  const localPartRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
  if (!localPartRegex.test(localPart)) {
    return false;
  }
  if (localPart.startsWith('.') || localPart.endsWith('.') || localPart.includes('..')) {
    return false;
  }
  
  // Validate domain part
  if (!domainPart.includes('.')) {
    return false;
  }
  
  const domainLabels = domainPart.split('.');
  if (domainLabels.length < 2) {
    return false;
  }
  
  const labelRegex = /^[a-zA-Z0-9-]+$/;
  for (let i = 0; i < domainLabels.length; i++) {
    const label = domainLabels[i];
    if (label.length === 0 || label.length > 63) {
      return false;
    }
    if (!labelRegex.test(label)) {
      return false;
    }
    if (label.startsWith('-') || label.endsWith('-')) {
      return false;
    }
  }
  
  // Check total domain length
  if (domainPart.length > 253) {
    return false;
  }
  
  return true;
}

module.exports = { validateEmail };
