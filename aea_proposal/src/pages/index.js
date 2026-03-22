"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const solutions = document.querySelectorAll(".solution");
    const totalPriceEl = document.getElementById("totalPrice");
    const totalTimeEl = document.getElementById("totalTime");
    const selectedBulletsEl = document.getElementById("selectedBullets");

    function updateTotalsAndSelections() {
      let totalPrice = 0;
      let totalTime = 0;
      let selectionsHTML = "";

      solutions.forEach((sol, index) => {
        const bullets = sol.querySelectorAll(".bullet");
        const checkedBullets = Array.from(bullets).filter(b => b.checked);
        const anyChecked = checkedBullets.length > 0;

        if (anyChecked) {
          const price = parseFloat(sol.dataset.price || 0);
          const time = parseFloat(sol.dataset.time || 0);
          totalPrice += price;
          totalTime += time;
        }

        if (anyChecked) {
          selectionsHTML += `<strong>Solución ${index + 1}:</strong><ul>`;
          checkedBullets.forEach(b => {
            const text = b.nextElementSibling?.textContent || "";
            selectionsHTML += `<li>${text}</li>`;
          });
          selectionsHTML += `</ul>`;
        }
      });

      totalPriceEl.textContent = `USD ${totalPrice}`;
      totalTimeEl.textContent = `${totalTime} semanas`;
      selectedBulletsEl.innerHTML =
        selectionsHTML || "<p>No se ha seleccionado ningún bullet aún.</p>";
    }

    document
      .querySelectorAll(".bullet")
      .forEach(cb => cb.addEventListener("change", updateTotalsAndSelections));
  }, []);

  return (
    <>
      <section>
        <h1 className="gradient-text">Propuesta Modular</h1>
        <p className="tagline">
          Sistema Digital de Gestión de Consultas, Reservas y Ventas
        </p>

        <div className="card-highlight">
          <p><strong>Preparado para:</strong> Auto Escuela Avenida</p>
          <p><strong>Preparado por:</strong> Consilium</p>
        </div>
      </section>

      <section className="services">
        <h2>Soluciones Modulares</h2>
        <p className="services-subtitle">
          Seleccione los módulos. El precio se aplica <strong>una sola vez por solución</strong>.
        </p>

        <div className="services-grid">

          <div className="card solution" data-price={500} data-time={2}>
            <h4>🌐 Sitio Web Informativo</h4>
            <p className="money">USD 500 · 2 semanas</p>

            <ul className="steps-list">
              <li><input type="checkbox" className="bullet" /><span>Secciones principales</span></li>
              <li><input type="checkbox" className="bullet" /><span>FAQs</span></li>
              <li><input type="checkbox" className="bullet" /><span>Precios y condiciones</span></li>
              <li><input type="checkbox" className="bullet" /><span>Optimización contenido</span></li>
            </ul>
          </div>

          <div className="card solution" data-price={600} data-time={3}>
            <h4>📅 Sistema de Reservas</h4>
            <p className="money">USD 600 · 3 semanas</p>

            <ul className="steps-list">
              <li><input type="checkbox" className="bullet" /><span>Calendario</span></li>
              <li><input type="checkbox" className="bullet" /><span>Reglas de reserva</span></li>
              <li><input type="checkbox" className="bullet" /><span>Confirmaciones automáticas</span></li>
            </ul>
          </div>

          <div className="card solution" data-price={400} data-time={1}>
            <h4>💳 Pagos Online</h4>
            <p className="money">USD 400 · 1 semana</p>

            <ul className="steps-list">
              <li><input type="checkbox" className="bullet" /><span>Mercado Pago</span></li>
              <li><input type="checkbox" className="bullet" /><span>Señal configurable</span></li>
            </ul>
          </div>

          <div className="card solution" data-price={150} data-time={0.43}>
            <h4>🔁 Cancelaciones</h4>
            <p className="money">USD 150 · 0.4 semanas</p>

            <ul className="steps-list">
              <li><input type="checkbox" className="bullet" /><span>Cancelar clases</span></li>
              <li><input type="checkbox" className="bullet" /><span>Reglas personalizadas</span></li>
            </ul>
          </div>

          <div className="card solution" data-price={400} data-time={2}>
            <h4>🤖 Automatización</h4>
            <p className="money">USD 400 · 2 semanas</p>

            <ul className="steps-list">
              <li><input type="checkbox" className="bullet" /><span>WhatsApp + IG</span></li>
              <li><input type="checkbox" className="bullet" /><span>Filtrado inteligente</span></li>
            </ul>
          </div>

          <div className="card solution" data-price={500} data-time={2}>
            <h4>👤 Panel del Alumno</h4>
            <p className="money">USD 500 · 2 semanas</p>

            <ul className="steps-list">
              <li><input type="checkbox" className="bullet" /><span>Clases</span></li>
              <li><input type="checkbox" className="bullet" /><span>Progreso</span></li>
              <li><input type="checkbox" className="bullet" /><span>Pagos</span></li>
            </ul>
          </div>

          <div className="card solution" data-price={600} data-time={3}>
            <h4>📊 Sistema Interno</h4>
            <p className="money">USD 600 · 3 semanas</p>

            <ul className="steps-list">
              <li><input type="checkbox" className="bullet" /><span>Gestión completa</span></li>
              <li><input type="checkbox" className="bullet" /><span>Capacidad</span></li>
              <li><input type="checkbox" className="bullet" /><span>Estadísticas</span></li>
            </ul>
          </div>

        </div>
      </section>

      <section>
        <h2>Resumen</h2>

        <div className="calculator">
          <p>Total inversión:</p>
          <h2 id="totalPrice" className="money money-glow">USD 0</h2>

          <p>Tiempo estimado:</p>
          <h2 id="totalTime">0 semanas</h2>
        </div>
      </section>

      <section>
        <h2>Selecciones</h2>

        <div id="selectedBullets" className="card-highlight">
          <p>No se ha seleccionado ningún bullet aún.</p>
        </div>
      </section>

      <section>
        <div className="good-practice">
          <h2>Plan de Gestión Continua</h2>

          <ul>
            <li>Mantenimiento técnico completo</li>
            <li>Monitoreo continuo</li>
            <li>Optimización constante</li>
            <li>Soporte operativo</li>
          </ul>

          <p className="tip">
            Incluye infraestructura, automatización y mejoras mensuales.
          </p>
        </div>
      </section>
    </>
  );
};