// Bitcoin Prediction Price Tomorrow — make.fun entry.
// Forecast for the BTC close of Sunday, December 6, 2026.
// Price basis, checked live 2026-12-04 ~14:20 WIB: BTC ~$51,300,
// Dec 3 close $51,956, 24h low ~$50,700 after the quantum-warning sell-off.
// Call: a flat, choppy hold near $52,500, not a sharp rebound.
// The entry text is 263 characters (gate: 1-280), written byte-identical
// on every run: no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$52,500. Bitcoin fell ~12% to a $51,956 close on Dec 3 after the " +
  "quantum-warning sell-off, and now trades near $51,300; the $50,700 " +
  "low held, so expect a flat, choppy hold near $52,500 into Dec 6 " +
  "rather than a sharp rebound. A break below $50,700 voids this call.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
