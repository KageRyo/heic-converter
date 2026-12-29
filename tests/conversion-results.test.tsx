import { fireEvent, render, screen } from "@testing-library/react";
import JSZip from "jszip";
import { beforeEach, expect, it, vi } from "vitest";
import App from "../src/App";
import i18n from "../src/i18n";

const revoked: string[] = [];

/** Answers like src/worker.ts, without decoding an image. */
class FakeWorker {
  onmessage: ((event: { data: unknown }) => void) | null = null;
  terminate() {}
  postMessage({ file }: { file: File }) {
    const data = file.name.startsWith("broken")
      ? { success: false, error: "file is not a HEIC image" }
      : { success: true, blob: new Blob([file.name]), name: file.name.replace(/\.hei[cf]$/i, ".jpg") };
    queueMicrotask(() => this.onmessage?.({ data }));
  }
}

beforeEach(async () => {
  let created = 0;
  revoked.length = 0;
  vi.stubGlobal("Worker", FakeWorker);
  vi.spyOn(URL, "createObjectURL").mockImplementation(() => `blob:${++created}`);
  vi.spyOn(URL, "revokeObjectURL").mockImplementation((url) => void revoked.push(url));
  await i18n.changeLanguage("en");
});

async function convert(...names: string[]) {
  const { container } = render(<App />);
  const input = container.querySelector("input[type=file]")!;
  fireEvent.change(input, { target: { files: names.map((name) => new File(["x"], name)) } });
  fireEvent.click(screen.getByRole("button", { name: i18n.t("convert_button", { count: names.length }) }));
  await screen.findByText(/Conversion complete/);
}

it("keeps every image when converted names collide", async () => {
  const added: string[] = [];
  vi.spyOn(JSZip.prototype, "file").mockImplementation(function (this: JSZip, name: unknown) {
    added.push(name as string);
    return this as never;
  });

  await convert("IMG_1.HEIC", "IMG_1.heif", "img_1.heic", "IMG_2.heic");
  fireEvent.click(screen.getByRole("button", { name: i18n.t("download_all") }));

  expect(added).toEqual(["IMG_1.jpg", "IMG_1 (2).jpg", "img_1 (3).jpg", "IMG_2.jpg"]);
});

it("names the file that could not be converted", async () => {
  await convert("good.heic", "broken.heic");

  expect(screen.getByText("broken.heic: file is not a HEIC image")).toBeVisible();
});

it("releases earlier results before converting again", async () => {
  await convert("one.heic", "two.heic");
  fireEvent.click(screen.getByRole("button", { name: i18n.t("convert_button", { count: 2 }) }));
  await screen.findByText(/Conversion complete/);

  expect(revoked).toEqual(["blob:1", "blob:2"]);
});
