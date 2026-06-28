# Brutus Burger 🍔

Protótipo funcional de app de delivery mobile-first, desenvolvido para avaliação de usabilidade
na disciplina de Interação Humano-Computador (IHC).

---

## Como rodar localmente

Não é necessário instalar nada. Basta abrir o arquivo `index.html` no navegador:

- **Windows:** clique duas vezes em `index.html`
- **Mac / Linux:** `open index.html` no terminal
- **VS Code:** clique com botão direito → *Open with Live Server* (extensão recomendada)

Para simular o celular: abra o DevTools (F12) e ative o modo responsivo (ícone de celular),
ajustando para ~390 px de largura.

---

## Como publicar no GitHub Pages

```bash
# 1. Inicializar o repositório (se ainda não fez)
git init
git add .
git commit -m "primeiro commit"

# 2. Criar repositório público no GitHub (ex.: brutus-burger) e adicionar o remote
git remote add origin https://github.com/SEU_USUARIO/brutus-burger.git
git branch -M main
git push -u origin main
```

3. No GitHub, acesse **Settings → Pages**.
4. Em **Source**, selecione a branch `main` e a pasta `/ (root)`. Clique em **Save**.
5. Aguarde ~1 minuto. A URL ficará disponível em:

```
https://SEU_USUARIO.github.io/brutus-burger/
```

---

## Como gerar o QR Code

Com a URL do GitHub Pages em mãos, use qualquer um desses métodos:

| Opção | Como |
|---|---|
| Online | [qrcode-monkey.com](https://www.qrcode-monkey.com/) |
| Online | [qr-code-generator.com](https://www.qr-code-generator.com/) |
| CLI (Linux/Mac) | `qrencode -o qr.png "https://SEU_USUARIO.github.io/brutus-burger/"` |
| CLI (Windows) | `choco install qrencode` depois o comando acima |

Projete o QR Code na tela do PC para os participantes apontarem o celular.

---

## Tarefa testada (deve funcionar 100%)

> "Você está com fome. Peça um X-Tudo, troque a bebida para suco de laranja
> e finalize o pedido para entrega no seu endereço."

**Fluxo passo a passo:**

1. App abre no cardápio, categoria **Lanches**
2. Toque em **X-Tudo** → abre detalhe → toque em **Incluir**
3. Toque na categoria **Bebidas**
4. Toque em **Suco de Laranja** → abre detalhe → toque em **Incluir**
5. Toque no botão 🛒 no canto superior direito → tela do carrinho
6. Toque em **Ir para o checkout**
7. Preencha: nome, endereço, CEP, telefone → escolha **Entrega**
8. Toque em **Finalizar pedido** → aguarde ~2 s → tela de confirmação ✅

---

## Atritos de usabilidade (intencionais — NÃO corrigir)

| # | Heurística | Atrito implementado |
|---|---|---|
| 1 | Visibilidade do estado | Badge do carrinho só atualiza ao entrar na tela do carrinho; "Finalizar pedido" sem feedback por ~2 s |
| 2 | Controle e liberdade | Checkout sem botão "Voltar"; usar o botão do browser esvazia o carrinho |
| 3 | Reconhecer/diagnosticar erros | Erro de campos vazios exibe apenas "Erro ao processar", sem indicar qual campo |
| 4 | Prevenção de erro | CEP sem validação; pode finalizar sem escolher pagamento; "Limpar carrinho" sem confirmação |
| 5 | Reconhecimento vs. memorização | Checkout não exibe resumo do pedido |
| 6 | Flexibilidade e eficiência | Sem campo de busca; sem atalho "repetir último pedido" |

## Itens corrigidos (boa UX)

- Mensagem de erro usa linguagem clara (sem jargão técnico)
- Rótulo "Adicionar" e cor laranja padronizados em todas as telas
- Banner piscante removido do checkout; campos opcionais marcados com "(opcional)"
- Breakdown de valores visível no checkout (subtotal + taxa de entrega + total)
- Confirmação exibe número do pedido, resumo dos itens e previsão de entrega

---

*Projeto acadêmico — IHC / Avaliação Heurística*
