import { expect } from "@playwright/test";
import { Page } from "@playwright/test";

export class CategoriasPage {
  constructor(private page: Page) {}

  async visit() {
    await this.page.goto("http://localhost:5173/categorias");
  }

  async hasTitle() {
    await expect(
      this.page.getByRole("heading", { name: "Categorias" }),
    ).toBeVisible();
  }

  async openCategoryModal() {
    await this.page
      .getByRole("button", { name: "Adicionar Categoria" })
      .click();

    await expect(
      this.page.getByRole("heading", { name: "Adicionar Categoria" }),
    ).toBeVisible();
  }

  async fillForm(descricao: string, option: string) {
    await this.page.getByLabel("Descrição").fill(descricao);

    await this.page.getByLabel("Finalidade").click();
    await this.page.selectOption("#finalidade", option);
  }

  async submitForm() {
    await this.page.getByRole("button", { name: "Salvar" }).click();
  }

  async hasSuccessMessage() {
    await expect(
      this.page.getByText("Categoria salva com sucesso!"),
    ).toBeVisible();
  }
}
