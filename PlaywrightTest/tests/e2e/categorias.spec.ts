import { test } from "@playwright/test";
import { CategoriasPage } from "../page/categorias.page";

let categorias: CategoriasPage;

test.beforeEach(async ({ page }) => {
  categorias = new CategoriasPage(page);
});

test("Deve carregar a pagina de categorias", async ({ page }) => {
  await categorias.visit();
  await page.waitForTimeout(500);
  await categorias.hasTitle();
});

test("Deve cadastrar uma nova categoria", async () => {
  await categorias.visit();
  await categorias.openCategoryModal();
  await categorias.fillForm("Pix", "Ambas");
  await categorias.submitForm();
  await categorias.hasSuccessMessage();
});
