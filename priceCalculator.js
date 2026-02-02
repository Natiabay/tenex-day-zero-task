/**
 * Calculates the total price for an item
 * @param {number} price - The unit price
 * @param {number} quantity - The quantity
 * @returns {number} - The total price
 */
function calculateTotalPrice(price, quantity) {
  // Fixed: Handle zero quantity correctly - should return 0, not price
  if (quantity === 0) {
    return 0;
  }
  return price * quantity;
}

module.exports = { calculateTotalPrice };
