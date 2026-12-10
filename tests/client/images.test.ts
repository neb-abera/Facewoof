import { expect, test } from "vitest";
import { avatarUrl, photoUrl } from "../../src/images";

test("a demo photo's avatar is the smallest square that covers twice its size", () => {
  expect(avatarUrl("/demo-dogs/07.webp", 96)).toBe("/demo-dogs/07-192.webp");
  expect(avatarUrl("/demo-dogs/07.webp", 72)).toBe("/demo-dogs/07-144.webp");
  expect(avatarUrl("/demo-dogs/07.webp", 112)).toBe("/demo-dogs/07-224.webp");
  // Smaller than the smallest square, and a fractional rem size.
  expect(avatarUrl("/demo-dogs/03.webp", 40)).toBe("/demo-dogs/03-144.webp");
  expect(avatarUrl("/demo-dogs/03.webp", 72.5)).toBe("/demo-dogs/03-192.webp");
  // Larger than the largest square gets the largest there is.
  expect(avatarUrl("/demo-dogs/11.webp", 200)).toBe("/demo-dogs/11-224.webp");
});

test("a demo photo is served as itself", () => {
  expect(photoUrl("/demo-dogs/00.webp")).toBe("/demo-dogs/00.webp");
});

test("every other URL comes back untouched", () => {
  for (const url of [
    "https://res.cloudinary.com/demo/image/upload/v1/dog.jpg",
    "https://example.com/500/400?id=7",
    "https://placedog.net/500/400?id=7",
    // Only the exact roster paths are demo photos.
    "/demo-dogs/7.webp",
    "/demo-dogs/07.webp?x",
    "https://evil.example/demo-dogs/07.webp",
    "/assets/default-dog.svg",
    "data:image/png;base64,AAAA",
  ]) {
    expect(avatarUrl(url, 96)).toBe(url);
    expect(photoUrl(url)).toBe(url);
  }
});

test("no photo is no src, not an empty one", () => {
  expect(avatarUrl(undefined, 96)).toBeUndefined();
  expect(avatarUrl(null, 96)).toBeUndefined();
  expect(avatarUrl("", 96)).toBeUndefined();
  expect(photoUrl(undefined)).toBeUndefined();
  expect(photoUrl(null)).toBeUndefined();
  expect(photoUrl("")).toBeUndefined();
});
