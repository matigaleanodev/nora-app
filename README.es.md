<p align="center">
  <img src="docs/readme/banner.es.png" alt="Nora: presupuestos, clientes y agenda para técnicos independientes" width="100%">
</p>

<p align="center">
  <a href="README.md">English</a> ·
  <a href="https://matiasgaleano.dev/projects/nora">Página del proyecto</a> ·
  <a href="https://github.com/matigaleanodev/nora-app/releases">Versiones</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Android-offline-17645B?logo=android&logoColor=white" alt="Android, sin conexión">
  <img src="https://img.shields.io/badge/Angular_Native-0.22-17645B" alt="Angular Native 0.22">
  <img src="https://img.shields.io/badge/Expo-SDK_57-000020?logo=expo&logoColor=white" alt="Expo SDK 57">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript 6">
  <img src="https://img.shields.io/github/license/matigaleanodev/nora-app?color=526071" alt="Licencia MIT">
</p>

**N.O.R.A.** (Notas, Organización, Registros y Administración) es una app Android para técnicos independientes. Guarda clientes, presupuestos y visitas en el teléfono y convierte un presupuesto en un PDF listo para compartir. Funciona sin cuenta, backend, anuncios ni conexión.

## Qué hace

- **Clientes:** nombre, teléfono argentino opcional, varias direcciones con nombre, email y notas. Ofrecen acciones de llamar, WhatsApp, email y mapa, y se archivan en lugar de eliminarse.
- **Presupuestos:** ítems de materiales y mano de obra para un cliente y una dirección, en ARS o USD, con vigencia opcional y notas públicas. Los borradores se autoguardan, y un presupuesto enviado conserva una copia de los datos del cliente.
- **PDF:** documento A4 generado offline y compartido mediante la hoja de Android.
- **Agenda:** visitas y seguimientos, con cliente opcional y aviso local. Inicio muestra las visitas vencidas, de hoy y próximas.
- **Mi negocio:** nombre del proveedor, contacto y logo que se usan en cada PDF.
- **Copia de seguridad:** un único archivo JSON con todos los datos, que se guarda o restaura desde el menú.

Las pestañas inferiores son Clientes, Inicio y Presupuestos; las demás opciones están en el menú lateral derecho.

<p align="center">
  <img src="docs/readme/pdf-sample.png" alt="PDF de presupuesto generado por Nora con datos de ejemplo" width="520">
  <br>
  <sub>PDF de presupuesto generado por el motor de la app, con datos de ejemplo.</sub>
</p>

## Stack y arquitectura

Angular 22 con componentes standalone y signals, renderizado como vistas nativas por Angular Native 0.22.2 mediante Fabric sobre Expo SDK 57 y React Native 0.86 (New Architecture). No usa Ionic, WebView ni DOM. Tailwind CSS 4 se integra con `@ng-native/tailwind` 0.22.2: `metro.config.js` compila `src/styles.css` y `src/main.ts` registra los estilos generados como estilos globales nativos. Native CSS es un subconjunto, por lo que no se usa el preflight del navegador. Las versiones resueltas están en `package-lock.json`; todos los paquetes `@ng-native/*` se actualizan juntos.

<a href="https://matiasgaleano.dev/architecture/nora/es">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/architecture/nora.es-dark.svg">
  <img src="docs/architecture/nora.es-light.svg" alt="Arquitectura de Nora: interfaz, servicios de página y de dominio en el teléfono, con SQLite, motor PDF, avisos locales, copia de seguridad, hoja de compartir y apps del teléfono" width="100%">
</picture>
</a>

<sub><a href="https://matiasgaleano.dev/architecture/nora/es">Abrir el diagrama interactivo</a></sub>

Las operaciones de lectura-modificación-escritura se serializan dentro de la app. Los ID son UUID v4 (`expo-crypto`) y no hay servidor push. Las claves de almacenamiento, los contratos del dominio y los límites están en la [referencia técnica](docs/technical-reference.es.md).

## Desarrollo local

```bash
npm ci
npm run typecheck
npm test
npm run format:check
npx expo export --platform android
npm start
```

Node 24 según `.nvmrc`. `npm start` abre Expo Go mediante un túnel (`expo start --go --tunnel`); `npm run android` inicia Metro y solicita un dispositivo o emulador, por lo que ADB debe ser accesible y el teléfono debe llegar a Metro. Expo Go requiere un SDK compatible y los módulos nativos incluidos; de lo contrario, usá un development build. Estos comandos no generan un APK release firmado.

Punto de entrada: `src/main.ts`; componente raíz: `src/app/app.ts`; metadatos: `app.json`. Las pruebas corren sobre un host nativo simulado y simulan SQLite, Crypto, Sharing, FileSystem y Notifications, por lo que no prueban el comportamiento en un dispositivo. CI ejecuta formato, tipos, pruebas y la exportación de Android.

Para compilar, instalar y empezar a usar un APK, seguí la [guía del APK Android](docs/android-apk.es.md).

## Documentación

- [Referencia técnica](docs/technical-reference.es.md): datos locales, contratos y límites
- [APK Android](docs/android-apk.es.md): compilación con EAS, compilación local y primer uso
- [Identidad visual](docs/visual-identity.es.md)
- [Diseño y UX](docs/ux-guidelines.es.md)
- [Kit visual](docs/design-kit/README.es.md)
- [Instrucciones para colaboradores y agentes](AGENTS.md)

## Licencia

[MIT](LICENSE)
