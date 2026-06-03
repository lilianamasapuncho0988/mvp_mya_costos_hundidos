javascript
document.getElementById('leadForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const negocio = document.getElementById('negocio').value.trim();
    const inversion = document.getElementById('inversion').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('formMessage');

    if(name === "" || negocio === "" || inversion === "" || email === "") {
        msg.innerHTML = "❌ Por favor completa todos los campos.";
        msg.style.color = "#E63946";
        return;
    }

    console.log(`Lead: ${name}, negocio: ${negocio}, inversión hundida: ${inversion}, email: ${email}`);
    msg.innerHTML = `✅ ¡Gracias ${name}! En 24h te enviamos tu análisis de costos hundidos.`;
    msg.style.color = "#2E7D32";
    document.getElementById('leadForm').reset();
});

document.getElementById('ctaButton').addEventListener('click', () => {
    document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });
});