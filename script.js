const pantalla = document.querySelector('.pantalla');
const botones = document.querySelectorAll('.btn');

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const botonApretado = boton.textContent;

        // --- 1. FUNCIÓN BORRADO TOTAL (C) ---
        if (boton.id === 'c') {
            pantalla.textContent = '0';
            return;
        }

        // --- 2. FUNCIÓN BORRAR ÚLTIMO CARÁCTER (←) ---
        if (boton.id === 'borrar') {
            if (pantalla.textContent.length === 1 || pantalla.textContent === 'ERROR') {
                pantalla.textContent = '0';
            } else {
                pantalla.textContent = pantalla.textContent.slice(0, -1);
            }
            return;
        }

        // --- 3. FUNCIÓN IGUAL (=) ---
        if (boton.id === 'igual') {
            try {
                // eval() procesa la cadena de texto como una operación matemática
                pantalla.textContent = eval(pantalla.textContent);
            } catch {
                pantalla.textContent = 'ERROR';
            }
            return;
        }

        // --- 4. FUNCIONES CIENTÍFICAS (Math) ---
        
        // Raíz Cuadrada
        if (boton.id === 'raiz') {
            pantalla.textContent = Math.sqrt(eval(pantalla.textContent));
            return;
        }

        // Potencia al cuadrado (x²)
        if (boton.id === 'pow') {
            pantalla.textContent = Math.pow(eval(pantalla.textContent), 2);
            return;
        }

        // Pi (π)
        if (boton.id === 'pi') {
            if (pantalla.textContent === '0' || pantalla.textContent === 'ERROR') {
                pantalla.textContent = Math.PI;
            } else {
                pantalla.textContent += Math.PI;
            }
            return;
        }

        // Seno, Coseno, Tangente
        if (boton.id === 'sin' || boton.id === 'cos' || boton.id === 'tan') {
            const valor = eval(pantalla.textContent);
            const radianes = valor * (Math.PI / 180); // Conversión a grados
            
            if (boton.id === 'sin') pantalla.textContent = Math.sin(radianes);
            if (boton.id === 'cos') pantalla.textContent = Math.cos(radianes);
            if (boton.id === 'tan') pantalla.textContent = Math.tan(radianes);
            return;
        }

        // --- 5. ESCRITURA NORMAL EN PANTALLA ---
        if (pantalla.textContent === '0' || pantalla.textContent === 'ERROR') {
            pantalla.textContent = botonApretado;
        } else {
            pantalla.textContent += botonApretado;
        }
    });
});

// --- 6. SOPORTE PARA TECLADO ---
document.addEventListener('keydown', (e) => {
    // Lista de teclas que permitimos usar
    const teclasValidas = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '-', '*', '/', '.', 'Enter', 'Backspace', 'Escape'];

    if (teclasValidas.includes(e.key)) {
        let tecla = e.key;

        // Mapeamos las teclas físicas a los IDs de tus botones
        if (tecla === 'Enter') {
            document.getElementById('igual').click();
        } else if (tecla === 'Backspace') {
            document.getElementById('borrar').click();
        } else if (tecla === 'Escape') {
            document.getElementById('c').click();
        } else {
            // Buscamos el botón que tenga el mismo texto que la tecla presionada
            const botonEncontrado = Array.from(botones).find(b => b.textContent === tecla);
            if (botonEncontrado) botonEncontrado.click();
        }
    }
});
