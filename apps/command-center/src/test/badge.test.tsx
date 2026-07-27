import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "@/components/ui/badge";

describe("Badge", () => {
  it("renders children", () => {
    render(<Badge>active</Badge>);
    expect(screen.getByText("active")).toBeInTheDocument();
  });

  it("applies default variant", () => {
    render(<Badge>default</Badge>);
    const badge = screen.getByText("default");
    expect(badge.className).toContain("rounded-full");
  });

  it("applies destructive variant", () => {
    render(<Badge variant="destructive">critical</Badge>);
    const badge = screen.getByText("critical");
    expect(badge.className).toContain("bg-red-500/10");
  });

  it("applies success variant", () => {
    render(<Badge variant="success">passed</Badge>);
    const badge = screen.getByText("passed");
    expect(badge.className).toContain("text-emerald-500");
  });

  it("applies custom className", () => {
    render(<Badge className="custom-class">custom</Badge>);
    expect(screen.getByText("custom").className).toContain("custom-class");
  });
});
