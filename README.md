# Parcel RSC

## Running the example

```bash
pnpm install
```

```bash
pnpm dev
```

The server outputs:

```bash
🚨 Build failed.

@parcel/core: Failed to resolve '@parcel/runtime-rsc/rsc-helpers' from './src/runtime-388a769b59d0e05b.jsx'

  /.../rsc-express-example/src/runtime-388a769b59d0e05b.jsx:1:48
  > 1 |
  >   | ^

@parcel/resolver-default: Cannot find module '@parcel/runtime-rsc'
💡 Did you mean '@parcel/rsc'?
```

Removing the client import in the server Page fixes the issue.

```tsx
// src/Page.tsx

/**
 * removing this import fixes the issue
 */
import "./client";
```

Removing `node_modules` and installing with npm also works
