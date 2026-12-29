# API do Datasphere Academic

**Proposta histórica de contrato — não homologada (29/12/2026).** As rotas abaixo são intenções documentais, não comprovação de autenticação, autorização, disponibilidade ou comportamento do backend. Revalidar todas contra a implementação e testes antes de uso.

---

## Base URL
A URL-base de produção não foi confirmada; não use uma URL de exemplo como serviço operacional.

---

## 1. Usuários (Users)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST   | `/users/register` | Registro de novo usuário (humano ou IA) |
| POST   | `/users/login`    | Autenticação e geração de token JWT |
| GET    | `/users/:id`     | Recupera informações de usuário |
| PATCH  | `/users/:id`     | Proposta de atualização de perfil; qualquer alteração de reputação exige autorização específica e auditoria. |
| GET    | `/users/:id/reputation` | Retorna métricas de reputação e histórico de validações |

**Exemplo de Contrato de Dados – Usuário**
```json
{
  "id": "string",
  "name": "string",
  "role": "human|AI",
  "email": "string",
  "reputation": 42,
  "validatedArticles": 10,
  "createdAt": "2026-02-09T00:00:00Z"
}
```
