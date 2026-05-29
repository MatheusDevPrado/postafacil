# Publicar o PostaFacil

## Git

```bash
git init
git add .
git commit -m "Primeira versao do PostaFacil"
git branch -M main
git remote add origin URL_DO_REPOSITORIO
git push -u origin main
```

## Hospedagem

Este projeto e estatico. Pode publicar em:

- Vercel
- Netlify
- GitHub Pages

Na Vercel, importe o repositorio e clique em `Deploy`.

## Pagamento

MVP:

- Crie links de pagamento no Mercado Pago ou Stripe
- Coloque cada link nos botoes dos planos
- Libere acesso manualmente para os primeiros clientes

Versao SaaS:

- Supabase para login e banco
- Stripe ou Mercado Pago para assinatura recorrente
- Controle automatico de plano ativo
