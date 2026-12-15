import * as React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react-native";
import { OtpInput } from "../src";

// Counts commits to make sure the glass path never re-renders in a loop.
function commits(props: Record<string, unknown>) {
  let count = 0;
  const onRender = () => {
    count++;
  };
  render(
    <React.Profiler id="otp" onRender={onRender}>
      <OtpInput length={6} autoFocus {...props} />
    </React.Profiler>,
  );
  return () => count;
}

describe("render stability", () => {
  for (const props of [{}, { glassEffect: true }, { glassEffect: true, glassTint: "dark", shape: "circle" }]) {
    it(`mounts and types without a render loop: ${JSON.stringify(props)}`, async () => {
      const get = commits(props);
      await act(async () => {
        await new Promise<void>((r) => setTimeout(() => r(), 50));
      });
      const afterMount = get();
      expect(afterMount).toBeLessThan(8);
      const input = screen.getByTestId("otp-input-hidden", { includeHiddenElements: true });
      fireEvent.changeText(input, "123");
      await act(async () => {
        await new Promise<void>((r) => setTimeout(() => r(), 50));
      });
      expect(get() - afterMount).toBeLessThan(8);
    });
  }
});
