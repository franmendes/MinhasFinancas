import { expect } from "@playwright/test";
import { Page } from "@playwright/test";

export class PessoasPage {
  constructor(private page: Page) {}

  async visit() {
    await this.page.goto("http://localhost:5173/pessoas");
  }

  async hasTitle() {
    await expect(
      this.page.getByRole("heading", { name: "Pessoas" }),
    ).toBeVisible();
  }

  async openPersonModal() {
    await this.page.getByRole("button", { name: "Adicionar Pessoa" }).click();

    await expect(
      this.page.getByRole("heading", { name: "Adicionar Pessoa" }),
    ).toBeVisible();
  }

  async fillForm(name: string, birthDate: string) {
    await this.page.getByLabel("Nome").fill(name);
    await this.page.getByLabel("Data de Nascimento").fill(birthDate);
  }

  async submitForm() {
    await this.page.getByRole("button", { name: "Salvar" }).click();
  }

  async hasSuccessMessage() {
    await expect(
      this.page.getByText("Pessoa salva com sucesso!"),
    ).toBeVisible();
  }

  async hasValidationErrorMessage() {
    await expect(this.page.getByText("Nome é obrigatório")).toBeVisible();
  }

  async deletePerson(name: string) {
    await this.page
      .getByRole("row", { name: name })
      .getByRole("button", { name: "Deletar" })
      .click();

    await this.page.getByRole("button", { name: "Confirmar" }).click();
    await this.page.waitForTimeout(500);
    await expect(this.page.getByText(name)).not.toBeVisible();
  }

  async closeForm() {
    await this.page.getByRole("button", { name: "Cancelar" }).click();
    await expect(
      this.page.getByRole("heading", { name: "Pessoas" }),
    ).not.toBeVisible();
  }
}
