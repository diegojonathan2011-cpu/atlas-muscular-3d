# Atlas muscular por categorías

## Abrir en Visual Studio Code

1. Abre la carpeta completa en Visual Studio Code.
2. Instala la extensión **Live Server**.
3. Haz clic derecho sobre `index.html`.
4. Elige **Open with Live Server**.

La dirección debe comenzar por:

```text
http://127.0.0.1
```

o:

```text
http://localhost
```

No debe comenzar por `file:///`.

## Contenido

La página incluye tres categorías:

- Cabeza y cuello
- Tronco
- Extremidades

Cada categoría muestra botones de músculos con:

- Descripción
- Ubicación
- Función principal
- Movimiento
- Dato de estudio

## Editar la información

Abre `script.js` y modifica el objeto:

```js
const anatomyData = {
  cabeza: {},
  tronco: {},
  extremidades: {}
};
```

Puedes añadir más músculos copiando uno de los objetos existentes.


## Versión ampliada

Esta versión aumenta el tamaño de cada panel, botones, textos, visor 3D y ficha anatómica.


## Zoom automático

Al seleccionar una región, la cámara enfoca esa zona del cuerpo.
Al seleccionar un músculo, la cámara se acerca todavía más a su ubicación aproximada.

El modelo GLB actual tiene varias zonas unidas, por lo que se usa zoom de cámara en lugar de escalar una malla muscular individual.


## Enfoque centrado por región

Los botones Cabeza y cuello, Tronco y Extremidades ahora:

- centran la zona elegida en el visor;
- acercan la cámara;
- muestran la región con mayor tamaño;
- realizan una transición suave.

El botón Extremidades enfoca principalmente brazos, muslos y piernas en la zona central del visor.


## Nueva sección de biología y bioquímica

Incluye célula, lípidos, carbohidratos, molécula y biomolécula, aminoácidos, ciclo de Krebs y distribución electrónica.


## Módulos interactivos añadidos

### Ciclo de Krebs
- Ocho pasos seleccionables.
- Botones anterior y siguiente.
- Reproducción automática del ciclo.
- Información sobre moléculas y productos energéticos.

### Distribución electrónica
- Selector de elementos.
- Modelo de capas electrónicas.
- Configuración electrónica.
- Electrones por capa y electrones de valencia.
