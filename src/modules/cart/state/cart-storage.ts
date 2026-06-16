export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

const CART_KEY = "el-rastro-cart-v1";

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function parseCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getCart(): CartItem[] {
  if (!canUseStorage()) return [];
  return parseCart(window.localStorage.getItem(CART_KEY));
}

export function saveCart(cart: CartItem[]) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent("cart:updated"));
}

export function getCartItemKey(item: Pick<CartItem, "id" | "selectedColor" | "selectedSize">) {
  return `${item.id}__${item.selectedColor}__${item.selectedSize}`;
}

export function addToCart(item: CartItem) {
  const cart = getCart();
  const key = getCartItemKey(item);
  const existing = cart.find((entry) => getCartItemKey(entry) === key);

  if (existing) {
    existing.quantity += item.quantity;
  } else {
    cart.push(item);
  }

  saveCart(cart);
}

export function removeFromCart(key: string) {
  const cart = getCart().filter((item) => getCartItemKey(item) !== key);
  saveCart(cart);
}

export function updateCartQuantity(key: string, quantity: number) {
  if (quantity <= 0) {
    removeFromCart(key);
    return;
  }

  const cart = getCart();
  const item = cart.find((entry) => getCartItemKey(entry) === key);
  if (!item) return;

  item.quantity = quantity;
  saveCart(cart);
}

export function getCartCount() {
  return getCart().reduce((acc, item) => acc + item.quantity, 0);
}

export function clearCart() {
  saveCart([]);
}
