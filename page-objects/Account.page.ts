import { Locator, Page } from "@playwright/test";
import { HeaderFragment } from "./HeaderFragment";

export class AccountPage {
  readonly header: HeaderFragment;
  readonly pageTitle: Locator;

  constructor(page: Page) {
    this.header = new HeaderFragment(page);
    this.pageTitle = page.getByTestId("page-title");
  }
}
