# iEnergy · Catálogo interactivo 3D

**[Explorar la demo ↗](https://ienergy-greens-exploded.kingdei.chatgpt.site/)** · [Arquitectura](#arquitectura) · [Ejecución local](#ejecución-local)

Gira el envase para leer la etiqueta y pulsa **Explorar por dentro** para separar la tapa, el sello, el polvo y el cuerpo con su base. Selecciona una pieza para conocer su función o cambia de producto desde la misma vista.

[![Vista inicial del catálogo de iEnergy](docs/catalogo.jpg)](https://ienergy-greens-exploded.kingdei.chatgpt.site/)

## Diseño de la experiencia

| Producto | Qué explorar |
| --- | --- |
| Greens | Mezcla de manzana verde, base vegetal, superfoods, prebióticos y probióticos. |
| V‑UP | Sello protector y mezcla de proteína vegetal con cacao. |
| Golden Shoot | Envase naranja y mezcla cítrica con limón y cúrcuma. |

El recorrido empieza con el envase completo. La vista **Anatomía** separa sus componentes y muestra una ficha para la pieza seleccionada. **Composición** organiza los ingredientes por familias, a partir de la información del empaque.

![Anatomía del envase y ficha de la tapa](docs/anatomia.jpg)

## Tecnologías

![Three.js-r185](https://img.shields.io/badge/Three.js-r185-111111?style=for-the-badge&logo=threedotjs&logoColor=white) ![React](https://img.shields.io/badge/React-087EA4?style=for-the-badge&logo=react&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-775900?style=for-the-badge&logo=javascript&logoColor=white) ![Tailwind CSS-4.2.1](https://img.shields.io/badge/Tailwind_CSS-4.2.1-0E7490?style=for-the-badge&logo=tailwindcss&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-6842C2?style=for-the-badge&logo=vite&logoColor=white) ![Vinext](https://img.shields.io/badge/Vinext-303136?style=for-the-badge&logo=cloudflare&logoColor=white) ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2455BB?style=for-the-badge&logo=githubactions&logoColor=white)

| Tecnología | Función |
| --- | --- |
| Three.js r185 | Dibuja el modelo paramétrico en un lienzo HTML y permite rotar y separar las piezas. |
| React y JavaScript | Conectan el selector de producto, los controles de anatomía y la ficha activa. |
| Tailwind CSS 4.2.1 y CSS | Definen la distribución, el espaciado y los estados visuales. Geist y Geist Mono distinguen titulares de etiquetas técnicas. |
| Vinext y Vite | Generan la página inicial, los datos de React Server Components y los módulos que carga el navegador. |
| Python, Playwright y GitHub Actions | Exportan los recursos públicos, comprueban la copia en Chrome y guardan las capturas. |

## Arquitectura

El producto activo determina qué modelo y qué ingredientes se muestran. La selección de una pieza determina la ficha que acompaña a la escena. El diagrama resume el comportamiento de la aplicación publicada.

```mermaid
flowchart TD
    A["HTML inicial y recursos de Vinext"] --> B["ProductExperience · React"]
    C["Selector de producto"] --> B
    D["Arrastre y selección de pieza"] --> B
    B --> E["Escena 3D · Three.js"]
    B --> F["Ficha de la pieza"]
    B --> G["Composición del producto"]
    E --> H["Envase ensamblado o separado"]
```

## Construcción y verificación

Este repositorio conserva la **distribución compilada** del sitio. Los componentes editables originales de React y la configuración de compilación de Sites no están incluidos. El visor se puede ejecutar con un servidor estático, sin instalar dependencias de desarrollo ni configurar una base de datos.

```mermaid
flowchart TD
    A["Sitio publicado"] --> B["tools/export.py"]
    B --> C["HTML, módulos, estilos y fuentes"]
    C --> D{"¿Funciona en Chrome sin peticiones externas?"}
    D -->|Sí| E["Guardar dist y capturas en main"]
    D -->|No| F["Detener la actualización"]
```

El [flujo de GitHub Actions](https://github.com/KingDei/ienergy-greens-exploded/actions/workflows/catalogo.yml) se inicia manualmente o al actualizar las herramientas o el flujo en `main`. [Playwright](tools/check.cjs) comprueba el lienzo de Three.js, abre la anatomía y verifica la ficha de la tapa en los tres productos.

## Ejecución local

Con Git y Python 3 instalados, ejecuta lo siguiente en la terminal.

```bash
git clone https://github.com/KingDei/ienergy-greens-exploded.git
cd ienergy-greens-exploded
python3 -m http.server 8010 --bind 127.0.0.1 --directory dist
```

Abre [http://127.0.0.1:8010](http://127.0.0.1:8010) en un navegador con WebGL. Sirve `dist/` desde la raíz del servidor porque la página busca sus recursos en `/assets/`.
