# Jogos Vorazes — V0.2.0

Fangame não oficial, sem monetização. Protótipo estático de registro de personagens e navegação.

## Executar
Abra index.html em um navegador ou publique todos os nove arquivos desta pasta na raiz de um repositório. No Render, utilize Static Site com diretório de publicação `.`. Não há dependências de build, banco de dados ou servidor de aplicação.

## Novidades
- Criador de seis etapas: distrito, identidade e aparência, personalidade, família, companheiro, revisão.
- 12 distritos e catálogo resumido de 120 personagens adultos (10 por distrito).
- Companheiro escolhido, sorteado ou criado pelo jogador; vínculo inicial e preferência narrativa afetiva opcional, sem conteúdo romântico interativo nesta versão.
- Retratos vetoriais configuráveis para personagens personalizados; iniciais para o catálogo.
- Atributos narrativos abstratos sem efeitos competitivos nesta versão.
- Seis slots, edição de fichas e salvamento automático local.
- Backup JSON schema 2, importação de backups schema 1 da V0.1.0; chave local mantida `panem.v010` para compatibilidade. Antes de atualizar, exporte um backup. O armazenamento é específico do navegador e do endereço do site.
- Enciclopédia com filtro por distrito e busca por nome. Sete conquistas iniciais.

## Limites
As sete modalidades são registros de configuração, não modos jogáveis completos. Os perfis do catálogo são resumidos; seus retratos definitivos e histórias extensas permanecem pendentes. Não há simulação de arena nem narrativa de Colheita nesta versão. A próxima atualização V0.3.0 será dedicada ao cotidiano nos distritos e à Colheita em formato narrativo não gráfico.

## Testes
JavaScript verificado com Node; fluxo de criação, seleção, sorteio, personalização, filtros, backup e reabertura verificados em Chromium com armazenamento simulado, em largura de 390 px. Persistência em um domínio real e funcionamento no Safari/iOS ainda requerem teste após publicação.
