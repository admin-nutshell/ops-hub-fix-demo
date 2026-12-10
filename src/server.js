"use strict";
// DEMO ONLY: deliberately flawed so GitHub code scanning raises a real alert.
// Flaw: the "dir" query parameter is concatenated into a shell command
// (command injection). A safe version passes it as an argument, not a string.
const http = require("node:http");
const { exec } = require("node:child_process");
const { URL } = require("node:url");

function listDirectory(dir, callback) {
  exec("ls " + dir, (err, stdout) => callback(err, stdout));
}

function createServer() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    const dir = url.searchParams.get("dir") || ".";
    listDirectory(dir, (err, out) => {
      res.statusCode = err ? 500 : 200;
      res.end(err ? "error" : out);
    });
  });
}

module.exports = { createServer, listDirectory };
