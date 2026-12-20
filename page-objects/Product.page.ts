import { Locator, Page } from "@playwright/test";
import { HeaderFragment } from "./HeaderFragment";

export class ProductPage {
  readonly header: HeaderFragment;
  readonly productName: Locator;
  readonly productPrice: Locator;
  readonly addToCartButton: Locator;
  readonly addToFavoritesButton: Locator;

  constructor(page: Page) {
    this.header = new HeaderFragment(page);
    this.productName = page.getByTestId("product-name");
    this.productPrice = page.getByTestId("unit-price");
    this.addToCartButton = page.getByTestId("add-to-cart");
    this.addToFavoritesButton = page.getByTestId("add-to-favorites");
  }
}
