# Contribuindo com o Hydra Digital Shop

O Hydra é uma loja de jogos demonstrativa para estudo de ASP.NET Core, React/TypeScript, EF Core e .NET Aspire. Use os [READMEs em português](README.pt-BR.md) e [em inglês](README.md) para conhecer a arquitetura e as limitações. A participação segue o [Código de Conduta](CODE_OF_CONDUCT.md). Relate questões de segurança em privado, conforme a [Política de Segurança](SECURITY.md).

## Ambiente local

- SDK .NET 10, Node.js 22.12+ (CI usa Node.js 22) e npm.
- SQL Server LocalDB no Windows para a configuração padrão do servidor. Para usar outra instância de desenvolvimento do SQL Server, configure `ConnectionStrings__DefaultConnection` no ambiente local, sem versionar credenciais. O Aspire coordena os serviços; não substitui o banco.
- Use dados fictícios. O checkout é simulado, não integra provedores de pagamento e não deve receber dados reais de cartões, clientes ou transações.

Na raiz do repositório:

```bash
dotnet restore "Hydra Digital Shop.slnx"
dotnet run --project "Hydra Digital Shop.AppHost/Hydra Digital Shop.AppHost.csproj"
```

Consulte os endereços nos logs do AppHost. Para executar backend e frontend separadamente, siga o [guia do README](README.pt-BR.md#09--execução-do-backend) e configure `VITE_API_URL` para a URL local do servidor.

## Verificações antes do PR

Na raiz, rode as mesmas verificações principais da CI:

```bash
dotnet restore "Hydra Digital Shop.slnx"
dotnet build "Hydra Digital Shop.slnx" --configuration Release --no-restore
dotnet test "Hydra Digital Shop.slnx" --configuration Release --no-build
cd frontend
npm ci
npm run lint
npm run build
```

Para alterações em navegação, carrinho, biblioteca ou checkout, confira também o [teste de regressão em Chromium](.github/workflows/router-regression.yml), que usa a aplicação compilada e checkout simulado. Para alterações de dependências, confira o [workflow de auditoria npm/NuGet](.github/workflows/dependency-audit.yml). Cubra com testes os novos casos de cálculo, validação de entradas e compatibilidade de contratos HTTP, conforme a mudança.

## Issues e pull requests

- Para bugs comuns, abra uma issue com commit ou versão, ambiente, comportamento esperado e observado e passos para reproduzir com dados fictícios. Não publique credenciais, dados pessoais ou detalhes de vulnerabilidades.
- Envie mudanças pequenas e focadas para `main` por PR. Explique o motivo, as áreas afetadas, os testes que rodou e o que não conseguiu verificar. Inclua captura de tela com dados fictícios para mudanças visuais.
- Não edite manualmente conteúdo entre os marcadores de métricas dos READMEs. Prefira manter as versões de idioma coerentes quando atualizar informações compartilhadas.
- Consulte a [licença existente](LICENSE.txt).
