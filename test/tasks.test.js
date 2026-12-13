import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createApp } from "../src/app.js";

let server;
let baseUrl;
const logLines = [];

before(async () => {
  server = createApp({ log: (line) => logLines.push(line) }).listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});

test("supports task create, list, detail, update, and delete", async () => {
  const createdResponse = await fetch(`${baseUrl}/tasks`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      title: "Test task",
      description: "Verify the CRUD flow",
      priority: "high",
      assignee: "Devin",
    }),
  });
  assert.equal(createdResponse.status, 201);
  const { data: created } = await createdResponse.json();
  assert.equal(created.status, "todo");

  const listResponse = await fetch(`${baseUrl}/tasks`);
  assert.equal(listResponse.status, 200);
  assert.ok((await listResponse.json()).data.some((task) => task.id === created.id));

  assert.equal((await fetch(`${baseUrl}/tasks/${created.id}`)).status, 200);

  const updateResponse = await fetch(`${baseUrl}/tasks/${created.id}`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ status: "completed" }),
  });
  assert.equal((await updateResponse.json()).data.status, "completed");

  assert.equal((await fetch(`${baseUrl}/tasks/${created.id}`, { method: "DELETE" })).status, 204);
  assert.equal((await fetch(`${baseUrl}/tasks/${created.id}`)).status, 404);
});

test("rejects invalid input and logs requests", async () => {
  const response = await fetch(`${baseUrl}/tasks`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "Missing fields" }),
  });
  assert.equal(response.status, 400);
  assert.ok((await response.json()).details.length > 0);
  assert.ok(logLines.some((line) => line.includes("POST /tasks")));
});

test("supports filters and summary reports", async () => {
  const filtered = await fetch(`${baseUrl}/tasks?status=completed&priority=low`);
  assert.equal(filtered.status, 200);
  assert.ok((await filtered.json()).data.every((task) => task.status === "completed" && task.priority === "low"));

  const summary = await fetch(`${baseUrl}/reports/summary`);
  assert.equal(summary.status, 200);
  assert.ok("total" in (await summary.json()));
});
