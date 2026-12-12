import { screen, within } from "@testing-library/react";

export function featureCheckbox(name: RegExp): HTMLInputElement {
  // Resolve the unique label first. Computing every checkbox's accessible
  // name on every interaction is expensive for the full server catalog.
  const label = screen.getByText((_, element) =>
    name.test(element?.textContent ?? "") && !!element?.querySelector('input[type="checkbox"]'),
    { selector: "label" },
  );
  return within(label).getByRole("checkbox", { name }) as HTMLInputElement;
}
