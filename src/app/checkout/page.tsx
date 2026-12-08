
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import "./checkout.css";

type PaymentMethod = "simulado" | "transferencia" | "efectivo";

interface CustomerData {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  notes: string;
}

interface SavedOrder {
  id: string;
  customer: CustomerData;
  items: {
    productId: number;
    name: string;
    price: number;
    quantity: number;
  }[];
  subtotal: number;
  paymentMethod: PaymentMethod;
  status: string;
  createdAt: string;
}

const initialCustomer: CustomerData = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  notes: "",
};

const paymentLabels: Record<PaymentMethod, string> = {
  simulado: "Pago simulado",
  transferencia: "Transferencia bancaria",
  efectivo: "Efectivo",
};

export default function CheckoutPage() {
  const {
    cart,
    cartCount,
    subtotal,
    clearCart,
  } = useCart();

  const [customer, setCustomer] =
    useState<CustomerData>(initialCustomer);

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("simulado");

  const [order, setOrder] = useState<SavedOrder | null>(null);
  const [error, setError] = useState("");

  function handleCustomerChange(
    field: keyof CustomerData,
    value: string
  ) {
    setCustomer((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (cart.length === 0) {
      setError("Tu carrito está vacío.");
      return;
    }

    const newOrder: SavedOrder = {
      id: `ETZ-${Date.now().toString().slice(-8)}`,
      customer,
      items: cart.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
      })),
      subtotal,
      paymentMethod,
      status:
        paymentMethod === "simulado"
          ? "Pago de demostración aprobado"
          : "Pendiente de confirmación",
      createdAt: new Date().toISOString(),
    };

    try {
      const savedOrders = localStorage.getItem("escarabajo-orders");
      const parsedOrders = savedOrders
        ? JSON.parse(savedOrders)
        : [];

      const orders = Array.isArray(parsedOrders)
        ? parsedOrders
        : [];

      localStorage.setItem(
        "escarabajo-orders",
        JSON.stringify([...orders, newOrder])
      );

      setOrder(newOrder);
      clearCart();
    } catch {
      setError(
        "No se pudo guardar el pedido. Comprueba el almacenamiento del navegador e inténtalo nuevamente."
      );
    }
  }

  if (order) {
    return (
      <main className="checkout-page">
        <section className="checkout-confirmation">
          <div className="confirmation-icon">✓</div>

          <span className="checkout-eyebrow">
            ESCARABAJO TECH ZONE
          </span>

          <h1>¡Pedido registrado!</h1>

          <p>
            Gracias por tu compra, {order.customer.name}.
            Hemos registrado tu pedido correctamente.
          </p>

          <div className="confirmation-order">
            <span>Número de pedido</span>
            <strong>{order.id}</strong>

            <span>Método de pago</span>
            <strong>{paymentLabels[order.paymentMethod]}</strong>

            <span>Estado</span>
            <strong>{order.status}</strong>

            <span>Total del pedido</span>
            <strong className="confirmation-total">
              Bs {order.subtotal.toLocaleString("es-BO")}
            </strong>
          </div>

          {order.paymentMethod === "simulado" && (
            <p className="payment-notice">
              Este pago es únicamente una simulación para la
              demostración del proyecto. No se realizó ningún cobro.
            </p>
          )}

          {order.paymentMethod === "transferencia" && (
            <p className="payment-notice">
              Tu pedido está pendiente. Los datos bancarios y la
              confirmación de la transferencia deberán coordinarse
              con la tienda.
            </p>
          )}

          {order.paymentMethod === "efectivo" && (
            <p className="payment-notice">
              Tu pedido está pendiente de confirmación. El pago
              se realizará en efectivo según las condiciones
              acordadas con la tienda.
            </p>
          )}

          <Link href="/" className="checkout-primary-button">
            Volver a la tienda
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <header className="checkout-header">
          <Link href="/" className="checkout-back">
            ← Volver a la tienda
          </Link>

          <span className="checkout-eyebrow">
            ESCARABAJO TECH ZONE
          </span>

          <h1>Finalizar <strong>compra</strong></h1>

          <p>
            Completa tus datos para registrar tu pedido.
          </p>
        </header>

        {cart.length === 0 ? (
          <section className="checkout-empty">
            <span className="checkout-empty-icon">🛒</span>
            <h2>Tu carrito está vacío</h2>
            <p>
              Agrega algunos productos antes de finalizar
              tu compra.
            </p>

            <Link href="/#productos" className="checkout-primary-button">
              Explorar productos
            </Link>
          </section>
        ) : (
          <form className="checkout-layout" onSubmit={handleSubmit}>
            <div className="checkout-form-column">
              <section className="checkout-card">
                <div className="checkout-section-title">
                  <span>01</span>
                  <div>
                    <h2>Datos del cliente</h2>
                    <p>Información para registrar tu pedido.</p>
                  </div>
                </div>

                <div className="checkout-fields">
                  <label className="checkout-field">
                    Nombre completo
                    <input
                      type="text"
                      required
                      minLength={3}
                      autoComplete="name"
                      placeholder="Ej. Juan Pérez"
                      value={customer.name}
                      onChange={(event) =>
                        handleCustomerChange("name", event.target.value)
                      }
                    />
                  </label>

                  <label className="checkout-field">
                    Correo electrónico
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="correo@ejemplo.com"
                      value={customer.email}
                      onChange={(event) =>
                        handleCustomerChange("email", event.target.value)
                      }
                    />
                  </label>

                  <label className="checkout-field">
                    Número de teléfono
                    <input
                      type="tel"
                      required
                      minLength={7}
                      autoComplete="tel"
                      placeholder="Ej. 70000000"
                      value={customer.phone}
                      onChange={(event) =>
                        handleCustomerChange("phone", event.target.value)
                      }
                    />
                  </label>

                  <label className="checkout-field">
                    Ciudad
                    <input
                      type="text"
                      required
                      autoComplete="address-level2"
                      placeholder="Ej. Sucre"
                      value={customer.city}
                      onChange={(event) =>
                        handleCustomerChange("city", event.target.value)
                      }
                    />
                  </label>

                  <label className="checkout-field checkout-field-full">
                    Dirección de entrega
                    <input
                      type="text"
                      required
                      autoComplete="street-address"
                      placeholder="Zona, calle y número de domicilio"
                      value={customer.address}
                      onChange={(event) =>
                        handleCustomerChange("address", event.target.value)
                      }
                    />
                  </label>

                  <label className="checkout-field checkout-field-full">
                    Notas adicionales (opcional)
                    <textarea
                      rows={3}
                      placeholder="Referencias para encontrar tu domicilio..."
                      value={customer.notes}
                      onChange={(event) =>
                        handleCustomerChange("notes", event.target.value)
                      }
                    />
                  </label>
                </div>
              </section>

              <section className="checkout-card">
                <div className="checkout-section-title">
                  <span>02</span>
                  <div>
                    <h2>Método de pago</h2>
                    <p>Selecciona cómo deseas pagar.</p>
                  </div>
                </div>

                <div className="payment-options">
                  <label
                    className={`payment-option ${
                      paymentMethod === "simulado" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="simulado"
                      checked={paymentMethod === "simulado"}
                      onChange={() => setPaymentMethod("simulado")}
                    />

                    <span className="payment-option-icon">💳</span>

                    <span className="payment-option-content">
                      <strong>Pago simulado</strong>
                      <small>
                        Para demostración del proyecto. Sin cobros reales.
                      </small>
                    </span>
                  </label>

                  <label
                    className={`payment-option ${
                      paymentMethod === "transferencia" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="transferencia"
                      checked={paymentMethod === "transferencia"}
                      onChange={() => setPaymentMethod("transferencia")}
                    />

                    <span className="payment-option-icon">🏦</span>

                    <span className="payment-option-content">
                      <strong>Transferencia bancaria</strong>
                      <small>
                        El pedido quedará pendiente de confirmación.
                      </small>
                    </span>
                  </label>

                  <label
                    className={`payment-option ${
                      paymentMethod === "efectivo" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="efectivo"
                      checked={paymentMethod === "efectivo"}
                      onChange={() => setPaymentMethod("efectivo")}
                    />

                    <span className="payment-option-icon">💵</span>

                    <span className="payment-option-content">
                      <strong>Pago en efectivo</strong>
                      <small>
                        Pago según las condiciones acordadas con la tienda.
                      </small>
                    </span>
                  </label>
                </div>
              </section>
            </div>

            <aside className="checkout-summary">
              <h2>Resumen del pedido</h2>

              <p className="checkout-summary-count">
                {cartCount} unidades en tu carrito
              </p>

              <div className="checkout-summary-items">
                {cart.map((item) => (
                  <div
                    className="checkout-summary-item"
                    key={item.product.id}
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                    />

                    <div>
                      <strong>{item.product.name}</strong>
                      <span>
                        {item.quantity} × Bs{" "}
                        {item.product.price.toLocaleString("es-BO")}
                      </span>
                    </div>

                    <strong>
                      Bs{" "}
                      {(
                        item.product.price * item.quantity
                      ).toLocaleString("es-BO")}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="checkout-total-row">
                <span>Subtotal</span>
                <strong>
                  Bs {subtotal.toLocaleString("es-BO")}
                </strong>
              </div>

              <div className="checkout-total-row">
                <span>Envío</span>
                <span>Por coordinar</span>
              </div>

              <div className="checkout-grand-total">
                <span>Total de productos</span>
                <strong>
                  Bs {subtotal.toLocaleString("es-BO")}
                </strong>
              </div>

              <p className="checkout-shipping-note">
                El costo de envío, si corresponde, se coordinará
                con la tienda. No está incluido en este subtotal.
              </p>

              {error && (
                <p className="checkout-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="checkout-primary-button"
              >
                Confirmar pedido
              </button>

              <p className="checkout-secure-note">
                Tu pedido se registrará en este navegador.
              </p>
            </aside>
          </form>
        )}
      </div>
    </main>
  );
}
