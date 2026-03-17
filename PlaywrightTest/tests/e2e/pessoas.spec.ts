import { test } from "@playwright/test";
import { PessoasPage } from "../page/pessoas.page";

let pessoas: PessoasPage;

test.beforeEach(async ({ page }) => {
  pessoas = new PessoasPage(page);
});

test("Deve carregar a pagina de transações", async ({ page }) => {
  await pessoas.visit();
  await page.waitForTimeout(500);
  await pessoas.hasTitle();
});

test("Deve cadastrar uma nova pessoa", async () => {
  await pessoas.visit();
  await pessoas.openPersonModal();
  await pessoas.fillForm("Julia Santos", "1990-01-01");
  await pessoas.submitForm();
  await pessoas.hasSuccessMessage();
});

test("Deve exibir mensagem de erro ao tentar cadastrar uma pessoa sem preencher os campos obrigatórios", async () => {
  await pessoas.visit();
  await pessoas.openPersonModal();
  await pessoas.submitForm();
  await pessoas.hasValidationErrorMessage();
});

test("Deve deletar uma pessoa", async ({ page }) => {
  await pessoas.visit();
  await pessoas.openPersonModal();
  await pessoas.fillForm("Ana Silva", "1990-01-01");
  await pessoas.submitForm();
  await page.waitForTimeout(500);
  await pessoas.deletePerson("Ana Silva");
});
