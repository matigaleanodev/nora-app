# nora-app

## Contexto de trabajo

Si existe un workspace con AGENTS.md en los directorios padre, leerlo explícitamente antes de editar y seguir sus referencias. Una raíz Git anidada puede impedir la herencia automática. Fuera de ese entorno, este archivo y el README deben ser suficientes para trabajar.

## Aplicación y dominio

- Angular Native + Expo, Android; elementos nativos de @ng-native/components y estilos Tailwind nativos.
- No usar Ionic, WebView, DOM, document/window ni componentes de platform-browser.
- Importar elementos nativos y utilizar eventos press/changeText, texto dentro de text y layout flex.
- Mantener accessibilityRole, accessibilityLabel y accessibilityState.
- Clientes/presupuestos/perfil se guardan offline en SQLite mediante servicios existentes.
- Precios en centavos enteros; cantidades y redondeos siguen los contratos del dominio.
- Preservar snapshots de cliente, UUID, recuperación de formularios y escrituras serializadas.
- Componentes presentan estado; servicios de página coordinan flujos y servicios de dominio validan/persisten.
- PDF offline usa el generador existente; compartir no confirma entrega ni cambia estado automáticamente.

## Desarrollo y verificación

- npm ci instala; npm start abre Expo; npm run android requiere dispositivo/emulador.
- npm run typecheck y npm test verifican tipos e interacciones con host nativo simulado.
- npm run format:check comprueba estilo.
- Los tests con @ng-native/testing no prueban ejecución en teléfono, teclado o compartir.
- Al cambiar @ng-native, revisar documentación oficial vigente y actualizar sus paquetes conjuntamente.
- El diagrama de arquitectura se edita en `docs/architecture/*.architecture.json` y se regenera con Archify: `archify export-svg architecture <json> <stem> --theme both --repo-root .`.

## Ramas y checks

- `dev` es la rama de trabajo: `feat/*` y `fix/*` salen de `dev`; `release/X.Y.Z` va a `main`.
- `dev` y `main` se actualizan por PR con merge commit y los checks `verify` y `branch-policy`. Sin push directo, force-push ni borrado.
- Los PR no publican. El APK se genera aparte (ver `docs/android-apk.es.md`).

## Restricciones

- La app funciona sin cuenta, backend ni anuncios; no introducir dependencia de nora-api en uso offline.
- Preservar datos y claves versionadas; migrar almacenamiento explícitamente si cambia su esquema.
- Native CSS es un subconjunto: revisar advertencias y evitar preflight del navegador.
- Conservar fuentes, logos y recursos offline para PDF.
- Las integraciones de calendario, biometría o sincronización requieren definir su alcance específico.

## Releases

- En `release/X.Y.Z`: `npm version X.Y.Z --no-git-tag-version --allow-same-version`, la misma versión en `app.json` (y subir `android.versionCode` si se distribuye), notas en la sección `## X.Y.Z` de `CHANGELOG.md` y `node scripts/release.mjs check release/X.Y.Z`.
- `release.yml` valida el commit integrado en `main` y publica el tag y la GitHub Release. No mueve tags ni duplica; `0.0.0` no se publica.
- `sync-dev.yml` abre `fix/sync-main-<sha>` hacia `dev` con auto-merge. Requiere el secret `DEV_SYNC_PAT`; sin él falla e indica cómo abrir el PR a mano.
