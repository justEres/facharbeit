# Eres Playground

Live version:

https://justeres.github.io/facharbeit/

This folder contains the static browser playground for the Eres compiler.
The Rust compiler is compiled to WebAssembly, loaded directly in the browser, and used to compile Eres source code on the client side.

The playground includes:

* an editable source pane with lightweight syntax highlighting
* a token viewer with solid category colors and source spans
* a scrollable, zoomable top-down AST tree with variable-size nodes
* a WAT viewer with syntax highlighting
* runtime output from the compiled `main` function
* a curated set of commented demo programs

The AST tree layout uses the vendored `d3-flextree` 2.1.2 browser build. It
keeps differently sized nodes from colliding while leaving function signatures
and collection roles as compact labels. Every hierarchy depth shares a row.
Functions start at the top with `main` on the left; calls reuse the color of
their target function and node labels are centered.
Scroll over the tree to zoom around the pointer and drag to pan in any
direction. Its license is included beside the build in `vendor/d3-flextree/`.

## Local Development

Build the browser package from the repository root:

```bash
./scripts/build-playground.sh
```

Then serve the `playground/` directory with any static file server:

```bash
cd playground
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser.

## Deployment

The playground is designed for static hosting.
The GitHub Pages deployment publishes the built contents of `playground/` after running the WebAssembly build step in CI.
