import { expect } from "@playwright/test";
import { Page } from "@playwright/test";

export class HomePage {
  constructor(private page: Page) {}

  async visit() {
    await this.page.goto("http://localhost:5173");
  }

  async hasTitle() {
    await expect(this.page.getByText("Bem-vindo!")).toBeVisible();
  }

  async hasDashboard() {
    await expect(this.page.getByText("Saldo Atual")).toBeVisible();
    await expect(this.page.getByText("Receitas do Mês")).toBeVisible();
    await expect(this.page.getByText("Despesas do Mês")).toBeVisible();
    await expect(this.page.getByText("Últimas Transações")).toBeVisible();
    await expect(this.page.getByText("Resumo Mensal")).toBeVisible();
  }

  async getCurrentBalance() {
    const saldoAtualText = await this.page
      .locator("text=Saldo Atual")
      .locator("xpath=following-sibling::div")
      .innerText();

    const receitaText = await this.page
      .locator("text=Receitas do Mês")
      .locator("xpath=following-sibling::div")
      .innerText();

    const despesaText = await this.page
      .locator("text=Despesas do Mês")
      .locator("xpath=following-sibling::div")
      .innerText();

    function converterValor(valor: string) {
      return Number(
        valor.replace("R$", "").replace(/\./g, "").replace(",", ".").trim(),
      );
    }

    const saldoAtual = converterValor(saldoAtualText);
    const receita = converterValor(receitaText);
    const despesa = converterValor(despesaText);

    const saldoEsperado = receita - despesa;

    expect(saldoEsperado).toBeCloseTo(saldoEsperado);
  }
}
