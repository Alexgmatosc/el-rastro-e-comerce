export interface CheckoutFormValues {
  name: string;
  email: string;
  phone: string;
  dni: string;
  address: string;
  city: string;
  postalCode: string;
  region: string;
  country: string;
  cardName: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
}

export function cleanValue(value: FormDataEntryValue | null) {
  return String(value || "").trim();
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

export function luhnCheck(cardNumber: string) {
  const digits = cardNumber.replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;

  let sum = 0;
  let shouldDouble = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

export function isValidExpiry(value: string) {
  const match = value.match(/^(\d{2})\/(\d{2})$/);
  if (!match) return false;

  const month = Number(match[1]);
  const year = Number(`20${match[2]}`);
  if (month < 1 || month > 12) return false;

  const now = new Date();
  const expiry = new Date(year, month, 0, 23, 59, 59);
  return expiry >= now;
}

export function validateCheckout(values: CheckoutFormValues) {
  const errors: string[] = [];

  if (values.name.length < 3) errors.push("Nombre completo: minimo 3 caracteres.");
  if (!isValidEmail(values.email)) errors.push("Email invalido.");
  if (!isValidPhone(values.phone)) errors.push("Telefono invalido.");
  if (values.dni.length < 5) errors.push("DNI/NIF invalido.");
  if (values.address.length < 5) errors.push("Direccion demasiado corta.");
  if (values.city.length < 2) errors.push("Ciudad invalida.");
  if (values.postalCode.length < 4) errors.push("Codigo postal invalido.");
  if (values.region.length < 2) errors.push("Provincia invalida.");
  if (!values.country) errors.push("Selecciona un pais.");
  if (values.cardName.length < 3) errors.push("Titular de tarjeta invalido.");
  if (!luhnCheck(values.cardNumber)) errors.push("Numero de tarjeta invalido.");
  if (!isValidExpiry(values.cardExpiry)) errors.push("Fecha de caducidad invalida o vencida.");
  if (!/^\d{3,4}$/.test(values.cardCvc)) errors.push("CVC invalido.");

  return errors;
}
