"use strict";
const test = require("node:test");
const assert = require("node:assert");
const { listDirectory } = require("../src/server.js");

test("lists the current directory", (t, done) => {
  listDirectory(".", (err, out) => {
    assert.ifError(err);
    assert.ok(out.includes("package.json"));
    done();
  });
});
