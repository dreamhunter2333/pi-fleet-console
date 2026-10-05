import { spawnSync } from "node:child_process";

export function stripTypeScriptTypes(source: string): string {
  const result = spawnSync("node", [
    "--no-warnings",
    "--input-type=module",
    "--eval",
    `import { readFileSync } from "node:fs";
     import { stripTypeScriptTypes } from "node:module";
     try {
       process.stdout.write(stripTypeScriptTypes(readFileSync(0, "utf8"), { mode: "strip" }));
     } catch (error) {
       process.stderr.write(error.message);
       process.exitCode = 1;
     }`,
  ], {
    input: source,
    encoding: "utf8",
    timeout: 5000,
    maxBuffer: 8 * 1024 * 1024,
  });

  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(result.stderr.trim() || "Could not strip TypeScript from the web card");
  }
  return result.stdout;
}
