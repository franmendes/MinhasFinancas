import { test } from "@playwright/test";
import { TransacoesPage } from "../page/transacoes.page";
import { PessoasPage } from "../page/pessoas.page";

let transacoes: TransacoesPage;
let pessoas: PessoasPage;

test.beforeEach(async ({ page }) => {
  transacoes = new TransacoesPage(page);
  pessoas = new PessoasPage(page);
});

test("Deve carregar a pagina de transações", async ({ page }) => {
  await transacoes.visit();
  await page.waitForTimeout(500);
  await transacoes.hasTitle();
});

test("Deve cadastrar uma nova transação", async () => {
  await pessoas.visit();
  await pessoas.openPersonModal();
  await pessoas.fillForm("João Silva", "2000-01-01");
  await pessoas.submitForm();

  await transacoes.visit();
  await transacoes.openTransactionModal();
  await transacoes.fillForm(
    "teste",
    "100",
    "2024-06-01",
    "Receita",
    "João Silva",
    "Salário",
  );
  await transacoes.submitForm();
  await transacoes.hasSuccessMessage();

  await pessoas.visit();
  await pessoas.deletePerson("João Silva");
});

test("Deve exibir mensagem de erro ao tentar cadastrar uma transação sem preencher os campos obrigatórios", async () => {
  await transacoes.visit();
  await transacoes.openTransactionModal();
  await transacoes.submitForm();
  await transacoes.hasValidationErrorMessage();
});

test("Deve exibir mensagem de erro ao tentar cadastrar uma transação", async () => {
  await pessoas.visit();
  await pessoas.openPersonModal();
  await pessoas.fillForm("Lucas Silva", "2000-01-01");
  await pessoas.submitForm();

  await transacoes.visit();
  await transacoes.openTransactionModal();
  await transacoes.fillForm(
    "!!!!",
    "100",
    "19000-06-01",
    "Receita",
    "Lucas Silva",
    "Salário",
  );
  await transacoes.submitForm();
  await transacoes.hasErrorMessage();

  await pessoas.visit();
  await pessoas.deletePerson("Lucas Silva");
});

test("Deve validar que menor de idade não pode cadastrar receita", async () => {
  await pessoas.visit();
  await pessoas.openPersonModal();
  await pessoas.fillForm("John Doe", "2010-01-01");
  await pessoas.submitForm();

  await transacoes.visit();
  await transacoes.openTransactionModal();
  await transacoes.fillForm(
    "teste",
    "100",
    "2024-06-01",
    "Receita",
    "John Doe",
    "Salário",
  );
  await transacoes.getMessage();
  await transacoes.closeForm();

  await pessoas.visit();
  await pessoas.deletePerson("John Doe");
});
