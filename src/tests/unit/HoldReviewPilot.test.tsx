import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HoldReviewPilot from "@/features/admin/helpdesk/components/HoldReviewPilot";

describe("Helpdesk Hold review pilot", () => {
  it("keeps the evidence in the staff note and never sends or writes a customer draft", () => {
    render(<HoldReviewPilot />);
    fireEvent.click(screen.getByRole("button", { name: "Hold review pilot" }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("Waiting Orders + Assignments")).toBeTruthy();
    const staff = within(dialog).getByRole("region", { name: "Staff-only draft" });
    const customer = within(dialog).getByRole("region", { name: "Customer delay draft" });
    expect(within(staff).getByText(/Failed to price job/)).toBeTruthy();
    fireEvent.change(within(customer).getByLabelText(/Next customer update/), { target: { value: "2026-12-09T15:30" } });
    expect(within(customer).getByText(/order DEMO-101 is taking longer/)).toBeTruthy();
    expect(within(customer).queryByText(/Failed to price job/)).toBeNull();
    expect(within(dialog).queryByRole("button", { name: /send|create ticket/i })).toBeNull();
    fireEvent.click(within(dialog).getByRole("button", { name: "Mark sample reviewed" }));
    expect(within(dialog).getByRole("status").textContent).toContain("Nothing sent or saved.");
    fireEvent.click(within(dialog).getByRole("button", { name: /DEMO-104/ }));
    expect(within(dialog).getByText(/No customer notice for this assignment/)).toBeTruthy();
    expect(within(dialog).getByText(/close or archive the assignment with a reason/)).toBeTruthy();
  });
});