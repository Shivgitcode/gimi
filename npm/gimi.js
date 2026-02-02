#!/usr/bin/env node

const { execFileSync } = require("child_process");
const path = require("path");
const os = require("os");
const fs = require("fs");

const platform = os.platform();
const arch = os.arch();

let binaryName = null;

if (platform === "darwin" && arch === "arm64") binaryName = "gimi-darwin-arm64";
if (platform === "darwin" && arch === "x64") binaryName = "gimi-darwin-amd64";
if (platform === "linux" && arch === "x64") binaryName = "gimi-linux-amd64";
if (platform === "linux" && arch === "arm64") binaryName = "gimi-linux-arm64";
if (platform === "win32" && arch === "x64")
  binaryName = "gimi-windows-amd64.exe";

if (!binaryName) {
  console.error("Unsupported platform:", platform, arch);
  process.exit(1);
}

const binPath = path.join(__dirname, "bin", binaryName);

if (!fs.existsSync(binPath)) {
  console.error(`Missing binary for ${platform}/${arch}: ${binPath}`);
  process.exit(1);
}

if (platform !== "win32") {
  try {
    fs.accessSync(binPath, fs.constants.X_OK);
  } catch {
    try {
      fs.chmodSync(binPath, 0o755);
    } catch (error) {
      console.warn(
        `Warning: unable to set execute permission on ${binaryName}: ${error.message}`,
      );
    }
  }
}

// Execute original Go CLI
const args = process.argv.slice(2);
try {
  execFileSync(binPath, args, { stdio: "inherit" });
} catch (error) {
  if (typeof error.status === "number") {
    process.exit(error.status);
  }

  throw error;
}
