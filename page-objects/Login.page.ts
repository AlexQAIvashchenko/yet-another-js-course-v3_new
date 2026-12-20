import { Page } from "@playwright/test";
import { HeaderFragment } from "./HeaderFragment";

export class LoginPage {
  readonly header: HeaderFragment;
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderFragment(page);
  }

  async openUrl() {
    await this.page.goto("/auth/login");
  }

  async performLogin() {
    await this.page.getByTestId("email").fill("customer@practicesoftwaretesting.com");
    await this.page.getByTestId("password").fill("welcome01");
    await this.page.getByTestId("login-submit").click();
  }
}
