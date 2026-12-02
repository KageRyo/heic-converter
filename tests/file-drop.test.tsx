import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import App from "../src/App";
import i18n from "../src/i18n";

it("accepts a file drop and queues only supported images", async () => {
  await i18n.changeLanguage("en");
  render(<App />);
  const target = screen.getByRole("button", { name: i18n.t("drop_hint") });
  const dataTransfer = {
    types: ["Files"],
    files: [new File(["image"], "photo.HEIF"), new File(["text"], "notes.txt")],
  };

  // Browsers only deliver a file drop if the target cancels dragover.
  expect(fireEvent.dragOver(target, { dataTransfer })).toBe(false);
  expect(fireEvent.drop(target, { dataTransfer })).toBe(false);
  expect(screen.getByRole("button", { name: i18n.t("convert_button", { count: 1 }) })).toBeEnabled();
  expect(screen.getByText(i18n.t("unsupported_skipped", { count: 1 }))).toBeVisible();
});
