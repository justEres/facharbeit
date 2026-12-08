import init, { compile_playground } from "./pkg/facharbeit.js";

const examples = {
  Addition: {
    source: `// Addiert zwei ganze Zahlen und gibt 12 aus.
fn main() {
    print(7 + 5);
    return;
}
`,
    args: "",
  },
  Rechenreihenfolge: {
    source: `// Punkt vor Strich ergibt 17. Mit Klammern ergibt sich 24.
fn main() {
    let ohne_klammern = 7 + 5 * 2;
    let mit_klammern = (7 + 5) * 2;
    print(ohne_klammern);
    print(mit_klammern);
    return;
}
`,
    args: "",
  },
  Funktionsaufruf: {
    source: `// Eine eigene Funktion gibt das Doppelte einer Zahl zurück.
fn verdoppeln(zahl) -> Int {
    return zahl * 2;
}

fn main() {
    print(verdoppeln(6));
    return;
}
`,
    args: "",
  },
  Vergleich: {
    source: `// Probier verschiedene Zahlen im Feld für die Argumente von main.
fn groessere_zahl(a, b) -> Int {
    if (a >= b) {
        return a;
    } else {
        return b;
    }
}

fn main(a, b) {
    print(groessere_zahl(a, b));
    return;
}
`,
    args: "4, 9",
  },
  "Fakultät": {
    source: `// Die Fakultät multipliziert alle ganzen Zahlen von 1 bis n.
fn fakultaet(n) -> Int {
    if (n <= 1) {
        return 1;
    } else {
        // Die Funktion ruft sich mit der nächstkleineren Zahl selbst auf.
        return n * fakultaet(n - 1);
    }
}

fn main() {
    // Gibt die Fakultät von 5 aus, also 120.
    print(fakultaet(5));
    return;
}
`,
    args: "",
  },
  Klassenfahrt: {
    source: `// main bekommt die Gruppengröße und das Budget pro Person in Euro.
fn busanzahl(personen) -> Int {
    // Ein Bus hat 30 Plätze. Auch für eine Teilgruppe brauchen wir einen Bus.
    return (personen + 29) / 30;
}

fn fahrtkosten(personen) -> Int {
    return busanzahl(personen) * 360;
}

fn eintrittspreis(personen) -> Int {
    // Ab 20 Personen gilt der Gruppenpreis.
    if (personen >= 20) {
        return 9;
    } else {
        return 12;
    }
}

fn gesamtkosten(personen) -> Int {
    let fahrt = fahrtkosten(personen);
    let eintritt = personen * eintrittspreis(personen);
    return fahrt + eintritt;
}

fn preis_pro_person(gesamt, personen) -> Int {
    // Auf ganze Euro aufrunden, damit alle Kosten gedeckt sind.
    return (gesamt + personen - 1) / personen;
}

fn passt_ins_budget(preis, budget) -> Int {
    if (preis <= budget) {
        return 1;
    } else {
        return 0;
    }
}

fn main(personen, budget) {
    // Ohne Teilnehmende gibt es nichts zu berechnen.
    if (personen <= 0) {
        return;
    }

    let gesamt = gesamtkosten(personen);
    let preis = preis_pro_person(gesamt, personen);

    // Ausgabe: Gesamtkosten, Preis pro Person, Budget eingehalten (1 oder 0).
    print(gesamt);
    print(preis);
    print(passt_ins_budget(preis, budget));
    return;
}
`,
    args: "24, 30",
  },
};

const sourceEditor = document.querySelector("#source-editor");
const sourceHighlighted = document.querySelector("#source-highlighted");
const exampleSelect = document.querySelector("#example-select");
const mainArgsInput = document.querySelector("#main-args");
const compileButton = document.querySelector("#compile-button");
const runButton = document.querySelector("#run-button");
const compilerStatus = document.querySelector("#compiler-status");
const mainArity = document.querySelector("#main-arity");
const runtimeOutput = document.querySelector("#runtime-output");
const tokensOutput = document.querySelector("#tokens-output");
const astOutput = document.querySelector("#ast-output");
const inspectorPanel = document.querySelector(".inspector-panel");
const watCode = document.querySelector("#wat-code");
const paneDivider = document.querySelector("#pane-divider");
const astZoomOutButton = document.querySelector("#ast-zoom-out");
const astZoomResetButton = document.querySelector("#ast-zoom-reset");
const astZoomInButton = document.querySelector("#ast-zoom-in");
const astFullscreenButton = document.querySelector("#ast-fullscreen");
const inspectorHeading = document.querySelector("#inspector-heading");
const tabButtons = Array.from(document.querySelectorAll(".tab-button"));
const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));

let compilerReady = false;
let lastCompilation = null;
let astZoom = 1;
let astBaseWidth = 0;
let astBaseHeight = 0;
let astRootX = 0;
const AST_NODE_HEIGHT = 68;
const AST_LEVEL_GAP = 40;
const AST_FUNCTION_SPACING = 100;
const AST_FUNCTION_PALETTE = [
  { fill: "#18344b", stroke: "#68a3d0" },
  { fill: "#183a34", stroke: "#5aa993" },
  { fill: "#49331f", stroke: "#cf995c" },
  { fill: "#352743", stroke: "#a37bd0" },
  { fill: "#482b35", stroke: "#cb7d91" },
  { fill: "#39411f", stroke: "#a8b95f" },
  { fill: "#233b48", stroke: "#6aa8bc" },
  { fill: "#47342c", stroke: "#c08c69" },
];
let astFunctionColors = new Map();

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function highlightSource(source) {
  const patterns = [
    [/^\/\/[^\n]*/, "token-comment"],
    [/^(fn|let|if|else|while|return)\b/, "token-keyword"],
    [/^Int\b/, "token-type"],
    [/^-?\d+\b/, "token-number"],
    [/^[A-Za-z_][A-Za-z0-9_]*(?=\s*\()/, "token-function"],
    [/^(->|==|!=|<=|>=|[=+\-*/%<>])/, "token-operator"],
    [/^[(){};,]/, "token-punctuation"],
    [/^\s+/, null],
    [/^[A-Za-z_][A-Za-z0-9_]*/, null],
    [/^./, null],
  ];

  let remaining = source;
  let html = "";

  while (remaining.length > 0) {
    let matched = false;

    for (const [pattern, className] of patterns) {
      const match = remaining.match(pattern);
      if (!match) {
        continue;
      }

      const [text] = match;
      const escaped = escapeHtml(text);
      html += className ? `<span class="${className}">${escaped}</span>` : escaped;
      remaining = remaining.slice(text.length);
      matched = true;
      break;
    }

    if (!matched) {
      html += escapeHtml(remaining[0]);
      remaining = remaining.slice(1);
    }
  }

  const lines = html.split("\n");
  sourceHighlighted.parentElement.style.setProperty("--line-digits", String(lines.length).length);
  sourceHighlighted.innerHTML = lines
    .map((line) => `<span class="source-line">${line}</span>`)
    .join("");
  syncEditorScroll();
}

function syncEditorScroll() {
  sourceHighlighted.scrollTop = sourceEditor.scrollTop;
  sourceHighlighted.scrollLeft = sourceEditor.scrollLeft;
}

function setExample(name) {
  const example = examples[name];
  sourceEditor.value = example.source;
  mainArgsInput.value = example.args;
  runtimeOutput.textContent = "Ready.";
  highlightSource(example.source);
}

function parseArgs(rawValue, expectedCount) {
  const trimmed = rawValue.trim();
  if (expectedCount === 0) {
    if (trimmed.length !== 0) {
      throw new Error("main takes no arguments.");
    }
    return [];
  }

  if (trimmed.length === 0) {
    throw new Error(`main expects ${expectedCount} argument(s).`);
  }

  const values = trimmed.split(",").map((segment) => segment.trim());
  if (values.length !== expectedCount) {
    throw new Error(`main expects ${expectedCount} argument(s), received ${values.length}.`);
  }

  return values.map((value) => {
    if (!/^-?\d+$/.test(value)) {
      throw new Error(`invalid integer argument: ${value}`);
    }
    return BigInt(value);
  });
}

function tokenKindToCategory(kind) {
  const name = typeof kind === "string" ? kind : Object.keys(kind)[0];

  if (["Let", "Fn", "If", "Else", "While", "Return"].includes(name)) {
    return "keyword";
  }

  if (["Ident", "Int"].includes(name)) {
    return "literal";
  }

  if (["LParen", "RParen", "LBrace", "RBrace", "Semicolon", "Comma", "Colon"].includes(name)) {
    return "delimiter";
  }

  if (["IntType"].includes(name)) {
    return "type";
  }

  if (["Plus", "Minus", "Star", "Slash", "Percentage", "Equal", "EqualEqual", "NotEqual", "Less", "LessEqual", "Greater", "GreaterEqual", "Arrow"].includes(name)) {
    return "symbol";
  }

  return "delimiter";
}

function formatTokenLexeme(token, sourceBytes, decoder) {
  if (token.span.start === token.span.end) {
    return "EOF";
  }

  return decoder.decode(sourceBytes.subarray(token.span.start, token.span.end));
}

function sourceLineForByteOffset(lineStarts, byteOffset) {
  let low = 0;
  let high = lineStarts.length;

  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (lineStarts[middle] <= byteOffset) {
      low = middle + 1;
    } else {
      high = middle;
    }
  }

  return Math.max(1, low);
}

function tokenKindName(kind) {
  return typeof kind === "string" ? kind : Object.keys(kind)[0];
}

function tokenKindLabel(kind) {
  const labels = {
    Fn: "Keyword",
    Let: "Keyword",
    If: "Keyword",
    Else: "Keyword",
    While: "Keyword",
    Return: "Keyword",
    Ident: "Identifier",
    Int: "Integer",
    IntType: "Type",
    EOF: "End",
    LParen: "Delimiter",
    RParen: "Delimiter",
    LBrace: "Delimiter",
    RBrace: "Delimiter",
    Semicolon: "Delimiter",
    Comma: "Delimiter",
    Colon: "Delimiter",
    Arrow: "Operator",
  };
  const name = tokenKindName(kind);
  return labels[name] ?? (tokenKindToCategory(kind) === "symbol" ? "Operator" : name);
}

function renderTokens(tokens) {
  tokensOutput.innerHTML = "";
  const sourceBytes = new TextEncoder().encode(sourceEditor.value);
  const decoder = new TextDecoder();
  const lineStarts = [0];
  for (let index = 0; index < sourceBytes.length; index += 1) {
    if (sourceBytes[index] === 10) {
      lineStarts.push(index + 1);
    }
  }

  const list = document.createElement("div");
  list.className = "token-list";
  const lines = new Map();

  for (const token of tokens) {
    const lineNumber = sourceLineForByteOffset(lineStarts, token.span.start);
    let line = lines.get(lineNumber);
    if (!line) {
      line = document.createElement("div");
      line.className = "token-line";
      line.dataset.line = String(lineNumber);
      lines.set(lineNumber, line);
    }

    const item = document.createElement("article");
    item.className = `token-card token-card-${tokenKindToCategory(token.kind)}`;

    const kind = document.createElement("div");
    kind.className = "token-card-kind";
    kind.textContent = tokenKindLabel(token.kind);

    const lexeme = document.createElement("div");
    lexeme.className = "token-card-lexeme";
    lexeme.textContent = formatTokenLexeme(token, sourceBytes, decoder);

    const span = document.createElement("div");
    span.className = "token-card-span";
    span.textContent = `${token.span.start}..${token.span.end}`;

    item.append(kind, lexeme, span);
    line.append(item);
  }

  for (const [lineNumber, tokensOnLine] of lines) {
    const row = document.createElement("div");
    row.className = "token-line-row";

    const number = document.createElement("span");
    number.className = "token-line-number";
    number.textContent = String(lineNumber);

    row.append(number, tokensOnLine);
    list.append(row);
  }

  tokensOutput.append(list);
}

function isVariantObject(entries) {
  return entries.length === 1 && /^[A-Z]/.test(entries[0][0]);
}

function opLabel(op) {
  const names = {
    Add: "+", Sub: "−", Mul: "×", Div: "÷", Eq: "==", NotEq: "!=",
    Lt: "<", Le: "≤", Gt: ">", Ge: "≥",
  };
  return names[op] ?? op;
}

function withEdgeLabel(node, edgeLabel) {
  return { ...node, edgeLabel };
}

function toDiagramNode(label, value) {
  if (value === null || typeof value !== "object") {
    return { label: label || String(value), meta: "", kind: "primitive", children: [] };
  }

  if (Array.isArray(value)) {
    return {
      label: label || "sequence",
      meta: `${value.length} items`,
      kind: "group",
      children: value.map((child, index) => withEdgeLabel(toDiagramNode("", child), `${label || "item"} ${index + 1}`)),
    };
  }

  // Keep collections and signatures as edge labels or notes; nodes represent AST constructs.
  if (typeof value.name === "string" && Array.isArray(value.body) && Array.isArray(value.params)) {
    const returnType = value.return_type === null ? "" : ` → ${typeof value.return_type === "string" ? value.return_type : Object.keys(value.return_type)[0]}`;
    return {
      label: value.name,
      meta: `(${value.params.join(", ")})${returnType}`,
      kind: "function",
      functionName: value.name,
      children: value.body.map((statement, index) => withEdgeLabel(toDiagramNode("", statement), `statement ${index + 1}`)),
    };
  }

  const entries = Object.entries(value);
  if (isVariantObject(entries)) {
    const [variant, payload] = entries[0];

    if (variant === "Binary") {
      return {
        label: opLabel(payload.op),
        meta: "binary expression",
        kind: "binary",
        children: [
          withEdgeLabel(toDiagramNode("", payload.left), "left"),
          withEdgeLabel(toDiagramNode("", payload.right), "right"),
        ],
      };
    }

    if (variant === "Call") {
      return {
        label: payload.name,
        meta: `${payload.args.length} argument${payload.args.length === 1 ? "" : "s"}`,
        kind: "call",
        functionName: payload.name,
        children: payload.args.map((argument, index) => withEdgeLabel(toDiagramNode("", argument), `argument ${index + 1}`)),
      };
    }

    if (variant === "Local") {
      return { label: payload, meta: "identifier", kind: "local", children: [] };
    }

    if (variant === "Int") {
      return { label: String(payload), meta: "integer", kind: "literal", children: [] };
    }

    if (variant === "Let") {
      return {
        label: `let ${payload.name}`,
        meta: "variable declaration",
        kind: "let",
        children: [withEdgeLabel(toDiagramNode("", payload.value), "value")],
      };
    }

    if (variant === "Return") {
      return {
        label: "return",
        meta: payload === null ? "no value" : "",
        kind: "return",
        children: payload === null ? [] : [withEdgeLabel(toDiagramNode("", payload), "value")],
      };
    }

    if (variant === "Expr") {
      return toDiagramNode("", payload);
    }

    if (variant === "If") {
      const thenChildren = payload.then_block.map((statement, index) => withEdgeLabel(toDiagramNode("", statement), `then ${index + 1}`));
      const elseChildren = payload.else_block.map((statement, index) => withEdgeLabel(toDiagramNode("", statement), `else ${index + 1}`));
      return {
        label: "if",
        meta: "branch",
        kind: "control",
        children: [
          withEdgeLabel(toDiagramNode("", payload.cond), "condition"),
          ...thenChildren,
          ...elseChildren,
        ],
      };
    }

    if (variant === "While") {
      return {
        label: "while",
        meta: "loop",
        kind: "control",
        children: [
          withEdgeLabel(toDiagramNode("", payload.cond), "condition"),
          ...payload.body.map((statement, index) => withEdgeLabel(toDiagramNode("", statement), `body ${index + 1}`)),
        ],
      };
    }

    if (payload !== null && typeof payload === "object" && !Array.isArray(payload)) {
      return {
        label: label ? `${label}: ${variant}` : variant,
        meta: "",
        kind: "variant",
        children: Object.entries(payload).map(([key, child]) => withEdgeLabel(toDiagramNode(key, child), key)),
      };
    }

    return { label: label ? `${label}: ${variant}` : variant, meta: "", kind: "variant", children: [] };
  }

  if (Array.isArray(value.functions)) {
    return {
      label: "Program",
      meta: `${value.functions.length} function${value.functions.length === 1 ? "" : "s"}`,
      kind: "program",
      children: value.functions.map((fn, index) => withEdgeLabel(toDiagramNode("", fn), `function ${index + 1}`)),
    };
  }

  return {
    label: label || "node",
    meta: "",
    kind: "group",
    children: entries.map(([key, child]) => withEdgeLabel(toDiagramNode(key, child), key)),
  };
}

const astMeasureCanvas = document.createElement("canvas");
const astMeasureContext = astMeasureCanvas.getContext("2d");

function measureAstText(text, font) {
  if (!astMeasureContext) {
    return text.length * 7;
  }
  astMeasureContext.font = font;
  return astMeasureContext.measureText(text).width;
}

function fitAstText(text, maxWidth, font) {
  if (measureAstText(text, font) <= maxWidth) {
    return text;
  }

  let shortened = text;
  while (shortened.length > 1 && measureAstText(`${shortened}…`, font) > maxWidth) {
    shortened = shortened.slice(0, -1);
  }
  return `${shortened}…`;
}

function diagramKindLabel(kind) {
  const labels = {
    program: "PROGRAM", function: "FUNCTION", call: "CALL", binary: "OPERATOR",
    control: "CONTROL FLOW", let: "DECLARATION", return: "RETURN",
    local: "IDENTIFIER", literal: "INTEGER", group: "SEQUENCE",
  };
  return labels[kind] ?? String(kind ?? "NODE").toUpperCase();
}

function renderAst(ast) {
  astOutput.innerHTML = "";

  const flextree = window.d3?.flextree;
  if (!flextree) {
    astOutput.textContent = "The tree layout library did not load.";
    return;
  }

  const functions = Array.isArray(ast.functions) ? ast.functions : [];
  const orderedFunctions = [
    ...functions.filter((fn) => fn.name === "main"),
    ...functions.filter((fn) => fn.name !== "main"),
  ];
  if (orderedFunctions.length === 0) {
    astOutput.textContent = "No functions to display.";
    return;
  }

  astFunctionColors = new Map(
    orderedFunctions.map((fn, index) => [fn.name, AST_FUNCTION_PALETTE[index % AST_FUNCTION_PALETTE.length]]),
  );
  const astTree = {
    label: "",
    meta: "",
    kind: "root",
    children: orderedFunctions.map((fn) => toDiagramNode("", fn)),
  };
  const nodeSize = (node) => {
    if (node.data.kind === "root") {
      node.data.width = 0;
      node.data.height = 0;
      node.data.size = [0, 0];
      return node.data.size;
    }

    const label = node.data.label || "node";
    const meta = node.data.meta || "";
    const kind = diagramKindLabel(node.data.kind);
    const labelFont = "650 13px ui-sans-serif, system-ui, sans-serif";
    const metaFont = "10px ui-sans-serif, system-ui, sans-serif";
    const kindFont = "700 8.5px ui-sans-serif, system-ui, sans-serif";
    const measured = Math.max(
      measureAstText(label, labelFont),
      measureAstText(meta, metaFont),
      measureAstText(kind, kindFont),
    );
    node.data.width = Math.ceil(Math.min(300, Math.max(126, measured + 28)));
    node.data.height = AST_NODE_HEIGHT;
    node.data.size = [node.data.width, AST_NODE_HEIGHT + AST_LEVEL_GAP];
    return node.data.size;
  };

  const functionBranch = (node) => {
    let branch = node;
    while (branch.parent && branch.parent.depth > 0) {
      branch = branch.parent;
    }
    return branch;
  };
  const layout = flextree({
    nodeSize,
    spacing: (nodeA, nodeB) => {
      if (functionBranch(nodeA) !== functionBranch(nodeB)) {
        return AST_FUNCTION_SPACING;
      }
      return nodeA.parent === nodeB.parent ? 28 : 20;
    },
  });
  const root = layout.hierarchy(astTree);
  layout(root);

  const treeNodes = root.descendants().filter((node) => node.depth > 0);
  const minLeft = Math.min(...treeNodes.map((node) => node.left));
  const padding = 28;
  const width = Math.ceil(Math.max(...treeNodes.map((node) => node.right)) - minLeft + padding * 2);
  const maxDepth = Math.max(...treeNodes.map((node) => node.depth - 1));
  const height = padding * 2 + maxDepth * (AST_NODE_HEIGHT + AST_LEVEL_GAP) + AST_NODE_HEIGHT;
  const xFor = (node) => node.x - minLeft + padding;
  const yFor = (node) => (node.depth - 1) * (AST_NODE_HEIGHT + AST_LEVEL_GAP) + padding;
  astRootX = xFor(root.children[0]);
  const ns = "http://www.w3.org/2000/svg";

  const canvas = document.createElement("div");
  canvas.className = "ast-canvas";

  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "ast-diagram");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(height));
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Top-down abstract syntax tree");

  const edgeGroup = document.createElementNS(ns, "g");
  edgeGroup.setAttribute("class", "ast-edges");
  for (const { source, target } of root.links()) {
    if (source.depth === 0) {
      continue;
    }

    const x1 = xFor(source);
    const y1 = yFor(source) + source.data.height;
    const x2 = xFor(target);
    const y2 = yFor(target);
    const midY = y1 + (y2 - y1) / 2;
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`);
    edgeGroup.append(path);

    if (target.data.edgeLabel) {
      const text = document.createElementNS(ns, "text");
      text.setAttribute("x", String(x1 + (x2 - x1) / 2));
      text.setAttribute("y", String(y1 + (y2 - y1) * 0.48 - 5));
      text.setAttribute("class", "ast-edge-label");
      text.textContent = target.data.edgeLabel;
      edgeGroup.append(text);
    }
  }
  svg.append(edgeGroup);

  const nodeGroup = document.createElementNS(ns, "g");
  nodeGroup.setAttribute("class", "ast-nodes");
  for (const treeNode of treeNodes) {
    const node = treeNode.data;
    const x = treeNode.left - minLeft + padding;
    const y = yFor(treeNode);
    const group = document.createElementNS(ns, "g");
    group.setAttribute("transform", `translate(${x}, ${y})`);
    group.setAttribute("class", `ast-node ast-node-${node.kind ?? "default"}`);
    group.setAttribute("data-depth", String(treeNode.depth - 1));
    const functionColor = node.functionName ? astFunctionColors.get(node.functionName) : null;
    if (functionColor) {
      group.style.setProperty("--function-fill", functionColor.fill);
      group.style.setProperty("--function-stroke", functionColor.stroke);
    }

    const title = document.createElementNS(ns, "title");
    title.textContent = `${diagramKindLabel(node.kind)}: ${node.label}${node.meta ? ` (${node.meta})` : ""}`;
    group.append(title);

    const rect = document.createElementNS(ns, "rect");
    rect.setAttribute("width", String(node.width));
    rect.setAttribute("height", String(node.height));
    rect.setAttribute("rx", "8");
    group.append(rect);

    const kind = document.createElementNS(ns, "text");
    kind.setAttribute("x", String(node.width / 2));
    kind.setAttribute("y", "17");
    kind.setAttribute("text-anchor", "middle");
    kind.setAttribute("class", "ast-node-kind");
    kind.textContent = diagramKindLabel(node.kind);
    group.append(kind);

    const label = document.createElementNS(ns, "text");
    label.setAttribute("x", String(node.width / 2));
    label.setAttribute("y", node.meta ? "39" : "37");
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("class", "ast-node-label");
    label.textContent = fitAstText(node.label || "node", node.width - 24, "650 13px ui-sans-serif, system-ui, sans-serif");
    group.append(label);

    if (node.meta) {
      const meta = document.createElementNS(ns, "text");
      meta.setAttribute("x", String(node.width / 2));
      meta.setAttribute("y", "55");
      meta.setAttribute("text-anchor", "middle");
      meta.setAttribute("class", "ast-node-meta");
      meta.textContent = fitAstText(node.meta, node.width - 24, "10px ui-sans-serif, system-ui, sans-serif");
      group.append(meta);
    }

    nodeGroup.append(group);
  }
  svg.append(nodeGroup);

  canvas.append(svg);
  astOutput.append(canvas);
  astBaseWidth = width;
  astBaseHeight = height;
  applyAstZoom();
}

function renderWat(wat) {
  if (window.hljs) {
    watCode.innerHTML = window.hljs.highlight(wat, { language: "wasm" }).value;
  } else {
    watCode.textContent = wat;
  }
}

function clearStructuredOutputs() {
  tokensOutput.innerHTML = "";
  astOutput.innerHTML = "";
  watCode.textContent = "";
}

function applyAstZoom() {
  const canvas = astOutput.querySelector(".ast-canvas");
  const diagram = astOutput.querySelector(".ast-diagram");
  astZoomResetButton.textContent = `${Math.round(astZoom * 100)}%`;
  if (!diagram || !canvas) {
    return;
  }

  canvas.style.width = `${astBaseWidth * astZoom}px`;
  canvas.style.height = `${astBaseHeight * astZoom}px`;
  diagram.style.transform = `scale(${astZoom})`;
}

function minimumAstZoom() {
  return document.fullscreenElement === inspectorPanel ? 0.1 : 0.35;
}

function fitAstToPane() {
  if (!astBaseWidth || !astBaseHeight) {
    return;
  }

  const width = Math.max(1, astOutput.clientWidth - 40);
  astZoom = Math.max(minimumAstZoom(), Math.min(1, width / astBaseWidth));
  applyAstZoom();
  const rootScrollLeft = astRootX * astZoom - astOutput.clientWidth / 2;
  astOutput.scrollLeft = Math.max(0, Math.min(rootScrollLeft, astOutput.scrollWidth - astOutput.clientWidth));
  astOutput.scrollTop = 0;
}

function setAstZoom(nextZoom, focusClientX = null, focusClientY = null) {
  const previousZoom = astZoom;
  const clampedZoom = Math.max(minimumAstZoom(), Math.min(3, nextZoom));
  if (clampedZoom === previousZoom) {
    return;
  }

  const rect = astOutput.getBoundingClientRect();
  const focusX = focusClientX === null ? rect.left + rect.width / 2 : focusClientX;
  const focusY = focusClientY === null ? rect.top + rect.height / 2 : focusClientY;
  const localX = focusX - rect.left + astOutput.scrollLeft;
  const localY = focusY - rect.top + astOutput.scrollTop;
  const contentX = localX / previousZoom;
  const contentY = localY / previousZoom;

  astZoom = clampedZoom;
  applyAstZoom();

  astOutput.scrollLeft = contentX * astZoom - (focusX - rect.left);
  astOutput.scrollTop = contentY * astZoom - (focusY - rect.top);
}

function writeCompileOutputs(result) {
  const tokens = JSON.parse(result.tokens_json);
  const ast = JSON.parse(result.ast_json);

  renderTokens(tokens);
  renderAst(ast);
  renderWat(result.wat);
  mainArity.textContent = `main arity: ${result.main_param_count}`;
}

function activateTab(tabName) {
  inspectorPanel.classList.toggle("show-ast-tools", tabName === "ast");

  for (const button of tabButtons) {
    const isActive = button.dataset.tab === tabName;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  }

  for (const panel of tabPanels) {
    panel.classList.toggle("is-active", panel.dataset.panel === tabName);
  }

  if (tabName === "ast") {
    requestAnimationFrame(fitAstToPane);
  }
}

async function compileCurrentSource() {
  if (!compilerReady) {
    throw new Error("compiler is still loading.");
  }

  compilerStatus.textContent = "Compiling...";
  runtimeOutput.textContent = "Compilation finished. Ready to run.";

  const result = compile_playground(sourceEditor.value);
  lastCompilation = result;
  writeCompileOutputs(result);
  compilerStatus.textContent = "Compilation successful.";
  return result;
}

async function compileAndReport() {
  try {
    await compileCurrentSource();
  } catch (error) {
    lastCompilation = null;
    compilerStatus.textContent = "Compilation failed.";
    runtimeOutput.textContent = error instanceof Error ? error.message : String(error);
  }
}

async function runCurrentProgram() {
  const result = lastCompilation ?? (await compileCurrentSource());
  const args = parseArgs(mainArgsInput.value, result.main_param_count);
  const printed = [];

  compilerStatus.textContent = "Instantiating module...";

  const { instance } = await WebAssembly.instantiate(result.wasm_bytes, {
    env: {
      print_i64(value) {
        printed.push(value.toString());
      },
    },
  });

  if (lastCompilation !== result) {
    return;
  }

  const main = instance.exports.main;
  if (typeof main !== "function") {
    throw new Error("compiled module does not export a main function.");
  }

  compilerStatus.textContent = "Running...";

  const returnValue = main(...args);
  const lines = [];

  if (printed.length > 0) {
    lines.push(`print output:\n${printed.join("\n")}`);
  } else {
    lines.push("print output:\n<none>");
  }

  if (returnValue === undefined) {
    lines.push("main returned no value");
  } else {
    lines.push(`main returned: ${returnValue.toString()}`);
  }

  runtimeOutput.textContent = lines.join("\n\n");
  compilerStatus.textContent = "Run complete.";
}

function populateExamples() {
  for (const name of Object.keys(examples)) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    exampleSelect.append(option);
  }

  exampleSelect.addEventListener("change", () => {
    setExample(exampleSelect.value);
    lastCompilation = null;
    mainArity.textContent = "main arity: -";
    clearStructuredOutputs();
    if (compilerReady) {
      void compileAndReport();
    }
  });

  setExample(exampleSelect.value);
}

compileButton.addEventListener("click", compileAndReport);

runButton.addEventListener("click", async () => {
  try {
    await runCurrentProgram();
  } catch (error) {
    compilerStatus.textContent = "Run failed.";
    runtimeOutput.textContent = error instanceof Error ? error.message : String(error);
  }
});

sourceEditor.addEventListener("input", () => {
  highlightSource(sourceEditor.value);
  lastCompilation = null;
  compilerStatus.textContent = compilerReady
    ? "Source changed. Compile again."
    : "Loading compiler...";
  mainArity.textContent = "main arity: -";
  clearStructuredOutputs();
  runtimeOutput.textContent = "Ready.";
});

sourceEditor.addEventListener("scroll", syncEditorScroll);

populateExamples();

for (const button of tabButtons) {
  button.addEventListener("click", () => {
    activateTab(button.dataset.tab);
  });
}

astZoomOutButton.addEventListener("click", () => {
  setAstZoom(Math.round((astZoom - 0.1) * 10) / 10);
});

astZoomInButton.addEventListener("click", () => {
  setAstZoom(Math.round((astZoom + 0.1) * 10) / 10);
});

astZoomResetButton.addEventListener("click", () => {
  fitAstToPane();
});

let inlineAstView = null;

astFullscreenButton.disabled = !document.fullscreenEnabled;
if (astFullscreenButton.disabled) {
  astFullscreenButton.title = "Fullscreen is unavailable in this browser context";
}

astFullscreenButton.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement === inspectorPanel) {
      await document.exitFullscreen();
      return;
    }

    inlineAstView = {
      zoom: astZoom,
      left: astOutput.scrollLeft,
      top: astOutput.scrollTop,
    };
    await inspectorPanel.requestFullscreen();
  } catch {
    inlineAstView = null;
    compilerStatus.textContent = "Could not switch AST fullscreen.";
  }
});

inspectorPanel.addEventListener("fullscreenchange", () => {
  const fullscreen = document.fullscreenElement === inspectorPanel;
  inspectorHeading.textContent = fullscreen ? "AST" : "Inspector";
  astFullscreenButton.textContent = fullscreen ? "Exit fullscreen" : "Fullscreen";
  astFullscreenButton.title = fullscreen ? "Exit fullscreen (Esc)" : "Show AST fullscreen";

  if (fullscreen) {
    requestAnimationFrame(fitAstToPane);
  } else if (inlineAstView) {
    const { zoom, left, top } = inlineAstView;
    inlineAstView = null;
    astZoom = zoom;
    applyAstZoom();
    astOutput.scrollLeft = left;
    astOutput.scrollTop = top;
    astFullscreenButton.focus({ preventScroll: true });
  }
});

let astPanState = null;

astOutput.addEventListener("pointerdown", (event) => {
  if (event.button !== 0) {
    return;
  }

  event.preventDefault();
  astPanState = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    scrollLeft: astOutput.scrollLeft,
    scrollTop: astOutput.scrollTop,
  };
  astOutput.classList.add("is-panning");
  astOutput.setPointerCapture(event.pointerId);
});

astOutput.addEventListener("pointermove", (event) => {
  if (!astPanState || astPanState.pointerId !== event.pointerId) {
    return;
  }

  event.preventDefault();
  astOutput.scrollLeft = astPanState.scrollLeft - (event.clientX - astPanState.startX);
  astOutput.scrollTop = astPanState.scrollTop - (event.clientY - astPanState.startY);
});

function stopAstPanning(event) {
  if (!astPanState || astPanState.pointerId !== event.pointerId) {
    return;
  }

  astOutput.classList.remove("is-panning");
  astOutput.releasePointerCapture(event.pointerId);
  astPanState = null;
}

astOutput.addEventListener("pointerup", stopAstPanning);
astOutput.addEventListener("pointercancel", stopAstPanning);

astOutput.addEventListener(
  "wheel",
  (event) => {
    if (!astOutput.querySelector(".ast-diagram")) {
      return;
    }

    event.preventDefault();
    const deltaScale = event.deltaMode === WheelEvent.DOM_DELTA_LINE
      ? 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
        ? astOutput.clientHeight
        : 1;
    const factor = Math.exp(-event.deltaY * deltaScale * 0.0015);
    setAstZoom(astZoom * factor, event.clientX, event.clientY);
  },
  { passive: false },
);

function setEditorPaneWidthFromClientX(clientX) {
  const workspace = document.querySelector(".workspace");
  if (!workspace) {
    return;
  }

  const bounds = workspace.getBoundingClientRect();
  const relativeX = clientX - bounds.left;
  const minWidth = 280;
  const maxWidth = bounds.width - 420 - 24;
  const clamped = Math.max(minWidth, Math.min(maxWidth, relativeX));
  const percent = (clamped / bounds.width) * 100;
  document.documentElement.style.setProperty("--editor-pane-width", `${percent}%`);
}

if (paneDivider) {
  paneDivider.addEventListener("pointerdown", (event) => {
    if (window.innerWidth <= 980) {
      return;
    }

    paneDivider.classList.add("is-dragging");
    paneDivider.setPointerCapture(event.pointerId);
    setEditorPaneWidthFromClientX(event.clientX);
  });

  paneDivider.addEventListener("pointermove", (event) => {
    if (!paneDivider.classList.contains("is-dragging")) {
      return;
    }
    setEditorPaneWidthFromClientX(event.clientX);
  });

  const stopDragging = (event) => {
    if (!paneDivider.classList.contains("is-dragging")) {
      return;
    }
    paneDivider.classList.remove("is-dragging");
    if (event.pointerId !== undefined) {
      paneDivider.releasePointerCapture(event.pointerId);
    }
  };

  paneDivider.addEventListener("pointerup", stopDragging);
  paneDivider.addEventListener("pointercancel", stopDragging);
}

try {
  await init();
  compilerReady = true;
  await compileAndReport();
} catch (error) {
  compilerStatus.textContent = "Compiler failed to load.";
  runtimeOutput.textContent = error instanceof Error ? error.message : String(error);
}
