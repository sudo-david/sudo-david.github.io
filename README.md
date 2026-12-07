# DAVID - OS · Portafolio Interactivo 3D

Portafolio profesional interactivo de **David Duque Vélez (`@sudo-david`)** — Desarrollador de Software, Hardware, Backend y Frontend.

**Sitio en vivo (GitHub Pages):** [https://sudo-david.github.io/](https://sudo-david.github.io/)

---

## Descripción General

**DAVID - OS** combina una presentación clara orientada a reclutadores con una estética inspirada en sistemas de consola retro-futuristas. Está construido con **HTML5, CSS3 y JavaScript puro (ES6+)** sin frameworks pesados ni dependencias externas de producción, integrando un motor de proyección 3D propio en Canvas y síntesis de audio en tiempo real.

---

## Características Implementadas

### Motor Visual 3D e Interactividad
- **Motor 3D en HTML5 Canvas (`app.js`)**: Escena cenital en perspectiva con monolitos volumétricos, cubos de cristal translúcidos, nebulosa animada y 5 orbes luminosos con estelas curvas.
- **Cámara 3D Dinámica por Sección**: Transiciones suaves de perspectiva, zoom, desplazamiento y rotación al navegar entre las distintas pantallas del sistema.
- **Torres 3D Interactivas**: Los monolitos reaccionan al pasar el cursor elevándose suavemente hacia la cámara e iluminando sus aristas, además de emitir una onda de cristal al hacer clic.
- **Puntero Minimalista y Detalles Hover**: Aro de precisión sutil que sigue al mouse (oculto automáticamente en dispositivos táctiles), reflejo radial de cristal (`--mx`, `--my`) sobre tarjetas y menús, e indicadores activos de sección.
- **Pantalla de Carga Arquitectónica (HUD)**: Introducción limpia con acceso rápido por clic o teclado.

### Experiencia de Usuario y Accesibilidad
- **Bilingüe Instantáneo (`ES | EN`)**: Switch tipo toggle en la barra superior que traduce toda la interfaz, proyectos, habilidades, certificaciones y contacto sin recargar la página.
- **Audio Sintetizado (Web Audio API)**: Acorde inicial y sonidos de navegación generados dinámicamente en el navegador, con botón de activación/silencio.
- **Ajustes Visuales en Tiempo Real**: Control de efecto retro CRT (líneas de escaneo), temas de color de nebulosa (*Azul Profundo*, *Esmeralda Digital*, *Ámbar Dorado*), velocidad de animación 3D y proporción de pantalla (`16:9` / `4:3`).
- **Navegación Dual**: Compatible con mouse y teclado (`↑ ↓ ← →`, `Enter / X` para seleccionar, `Esc / O` para volver atrás).
- **Diseño Adaptable (Responsive) y SEO**: Optimizado para escritorio y móviles, con favicon vectorial (`favicon.svg`), vista previa social `1200×630` (`og-preview.jpg`) y metadatos Open Graph / Twitter Cards para LinkedIn, WhatsApp, Discord y X.

---

## Secciones del Portafolio

1. **Proyectos y Habilidades**
   - **Portafolio de Proyectos**:
     - **NEXUS Social**: Red social full-stack en Python (Flask) y MySQL, con visor integrado en pantalla completa de su Diagrama Entidad-Relación (`nexus_er.png`) y enlace al repositorio.
     - **Portafolio Interactivo 3D (DAVID - OS)**: Documentación técnica de este proyecto.
   - **Habilidades y Tecnologías (12 tarjetas con íconos SVG)** filtrables por área:
     - **Backend**: Python, Flask & APIs REST, Java (Nivel Básico), Spring Boot.
     - **Frontend**: Next.js & React, Tailwind CSS, JavaScript (ES6+), HTML5 / CSS3 & Jinja2.
     - **Bases de Datos**: MySQL & SQL relacional.
     - **Hardware**: Mantenimiento preventivo y correctivo de CPUs, Portátiles y equipos Mini PC (HP, Lenovo y Dell).
     - **IA & Herramientas**: IA Aplicada (Gemini, Claude, ChatGPT y Grok) y Git / GitHub / Entornos Dev.
   - **Espacio "Próximamente"**: Reservado para nuevos proyectos en desarrollo.

2. **Certificaciones a futuro**
   - Hoja de ruta en Coursera con enlaces directos a cada programa oficial:
     - [Certificado Profesional de Ciencia de datos de IBM](https://www.coursera.org/professional-certificates/ibm-data-science)
     - [Certificado Profesional de IA de Google](https://www.coursera.org/professional-certificates/google-ai)
     - [Certificado Profesional de Ciberseguridad de Google](https://www.coursera.org/professional-certificates/google-cybersecurity)
     - [Certificado Profesional de Diseño UX de Google](https://www.coursera.org/professional-certificates/google-ux-design)
     - [Certificado Profesional de Microsoft Python Development](https://www.coursera.org/professional-certificates/microsoft-python-developer)

3. **Sobre Mí y Hoja de Vida (CV)**
   - Resumen profesional, formación en el **Politécnico Colombiano Jaime Isaza Cadavid** (Ingeniería Informática y Técnico Profesional en Programación de Sistemas de Información) y botón de descarga directa del CV (`CV_David_Duque_Velez.pdf`).

4. **Contacto y Enlaces**
   - Accesos a LinkedIn, GitHub y copiado rápido de correo con notificación.
   - Formulario de mensaje directo con selección de plataforma en nueva pestaña: **Gmail**, **Outlook Web** o **WhatsApp**.

5. **Ajustes Visuales**
   - Panel centralizado para idioma, CRT, tema de color, velocidad 3D, formato de pantalla y sonido.

---

## Estructura del Proyecto

```text
├── index.html               # Estructura de vistas, pantalla de inicio y metadatos Open Graph
├── styles.css               # Estilos, temas, efectos hover, puntero minimalista y layout responsivo
├── app.js                   # Motor 3D en Canvas, audio Web Audio API, i18n (ES/EN) y datos del portafolio
├── server.js                # Servidor HTTP local ligero en Node.js (puerto 8090)
├── favicon.svg              # Ícono vectorial del monolito 3D y los 4 orbes
├── og-preview.jpg           # Tarjeta Open Graph (1200x630, <100 KB) para vistas previas en redes sociales
├── nexus_er.png             # Diagrama Entidad-Relación de NEXUS Social para el visor integrado
├── CV_David_Duque_Velez.pdf # Hoja de vida descargable en PDF
└── README.md                # Documentación del proyecto
```

---

## Ejecución Local

No requiere instalación de paquetes (`npm install`). Solo necesitas tener **Node.js** instalado:

```bash
git clone https://github.com/sudo-david/sudo-david.github.io.git
cd sudo-david.github.io
node server.js
```

Luego abre en tu navegador: `http://localhost:8090/`

---

## Contacto

- **Portafolio:** [sudo-david.github.io](https://sudo-david.github.io/)
- **LinkedIn:** [David Duque Vélez](https://www.linkedin.com/in/david-duque-v%C3%A9lez-95476641a/)
- **GitHub:** [@sudo-david](https://github.com/sudo-david)
- **Correo:** david11duquev@gmail.com
