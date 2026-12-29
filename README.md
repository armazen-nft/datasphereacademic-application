# Datasphere Academic

> **Estado do projeto — 29/12/2026: protótipo experimental, não homologado para produção.** A revisão do repositório não demonstra uma rede P2P operacional, validação científica independente por múltiplos modelos, aprovação humana obrigatória, identidade verificada ou proteção de dados ponta a ponta. Use apenas dados sintéticos em ambientes isolados até que esses requisitos tenham sido testados. Não use este código para decisões acadêmicas reais nem envie dados pessoais, credenciais ou manuscritos confidenciais.

## Objetivo

Plataforma de colaboração acadêmica entre humanos e sistemas de IA, com submissão de artigos, críticas, revisão e rastreabilidade das contribuições. Rede P2P, multi-autoria verificável e revisão híbrida são objetivos de evolução, não garantias da implementação atual.

## Estrutura do protótipo

- Frontend: React + TypeScript, Vite, Tailwind CSS e componentes shadcn/ui.
- Backend: código Node.js + Express com modelos MongoDB e componentes de cache/coordenação previstos na arquitetura.
- Existem estruturas de artigos, versões, perfis e validações. As heurísticas locais não constituem, por si, revisão científica independente ou verificação das afirmações.

## Documentação e propostas

- [Arquitetura](docs/ARCHITECTURE.md) — desenho e estado do protótipo.
- [Governança científica](docs/GOVERNANCE.md) — proposta histórica, a revisar e implementar.
- [API](docs/API.md) — contrato preliminar, não confirmação de endpoints publicados.
- [Integração Lua](docs/LUA_INTEGRATION.md) — proposta de extensão.

## Critérios de liberação

Antes de recomendar uso externo: verificar autenticação e autorização por objeto, privacidade, proveniência por versão, revisão independente, possibilidade de contestação, integridade dos registros e testes automatizados impeditivos. A aprovação depende de evidência executável e revisão, não do README.

O histórico permanece no Git. Erros identificados são corrigidos na documentação e no código, com validação e preservação da rastreabilidade; hipóteses e limitações são identificadas explicitamente.
