# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Known Issues / Technical Challenges

### Drei Html Component Mounting Race Condition

**Problem:** The first landmark in the `LANDMARKS` array (regardless of which landmark it was) consistently failed to render its HTML label, while its 3D mesh and click handler worked correctly. The issue persisted even after removing React StrictMode and adding a mount delay via `useEffect`.

**Diagnosis:** 
- Confirmed via DOM inspection that the landmark's data and click handler worked (console logs fired correctly on click)
- Reordering the `LANDMARKS` array confirmed the bug followed "array position", not a specific landmark — whichever item was first lost its label
- Traced this to a known mounting race condition in `@react-three/drei`'s `Html` component, where the first instance's internal React root creation can collide with React's rendering cycle during Canvas initialization

**Solution:** Added an invisible "dummy" `Html` element before the landmark map loop, which primes the component's internal mounting mechanism before the real labels render:

```jsx
<Html style={{ display: "none" }}>
  <div />
</Html>
```

This is a known community workaround for this class of `@react-three/drei` mounting issues and resolved the problem without needing to patch the library itself.
