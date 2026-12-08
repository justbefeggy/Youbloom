import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import LoginPage from "../pages/LoginPage";

function renderLogin() {
  render(
    <MemoryRouter>
      <AuthProvider>
        <LoginPage />
      </AuthProvider>
    </MemoryRouter>
  );
}

describe("LoginPage", () => {
  it("shows an error when submitting an empty form", async () => {
    renderLogin();
    await userEvent.click(screen.getByRole("button", { name: /log in/i }));
    expect(screen.getByText("Phone number is required")).toBeInTheDocument();
  });

  it("shows an error for an unregistered number", async () => {
    renderLogin();
    await userEvent.type(screen.getByLabelText(/phone number/i), "+254700000000");
    await userEvent.click(screen.getByRole("button", { name: /log in/i }));
    expect(screen.getByText(/not registered/i)).toBeInTheDocument();
  });
});