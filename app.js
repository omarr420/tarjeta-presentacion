// Espera a que todo el contenido del HTML se cargue antes de ejecutar el script
document.addEventListener('DOMContentLoaded', () => {

    // 1. Obtener referencias a los elementos del DOM
    const btnSocial = document.getElementById('btn-social');
    const btnProfesional = document.getElementById('btn-profesional');
    
    const perfilSocial = document.getElementById('perfil-social');
    const perfilProfesional = document.getElementById('perfil-profesional');

    // 2. Función para manejar el clic en el botón Social
    btnSocial.addEventListener('click', () => {
        // Mostrar perfil social y ocultar el profesional
        perfilSocial.classList.remove('hidden');
        perfilProfesional.classList.add('hidden'); // [32]

        // Actualizar estado 'active' de los botones
        btnSocial.classList.add('active');
        btnProfesional.classList.remove('active');
    });

    // 3. Función para manejar el clic en el botón Profesional
    btnProfesional.addEventListener('click', () => {
        // Mostrar perfil profesional y ocultar el social
        perfilProfesional.classList.remove('hidden');
        perfilSocial.classList.add('hidden'); // [32]

        // Actualizar estado 'active' de los botones
        btnProfesional.classList.add('active');
        btnSocial.classList.remove('active');
    });

});
