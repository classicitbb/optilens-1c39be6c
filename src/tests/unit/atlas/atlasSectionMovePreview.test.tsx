import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import SectionMovePreviewDialog from "@/features/atlas/components/SectionMovePreviewDialog";

describe("Atlas section move preview", () => {
  it("shows the affected counts and offers no write action", () => {
    const onClose = vi.fn();
    render(<SectionMovePreviewDialog open title="Operations" loading={false}
      preview={{ sections: 2, pages: 5, publishedPublicPages: 3, activeShareLinks: 1 }} onClose={onClose} />);
    expect(screen.getByRole("dialog", { name: "Preview private move: Operations" })).toBeInTheDocument();
    expect(screen.getByText("Published public pages").nextSibling).toHaveTextContent("3");
    expect(screen.getByText("Active share links").nextSibling).toHaveTextContent("1");
    expect(screen.queryByRole("button", { name: /move|confirm/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: "Close" })[0]);
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("does not suggest a move is safe when the preflight is unavailable", () => {
    const { rerender } = render(<SectionMovePreviewDialog open title="Operations" loading onClose={vi.fn()} />);
    expect(screen.getByRole("status")).toHaveTextContent("Checking the section");
    rerender(<SectionMovePreviewDialog open title="Operations" loading={false} onClose={vi.fn()} />);
    expect(screen.getByRole("status")).toHaveTextContent("Nothing was moved");
    expect(screen.queryByText("Active share links")).not.toBeInTheDocument();
  });
});
