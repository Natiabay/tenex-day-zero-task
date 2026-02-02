const _ = require('lodash');

/**
 * Validates an email address using pragmatic rules (Lodash-optimized)
 * @param {string} email - The email address to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function validateEmail(email) {
  // Type check and normalize input
  if (!_.isString(email)) {
    return false;
  }
  
  const trimmed = _.trim(email);
  
  // Reject empty or whitespace-containing strings
  if (_.isEmpty(trimmed) || trimmed !== email || /\s/.test(email)) {
    return false;
  }
  
  // Check for exactly one @ using Lodash
  const atCount = _.size(_.filter(email, char => char === '@'));
  if (atCount !== 1) {
    return false;
  }
  
  // Split into local and domain parts
  const parts = _.split(email, '@', 2);
  const localPart = parts[0];
  const domainPart = parts[1];
  
  // Check lengths using Lodash
  if (_.isEmpty(localPart) || _.size(localPart) > 64) {
    return false;
  }
  if (_.isEmpty(domainPart) || _.size(email) > 254) {
    return false;
  }
  
  // Validate local part
  const localPartRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
  if (!localPartRegex.test(localPart)) {
    return false;
  }
  if (_.startsWith(localPart, '.') || _.endsWith(localPart, '.') || _.includes(localPart, '..')) {
    return false;
  }
  
  // Validate domain part
  if (!_.includes(domainPart, '.')) {
    return false;
  }
  
  const domainLabels = _.split(domainPart, '.');
  if (_.size(domainLabels) < 2) {
    return false;
  }
  
  const labelRegex = /^[a-zA-Z0-9-]+$/;
  // Use Lodash every() to validate all labels
  const allLabelsValid = _.every(domainLabels, label => {
    return !_.isEmpty(label) && 
           _.size(label) <= 63 && 
           labelRegex.test(label) &&
           !_.startsWith(label, '-') && 
           !_.endsWith(label, '-');
  });
  
  if (!allLabelsValid) {
    return false;
  }
  
  // Check total domain length
  if (_.size(domainPart) > 253) {
    return false;
  }
  
  return true;
}

module.exports = { validateEmail };
