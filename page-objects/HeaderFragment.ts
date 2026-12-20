import { Locator, Page } from "@playwright/test";

export class HeaderFragment {
  readonly navMenu: Locator;

  constructor(page: Page) {
    this.navMenu = page.getByTestId("nav-menu");
  }
}
