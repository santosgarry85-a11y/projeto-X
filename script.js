document.addEventListener('DOMContentLoaded', () => {
    console.log("Projeto carregado com sucesso!");
    const mainHeading = document.querySelector('h1');
    if (mainHeading) {
        mainHeading.setAttribute('tabindex', '0');
    }
});