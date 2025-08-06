# Convenções de Commit

Este projeto segue as [Conventional Commits](https://www.conventionalcommits.org/) para manter um histórico claro e organizado.

## Formato

```
<tipo>[escopo opcional]: <descrição>

[corpo opcional]

[rodapé opcional]
```

## Tipos

- **feat**: Nova funcionalidade
- **fix**: Correção de bug
- **docs**: Mudanças na documentação
- **style**: Formatação, ponto e vírgula, etc (sem mudança de código)
- **refactor**: Refatoração de código
- **perf**: Melhoria de performance
- **test**: Adição ou correção de testes
- **chore**: Tarefas de manutenção, configuração, etc
- **ci**: Mudanças de CI/CD
- **build**: Mudanças no sistema de build

## Exemplos

```bash
feat: adiciona página de contato
fix: corrige erro de validação no formulário
docs: atualiza README com instruções de instalação
style: aplica formatação prettier
refactor: reorganiza estrutura de componentes
perf: otimiza carregamento de imagens
test: adiciona testes para componente Header
chore: atualiza dependências do projeto
```

## Comandos Git Úteis

```bash
# Status do repositório
git status

# Adicionar arquivos
git add .

# Commit com mensagem
git commit -m "tipo: descrição"

# Ver histórico
git log --oneline

# Ver diferenças
git diff

# Push para remote
git push origin main
```
