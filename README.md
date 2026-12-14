# DnD Tools

HUD en español para el DM con tres herramientas: el gestor de combate, el mapa y la libreta. Cada una se puede abrir por separado desde el HUD.

## Gestor de combate

`Combate/` es una app estática (sin compilación) con las reglas de combate de Arkenadia:

- **Orden de turno** con iniciativa por Desafío de Destreza, desempates, rondas y economía de acciones (Regular, Menor, Defensiva).
- **Distancias** en una línea de −5 a +5, en una cuadrícula o en las dos a la vez, con rangos de CaC, magia, distancia y larga distancia. Las acciones Caminar, Acercar y Alejar se aplican respecto al enemigo más cercano.
- **Asistente de ataque**: Ataque − Defensa, críticos (3/4 del dado), fallo crítico, sacrificio, sigilo, esquive, defensa absoluta, sobrearmadura y los 19 tipos de daño con sus efectos y recargas.
- **CD y estados** que se descuentan solos al terminar cada turno, con la regla de caída (2 turnos para curar 1/3 de la vida).
- **Comandos para Rollem** en cada tirada, con botón para copiarlos o para tirar aquí con la misma sintaxis. También tiene una consola de dados.
- **Fichas rápidas**, catálogo de las 42 clases (habilidades con su acción y CD), plantillas reutilizables, encuentros guardados y exportación a JSON.

Pruebas del motor de reglas y dados (Node 20+):

```bash
npm test --prefix Combate
```

Si cambia el reglamento de clases, regenera `Combate/src/js/data/clases.js` con `python3 Combate/tools/parse_clases.py Clases.md Combate/src/js/data/clases.js`.

## Probar localmente

Compila el mapa y prepara la misma estructura que publica GitHub Pages:

```powershell
Set-Location Mapa
npm ci
npm run build
Set-Location ..
$site = ".\site"
New-Item -ItemType Directory -Force "$site\Mapa" | Out-Null
Copy-Item ".\index.html" "$site\"
Copy-Item ".\assets", ".\Libreta", ".\src" "$site\" -Recurse -Force
New-Item -ItemType Directory -Force "$site\Combate" | Out-Null
Copy-Item ".\Combate\index.html", ".\Combate\src" "$site\Combate\" -Recurse -Force
Copy-Item ".\Mapa\dist\*" "$site\Mapa\" -Recurse -Force
```

Sirve la carpeta `site` con cualquier servidor web estatico; no abras el HTML directamente con `file://`.

## Publicar en GitHub Pages

El workflow de GitHub Actions compila el mapa, prepara las rutas relativas y publica el HUD, los iconos y las tres apps al hacer push a `main` o `master`. En GitHub, selecciona **Settings > Pages > Source: GitHub Actions**.

La libreta, el mapa y el gestor de combate guardan los datos en el almacenamiento local del navegador; no se sincronizan entre dispositivos. En el gestor de combate usa ☰ → Exportar JSON para llevarte encuentros y plantillas a otro equipo.
