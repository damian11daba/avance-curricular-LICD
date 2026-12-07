# Avance Curricular Interactivo · Licenciatura en Ingeniería en Ciencia de Datos (LICD) UC

Plataforma visual e interactiva para el seguimiento y simulación del avance curricular de la carrera de **Licenciatura en Ingeniería en Ciencia de Datos** de la **Pontificia Universidad Católica de Chile (UC)**.

Impartida conjuntamente por:
* **Facultad de Ingeniería (Escuela de Ingeniería)**
* **Facultad de Matemáticas**
* **Instituto de Ingeniería Matemática y Computacional (IMC)**

---

## 🎯 Características Principales

* 📱 **100% Compatible con Celulares y Tablets:**
  * **Diseño adaptativo táctil:** Barra de navegación rápida por semestres (`S1` a `S8`) para saltar de inmediato con un toque al semestre deseado.
  * **Desplazamiento horizontal con Snap:** Las columnas de semestres se ajustan y centran suavemente al deslizar con el dedo.
  * **Bottom Sheet en móviles:** El panel de detalles del curso se despliega desde abajo en pantallas pequeñas (estilo iOS/Android) con fondo atenuado y opciones táctiles cómodas.
  * **Botones optimizados:** Objetivos táctiles amplios (mínimo 32px) para marcar ramos aprobados fácilmente sin errores táctiles.
* 🔗 **Conexiones y flechas estilo Miro:** 
  * Flechas en curvas Bezier dinámicas en SVG que conectan automáticamente cada curso con sus prerrequisitos y con los ramos que desbloquea.
  * **Modo Enfoque:** Al pasar el cursor o hacer clic sobre una asignatura, se destacan en **ámbar** los prerrequisitos necesarios y en **celeste** los ramos que desbloqueas a futuro.
  * **Modo Completo (Miro-style):** Un interruptor en la barra superior permite visualizar toda la red de dependencias curriculares simultáneamente sobre el tablero.
* 📊 **Contador de créditos y progreso en tiempo real:**
  * Seguimiento de créditos aprobados sobre la meta oficial de **405 créditos UC**.
  * Detección automática de cursos **Disponibles para inscribir** (aquellos cuyos prerrequisitos ya cumpliste) y cursos **Bloqueados**.
* 🔍 **Búsqueda y filtros por disciplina:**
  * Filtrado rápido por áreas: Computación (`IIC`), Matemáticas (`MAT`), Ciencia de Datos / IMC (`IMT`), Estadística (`EYP`), Ética (`ETI`), Formación General (`OFG`) y Optativos de Profundización / Minors (`OPR`).
  * Barra de búsqueda por sigla o nombre.
* 💾 **Persistencia y Portabilidad:**
  * Tu avance queda guardado automáticamente en el navegador (`localStorage`).
  * Botones para **Exportar** e **Importar** tu avance en formato JSON.
* ☀️ **Pestaña de Temporada Académica de Verano (TAV):**
  * Vista dedicada para revisar qué ramos de la malla LICD, electivos (`TTF` / `OFG`), requisitos transversales (`VRA`) y cursos complementarios de articulación/OPR se pueden tomar en verano (referencia Buscacursos UC `2025-3`), cruzados automáticamente con tus prerrequisitos aprobados.

---

## 🏛️ Malla Oficial Actualizada (405 Créditos UC)

### **Año 1**
* **Semestre I:**
  * `IIC1103` Introducción a la Programación (10 cr)
  * `MAT1107` Introducción al Cálculo (10 cr)
  * `MAT1207` Introducción al Álgebra y Geometría (10 cr)
  * `MAT007` Taller de Matemáticas para Estadística (15 cr)
  * `FIL2001` Filosofía: ¿Para Qué? (10 cr)
  * `VRA100C` Examen de Comunicación Escrita (0 cr)
* **Semestre II:**
  * `IIC2233` Programación Avanzada (10 cr) — *Req: IIC1103*
  * `IMT2200` Introducción a la Ciencia de Datos (10 cr) — *Req: IIC1103, MAT1207*
  * `IMT2210` Álgebra Lineal para Ciencia de Datos (10 cr) — *Req: IIC1103, MAT1107, MAT1207*
  * `MAT1610` Cálculo I (10 cr) — *Req: MAT1107*
  * `TTF001` Electivo Formación Teológica (10 cr)
  * `VRA2000` Test de Inglés (0 cr)

### **Año 2**
* **Semestre III:**
  * `IIC1253` Matemáticas Discretas (10 cr) — *Req: IMT2210*
  * `IMT2220` Cálculo para Ciencia de Datos (10 cr) — *Req: IMT2210, MAT1610*
  * `IMT2230` Álgebra Lineal Avanzada y Modelamiento (10 cr) — *Req: IMT2210, MAT1610*
  * `ETI195` Ética para Ciencia de Datos y Estadística (10 cr) — *Req: IIC2233, IMT2200*
  * `OFG1` Electivo Formación General 1 (10 cr)
* **Semestre IV:**
  * `EYP1025` Modelos Probabilísticos (10 cr) — *Req: IMT2210, IMT2230*
  * `IIC2133` Estructuras de Datos y Algoritmos (10 cr) — *Req: IIC2233, IIC1253*
  * `IIC2413` Bases de Datos (10 cr) — *Req: IIC2233*
  * `IMT2250` Optimización para Ciencia de Datos (10 cr) — *Req: IMT2210, IMT2220*
  * `OFG2` Electivo Formación General 2 (10 cr)

### **Año 3**
* **Semestre V:**
  * `EYP2114` Inferencia Estadística (10 cr) — *Req: EYP1025*
  * `IIC2613` Inteligencia Artificial (10 cr) — *Req: IIC2233, EYP1025*
  * `IIC2440` Procesamiento de Datos Masivos (Big Data) (10 cr) — *Req: IIC2133, IIC2413*
  * `OPR1` Optativo de Profundización / Minor de Articulación 1 (10 cr)
  * `OFG3` Electivo Formación General 3 (10 cr)
* **Semestre VI:**
  * `EYP210I` Procesos Estocásticos Aplicados (10 cr) — *Req: EYP2114*
  * `EYP230I` Análisis de Regresión (10 cr) — *Req: EYP2114*
  * `IIC2026` Visualización de Información (10 cr) — *Req: IIC1103*
  * `IIC2433` Minería de Datos (10 cr) — *Req: IIC1103, IMT2210, EYP1025*
  * `OFG4` Electivo Formación General 4 (10 cr)

### **Año 4**
* **Semestre VII:**
  * `EYP211I` Simulación Estocástica (10 cr) — *Req: EYP210I*
  * `EYP280I` Métodos Bayesianos (10 cr) — *Req: EYP2114*
  * `IMT2260` Teoría de Aprendizaje Automático (ML) (10 cr) — *Req: IMT2250, EYP2114*
  * `OPR2` Optativo de Profundización / Minor de Articulación 2 (10 cr)
  * `OFG5` Electivo Formación General 5 (10 cr)
* **Semestre VIII:**
  * `IMT2270` Proyecto de Graduación (10 cr) — *Req: ETI195, IMT2250, EYP280I, IMT2260*
  * `OPR3` Optativo de Profundización / Minor de Articulación 3 (10 cr)
  * `OPR4` Optativo de Profundización / Minor de Articulación 4 (10 cr)
  * `OPR5` Optativo de Profundización / Minor de Articulación 5 (10 cr)
  * `OFG6` Electivo Formación General 6 (10 cr)

---

## 🚀 Cómo usar este proyecto

### 1. Ejecución Local Directa
No requiere dependencias ni instalación de servidores:
1. Abre el archivo `index.html` con doble clic en cualquier navegador web moderno (Chrome, Firefox, Safari o Edge).
2. ¡Listo! Todo funciona localmente.

### 2. Publicación en GitHub Pages (Acceso Web para Compañeros)
Puedes publicar este avance curricular para que cualquier estudiante de la carrera pueda acceder directamente desde un enlace web:
1. En tu repositorio en GitHub (`https://github.com/damian11daba/avance-curricular-LICD`), ve a la pestaña **Settings** (Configuración).
2. En el menú lateral izquierdo, haz clic en **Pages**.
3. En **Build and deployment** > **Source**, selecciona `Deploy from a branch`.
4. En **Branch**, selecciona `main` y la carpeta `/(root)`. Haz clic en **Save**.
5. En pocos minutos, tu aplicación estará disponible públicamente en:
   `https://damian11daba.github.io/avance-curricular-LICD/`

---

## 🛠️ Estructura del Código

```text
├── index.html          # Interfaz principal y canvas SVG para flechas
├── style.css           # Estilos modernos, diseño responsive y temas de disciplinas
├── app.js              # Motor interactivo de prerrequisitos, cálculo de avance y renderizado SVG
├── data/
│   └── malla.json      # Base de datos estructurada con cursos, áreas, créditos y prerrequisitos
├── .gitignore          # Archivos omitidos en Git
└── README.md           # Documentación del proyecto
```

---

*Desarrollado con dedicación para los estudiantes de la Licenciatura en Ingeniería en Ciencia de Datos de la Pontificia Universidad Católica de Chile.*
