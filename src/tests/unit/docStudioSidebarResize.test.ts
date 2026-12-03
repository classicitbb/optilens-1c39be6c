import { readFileSync } from "node:fs";
import vm from "node:vm";
import { describe, expect, it, vi } from "vitest";

function studio() {
  const win = Object.assign(new EventTarget(), {
    __dcLogicBase: class {},
    __dcLogicClasses: {} as Record<string, new () => {
      state: { sidebarWidth: number; sidebarDragging: boolean };
      setState: (patch: Partial<{ sidebarWidth: number; sidebarDragging: boolean }>, next?: () => void) => void;
      persistSoon: () => void;
      startSidebarDrag: (event: { currentTarget: EventTarget; clientX: number; button: number; pointerId: number; isPrimary: boolean; preventDefault: () => void }) => void;
      resizeSidebarWithKeyboard: (event: { currentTarget: EventTarget; key: string; shiftKey: boolean; preventDefault: () => void }) => void;
      sidebarWidthBounds: (separator: EventTarget) => { min: number; max: number };
    }>,
    innerWidth: 1900,
  });
  vm.runInNewContext(readFileSync("public/ds/studio-logic.js", "utf8"), { window: win, document });
  const app = new win.__dcLogicClasses.studio();
  app.setState = (patch, next) => { Object.assign(app.state, patch); next?.(); };
  app.persistSoon = vi.fn();
  const separator = Object.assign(new EventTarget(), {
    previousElementSibling: { getBoundingClientRect: () => ({ width: 360 }) },
    parentElement: { clientWidth: 960 },
    offsetWidth: 12,
    focus: vi.fn(),
    setPointerCapture: vi.fn(),
    hasPointerCapture: vi.fn(() => true),
    releasePointerCapture: vi.fn(),
  });
  const point = (type: string, pointerId: number, clientX: number) => win.dispatchEvent(Object.assign(new Event(type), { pointerId, clientX }));
  return { app, separator, point };
}

describe("Doc Studio composer divider", () => {
  it("measures the embedded split instead of the whole browser", () => {
    const { app, separator } = studio();
    expect(app.sidebarWidthBounds(separator)).toEqual({ min: 320, max: 568 });
    separator.parentElement.clientWidth = 500;
    expect(app.sidebarWidthBounds(separator)).toEqual({ min: 244, max: 292 });
  });

  it("tracks only the captured pointer and saves once on release", () => {
    const { app, separator, point } = studio();
    const preventDefault = vi.fn();
    app.startSidebarDrag({ currentTarget: separator, clientX: 360, pointerId: 3, button: 0, isPrimary: true, preventDefault });
    expect(preventDefault).toHaveBeenCalledOnce();
    expect(separator.setPointerCapture).toHaveBeenCalledWith(3);
    point("pointermove", 4, 450);
    expect(app.state.sidebarWidth).toBe(396);
    point("pointermove", 3, 460);
    expect(app.state.sidebarWidth).toBe(460);
    expect(app.persistSoon).not.toHaveBeenCalled();
    point("pointerup", 3, 460);
    expect(app.state.sidebarDragging).toBe(false);
    expect(separator.releasePointerCapture).toHaveBeenCalledWith(3);
    expect(app.persistSoon).toHaveBeenCalledOnce();
    point("pointermove", 3, 500);
    expect(app.state.sidebarWidth).toBe(460);
  });

  it("supports arrows and Home/End from the focused accessible separator", () => {
    const { app, separator } = studio();
    const preventDefault = vi.fn();
    app.resizeSidebarWithKeyboard({ currentTarget: separator, key: "ArrowRight", shiftKey: false, preventDefault });
    expect(app.state.sidebarWidth).toBe(376);
    app.resizeSidebarWithKeyboard({ currentTarget: separator, key: "ArrowLeft", shiftKey: true, preventDefault });
    expect(app.state.sidebarWidth).toBe(320);
    app.resizeSidebarWithKeyboard({ currentTarget: separator, key: "End", shiftKey: false, preventDefault });
    expect(app.state.sidebarWidth).toBe(568);
    app.resizeSidebarWithKeyboard({ currentTarget: separator, key: "Home", shiftKey: false, preventDefault });
    expect(app.state.sidebarWidth).toBe(320);
    expect(preventDefault).toHaveBeenCalledTimes(4);
  });
});

