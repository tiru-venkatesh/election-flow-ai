import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import "@testing-library/jest-dom";
import App from "../App";

test("renders ElectionFlow AI content", () => {
  render(<App />);
  expect(screen.getAllByText(/ElectionFlow AI/i).length).toBeGreaterThan(0);
});