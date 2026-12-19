import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.mjs"],
    passWithNoTests: true,
    // wenige Prozesse: die Lua-VM rechnet viel, der Rechner soll dabei benutzbar bleiben
    maxWorkers: 4,
    // Testdateien eines Prozesses teilen sich die Module und damit die uebersetzten Addon-Dateien (tests/helpers/wow-vm.mjs)
    isolate: false,
  },
});
