const pantalla = document.querySelector('.pantalla'); 
const botones = document.querySelectorAll('.btn');     

botones.forEach(boton => {
	boton.addEventListener('click', () => {
		const botonApretado = boton.textContent;

		if(boton.id === 'c') {
			pantalla.textContent = '0';
			return;
		}

		if(boton.id === 'borrar') {
			if (pantalla.textContent.length === 1 || pantalla.textContent === 'ERROR') {
				pantalla.textContent = '0';
			} else {
				pantalla.textContent = pantalla.textContent.slice(0, -1);
			}
			return;
 		}

 		if(boton.id === 'igual') {
 			try {
 				pantalla.textContent = eval(pantalla.textContent);
 			} catch {
 				pantalla.textContent = 'ERROR';
 			}
 			return;
 		}

 		if (pantalla.textContent === '0' || pantalla.textContent === 'ERROR') {
 			pantalla.textContent = botonApretado;
 		} else {
 			pantalla.textContent += botonApretado;
    	}
  	}); 
});

document.addEventListener('keydown', (e) => {
    const teclasValidas = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '-', '*', '/', '.', 'Enter', 'Backspace', 'Escape'];

    if (teclasValidas.includes(e.key)) {
        let tecla = e.key;

        if (tecla === 'Enter') {
            document.getElementById('igual').click();
        } else if (tecla === 'Backspace') {
            document.getElementById('borrar').click();
        } else if (tecla === 'Escape') {
            document.getElementById('c').click();
        } else {
            const boton = Array.from(botones).find(b => b.textContent === tecla);
            if (boton) boton.click();
        }
    }
});