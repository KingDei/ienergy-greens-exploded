# iEnergy · Catálogo interactivo 3D

**[Explorar la demo ↗](https://ienergy-greens-exploded.kingdei.chatgpt.site/)** · [Arquitectura](#arquitectura)

Gira el envase para leer la etiqueta y pulsa **Explorar por dentro** para separar la tapa, el sello, el polvo y el cuerpo con su base. Selecciona una pieza para conocer su función o cambia de producto desde la misma vista.

## Diseño de la experiencia

| Producto | Qué explorar |
| --- | --- |
| Greens | Mezcla de manzana verde, base vegetal, superfoods, prebióticos y probióticos. |
| V‑UP | Sello protector y mezcla de proteína vegetal con cacao. |
| Golden Shoot | Envase naranja y mezcla cítrica con limón y cúrcuma. |

El recorrido empieza con el envase completo. La vista **Anatomía** separa sus componentes y muestra una ficha para la pieza seleccionada. **Composición** organiza los ingredientes por familias, a partir de la información del empaque.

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
