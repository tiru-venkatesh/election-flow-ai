import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import "@testing-library/jest-dom";
import Simulator from "../components/Simulator";

test("renders simulation button", () => {
  render(<Simulator />);
  expect(screen.getByText(/Run Election/i)).toBeInTheDocument();
});