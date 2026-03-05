document.addEventListener("DOMContentLoaded", function(){

  // ===== Evaluación del prospecto =====
  function evaluarDistribuidor() {
    const skus = parseInt(document.getElementById('skus').value);
    const sucursales = parseInt(document.getElementById('sucursales').value);
    const vehiculos = parseInt(document.getElementById('vehiculos').value);
    const empleados = parseInt(document.getElementById('empleados').value);

    if (isNaN(skus) || isNaN(sucursales) || isNaN(vehiculos) || isNaN(empleados)) {
      alert("Por favor completa todos los campos numéricos para evaluar.");
      return;
    }

    let score = 0;
    if (skus >= 70) score += 25;
    if (sucursales >= 1) score += 25;
    if (vehiculos >= 1) score += 25;
    if (empleados >= 5) score += 25;

    const porcentaje = (score / 100) * 100;
    const resultado = document.getElementById('resultadoEvaluacion');
    resultado.innerHTML = `Resultado: ${porcentaje}%`;

    if(porcentaje < 50){
      resultado.style.background = "#ffe6e6"; 
      resultado.style.borderColor = "red";
      resultado.innerHTML += " - No cumple los requisitos mínimos";
    } else if(porcentaje < 75){
      resultado.style.background = "#fff0e6"; 
      resultado.style.borderColor = "orange";
      resultado.innerHTML += " - Cumple parcialmente";
    } else {
      resultado.style.background = "#e6ffe6"; 
      resultado.style.borderColor = "green";
      resultado.innerHTML += " - ¡Cumple los requisitos!";
    }
  }

  document.getElementById("btnEvaluar").addEventListener("click", evaluarDistribuidor);

  // ===== Guardar formulario =====
  document.getElementById("formDistribuidor").addEventListener("submit", function(e){
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(this).entries());
    let registros = JSON.parse(localStorage.getItem("distribuidores")) || [];
    registros.push(datos);
    localStorage.setItem("distribuidores", JSON.stringify(registros));
    alert("Registro guardado");
  });

  // ===== Llenado automático de Municipio y Estado por CP =====
  let cpData = {};

  fetch('cp.json')
    .then(response => response.json())
    .then(data => { cpData = data; })
    .catch(err => console.error("Error cargando JSON de CP:", err));

  const cpInput = document.getElementById("cp");
  const municipioInput = document.getElementById("municipio");
  const estadoInput = document.getElementById("estado");

  cpInput.addEventListener("input", function(){

    const cp = this.value.trim();

    if(/^\d{5}$/.test(cp)){

      if(cpData[cp]){
        municipioInput.value = cpData[cp].municipio;
        estadoInput.value = cpData[cp].estado;
      }else{
        municipioInput.value = "";
        estadoInput.value = "";
      }

    }else{
      municipioInput.value = "";
      estadoInput.value = "";
    }

  });

});