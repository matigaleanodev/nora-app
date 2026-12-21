import { ngNative } from "@ng-native/testing/vitest";
import { configDefaults, defineConfig } from "vitest/config";

// Compila Angular como Metro, pero ejecuta los tests en Node con una plataforma nativa simulada.
// Estas pruebas no requieren emulador ni demuestran ejecución en un dispositivo real.
export default defineConfig({
  plugins: [ngNative()],
  test: {
    setupFiles: ["src/app/shared/testing/native-modules.setup.ts"],
    // Usa node:test y lo ejecuta CI aparte.
    exclude: [...configDefaults.exclude, "scripts/release.test.mjs"],
  },
});
