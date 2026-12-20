import { Locator, Page } from "@playwright/test";
import { HeaderFragment } from "./HeaderFragment";

export class HomePage {
  readonly header: HeaderFragment;
  private readonly page: Page;
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderFragment(page);
    this.searchInput = page.getByTestId("search-query");
    this.searchButton = page.getByTestId("search-submit");
  }

  async open() {
    await this.page.goto("/");
  }

  async openProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    await this.page
      .getByTestId("product-name")
      .filter({ hasText: productName })
      .click();
  }
}
