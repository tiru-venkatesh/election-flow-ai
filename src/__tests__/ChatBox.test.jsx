import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import "@testing-library/jest-dom";
import ChatBox from "../components/ChatBox";

// 🔥 FIX: mock scrollIntoView
window.HTMLElement.prototype.scrollIntoView = function () {};

test("renders chat input and send button", () => {
  render(<ChatBox />);
  expect(screen.getByPlaceholderText(/Ask anything about elections/i)).toBeInTheDocument();
  expect(screen.getByText(/Send/i)).toBeInTheDocument();
});