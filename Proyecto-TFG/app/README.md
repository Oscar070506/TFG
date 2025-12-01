# PRIMERA ENTREGA - TFG

## Funcionamiento:
Este proyecto consta de la primera entrega del Trabajo de Final de Grado del Grado Superior de DAW. 

## Requisitos e instalación
Es necesario tener instalado VSCode con las extensiones minimas para funcionar con HTML, CSS y JavaScript.

### Estructura del proyecto 

    └── app/                     # Carpeta Principal del Proyecto

        └── css/                 # Archivos .css
            
            ├── catalogStyles.css

            ├── indexStyles.css

            ├── Styles.css

        └── html/                 # Archivos .html

            ├── catalogo.html

            ├── home.html

            ├── juego.html

            ├── LogIn.html

            ├── SignIn.html

        └── imgs/         # Fotos de prueba utilizadas en la plantilla

        └── js/           # Archivos .js

            ├── catalogo.js

            ├── categorias.js

            ├── home.js

            ├── juego.js

            ├── LogIn.js

 ## Funcionalides Básicas Añadidas

- En el LogIn y el SignIn se necesitan rellenar todos los huecos
    - Funcionalidades a implementar:
        - Encriptar contraseñas.
        - Enseñar mensaje de exito o error.
        - Añadir estilos para hacerlo más visual.

- En el catalogo pasas a todos los juegos de la web, a partir de aquí vas a otra pagina donde te salen las categorías del juego clicado.
 NOTA: Por ahora solo funcionan las paginas de categorías de "SilkSong" y "Minecraft".

    - Funcionalidades a implementar: 
        - Utilizar la API de Speedrun.
        - Añadir estilos.

- A partir de la pagina del catalogo y las categorias puedes volver al LogIn o al SignIn con los botones de arriba a la derecha.

- Si quieres volver a la pagina del titulo pulsa "index" en el LogIn o el SignIn o "catalogo" si quieres dirigirte al catalogo.
