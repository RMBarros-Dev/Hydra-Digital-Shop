# Política de Segurança do Hydra Digital Shop

O Hydra é um projeto de estudo. O checkout é uma simulação: não processa dinheiro, não se conecta a gateways de pagamento e não deve receber dados reais de pagamentos ou clientes. O ambiente local padrão com SQL Server LocalDB não constitui uma configuração de produção.

## Escopo e suporte

São relevantes problemas que afetem a API ASP.NET Core (incluindo catálogo e checkout), o frontend React, as dependências, a configuração de CORS, a persistência ou o manuseio de dados deste repositório. A análise e eventuais correções são priorizadas na branch `main`; não há promessa de suporte retroativo nem prazo fixo de resposta ou correção.

## Como relatar de forma privada

1. Na aba **Security** do repositório, use **Report a vulnerability** se a opção estiver disponível. Caso contrário, escreva em privado para [o contato do mantenedor](mailto:cienciadacomputacaorenan@gmail.com).
2. Informe o commit ou versão, a área afetada, o comportamento observado e o impacto conhecido. Inclua apenas evidências mínimas de um ambiente local autorizado com dados fictícios, ocultando credenciais, tokens e informações pessoais.
3. Não publique detalhes em Issues, PRs ou discussões públicas. Não teste sistemas de terceiros ou ambientes sem autorização. Combine a divulgação com o mantenedor antes de publicar detalhes.

Cada relato é avaliado conforme seu impacto e as informações disponíveis. Para bugs comuns e contribuições não sigilosas, veja o [guia de contribuição](CONTRIBUTING.md).
