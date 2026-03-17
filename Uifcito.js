var pupilas = document.querySelectorAll("[data-acc-text='PupilaIzquierda'], [data-acc-text='PupilaDerecha']");

window.addEventListener('mousemove', (e) => {
    pupilas.forEach((pupil) => {
        var rect = pupil.getBoundingClientRect();
        var x = rect.left + (rect.width / 2);
        var y = rect.top + (rect.height / 2);
        
        var rad = Math.atan2(e.pageX - x, e.pageY - y);
        var rot = (rad * (180 / Math.PI) * -1) + 180;
        
        var distX = Math.cos(rad) * 5; 
        var distY = Math.sin(rad) * 5;
        
        pupil.style.transform = `translate(${distX}px, ${distY}px)`;
    });
});

console.log("Pupilas Activas");
console.log("¡Hola! Soy un script que hace que las pupilas sigan el cursor del mouse. ¡Disfruta de la experiencia interactiva!");