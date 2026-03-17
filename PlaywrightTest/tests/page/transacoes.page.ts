import { expect } from "@playwright/test";
import { Page } from "@playwright/test";

export class TransacoesPage {
  constructor(private page: Page) {}

  async visit() {
    await this.page.goto("http://localhost:5173/transacoes");
  }

  async hasTitle() {
    await expect(
      this.page.getByRole("heading", { name: "Transações" }),
    ).toBeVisible();
  }

  async openTransactionModal() {
    await this.page
      .getByRole("button", { name: "Adicionar Transação" })
      .click();

    await expect(
      this.page.getByRole("heading", { name: "Adicionar Transação" }),
    ).toBeVisible();
  }

  async fillForm(
    description: string,
    value: string,
    date: string,
    option: string,
    optionp: string,
    optionc: string,
  ) {
    await this.page.getByPlaceholder("Digite a descrição").fill(description);
    await this.page.getByLabel("Valor").fill(value);
    await this.page.getByLabel("Data").fill(date);

    await this.page.locator('[name="tipo"]').click();
    await this.page.selectOption("#tipo", option);

    await this.page.locator('[id="pessoa-select"]').click();
    await this.page.getByRole("option", { name: optionp }).click();

    await this.page.locator('[id="categoria-select"]').click();
    await this.page.getByRole("option", { name: optionc }).click();
  }

  async submitForm() {
    await this.page.getByRole("button", { name: "Salvar" }).click();
  }

  async hasSuccessMessage() {
    await expect(
      this.page.getByText("Transação salva com sucesso!"),
    ).toBeVisible();
  }

  async hasErrorMessage() {
    await expect(
      this.page.getByText("Erro ao salvar transação. Tente novamente."),
    ).toBeVisible();
  }

  async hasValidationErrorMessage() {
    await expect(this.page.getByText("Descrição é obrigatória")).toBeVisible();
  }

  async getMessage() {
    await expect(
      this.page.getByText("Menores só podem registrar despesas."),
    ).toBeVisible();
  }

  async closeForm() {
    await this.page.getByRole("button", { name: "Cancelar" }).click();
  }
}
