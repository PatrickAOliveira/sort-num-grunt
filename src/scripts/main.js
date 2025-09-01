document.addEventListener("DOMContentLoaded", function () {
	document
		.getElementById("form-sorteador")
		.addEventListener("submit", function (event) {
			event.preventDefault();
			const numMax = parseInt(document.getElementById("num-max").value);
			if (isNaN(numMax) || numMax <= 0) {
				alert("Por favor, insira um número máximo válido.");
				return;
			}
			const numeroSorteado = Math.floor(Math.random() * numMax) + 1;
			document.getElementById(
				"resultado"
			).textContent = `Número sorteado: ${numeroSorteado}`;
			document.getElementById("resultado").style.display = "block";
		});
});
