## Versión actual (index.html)

La página principal ahora es la app completa de **¿Quién es el más vacán?**:

- **App de preguntas para el juego de mesa:** cada jugador escribe su nombre junto al color de su vaca (hasta 8) y la app lleva los puntos con cubos en una pista del 1 al 10. Reemplaza a los perritos de ropa.
- **Jugar en línea con amigos (o con bots):** abre el multijugador en `/jugar/` (cada uno desde su celular; el host puede sumar hasta 3 bots, también para jugar solo).
  `_worker.js` (Cloudflare Pages) lo muestra con un proxy al servidor del multijugador en Render (repo `vacan-multijugador`), y `_routes.json`
  hace que solo `/jugar/*`, `/socket.io/*` y `/qr.svg` pasen por el proxy; todo lo demás son estos archivos estáticos. El código de la versión
  anterior contra robots sigue en `index.html` (vista `v-config`), pero ya no tiene botón en la portada.
- Usa el banco de preguntas de las categorías (40 por categoría). "Educación financiera (+14)" viene del libro *Yo y mis finanzas* (Mineduc y CMF) y no entra en "Mezcla de todo", porque el juego es para 8+.
- Las imágenes de cartas y personajes están en `assets/`. La versión anterior de la página quedó en `preguntas-version-anterior.html`.

---

"Quien es el más Vacán? "(Who is the G.O.A.T) 🐮✨
This is a fun, fast-paced "True or False" trivia game designed to challenge your general knowledge while keeping you entertained. It's built as a lightweight, interactive web application.

🚀 Overview
The project is an interactive web game that presents a series of random facts. Users must test their knowledge by guessing whether a statement is "True" or "False" before revealing the answer. It features smooth CSS animations, a responsive design, and a celebratory confetti finish.

🛠️ Technologies Used
HTML5: Core structure.

CSS3: Styling, @keyframes animations, and responsive layout.

JavaScript: Game logic, question bank management, and state control.

Canvas Confetti: External library for the victory celebration effect.

📦 Key Features
Dynamic Question Bank: Includes a diverse array of fun, verified facts.

Engaging Interface: Animated gradient background and a "floating" mascot animation.

User Experience (UX):

On-demand answer reveal.

Real-time question counter.

Victory celebration (confetti.js) upon completion.

Responsive: Fully optimized for mobile and desktop screens.

⚙️ How to Run
Clone this repository or download the index.html file.

Ensure you have an image file named VACAN_2.png in the same directory (the code will gracefully hide it if the image is missing).

Open index.html in any web browser. No server setup is required!

💡 Future Roadmap
Given your interest in branding and creating tangible items (like board games) and online opportunities, here are some ways to expand this project:

Branding Integration: Customize the UI/UX to match your music branding style.

Persistence: Implement localStorage to save user progress or high scores.

Categorization: Add difficulty levels or specific categories (e.g., Music, Science, History, Geography).

Game Expansion: Turn this digital prototype into a physical card game deck for your merchandise line.

Developed with passion for trivia and fun. 🎵
