# 🇺🇸 Guía de Ciudadanía USA / US Citizenship Study Guide

Una aplicación web (sin instalación, sin backend) para estudiar las **100 preguntas oficiales de cívica** del examen de naturalización de EE. UU. (USCIS).

- Las **preguntas y respuestas se muestran en inglés** (el idioma real del examen).
- Después de responder, la app te dice si acertaste o no, cuál es la **respuesta correcta**, y da una **explicación en español** de por qué es correcta o incorrecta.
- Puedes elegir tu **estado de residencia** para que las preguntas sobre tu Gobernador, tus Senadores y la capital de tu estado tengan la respuesta correcta.
- Funciona bien en el teléfono (no depende de "hover"/pasar el mouse — todo es con toques).
- Guarda tu progreso en el propio navegador (no se envía a ningún servidor).

## ⚠️ Aviso sobre el formato del examen 2025–2026

Desde el **20 de octubre de 2025**, USCIS usa un formato actualizado del examen: se seleccionan **20 preguntas** de un banco ampliado, y necesitas responder **12 correctamente (60%)** para aprobar (antes era 10 preguntas / 6 correctas). La regla de "65/20" (65 años o más, con 20+ años como residente permanente) sigue existiendo, con una versión simplificada del examen.

Esta app se construyó sobre las **100 preguntas cívicas clásicas de USCIS**, que siguen siendo la base sustancial del contenido evaluado y que se pudieron verificar con alta confianza. **No se pudo verificar directamente contra uscis.gov** el listado ampliado más reciente al momento de construir esta app (el entorno de desarrollo no tenía acceso directo a uscis.gov). Antes de tu cita real:

1. Confirma el formato y conteo de preguntas vigente en **[uscis.gov/citizenship](https://www.uscis.gov/citizenship)**.
2. Descarga la guía oficial más reciente ("Learn About the United States: Quick Civics Lessons").
3. Usa esta app como base sólida de estudio, no como fuente única.

## 🗂️ Modos de estudio incluidos

| Modo | Qué hace |
|---|---|
| 📖 **Estudio** | Repasa las 100 preguntas y respuestas sin presión, organizadas por categoría. |
| 📝 **Quiz rápido** | Preguntas de opción múltiple al azar (10, 20, 40 o las 100), con corrección inmediata. |
| 🎓 **Simulacro real** | Imita las reglas oficiales: formato 2025–2026 (20 preguntas, aprueba con 12, reprueba al fallar 9) o formato clásico 65/20 (10 preguntas, aprueba con 6, reprueba al fallar 5). |
| 🗂️ **Por categoría** | Practica solo Gobierno Americano, Historia Americana, o Cívica Integrada. |
| 🔁 **Repasar errores** | La app recuerda qué preguntas fallaste para que las repitas. |
| 📊 **Progreso** | Estadísticas de precisión general y por categoría, historial de sesiones. |
| ⚙️ **Mi estado** | Elige tu estado — actualiza Gobernador, Senadores y capital en todas las preguntas relacionadas. |

## 🛠️ Estructura del proyecto

```
index.html            — la app (una sola página)
assets/styles.css      — estilos (funciona en modo claro/oscuro)
assets/questions.js    — banco de 100 preguntas, respuestas y explicaciones en español
assets/states.js       — Gobernador/Senadores/capital por estado + funcionarios nacionales actuales
assets/app.js          — lógica de la app (quiz, simulacro, progreso, etc.)
```

No requiere `npm install` ni proceso de build — es HTML/CSS/JS puro.

### Mantener los datos actualizados

Los nombres de Gobernadores, Senadores, el Presidente, Vicepresidente, etc. **cambian con el tiempo** (elecciones, renuncias, nombramientos). Estos datos están aislados en `assets/states.js` para que sean fáciles de actualizar:

```js
"TX": { name: "Texas", capital: "Austin", governor: "Greg Abbott", senators: ["John Cornyn", "Ted Cruz"] },
```

Los datos de este repositorio fueron verificados por última vez el **8 de agosto de 2026**. Si notas un nombre desactualizado, edita ese archivo directamente.

## 🚀 Cómo ver la app

### Opción 1 — Abrir directamente
Abre `index.html` en cualquier navegador (funciona sin servidor).

### Opción 2 — GitHub Pages (recomendado, funciona también en el teléfono)
1. Ve a **Settings → Pages** en este repositorio.
2. En "Source", elige la rama `claude/citizenship-exam-app-7rbn1w` (o la rama principal después de fusionar) y la carpeta `/ (root)`.
3. Guarda — GitHub te dará una URL pública (algo como `https://gatang17.github.io/Citizenship_Study_Gide/`).

### Opción 3 — Servidor local rápido
```bash
python3 -m http.server 8080
# abre http://localhost:8080
```

## 📌 Nota legal

Esta aplicación es una herramienta de estudio independiente, **no es un producto oficial de USCIS ni del gobierno de EE. UU.** Verifica siempre la información más reciente en las fuentes oficiales antes de tu entrevista de naturalización.
