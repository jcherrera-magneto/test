# Instrucciones para la wiki

Audiencia: agentes que implementan specs sin conocer el código. Deben saber dónde hacer un cambio, qué contratos respetar y qué puede romperse.

## Contenido requerido

- Idioma español. Nombres de código, rutas y términos técnicos en su idioma original.
- `index.md` lo genera OpenWiki (no editar). La entrada es `quickstart.md`: qué es el proyecto, mapa de páginas y "si vas a hacer X, lee Y".
- Propósito, límites, arquitectura, módulos y puntos de entrada.
- Flujos de extremo a extremo y reglas de negocio.
- APIs, eventos, colas, entidades y modelo de datos.
- Integraciones internas y de terceros.
- Cómo correr, probar y desplegar.
- Convenciones, guía "para cambiar X, toca Y" y riesgos no obvios.
- Títulos y resúmenes que nombren módulos y entidades concretos.
- Separar siempre lo implementado en código de lo que solo está definido en `openspec/`, y señalar las contradicciones entre ambos.
- Repositorio pequeño: pocas páginas, sin inflar.

## Actualización (agente `archiver`)

1. Actualizar con el ciclo de OpenWiki (`openwiki_begin` en modo `update`).
2. Revisar el diff de `openwiki/` contra el código y las pruebas.
3. No editar a mano `.page-manifest.json`, `.last-update.json` ni `.claims/`.
