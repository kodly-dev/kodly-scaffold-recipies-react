import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

describe("form controls", () => {
  it("accepts keyboard input and submits its value", async () => {
    const user = userEvent.setup();
    const save = vi.fn();
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          save(new FormData(event.currentTarget).get("name"));
        }}
      >
        <label htmlFor="name">Name</label>
        <Input id="name" name="name" required />
        <Button type="submit">Save</Button>
      </form>,
    );
    await user.type(screen.getByRole("textbox", { name: "Name" }), "Ada");
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(save).toHaveBeenCalledWith("Ada");
  });

  it("does not submit a disabled action", async () => {
    const user = userEvent.setup();
    const save = vi.fn();
    render(
      <Button disabled onClick={save}>
        Save
      </Button>,
    );
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(save).not.toHaveBeenCalled();
  });
});
