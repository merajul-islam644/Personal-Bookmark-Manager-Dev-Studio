export type OrderErrorKey =
  | "product.errorName"
  | "product.errorEmail"
  | "product.errorPhone"
  | "product.errorQuantity";

export type OrderValues = { name: string; email: string; phone: string; quantity: number };

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Name, email, phone and quantity are all required; quantity is a whole
// number from 1 to 99.
export function validateOrder(values: OrderValues): OrderErrorKey[] {
  const errors: OrderErrorKey[] = [];
  if (!values.name.trim()) errors.push("product.errorName");
  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) errors.push("product.errorEmail");
  if (!values.phone.trim()) errors.push("product.errorPhone");
  if (!Number.isInteger(values.quantity) || values.quantity < 1 || values.quantity > 99) errors.push("product.errorQuantity");
  return errors;
}
