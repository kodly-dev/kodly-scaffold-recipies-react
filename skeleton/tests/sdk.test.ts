import { test } from "vitest";
import assert from "node:assert/strict";
import {
  formDataBodySerializer,
  urlSearchParamsBodySerializer,
  jsonBodySerializer,
} from "../src/sdk/core/bodySerializer.gen";
import { serializeQueryKeyValue } from "../src/sdk/core/queryKeySerializer.gen";

test("API serialization preserves values and omits absent fields", () => {
  const body = {
    title: "hello",
    count: 3,
    tags: ["a", "b"],
    absent: null,
    missing: undefined,
    date: new Date("2026-10-20T00:00:00Z"),
    nested: { enabled: true },
  };
  const form = formDataBodySerializer.bodySerializer(body);
  assert.deepEqual(form.getAll("tags"), ["a", "b"]);
  assert.equal(form.get("date"), body.date.toISOString());
  assert.equal(form.get("nested"), '{"enabled":true}');
  assert.equal(form.has("absent"), false);
  assert.equal(form.has("missing"), false);
  const params = new URLSearchParams(
    urlSearchParamsBodySerializer.bodySerializer(body),
  );
  assert.deepEqual(params.getAll("tags"), ["a", "b"]);
  assert.equal(params.get("count"), "3");
  assert.equal(jsonBodySerializer.bodySerializer({ id: 23n }), '{"id":"23"}');
});

test("query cache keys preserve dates and have stable parameter ordering", () => {
  assert.equal(serializeQueryKeyValue(23n), "23");
  assert.equal(
    serializeQueryKeyValue(new Date("2026-10-20T00:00:00Z")),
    "2026-10-20T00:00:00.000Z",
  );
  assert.equal(serializeQueryKeyValue(Symbol("omitted")), undefined);
  assert.equal(
    serializeQueryKeyValue(() => 1),
    undefined,
  );
  assert.deepEqual(serializeQueryKeyValue(new URLSearchParams("z=1&a=2&a=3")), {
    a: ["2", "3"],
    z: "1",
  });
});
