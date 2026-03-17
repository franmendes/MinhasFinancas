# Relatório de Defeitos do Sistema

**Responsável:** Francielle França Mendes Stachelski

---

# 1. Problema de Responsividade

O sistema apresenta problemas de **responsividade em diferentes
resoluções de tela**, ocasionando:

- Quebra de layout
- Sobreposição de elementos
- Conteúdos ilegíveis

**Impacto:** Experiência do usuário prejudicada e dificuldade de
utilização em diferentes dispositivos.

![alt text](Image/image-2.png)

![alt text](Image/image-3.png)

---

# 2. Problemas no Gráfico de Categorias

![alt text](Image/image.png)

## 2.1 Sobreposição de textos

Os textos das categorias estão sendo renderizados **sobre o gráfico**,
invadindo o espaço interno do doughnut chart.

Problemas identificados:

- Labels sobrepostos
- Falta de espaçamento
- Dificuldade de leitura

---

## 2.2 Legendas duplicadas ou de teste

Foram identificadas categorias aparentando ser de teste:

- 123
- ad13213
- tststs

Problemas:

- Poluição visual
- Layout quebrado
- Legendas sem correspondência clara com o gráfico

---

## 2.3 Valores deslocados

Valores como:

**Salário: R\$ 3.000,00**

aparecem posicionados incorretamente, podendo ficar sobrepostos ou
cortados.

---

# 3. Problemas na Página de Transações

![alt text](Image/image-1.png)

## 3.1 Botão "Adicionar Transação"

Problemas:

- Baixo contraste
- Aparência de botão desabilitado
- Difícil visualização

Impacto: Usuário pode não perceber que o botão está disponível.

---

## 3.2 Paginação

Problemas identificados:

- Contraste inconsistente
- Elementos com aparência de desabilitados

Impacto: Usuário pode não perceber que o botão está disponível.

---

## 3.3 Ambiguidade de interação

O número da página não aparenta ser um botão clicável, gerando dúvida
para o usuário.

## 3.4 Problemas no Breadcrumb

O breadcrumb **Home / Transações** apresenta:

- Alinhamento inconsistente com o restante da interface
- Posicionamento no canto extremo direito
- Excesso de espaçamento
- Baixo contraste

Impacto: quebra da hierarquia visual da página.

---

# 4. Problemas no Modal "Adicionar Transação"

![alt text](Image/image-4.png)

## 4.1 Botão de fechar

- Baixa visibilidade
- Aparência de botão desabilitado

## 4.2 Ícone de data

- Ícone quase invisível no tema dark

## 4.3 Campo "Tipo"

- Borda quase imperceptível
- Falta de contraste

## 4.4 Botões "Abrir"

- Aparência inconsistente
- Parecem desabilitados

## 4.5 Botões "Cancelar" e "Salvar"

- Baixo contraste
- Botão principal não se destaca

---

# 5. Problemas de Validação de Formulário

![alt text](Image/image-5.png)

Mensagens exibidas:

- "Invalid input: expected number, received NaN"
- "Invalid input: expected string, received undefined"

Problemas:

- Mensagens técnicas expostas ao usuário
- Falta de tratamento amigável de erros

---

# 6. Problemas no Modal "Adicionar Pessoa"

![alt text](Image/image-6.png)

- Botão de fechar com baixo contraste
- Ícone de calendário quase invisível
- Botões com aparência de desabilitados

---

# 7. Ausência de atributos data-testid

O sistema **não possui atributos `data-testid` nos elementos da
interface**.

---

# 8. Elemento visual com aparência de botão sem ação (Logo do sistema)

![alt text](Image/image-7.png)

No canto superior esquerdo da aplicação, o elemento que contém o ícone do sistema, ele possui estilo visual e comportamento de clique, sugerindo que é um botão ou link navegável.
Ao clicar no elemento, ocorre feedback visual de clique, porém nenhuma ação é executada.

## Impacto nos testes automatizados

Isso dificulta significativamente a criação de testes automatizados. Sem `data-testid`, os testes precisam utilizar:

- seletores por texto
- seletores CSS complexos
- XPath

Essas abordagens são **mais frágeis**, pois quebram facilmente quando há
alterações visuais na interface.

---

# 9. Fundo branco visível no layout (quebra do tema dark)

![alt text](Image/image-8.png)

Foi identificado um fundo branco visível na parte inferior esquerda da tela, atrás do menu lateral.
Esse fundo quebra o padrão visual do tema escuro da aplicação.

---

# Conclusão

O sistema apresenta problemas relevantes de:

- Interface e UX
- Contraste no tema dark
- Responsividade
- Mensagens de validação
- Testabilidade para automação

Recomenda-se priorizar:

1.  Ajustes de UI/UX
2.  Padronização de componentes
3.  Tratamento de mensagens de erro
4.  Inclusão de `data-testid` para suportar testes automatizados
