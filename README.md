# Mi recomposición (app de entreno)

App web instalable (PWA) para registrar entrenamiento, comidas y progreso. Funciona sin internet.

- Los datos se guardan **solo en el teléfono** (IndexedDB + copia en localStorage). Este repositorio no contiene datos personales.
- Respaldo y check-in: Progreso → Exportar respaldo. Para restaurar o cargar notas del coach: Progreso → Importar archivo.
- Al publicar cambios, subir la versión en `sw.js` (`V`) y en `app.js` (`VER`).
