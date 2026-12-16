Genera la siguiente aplicación en ASTRO.  La página se deberá poder ver tanto en local y la subiré luego a vercel.

Todo el codigo que se muestre por pantalla ha de poder leerse en catalán y tambien en castellano, es decir debe ser multilingüe esta aplicacion y el alumno puede escoger el idioma.

Quiero que desarrolles una **aplicación web educativa e interactiva para enseñar Markdown a alumnos**, completamente orientada a la práctica.

El objetivo principal de la aplicación es que el alumno **aprenda Markdown escribiendo Markdown**, viendo inmediatamente el resultado que produce y resolviendo ejercicios progresivos.

No quiero una página web estática ni un simple manual de Markdown. Quiero crear una experiencia similar a una plataforma de aprendizaje interactivo, donde el alumno avance por capítulos, aprenda conceptos breves, observe ejemplos, escriba código Markdown y tenga que superar ejercicios para continuar.

---

# 1. OBJETIVO EDUCATIVO

La aplicación debe enseñar Markdown desde cero hasta un nivel intermedio/avanzado.

El alumno debe aprender principalmente mediante el siguiente ciclo:

1. Se explica brevemente un concepto.
2. Se muestra un ejemplo de Markdown.
3. Se muestra el resultado visual del Markdown.
4. Se propone un reto.
5. El alumno debe escribir Markdown.
6. La aplicación renderiza el Markdown escrito.
7. Se compara el resultado del alumno con el resultado esperado.
8. Se proporciona feedback.
9. El alumno puede corregir el ejercicio.
10. Cuando lo supera, desbloquea el siguiente ejercicio o capítulo.

La filosofía debe ser:

> "No memorices Markdown. Aprende a construir documentos con Markdown."

---

# 2. CONCEPTO PRINCIPAL DE LA INTERFAZ

La aplicación debe tener una interfaz dividida principalmente en dos zonas:

## Zona izquierda: editor Markdown

Debe existir un editor donde el alumno pueda escribir Markdown.

Por ejemplo:

```markdown
# Mi primer documento

Este es mi primer documento escrito en Markdown.

**Texto importante**

- Elemento 1
- Elemento 2
- Elemento 3
```

## Zona derecha: resultado

Debe aparecer inmediatamente el resultado renderizado:

# Mi primer documento

Este es mi primer documento escrito en Markdown.

**Texto importante**

- Elemento 1
- Elemento 2
- Elemento 3

El alumno debe poder modificar el Markdown y comprobar visualmente cómo cambia el resultado.

La actualización del resultado debe ser prácticamente instantánea.

---

# 3. PRINCIPIO FUNDAMENTAL DE LOS EJERCICIOS

Los ejercicios deben invertir el enfoque habitual de los tutoriales.

No quiero que todos los ejercicios sean:

> "Escribe un encabezado utilizando #."

Quiero que muchos ejercicios sean de este tipo:

---

### Reto

La pantalla debe mostrar exactamente este resultado:

# Mi película favorita

Mi película favorita es **Interstellar**.

- Director: Christopher Nolan
- Año: 2014
- Género: Ciencia ficción

**Tu misión:** escribe el Markdown necesario para conseguir exactamente ese resultado.

[EDITOR MARKDOWN]

[RESULTADO]

---

De esta forma, el alumno tiene que observar el resultado y deducir qué Markdown necesita utilizar.

Debe aprender haciendo.

---

# 4. ESTRUCTURA DEL CURSO

Crea varios capítulos progresivos.

Como mínimo, incluye los siguientes:

## Capítulo 1 — Primeros pasos con Markdown

Introducción a Markdown.

Contenidos:

- Qué es Markdown.
- Para qué sirve.
- Cómo funciona.
- Markdown frente a texto normal.
- Cómo escribir el primer documento.

Conceptos:

- Texto normal.
- Párrafos.
- Saltos de línea.
- Encabezados.
- Títulos de diferentes niveles.

Ejercicios:

- Crear un título.
- Crear varios niveles de encabezados.
- Crear un pequeño documento.
- Reconstruir una pantalla a partir de su resultado visual.

---

# Capítulo 2 — Énfasis en el texto

Enseñar:

- Negrita.
- Cursiva.
- Negrita + cursiva.
- Tachado si se utiliza una variante compatible.
- Texto destacado.
- Combinación de estilos.

Ejemplo:

```markdown
Este texto es **importante**.

Este texto está en *cursiva*.

Este texto es ***muy importante***.
```

Ejercicios progresivos.

Uno de los ejercicios debe mostrar un texto visualmente formateado y pedir al alumno que escriba el Markdown necesario para reproducirlo.

---

# Capítulo 3 — Listas

Enseñar:

- Listas desordenadas.
- Listas ordenadas.
- Listas anidadas.
- Diferentes niveles de indentación.

Ejemplo:

```markdown
- Frutas
  - Manzana
  - Plátano
  - Naranja

- Verduras
  - Zanahoria
  - Lechuga
```

También ejercicios en los que el alumno tenga que reproducir visualmente una lista.

---

# Capítulo 4 — Enlaces

Enseñar:

- Enlaces básicos.
- Texto del enlace.
- Enlaces a páginas web.
- Enlaces internos cuando sea apropiado.

Ejemplo:

```markdown
[Visita Wikipedia](https://www.wikipedia.org/)
```

Ejercicios:

- Crear un enlace.
- Crear varios enlaces.
- Reconstruir una tarjeta con enlaces a partir de la representación visual.

---

# Capítulo 5 — Imágenes

Enseñar:

```markdown
![Descripción de la imagen](imagen.jpg)
```

Explicar:

- Sintaxis.
- Texto alternativo.
- URL o ruta de la imagen.
- Diferencia entre enlace e imagen.

Los ejercicios deben permitir trabajar con imágenes.

Si la aplicación necesita imágenes de ejemplo, utiliza imágenes educativas o placeholders.

---

# Capítulo 6 — Código

Enseñar:

- Código inline.
- Bloques de código.
- Fenced code blocks.
- Especificación del lenguaje.

Ejemplos:

```markdown
Utiliza `print()` para mostrar información.
```

Y:

````markdown
```python
print("Hola mundo")
```
````

Mostrar el resultado correctamente formateado.

Ejercicios:

- Crear código inline.
- Crear bloques de código.
- Crear bloques de código indicando el lenguaje.
- Reproducir visualmente bloques de código.

---

# Capítulo 7 — Citas

Enseñar:

```markdown
> Esta es una cita.
```

También:

```markdown
> Esta es una cita
> que ocupa varias líneas.
```

Ejercicios de dificultad creciente.

---

# Capítulo 8 — Líneas horizontales y organización

Enseñar:

```markdown
---
```

Y otras formas compatibles con Markdown estándar.

Crear ejercicios donde el alumno tenga que reproducir una estructura visual utilizando encabezados, párrafos y separadores.

---

# Capítulo 9 — Tablas

Enseñar tablas Markdown.

Ejemplo:

```markdown
| Nombre | Edad | Ciudad |
|---|---:|---|
| Ana | 20 | Barcelona |
| Luis | 22 | Madrid |
| Marta | 19 | Valencia |
```

Explicar:

- Encabezados.
- Separadores.
- Filas.
- Columnas.
- Alineación.

Ejercicios:

1. Crear una tabla sencilla.
2. Completar una tabla.
3. Crear una tabla a partir de un diseño visual.
4. Crear una tabla con diferentes alineaciones.

---

# Capítulo 10 — Combinación de elementos

Aquí deben comenzar los ejercicios más interesantes.

El alumno tendrá que combinar:

- Encabezados.
- Párrafos.
- Negrita.
- Cursiva.
- Listas.
- Enlaces.
- Imágenes.
- Código.
- Citas.
- Tablas.
- Separadores.

Ejemplo de reto:

> Reproduce exactamente el siguiente documento utilizando Markdown.

Y mostrar una pantalla visual parecida a:

# Guía de Python

Python es un lenguaje de programación **sencillo y potente**.

## Características

- Fácil de aprender
- Gran comunidad
- Muchas bibliotecas

> Python es uno de los lenguajes más utilizados.

### Recursos

[Documentación oficial](https://python.org)

El alumno tendrá que construir todo el documento mediante Markdown.

---

# Capítulo 11 — Markdown avanzado

Introducir conceptos que sean habituales y compatibles con implementaciones modernas de Markdown, explicando claramente cuándo se trata de Markdown estándar y cuándo de una extensión.

Posibles contenidos:

- HTML dentro de Markdown.
- Checkboxes/task lists.
- Escapado de caracteres.
- Caracteres especiales.
- Anidamiento de elementos.
- Referencias.
- Buenas prácticas.
- Organización de documentos largos.

No asumir que todas las plataformas soportan exactamente las mismas extensiones.

Cuando se enseñe una característica no perteneciente al Markdown original/estándar, indicarlo claramente.

---

# Capítulo 12 — Proyecto final

Crear un proyecto final en el que el alumno tenga que construir un documento completo.

Por ejemplo:

## "Crea la página de presentación de un proyecto"

El resultado esperado podría incluir:

- Título.
- Descripción.
- Índice.
- Secciones.
- Listas.
- Tabla.
- Imagen.
- Enlaces.
- Bloque de código.
- Cita.
- Checklist.
- Separadores.

El alumno deberá crear todo utilizando Markdown.

El proyecto final debe evaluar varios conocimientos simultáneamente.

---

# 5. SISTEMA DE EJERCICIOS

Cada capítulo debe contener varios ejercicios.

Utiliza una progresión:

### Nivel 1 — Fácil

El concepto acaba de explicarse.

Ejemplo:

> Crea un encabezado de nivel 1 que diga "Mi página".

### Nivel 2 — Aplicación

Combinar dos conceptos.

Ejemplo:

> Crea un título y un párrafo con una palabra en negrita.

### Nivel 3 — Reconstrucción

Mostrar únicamente el resultado visual y pedir al alumno que escriba el Markdown.

### Nivel 4 — Combinación

Combinar varios elementos.

### Nivel 5 — Reto

Dar una pantalla relativamente compleja y pedir al alumno que la reproduzca utilizando únicamente Markdown.

---

# 6. EJERCICIOS DE "REPRODUCE LA PANTALLA"

Este debe ser uno de los elementos centrales de la aplicación.

El ejercicio debe mostrar algo parecido a:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## Perfil del estudiante

**Nombre:** Laura

### Intereses

- Programación
- Música
- Fotografía

### Web favorita

[Wikipedia](https://www.wikipedia.org/)

> Aprender haciendo es la mejor forma de aprender.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Y debajo:

> **Escribe el Markdown necesario para reproducir exactamente esta pantalla.**

A la izquierda:

```text
[EDITOR]
```

A la derecha:

```text
[PREVISUALIZACIÓN]
```

El alumno debe ir construyendo la pantalla.

---

# 7. EVALUACIÓN DE LOS EJERCICIOS

No limitar la evaluación a comparar literalmente el texto introducido.

Por ejemplo, estas dos soluciones deberían poder considerarse correctas si generan el mismo resultado visual:

```markdown
# Hola
```

y una variante equivalente que produzca el mismo encabezado según las reglas admitidas.

La evaluación debería analizar, cuando sea posible:

- Estructura Markdown.
- Elementos presentes.
- Jerarquía.
- Contenido.
- Formato.
- Número de elementos.
- Enlaces.
- Tablas.
- Código.

Debe distinguir entre:

### Correcto

El resultado cumple todos los requisitos.

### Casi correcto

El alumno ha entendido el concepto pero ha cometido pequeños errores.

### Incorrecto

Faltan elementos importantes o la estructura no es correcta.

---

# 8. FEEDBACK EDUCATIVO

El feedback es muy importante.

NO mostrar simplemente:

> ❌ Incorrecto.

En su lugar:

> ⚠️ Casi lo tienes.
>
> El título es correcto y la lista también, pero falta convertir "Python" en un enlace.

También proporcionar pistas progresivas.

Por ejemplo:

### Pista 1

> Recuerda que los enlaces utilizan corchetes y paréntesis.

### Pista 2

> La estructura es:
>
> `[texto](dirección)`

### Pista 3

Mostrar parcialmente:

```markdown
[Python](__________)
```

La solución completa solamente debe mostrarse cuando el alumno solicite "Ver solución".

---

# 9. EVITAR DAR LA SOLUCIÓN DEMASIADO PRONTO

El sistema debe fomentar el razonamiento.

Cuando el alumno cometa un error:

1. Indicar qué parte no coincide.
2. Dar una pista.
3. Permitir volver a intentarlo.
4. Mostrar una segunda pista si sigue fallando.
5. Mostrar la solución únicamente bajo petición.

No revelar automáticamente todo el Markdown correcto después del primer error.

---

# 10. PROGRESO DEL ALUMNO

Crear un sistema de progreso.

Debe mostrar:

- Capítulo actual.
- Ejercicio actual.
- Ejercicios completados.
- Porcentaje de progreso.
- Puntuación.
- Racha o número de ejercicios consecutivos correctos, si resulta apropiado.
- Capítulos desbloqueados.

Ejemplo:

```text
CURSO DE MARKDOWN

████████████░░░░░░ 65%

✓ Capítulo 1
✓ Capítulo 2
✓ Capítulo 3
✓ Capítulo 4
→ Capítulo 5
🔒 Capítulo 6
🔒 Capítulo 7
```

---

# 11. GAMIFICACIÓN

Añadir gamificación ligera, sin convertir el curso en un juego que distraiga del aprendizaje.

Por ejemplo:

- Puntos.
- Medallas.
- Progreso.
- Rachas.
- Desafíos.
- Niveles.

Medallas posibles:

🏆 Primer documento  
🏆 Maestro de los encabezados  
🏆 Experto en listas  
🏆 Señor de las tablas  
🏆 Ninja del Markdown  
🏆 Maestro Markdown

No utilizar una gamificación excesivamente infantil si la aplicación está destinada a alumnos adolescentes o adultos.

---

# 12. EDITOR MARKDOWN

El editor debe ser cómodo y educativo.

Debe incluir:

- Numeración de líneas opcional.
- Resaltado de sintaxis.
- Atajos de teclado.
- Botón para ejecutar/comprobar.
- Botón para limpiar.
- Botón para reiniciar ejercicio.
- Botón para solicitar pista.
- Botón para ver solución.

Si es posible, incluir una pequeña barra de herramientas, pero el alumno debe seguir aprendiendo la sintaxis y no depender exclusivamente de botones.

Por ejemplo:

**B** → inserta sintaxis de negrita.

*I* → inserta sintaxis de cursiva.

🔗 → inserta estructura de enlace.

`<>` → inserta código.

---

# 13. PREVISUALIZACIÓN

La previsualización debe renderizar el Markdown de forma clara y agradable.

Debe actualizarse mientras el alumno escribe.

Cuando el ejercicio consiste en reproducir una pantalla, debe existir una comparación visual entre:

### Resultado esperado

y

### Resultado del alumno

La comparación puede utilizar:

- Indicadores visuales.
- Elementos marcados como correctos.
- Elementos que faltan.
- Diferencias estructurales.

No depender únicamente de comparar píxeles, ya que el Markdown puede generar resultados equivalentes utilizando sintaxis diferente.

---

# 14. MODO "LIBRE"

Además de los ejercicios, debe existir un espacio:

## Playground

En este modo el alumno puede escribir Markdown libremente sin evaluación.

Debe poder experimentar con:

- Encabezados.
- Texto.
- Listas.
- Tablas.
- Código.
- Enlaces.
- Imágenes.
- Citas.

La previsualización debe aparecer al lado.

Este espacio sirve para experimentar antes de realizar los ejercicios.

---

# 15. DICCIONARIO / REFERENCIA RÁPIDA

Añadir una sección de consulta rápida.

Por ejemplo:

| Elemento | Markdown |
|---|---|
| Encabezado | `# Título` |
| Negrita | `**texto**` |
| Cursiva | `*texto*` |
| Enlace | `[texto](url)` |
| Imagen | `![alt](url)` |
| Lista | `- elemento` |
| Cita | `> cita` |
| Código | `` `código` `` |
| Separador | `---` |

Cada elemento debe poder seleccionarse para obtener:

- Explicación.
- Ejemplo.
- Resultado visual.
- Ejercicio relacionado.

---

# 16. DISEÑO VISUAL

La interfaz debe ser moderna, limpia y educativa.

Evitar que parezca una aplicación empresarial.

Debe sentirse como una plataforma de aprendizaje tecnológico.

Características:

- Diseño responsive.
- Buena jerarquía visual.
- Tipografía clara.
- Código con fuente monoespaciada.
- Editor claramente diferenciado.
- Previsualización limpia.
- Indicadores de progreso.
- Tarjetas para ejercicios.
- Animaciones sutiles.
- Feedback visual inmediato.

Debe funcionar correctamente en:

- Ordenador.
- Tablet.
- Pantallas pequeñas.

En móvil, el editor y la previsualización pueden colocarse verticalmente.

---

# 17. MODO OSCURO

Incluir modo oscuro y modo claro.

El editor de código debe resultar especialmente cómodo en modo oscuro.

Guardar la preferencia del alumno.

---

# 18. ESTRUCTURA DE CADA LECCIÓN

Cada lección debería seguir aproximadamente esta estructura:

### 1. Objetivo

"En esta lección aprenderás a crear encabezados."

### 2. Explicación breve

No escribir grandes bloques de teoría.

### 3. Ejemplo

Mostrar:

```markdown
# Título principal
## Subtítulo
### Sección
```

### 4. Resultado

Mostrar el resultado renderizado.

### 5. Prueba rápida

Un pequeño ejercicio sencillo.

### 6. Reto

Un ejercicio más complejo.

### 7. Reto visual

Mostrar una pantalla y pedir que el alumno la reproduzca.

### 8. Resumen

Mostrar las ideas principales.

### 9. Siguiente lección

Desbloquear el siguiente contenido si se han completado los requisitos.

---

# 19. EJEMPLO DE UN EJERCICIO COMPLETO

Crear un ejercicio como este:

## Reto: crea una ficha de libro

### Resultado que debes conseguir

# El Principito

**Autor:** Antoine de Saint-Exupéry

*El Principito* es una obra literaria publicada en 1943.

### Información

- Género: Novela
- Publicación: 1943
- Idioma original: Francés

> Una historia sobre la amistad, la imaginación y la forma de ver el mundo.

### Tu misión

Escribe el Markdown necesario para generar exactamente esa estructura.

El editor comienza vacío.

El alumno debe descubrir que necesita:

- Un encabezado.
- Texto en negrita.
- Texto en cursiva.
- Otro encabezado.
- Una lista.
- Una cita.

El sistema debe evaluar todos esos elementos.

---

# 20. EJERCICIOS CON ERRORES INTENCIONADOS

También crear ejercicios del tipo:

> "Este Markdown tiene varios errores. Corrígelo."

Ejemplo:

```markdown
# Mi página

**Bienvenido a mi página*

- Uno
- Dos
  - Tres

[Google](google.com
```

El alumno tiene que encontrar los errores.

Esto permite desarrollar también habilidades de depuración.

---

# 21. RETOS DE INTERPRETACIÓN

Crear ejercicios en los que se muestre Markdown y el alumno tenga que predecir qué aparecerá en pantalla.

Ejemplo:

```markdown
# Hola

Este es un **texto importante**.

- A
- B
```

Pregunta:

> ¿Qué aparecerá en pantalla?

Después mostrar varias opciones.

Esto sirve para comprobar que el alumno entiende la relación entre sintaxis y resultado.

---

# 22. RETOS INVERSOS

Alternar siempre entre dos direcciones:

### Markdown → resultado

El alumno ve Markdown y debe predecir el resultado.

### Resultado → Markdown

El alumno ve el resultado y debe construir el Markdown.

La segunda modalidad debe ser especialmente importante.

---

# 23. NIVELES DE DIFICULTAD

Cada ejercicio debe tener una dificultad:

🟢 Fácil  
🟡 Medio  
🔴 Difícil  
🟣 Reto

La dificultad debe aumentar progresivamente.

---

# 24. SISTEMA DE PUNTUACIÓN

Proponer una puntuación sencilla.

Por ejemplo:

- Resolver sin pistas: 100 puntos.
- Una pista: 80 puntos.
- Dos pistas: 60 puntos.
- Ver solución: 0 puntos.

No penalizar excesivamente los errores.

El objetivo es aprender, no castigar.

---

# 25. ACCESIBILIDAD

La aplicación debe cumplir buenas prácticas de accesibilidad.

Incluir:

- Navegación mediante teclado.
- Contraste suficiente.
- Etiquetas accesibles.
- Estados no comunicados únicamente mediante color.
- Tamaños de texto adecuados.
- Feedback comprensible.
- No depender exclusivamente de iconos.

---

# 26. PERSISTENCIA DEL PROGRESO

Guardar el progreso del alumno.

Si no existe backend, utilizar almacenamiento local del navegador como primera implementación.

Guardar:

- Capítulos completados.
- Ejercicios superados.
- Puntuaciones.
- Configuración.
- Modo claro/oscuro.
- Última posición del curso.

La aplicación debe poder continuar donde el alumno lo dejó.

---

# 27. CONTENIDO EDUCATIVO

El contenido debe estar escrito en un lenguaje claro.

No utilizar explicaciones excesivamente técnicas al principio.

Introducir conceptos progresivamente.

Cada concepto nuevo debe responder:

1. ¿Qué es?
2. ¿Para qué sirve?
3. ¿Cómo se escribe?
4. ¿Qué resultado produce?
5. ¿Cuándo lo utilizaría?
6. ¿Cómo puedo practicarlo?

---

# 28. REGLAS IMPORTANTES SOBRE MARKDOWN

La aplicación debe ser técnicamente rigurosa.

No asumir que todas las implementaciones de Markdown son iguales.

Distinguir claramente entre:

- Markdown estándar.
- CommonMark.
- GitHub Flavored Markdown (GFM).
- Extensiones específicas.

Si decides utilizar GFM como dialecto principal para la aplicación, indicarlo al principio.

Por ejemplo:

> "En este curso utilizaremos principalmente Markdown compatible con CommonMark y algunas características de GitHub Flavored Markdown."

La aplicación debe renderizar siempre utilizando el mismo dialecto que utiliza el sistema de evaluación.

---

# 29. ARQUITECTURA DEL CONTENIDO

Diseña los ejercicios de manera que sea fácil añadir nuevos posteriormente.

No codificar cada ejercicio directamente dentro de los componentes.

Utilizar una estructura de datos similar conceptualmente a:

```javascript
{
  id: "listas-03",
  chapter: 3,
  title: "Construye una lista",
  difficulty: "medium",
  instruction: "Reproduce el siguiente resultado...",
  expected: {
    type: "document",
    elements: [...]
  },
  hints: [
    "...",
    "..."
  ],
  solution: "...",
  points: 100
}
```

El formato concreto puede ser diferente si existe una arquitectura mejor, pero debe ser fácil añadir cientos de ejercicios.

---

# 30. BANCO DE EJERCICIOS

Diseñar la aplicación para que pueda contener un banco amplio de ejercicios.

Cada ejercicio debe poder etiquetarse por:

- Capítulo.
- Concepto.
- Dificultad.
- Tipo.
- Competencia.

Tipos posibles:

- `write`
- `visual_to_markdown`
- `markdown_to_visual`
- `fix_errors`
- `multiple_choice`
- `complete`
- `challenge`

---

# 31. GENERACIÓN DE VARIANTES

Cuando sea posible, permitir generar diferentes variantes de un ejercicio.

Por ejemplo, en lugar de que todos los alumnos reciban:

> "Crea una lista de frutas."

Un ejercicio podría variar:

- Frutas.
- Países.
- Animales.
- Lenguajes de programación.
- Películas.
- Deportes.

Esto permite reutilizar la misma competencia sin que todos los ejercicios sean idénticos.

---

# 32. PANEL DEL PROFESOR — OPCIONAL PERO RECOMENDADO

Si la aplicación tiene backend, añade un panel para profesores.

El profesor podría:

- Ver alumnos.
- Ver progreso.
- Ver ejercicios completados.
- Ver puntuaciones.
- Ver errores frecuentes.
- Crear ejercicios.
- Editar ejercicios.
- Crear capítulos.
- Consultar estadísticas.

Si no se implementa backend en esta primera versión, deja la arquitectura preparada para añadirlo posteriormente.

---

# 33. ESTADÍSTICAS

Mostrar al alumno estadísticas sencillas:

```text
Ejercicios completados: 37
Puntos: 3.420
Precisión: 89%
Capítulo actual: Tablas
Mejor racha: 12
```

También:

> "Tu punto fuerte: listas"
>
> "Te recomendamos practicar: tablas"

---

# 34. EXPERIENCIA DEL ALUMNO

La navegación debe ser muy intuitiva.

El alumno debe saber siempre:

- Dónde está.
- Qué está aprendiendo.
- Qué debe hacer.
- Cuánto le falta.
- Si su respuesta es correcta.
- Qué debe mejorar.

No saturar la interfaz.

---

# 35. PANTALLA INICIAL

Crear una pantalla inicial con:

# Aprende Markdown

> Aprende a crear documentos profesionales escribiendo Markdown.

Botón:

**Comenzar curso**

Y debajo:

- 12 capítulos.
- Decenas de ejercicios.
- Retos interactivos.
- Editor Markdown.
- Previsualización en tiempo real.

Mostrar una pequeña demostración visual del concepto:

```text
MARKDOWN                  RESULTADO

# Hola                    Hola
                           ────

**Importante**            Importante

- Uno                     • Uno
- Dos                     • Dos
```

---

# 36. PANTALLA DE CAPÍTULOS

Mostrar los capítulos como un recorrido.

Ejemplo:

```text
01  Primeros pasos        ✓
02  Texto                 ✓
03  Listas                ✓
04  Enlaces               →
05  Imágenes              🔒
06  Código                🔒
07  Citas                 🔒
08  Tablas                🔒
09  Combinación           🔒
10  Markdown avanzado     🔒
11  Proyecto               🔒
```

---

# 37. NO HACER

No quiero:

- Un manual estático.
- Párrafos interminables de teoría.
- Ejercicios únicamente de opción múltiple.
- Un editor sin evaluación.
- Un sistema que diga simplemente "correcto/incorrecto".
- Una aplicación visualmente recargada.
- Una interfaz infantil.
- Soluciones que se muestran automáticamente.
- Dependencia de botones para escribir Markdown.
- Evaluación basada exclusivamente en comparar strings.
- Características Markdown incompatibles sin explicarlas.

---

# 38. RESULTADO FINAL ESPERADO

Quiero una aplicación que dé la sensación de estar realizando un curso interactivo real.

El alumno debe poder entrar y pensar:

> "Me están enseñando algo."

Después:

> "Ahora tengo que probarlo."

Después:

> "Tengo que conseguir que mi Markdown produzca exactamente este resultado."

Y finalmente:

> "Lo he conseguido. Ahora entiendo cómo funciona."

El aprendizaje debe ser eminentemente práctico.

---

# 39. TECNOLOGÍA

Elige una arquitectura tecnológica moderna y apropiada para una aplicación web educativa.

Si estás utilizando un entorno de generación de aplicaciones, prioriza:

- Componentes reutilizables.
- Código mantenible.
- Separación entre contenido y lógica.
- Renderizado seguro de Markdown.
- Evaluación estructural.
- Diseño responsive.
- Persistencia del progreso.

Si utilizas JavaScript/TypeScript, puedes utilizar una biblioteca de parsing/renderizado Markdown apropiada.

Es especialmente importante **sanitizar el HTML generado** y evitar vulnerabilidades XSS.

---

# 40. DATOS DE DEMOSTRACIÓN

No entregues la aplicación vacía.

Incluye suficiente contenido inicial para poder probarla inmediatamente.

Como mínimo:

- 10+ capítulos/lecciones o una estructura equivalente.
- Varias lecciones dentro de cada capítulo.
- Al menos 50 ejercicios variados.
- Ejercicios fáciles, medios y difíciles.
- Varios ejercicios de "reproduce esta pantalla".
- Un proyecto final.
- Playground.
- Referencia rápida.

Si el tamaño del proyecto hace poco práctico implementar 50 ejercicios inicialmente, crea al menos 30 ejercicios completos y deja la arquitectura preparada para ampliar fácilmente hasta cientos.

---

# 41. PRUEBA FINAL

Antes de considerar terminada la aplicación, comprueba el flujo completo:

1. El alumno entra.
2. Ve la introducción.
3. Comienza el curso.
4. Aprende el primer concepto.
5. Realiza un ejercicio.
6. Comete un error.
7. Recibe feedback.
8. Utiliza una pista.
9. Corrige el ejercicio.
10. Lo supera.
11. Se actualiza el progreso.
12. Avanza al siguiente ejercicio.
13. Puede consultar la referencia.
14. Puede utilizar el Playground.
15. Puede cerrar la aplicación.
16. Vuelve a abrirla.
17. Su progreso permanece guardado.

---

# 42. CRITERIO PRINCIPAL DE ÉXITO

La pregunta que debes hacerte durante el desarrollo es:

> "¿Esta aplicación realmente enseña al alumno a utilizar Markdown o simplemente le está mostrando información sobre Markdown?"

Si la respuesta es lo segundo, modifica el diseño.

La aplicación debe priorizar:

**Aprender → practicar → equivocarse → recibir feedback → corregir → dominar.**

---

# 43. ENTREGA

Genera la aplicación completa y funcional.

No te limites a crear un mockup o una maqueta visual.

Implementa:

- Navegación.
- Capítulos.
- Lecciones.
- Editor.
- Previsualización.
- Ejercicios.
- Evaluación.
- Feedback.
- Pistas.
- Soluciones.
- Progreso.
- Persistencia.
- Playground.
- Referencia rápida.
- Proyecto final.

Utiliza datos de ejemplo reales y asegúrate de que el flujo sea funcional de principio a fin.

La interfaz debe estar en **español**.

El código puede estar en inglés si resulta más adecuado para mantener buenas prácticas de programación, pero todos los textos visibles para el alumno deben estar en español.

---

# 44. PRIORIDAD DE DESARROLLO

Si tienes que priorizar, sigue este orden:

1. Editor Markdown funcional.
2. Renderizado en tiempo real.
3. Sistema de ejercicios.
4. Evaluación.
5. Feedback y pistas.
6. Capítulos y lecciones.
7. Progreso.
8. Diseño visual.
9. Playground.
10. Proyecto final.
11. Gamificación.
12. Funciones para profesores.

No sacrifiques la calidad del sistema de ejercicios por añadir características secundarias.

---

# 45. INSTRUCCIÓN FINAL

Construye esta aplicación pensando en que será utilizada realmente por alumnos que están aprendiendo Markdown por primera vez.

Debe ser **didáctica, progresiva, visual, práctica e interactiva**.

El elemento más importante de toda la experiencia debe ser la relación:

**Markdown que escribe el alumno → resultado que aparece en pantalla.**

El alumno debe aprender a mirar un resultado visual y preguntarse:

> "¿Qué Markdown tengo que escribir para conseguir esto?"

Y la aplicación debe permitirle comprobar inmediatamente si ha conseguido reproducirlo.

No quiero solamente enseñar qué significa:

```markdown
# título
```

Quiero que el alumno vea:

# título

y tenga que descubrir cómo producirlo.

Ese principio debe estar presente durante todo el curso, aumentando progresivamente la complejidad hasta llegar a documentos completos.

El resultado final debe parecer una **plataforma educativa interactiva especializada en aprender Markdown mediante retos prácticos**, no una documentación técnica.