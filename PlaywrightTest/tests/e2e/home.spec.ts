import { test } from "@playwright/test";
import { HomePage } from "../page/home.page";

let home: HomePage;

test.beforeEach(async ({ page }) => {
  home = new HomePage(page);
});

test("Deve carregar a home e exibir o dashboard", async () => {
  await home.visit();
  await home.hasTitle();
  await home.hasDashboard();
});

test("Deve calcular o saldo atual corretamente", async ({ page }) => {
  await home.visit();
  await page.waitForTimeout(1000);
  await home.getCurrentBalance();
});
