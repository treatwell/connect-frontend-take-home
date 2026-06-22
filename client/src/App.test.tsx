import { render, screen } from "@testing-library/react";

import { App } from "./App";

describe("App", () => {
  it("renders the salon client list starter page", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: /salon client list starter/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/a backend api is provided/i)).toBeInTheDocument();
  });
});
