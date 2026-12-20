import { expect, test } from "@playwright/test";
import { AccountPage } from "../page-objects/Account.page";
import { HomePage } from "../page-objects/HomePage.page";
import { LoginPage } from "../page-objects/Login.page";
import { ProductPage } from "../page-objects/Product.page";

test("User authorization", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const accountPage = new AccountPage(page);

  await loginPage.openUrl();
  await loginPage.performLogin();
  await expect(page).toHaveURL(/\/account/);
  await expect(accountPage.pageTitle).toBeVisible();
  await expect(accountPage.header.navMenu).toContainText("Jane Doe");
});

test("Verify user can view product details", async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);

  await homePage.open();
  await homePage.openProduct("Combination Pliers");

  await expect(page).toHaveURL(
    /https:\/\/practicesoftwaretesting\.com\/product\//,
  );
  await expect(productPage.productName).toHaveText("Combination Pliers");
  await expect(productPage.productPrice).toHaveText("14.15");
  await expect(productPage.addToCartButton).toBeVisible();
  await expect(productPage.addToFavoritesButton).toBeVisible();
});
