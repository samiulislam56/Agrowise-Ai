const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist");

fs.rmSync(output, { recursive: true, force: true });
fs.cpSync(path.join(root, "frontend"), output, { recursive: true });

const dataDirectory = path.join(output, "data");
fs.mkdirSync(dataDirectory, { recursive: true });

for (const filename of ["model_info.json", "evaluation_metrics.json"]) {
  fs.copyFileSync(
    path.join(root, "Model", filename),
    path.join(dataDirectory, filename),
  );
}
