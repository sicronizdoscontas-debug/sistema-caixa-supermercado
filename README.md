# Sistema Caixa de Supermercado

Sistema avançado de caixa de supermercado para site/desktop, estilo painel de lotérica/supermercado grande.

## O que faz
- Login/cadastro da empresa
- Editar nome, informações, cidade, chave Pix e imagem/logo da empresa
- Sala de produtos salva e interligada: código de barras, nome, preço, estoque, categoria e imagem
- Sala principal do caixa: leitor de código em modo teclado ou digitar/buscar pelo nome
- Imagem e preço grande do produto, calculadora inteligente, desconto, troco
- Pagamento em dinheiro, maquininha/cartão e Pix com QR Code BR Code na tela
- Baixa automática de estoque e relatório de vendas salvas

## Limites honestos desta versão
- Dados salvos no navegador (localStorage). Para várias empresas de verdade: banco de dados online com login seguro e separação por empresa.
- QR Pix na tela não confirma pagamento sozinho; conferir no banco. Confirmação automática exige API de banco/PSP.
- Maquininha integrada e NFC-e são etapa separada com fornecedor/emissor credenciado.
