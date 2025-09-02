import React, { useState, useRef, useEffect } from 'react';
import './App.css';

function App() {
  const [tipoCalculo, setTipoCalculo] = useState('Sales Assistant');
  const [inversionInicial, setInversionInicial] = useState('40');
  const [rendimientoAnual, setRendimientoAnual] = useState('10000');
  const [anosInversion, setAnosInversion] = useState('9500');
  const [mostrarResultados, setMostrarResultados] = useState(false);
  const [valorFuturo, setValorFuturo] = useState('');
  const [ganancia, setGanancia] = useState('');
  const resultadosRef = useRef(null);

  useEffect(() => {
    if (mostrarResultados && resultadosRef.current) {
      setTimeout(() => {
        resultadosRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [mostrarResultados]);

  const calcular = () => {
    const horas = parseFloat(inversionInicial);
    const objetivoTienda = parseFloat(rendimientoAnual);
    const montoLogrado = parseFloat(anosInversion);
    
    // Calcular porcentaje de cumplimiento
    const porcentajeCumplimiento = (montoLogrado / objetivoTienda) * 100;
    
    // Determinar el porcentaje de comisión según la tabla
    let porcentajeComisionTienda;
    if (porcentajeCumplimiento >= 90 && porcentajeCumplimiento <= 95) {
      porcentajeComisionTienda = 0.003; // 0.30%
    } else if (porcentajeCumplimiento > 95 && porcentajeCumplimiento < 100) {
      porcentajeComisionTienda = 0.006; // 0.60%
    } else if (porcentajeCumplimiento >= 100 && porcentajeCumplimiento < 105) {
      porcentajeComisionTienda = 0.02; // 2%
    } else if (porcentajeCumplimiento >= 105 && porcentajeCumplimiento < 110) {
      porcentajeComisionTienda = 0.0225; // 2.25%
    } else if (porcentajeCumplimiento >= 110 && porcentajeCumplimiento < 115) {
      porcentajeComisionTienda = 0.03; // 3%
    } else if (porcentajeCumplimiento >= 115 && porcentajeCumplimiento < 120) {
      porcentajeComisionTienda = 0.04; // 4%
    } else if (porcentajeCumplimiento >= 120) {
      porcentajeComisionTienda = 0.045; // 4.5%
    } else {
      porcentajeComisionTienda = 0; // Menos del 90%
    }
    
    // Calcular comisión de tienda
    const comisionTienda = montoLogrado * porcentajeComisionTienda;
    
    // Calcular Mi Comisión con los pasos específicos
    // Paso 1: Calcular porcentaje de horas trabajadas (40 horas = 100%)
    const porcentajeHoras = (horas / 40) * 100;
    
    // Paso 2: Obtener el porcentaje según el cargo y multiplicar por porcentaje de horas
    const porcentajeCargo = tipoCalculo === 'Sales Assistant' ? 70 : 150;
    const resultadoPorcentaje = (porcentajeHoras * porcentajeCargo) / 100;
    
    // Paso 3: Dividir entre 2.725 para obtener mi porcentaje de comisión
    const miPorcentajeComision = resultadoPorcentaje / 2.725;
    
    // Paso 4: Multiplicar mi porcentaje por la comisión de tienda
    const miComision = (miPorcentajeComision / 100) * comisionTienda;
    
    setValorFuturo(comisionTienda.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
    setGanancia(miComision.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
    setMostrarResultados(true);
  };

  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <h1>
            <span className="icon">🧮</span> Calculadora de Comisión
          </h1>
          <p className="subtitle">Calcula las comisiones de ventas de tu tienda de forma rápida y sencilla</p>
        </div>

        <div className="calculator-card">
          <h2>Datos de Cálculo</h2>
          
          <div className="form-group">
            <label>Cargo</label>
            <select 
              value={tipoCalculo} 
              onChange={(e) => setTipoCalculo(e.target.value)}
              className="select-input"
            >
              <option value="Sales Assistant">Sales Assistant</option>
              <option value="Store Manager">Store Manager</option>
            </select>
          </div>

          <div className="input-row">
            <div className="form-group">
              <label>Horas</label>
              <input 
                type="number" 
                value={inversionInicial}
                onChange={(e) => setInversionInicial(e.target.value)}
                className="input-field"
              />
            </div>
            
            <div className="form-group">
              <label>Objetivo de Tienda</label>
              <input 
                type="number" 
                value={rendimientoAnual}
                onChange={(e) => setRendimientoAnual(e.target.value)}
                className="input-field"
              />
            </div>
            
            <div className="form-group">
              <label>Monto Logrado</label>
              <input 
                type="number" 
                value={anosInversion}
                onChange={(e) => setAnosInversion(e.target.value)}
                className="input-field"
              />
            </div>
          </div>

          <button onClick={calcular} className="calculate-button">
            <span>📊</span> Calcular
          </button>
        </div>

        {mostrarResultados && (
          <div className="results-container" ref={resultadosRef}>
            <div className="result-card">
              <h3>Comisión Tienda</h3>
              <p className="result-value valor-futuro">{valorFuturo} €</p>
            </div>
            
            <div className="result-card">
              <h3>Mi Comisión</h3>
              <p className="result-value ganancia">{ganancia} €</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;