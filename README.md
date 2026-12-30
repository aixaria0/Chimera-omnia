# Chimera-omnia

A five-instrument research console combining quantum-computation demonstrations, classical decoding, a notebook-style companion, a private-note interface, and a resonance listening lab.

## Instruments

- **Companion:** a graph-memory and contextual-notes interface.
- **Photonic Brain:** an eight-amplitude Grover iteration visualization.
- **qLDPC Decoder:** a classical decoding simulation.
- **Quantum Vault:** a browser-local notes interface.
- **Resonance:** a listening experiment with historical frequency mappings.

The console is implemented in a React/TypeScript web application with a Vite toolchain and server/persistence components. Its quantum views are classical demonstrations rather than hardware measurements; the resonance lab is not a medical application.

## Code map

| Path | Role |
| --- | --- |
| `src/routes/` | Five instrument pages and console shell |
| `src/components/` | Graph, amplitude and tutorial views |
| `src/lib/` | Instrument and application logic |
| `server/`, `migrations/` | Server-side and persistence components |
| `package.json`, `package-lock.json` | Package and dependency manifests |

## Development

Declared package checks include `typecheck`, `lint`, `test` and the `build:dev` build. The standard build also invokes database migration. Review the environment and run checks in an isolated workspace.

No CI rollup was available at the reviewed source baseline. Consult applicable licensing terms before redistribution.
