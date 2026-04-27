# tscircuit Custom Autorouter Example

This is a small tscircuit project that demonstrates the undocumented custom
autorouter hook:

```tsx
<board
  autorouter={{
    algorithmFn: async (simpleRouteJson) =>
      new SimpleCustomAutorouter(simpleRouteJson),
  }}
>
```

`algorithmFn` receives a `SimpleRouteJson` and returns a
`GenericLocalAutorouter`. The implementation in
`src/simple-custom-autorouter.ts` is intentionally simple, but it still does a
few useful things:

- implements `start`, `stop`, `on`, and `solveSync`
- emits `progress`, `complete`, and `error` events
- returns `SimplifiedPcbTrace[]`
- routes each connection as a Manhattan path
- cycles traces across the available PCB layers
- uses the `SimpleRouteJson` obstacles to choose bypass lanes around the
  center mounting hole

The demo board is a four-wire crossover adapter. Two vertical 1x4 headers are
connected in reverse order on a four-layer board, with a center mounting hole
that the router has to route around.

## Run It

```bash
bun install
bun run typecheck
bun run build
```

Use `bun run dev` to open the interactive tscircuit viewer.
