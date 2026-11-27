import type { AppProps } from "next/app";
import { loader } from "@monaco-editor/react";
import "firacode/distr/fira_code.css";
import "../styles/global.css";
import "@radix-ui/themes/styles.css";

// Monaco and Fira Code come from this site, not a CDN: the CLI renders this
// page in a headless browser that may have no network (desktop renders).
// scripts/copy-monaco.mjs puts Monaco's files in public/monaco/vs.
//
// In the browser the path has to be absolute. Monaco starts its language
// workers from blob URLs, which can't resolve a root-relative path: with plain
// "/monaco/vs" the TypeScript worker never loaded ("Failed to parse URL from
// /monaco/vs/language/typescript/tsWorker.js"), and every deterministic render
// of a JavaScript or TypeScript lesson failed on that page error.
const monacoPath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/monaco/vs`;
loader.config({
  paths: { vs: typeof window === "undefined" ? monacoPath : new URL(monacoPath, window.location.origin).href },
});

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
