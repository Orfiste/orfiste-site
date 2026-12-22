window.ORFISTE_CASE_STUDIES = [
  {
    id: "01",
    en: {
      tag: "Case Study 01 · Backend & Cloud Ops",
      title: "Multi-Tenant B2B2C SaaS Architecture & Hardened Cloud Operations",
      stack: "Next.js (App Router), React, TypeScript (strict), Prisma ORM, PostgreSQL 16, Zod, Nginx, Cloudflare (Full strict), R2, Playwright",
      summary: "Designed and operated a lean multi-tenant SaaS platform built as a 13-module acyclic monolith, featuring ORM-enforced tenant isolation, microsecond SQL profiling, 148 automated tests, private R2 storage, verified DR restore, and DMARC p=reject email authentication.",
      metrics: ["13 DAG modules", "20/33 tenant-scoped models", "148/148 tests + E2E", "DR: 34 tables (~3.8 s)", "DMARC p=reject"],
      expandLabel: "Read full technical write-up",
      problem: "B2B2C platforms serving multiple organizations and end-clients face cross-tenant leak risks, tight coupling between UI and ORM queries, silent SQL/memory regressions on constrained hosts, and operational fragility from public buckets or untested backups.",
      architecture: "Domain-driven modular monolith in an acyclic dependency graph (DAG) enforced by 4 custom ESLint AST rules (ORM isolated to repository.ts, framework-agnostic services, barrel encapsulation, and no-server-in-client). Hosted behind Cloudflare Origin CA (Full strict) and Nginx default_server returning HTTP 444 on unmatched hosts, with private R2 buckets and AES-256-CBC/SHA-256 encrypted PostgreSQL backups.",
      diagramLabel: "Architecture diagram for multi-tenant SaaS platform",
      diagram:
`Client (Web/PWA) -> Cloudflare Proxy (Origin CA, Full strict)
                 -> Nginx Reverse Proxy (default_server -> HTTP 444)
                 -> Modular Monolith (13 DAG modules, 4 ESLint AST rules)
                    |-- service.ts   (pure, testable domain logic)
                    |-- repository.ts (sole ORM entry point)
                    +-- Prisma ext.  (20/33 models tenant-scoped, 5-role RBAC)
                 -> PostgreSQL 16 | Private R2 (zero egress) | Mail (SPF/DKIM/DMARC p=reject)`,
      tradeoffs: [
        "Modular monolith over microservices: zero internal network/transaction overhead while preserving clean extraction boundaries.",
        "ORM-extension multi-tenancy over DB-per-tenant: low VPS migration cost backed by automated regression assertions.",
        "Authenticated media proxy over public URLs: instant per-tenant revocation at the cost of a lightweight server check."
      ],
      evidence: [
        "Admin user directory: 18 -> 5 SQL (246,919 us p95); specialist workspace: 11 -> 5 SQL (235,139 us local p95); client summary: 24 -> 3 SQL (321,639 us p95); local PG ping: 318 us p50.",
        "Quality gates: TypeScript 0 errors, ESLint 0 errors, 148/148 unit/integration tests across 28 suites, Playwright E2E 21/21 full audit and 5/5 mobile 390x844 gate.",
        "Load test on 952 MiB isolated host caught a production pg.Pool singleton defect (17-20 conns) via swap circuit breaker before scaling.",
        "DR restore drill from R2: AES-256-CBC/PBKDF2 (600k iterations), SHA-256 check, 34 tables, 800 TOC entries, 99 indexes, 70 FKs in ~3.8 s with 9/9 negative guard tests and verified cleanup."
      ],
      lessons: "Constrained-host load testing exposes defects invisible in dev; automated AST rules stop architectural drift; untested backups are not backups."
    },
    pt: {
      tag: "Estudo de Caso 01 · Backend & Cloud Ops",
      title: "Arquitetura SaaS B2B2C Multi-Tenant e Operação Cloud Endurecida",
      stack: "Next.js (App Router), React, TypeScript (strict), Prisma ORM, PostgreSQL 16, Zod, Nginx, Cloudflare (Full strict), R2, Playwright",
      summary: "Plataforma SaaS multi-tenant enxuta em monólito modular com 13 módulos em grafo acíclico, isolamento lógico via extensão ORM, profiling SQL em microssegundos, 148 testes automatizados, storage privado R2, DR/restore real verificado e e-mail transacional com DMARC p=reject.",
      metrics: ["13 módulos DAG", "20/33 modelos tenantizados", "148/148 testes + E2E", "DR: 34 tabelas (~3,8 s)", "DMARC p=reject"],
      expandLabel: "Ler análise técnica completa",
      problem: "Plataformas B2B2C que atendem múltiplas organizações e clientes enfrentam risco de vazamento entre tenants, acoplamento entre UI e ORM, regressões silenciosas de SQL/RAM em hosts compactos e fragilidade operacional por buckets públicos ou backups sem teste de restauração.",
      architecture: "Monólito modular orientado a domínio em grafo acíclico (DAG) imposto por 4 regras ESLint AST (ORM restrito a repository.ts, serviços puros, encapsulamento via barrel e barreira no-server-in-client). Borda protegida por Cloudflare Origin CA (Full strict), Nginx default_server retornando HTTP 444, buckets R2 privados e backups PostgreSQL cifrados com AES-256-CBC/SHA-256.",
      diagramLabel: "Diagrama de arquitetura da plataforma SaaS multi-tenant",
      diagram:
`Cliente (Web/PWA) -> Cloudflare Proxy (Origin CA, Full strict)
                  -> Nginx Reverse Proxy (default_server -> HTTP 444)
                  -> Monólito Modular (13 módulos DAG, 4 regras ESLint AST)
                     |-- service.ts    (regras puras testáveis)
                     |-- repository.ts (único acesso ao ORM)
                     +-- Prisma ext.   (20/33 modelos com tenant, RBAC 5 papéis)
                  -> PostgreSQL 16 | R2 privado (egresso zero) | E-mail (SPF/DKIM/DMARC p=reject)`,
      tradeoffs: [
        "Monólito modular vs. microsserviços: elimina latência interna e transações distribuídas preservando fronteiras para extração futura.",
        "Isolamento via extensão ORM vs. banco por tenant: baixo custo operacional em VPS enxuta apoiado por testes automatizados.",
        "Proxy autenticado de mídia vs. URLs públicas: revogação imediata por organização ao custo de uma checagem leve no servidor."
      ],
      evidence: [
        "Listagem admin: 18 -> 5 SQL (246.919 us p95); workspace operacional: 11 -> 5 SQL (235.139 us p95 local); resumo do cliente: 24 -> 3 SQL (321.639 us p95); ping PG local: 318 us p50.",
        "Gates: TypeScript 0 erros, ESLint 0 erros, 148/148 testes unitários/integração em 28 suítes, Playwright E2E 21/21 auditoria geral e 5/5 gate mobile 390x844.",
        "Teste de estresse em host isolado de 952 MiB detectou bug de singleton no pg.Pool (17-20 conexões) via circuit breaker antes da escala.",
        "DR real via R2: AES-256-CBC/PBKDF2 (600k iterações), checksum SHA-256, 34 tabelas, 800 entradas TOC, 99 índices e 70 FKs em ~3,8 s com 9/9 testes negativos e limpeza verificada."
      ],
      lessons: "Testar carga em host restrito revela falhas invisíveis em dev; regras AST automáticas impedem erosão arquitetural; backup sem restore testado não é backup."
    }
  },
  {
    id: "02",
    en: {
      tag: "Case Study 02 · Python & Streaming",
      title: "Python Web Platform, HTTP 206 Streaming & Isolated Environments",
      stack: "Python 3, Flask 3.1, Waitress WSGI, SQLAlchemy, PostgreSQL 16, WebSockets (wss://), FFmpeg, PM2, Nginx, Cloudflare (Full strict)",
      summary: "Refactored a sluggish Node SPA into a modular Python/Flask platform delivering 12-28 ms responses, unbuffered RFC 7233 HTTP 206 seeking (<80 ms), authenticated wss:// WebSockets, batch ingestion pipelines, and isolated production/staging environments behind strict TLS.",
      metrics: ["12-28 ms avg latency", "<45 KB initial payload", "~85 MB server RAM", "<80 ms video seek", "53 audited routes"],
      expandLabel: "Read full technical write-up",
      problem: "Heavy Node.js SPAs on lean hosts shipped >3 MB initial payloads, consumed ~1.2 GB of RAM, stalled video seeking behind buffered proxies, and risked environment bleed when production and staging shared a server.",
      architecture: "Application-Factory Flask monolith with 10 Blueprints, 18 SQLAlchemy models on dedicated PostgreSQL 16, and Waitress WSGI tuned for long-lived media streams (48 threads, 500 connection limit, 300 s timeout). Nginx runs proxy_buffering off for HTTP 206 byte-ranges (accelerated by an L1 RAM / L2 disk cache) and Upgrade headers for wss:// WebSockets using 3-min signed tokens. Production and staging run as isolated PM2 processes, ports, .env files, and caches.",
      diagramLabel: "Architecture diagram for Python streaming platform",
      diagram:
`Browser -> Cloudflare Proxy (Origin CA, Full strict)
        -> Nginx Reverse Proxy (isolated dedicated subdomain)
           |-- /stream/* [proxy_buffering off, HTTP 206 + L1/L2 cache]
           |-- /ws/*     [Upgrade/Connection, wss:// 3-min signed token]
           +-- /*        [SSR HTML/CSS + REST APIs]
        -> Production PM2 (Waitress 48t/500c) | Staging PM2 (isolated .env/cache)
        -> PostgreSQL 16 (18 models) + Python batch ingestion & FFmpeg pipelines`,
      tradeoffs: [
        "SSR (Jinja2 + CSS tokens) over heavy SPA: cut initial payload ~98.6% and RAM ~92.9%, using focused Vanilla JS where needed.",
        "Tuned Waitress + direct HTTP 206 over HLS cluster: instant MP4 seek at low operational cost with explicit worker sizing.",
        "Co-hosted prod/staging via PM2/Nginx: budget-friendly isolation of process, port, env, and cache while sharing underlying hardware."
      ],
      evidence: [
        "Legacy Node SPA -> Refactored Python/Waitress: 1,800-3,400 ms -> 12-28 ms avg latency; ~3,300 KB -> <45 KB initial payload; ~1,200 MB -> ~85 MB server RAM.",
        "Video seek latency dropped from 4-8 s to <80 ms with hierarchical L1/L2 byte-range caching and dynamic user watermarking.",
        "10 decoupled Blueprints, 18 relational models, 53 automatically audited routes, and FFmpeg dual-pass mastering standardized at EBU R128 -15 LUFS."
      ],
      lessons: "Removing unnecessary client payloads beats micro-tuning; reverse proxy buffering defaults silently break streaming; clean staging isolation requires separate caches and envs, not only distinct ports."
    },
    pt: {
      tag: "Estudo de Caso 02 · Python & Streaming",
      title: "Plataforma Web em Python, Streaming HTTP 206 e Ambientes Isolados",
      stack: "Python 3, Flask 3.1, Waitress WSGI, SQLAlchemy, PostgreSQL 16, WebSockets (wss://), FFmpeg, PM2, Nginx, Cloudflare (Full strict)",
      summary: "Refatoração de uma SPA Node pesada em plataforma modular Python/Flask com resposta de 12-28 ms, seek HTTP 206 sem buffering (<80 ms), WebSockets wss:// autenticados, pipelines batch de ingestão e ambientes production/staging isolados sob TLS estrito.",
      metrics: ["12-28 ms resposta média", "<45 KB payload inicial", "~85 MB RAM servidor", "<80 ms seek vídeo", "53 rotas auditadas"],
      expandLabel: "Ler análise técnica completa",
      problem: "SPAs Node monolíticas em hosts enxutos geravam payloads acima de 3 MB, ~1,2 GB de RAM, travamentos no player de vídeo com proxies com buffering e risco de colisão entre produção e staging no mesmo servidor.",
      architecture: "Monólito Flask (Application Factory) com 10 Blueprints, 18 modelos SQLAlchemy em PostgreSQL 16 dedicado e Waitress dimensionado para mídia concorrente (48 threads, 500 conexões, timeout 300 s). Nginx opera com proxy_buffering off para HTTP 206 (cache L1 RAM / L2 disco) e headers Upgrade para wss:// com tokens de 3 min. Produção e staging isolados via processos PM2, portas, .env e caches separados.",
      diagramLabel: "Diagrama de arquitetura da plataforma Python de streaming",
      diagram:
`Navegador -> Cloudflare Proxy (Origin CA, Full strict)
          -> Nginx Reverse Proxy (subdomínio dedicado isolado)
             |-- /stream/* [proxy_buffering off, HTTP 206 + cache L1/L2]
             |-- /ws/*     [Upgrade/Connection, wss:// token curto 3 min]
             +-- /*        [SSR HTML/CSS + APIs REST]
          -> PM2 Production (Waitress 48t/500c) | PM2 Staging (.env/cache isolados)
          -> PostgreSQL 16 (18 modelos) + pipelines batch Python e FFmpeg`,
      tradeoffs: [
        "SSR (Jinja2 + tokens CSS) vs. SPA pesada: reduziu payload inicial em ~98,6% e RAM em ~92,9%, mantendo JS Vanilla pontual.",
        "Waitress dimensionado + HTTP 206 direto vs. cluster HLS: seek instantâneo sobre MP4 com baixo custo operacional.",
        "Prod e staging no mesmo host via PM2/Nginx: otimiza orçamento com isolamento lógico de processo, porta, env e cache."
      ],
      evidence: [
        "SPA Node legada -> Python/Waitress: 1.800-3.400 ms -> 12-28 ms de resposta média; ~3.300 KB -> <45 KB payload inicial; ~1.200 MB -> ~85 MB de RAM.",
        "Latência de seek caiu de 4-8 s para <80 ms com cache hierárquico L1/L2 e marca d'água dinâmica.",
        "10 Blueprints desacoplados, 18 modelos relacionais, 53 rotas auditadas automaticamente e áudio padronizado em EBU R128 -15 LUFS."
      ],
      lessons: "A otimização mais eficaz é deixar de enviar peso desnecessário; defaults de buffering no proxy quebram streaming silenciosamente; isolar staging exige separar cache e .env, não apenas a porta."
    }
  },
  {
    id: "03",
    en: {
      tag: "Case Study 03 · Linux & Security",
      title: "Hardened Linux Engineering Workstation & Isolated KVM/QEMU Lab",
      stack: "Arch Linux, Hyprland (Wayland), LUKS2, Btrfs, Snapper/grub-btrfs, ufw, KeePassXC, OpenSSH (Ed25519), Tailscale, KVM/QEMU (libvirt, edk2-ovmf)",
      summary: "Provisioned a defense-in-depth engineering workstation featuring full-disk LUKS2 encryption, bootable Btrfs/Snapper rollback, default-deny firewall, role-segregated Ed25519 SSH keys, private WireGuard mesh, and a hardware-accelerated KVM lab for disposable security VMs.",
      metrics: ["0 public inbound ports", "7/7 SHA-256 verified", "0 Hyprland errors", "LUKS2 + boot rollback", "KVM/UEFI validated"],
      expandLabel: "Read full technical write-up",
      problem: "Developer workstations concentrate production SSH keys, repositories, and cloud secrets — risking physical exposure, rolling-release upgrade breakage, privilege sprawl, and host contamination when running security testing tools.",
      architecture: "Layered workstation built on full-disk LUKS2 and segregated Btrfs subvolumes wired into Snapper, snap-pac, and grub-btrfs for bootable pre/post rollback. Runs daily under a non-root wheel account behind default-deny ufw (exceptions scoped strictly to tailscale0 and local virbr0), KeePassXC KDBX 4.0 vault (0600), passphrase-protected role-split Ed25519 SSH keys, and an isolated KVM/QEMU + libvirt + edk2-ovmf lab hosting disposable security/systems VMs.",
      diagramLabel: "Defense-in-depth diagram for hardened Linux workstation",
      diagram:
`Hardware (Linux Laptop)
  +-- LUKS2 Full-Disk Encryption
       +-- Btrfs Subvolumes + Snapper / snap-pac / grub-btrfs (boot rollback)
            +-- Arch Linux + Hyprland (non-root wheel, audited sudo)
                 |-- ufw: deny incoming (only tailscale0 & virbr0 allowed)
                 |-- KeePassXC (KDBX 4.0, 0600) + role-split Ed25519 SSH
                 |-- Tailscale private WireGuard mesh -> remote VPS admin
                 +-- KVM/QEMU + libvirt + edk2-ovmf -> disposable Kali/Gentoo VMs`,
      tradeoffs: [
        "Arch + Hyprland + Snapper/GRUB over static distro: tight minimal control balanced by instant bootable Btrfs rollback.",
        "Role-split Ed25519 keys with passphrases over shared key: limits blast radius and enables surgical revocation.",
        "Native KVM/QEMU + libvirt over host-installed tools: strong hardware isolation for risky labs at the cost of NAT/ufw setup."
      ],
      evidence: [
        "7/7 SHA-256 checksums verified across encrypted migration restores with full staging cleanup; .stignore blocks .git/ from P2P sync.",
        "virt-host-validate qemu passing KVM requirements, autostart virbr0 NAT bridge, and baseline Snapper snapshot indexed in GRUB.",
        "Verified permissions: ~/.ssh (700), private keys/config and KDBX 4.0 vault (600), custom systemd units (644 root:root), 0 Hyprland config errors."
      ],
      lessons: "Tested boot rollback turns rolling updates into routine maintenance; role-split SSH keys make revocation painless; keep daily-driver hosts isolated from security lab tooling."
    },
    pt: {
      tag: "Estudo de Caso 03 · Linux & Segurança",
      title: "Estação de Trabalho Linux Endurecida e Laboratório KVM/QEMU Isolado",
      stack: "Arch Linux, Hyprland (Wayland), LUKS2, Btrfs, Snapper/grub-btrfs, ufw, KeePassXC, OpenSSH (Ed25519), Tailscale, KVM/QEMU (libvirt, edk2-ovmf)",
      summary: "Estação de engenharia construída com defesa em profundidade: criptografia integral LUKS2, rollback de boot via Btrfs/Snapper, firewall restritivo, chaves SSH Ed25519 segregadas por função, malha privada WireGuard e laboratório KVM para VMs descartáveis.",
      metrics: ["0 portas públicas abertas", "7/7 SHA-256 validados", "0 erros Hyprland", "LUKS2 + rollback boot", "KVM/UEFI validado"],
      expandLabel: "Ler análise técnica completa",
      problem: "A estação de engenharia concentra chaves de produção, repositórios e credenciais cloud — ficando exposta a perda física, regressões em atualizações rolling-release, acúmulo de privilégios e contaminação por ferramentas de segurança.",
      architecture: "Volume integral LUKS2 com subvolumes Btrfs integrados a Snapper, snap-pac e grub-btrfs para rollback selecionável no GRUB. Operação cotidiana via conta wheel sem root direto, ufw padrão deny incoming (exceções restritas a tailscale0 e virbr0), cofre KeePassXC KDBX 4.0 (0600), chaves Ed25519 por função com passphrase e lab KVM/QEMU + libvirt + edk2-ovmf para VMs descartáveis.",
      diagramLabel: "Diagrama em camadas da estação Linux endurecida",
      diagram:
`Hardware (Notebook Linux)
  +-- Criptografia Integral de Disco (LUKS2)
       +-- Btrfs + Snapper / snap-pac / grub-btrfs (rollback no GRUB)
            +-- Arch Linux + Hyprland (conta wheel, sudo auditado)
                 |-- ufw: deny incoming (apenas tailscale0 e virbr0)
                 |-- KeePassXC (KDBX 4.0, 0600) + SSH Ed25519 por função
                 |-- Malha privada Tailscale -> administração remota VPS
                 +-- KVM/QEMU + libvirt + edk2-ovmf -> VMs descartáveis (Kali/Gentoo)`,
      tradeoffs: [
        "Arch + Hyprland + Snapper/GRUB vs. distro fixa: controle enxuto compensado por rollback automático de boot em Btrfs.",
        "Chaves Ed25519 por função vs. chave única: reduz raio de impacto e simplifica revogação granular.",
        "KVM/QEMU nativo vs. ferramentas no host: isolamento por hardware para labs descartáveis exigindo configuração inicial de ponte NAT/ufw."
      ],
      evidence: [
        "7/7 checksums SHA-256 validados na migração criptografada com limpeza de staging; .stignore bloqueia .git/ em sincronização P2P.",
        "virt-host-validate qemu aprovado, ponte NAT virbr0 em autostart e snapshot de referência indexado em /boot/grub/grub.cfg.",
        "Permissões conferidas: ~/.ssh (700), chaves/config e cofre KDBX 4.0 (600), units systemd (644 root:root), 0 erros no Hyprland."
      ],
      lessons: "Rollback real transforma upgrades frequentes em rotina segura; separar identidades SSH facilita revogação; a estação principal nunca deve virar bancada de testes inseguros."
    }
  },
  {
    id: "04",
    en: {
      tag: "Case Study 04 · Engineering Governance",
      title: "Multi-Project Engineering Governance & Decoupled Living Memory",
      stack: "Git (.git/info/exclude), POSIX Symlinks, Declarative JSON Manifests, Conventional Commits, OAuth2 Cloud Bridge, Markdown",
      summary: "Designed a lightweight governance architecture physically separating product code from private engineering rules via invisible symlinks, agent-portable instruction contracts, deterministic post-edit quality gates, and a 4-layer Git-First cloud living-memory layer.",
      metrics: ["0 leaked symlinks", "4 structural repos", "2+ agent runtimes", "4-layer taxonomy", "Immutable FILE_IDs"],
      expandLabel: "Read full technical write-up",
      problem: "Operating multiple projects — including shared repos and AI coding agents — routinely causes governance files to pollute .gitignore/PRs, context amnesia across sessions, and skipped quality checks.",
      architecture: "Model 2 separates product repos from a private governance repository. A linking script injects AGENTS.md and docs-gov/ symlinks registered exclusively in .git/info/exclude. Global rules are symlinked into multiple agent runtimes with per-project local overrides. Git stays the source of truth; declarative sync.json manifests mirror only sanitized Markdown into a 4-layer OAuth2 cloud layer ([C1] rules/arch, [C2] state/tasks, [C3] active phase reports, [C4] review buffers) preserving immutable file IDs.",
      diagramLabel: "Architecture diagram for Model 2 engineering governance",
      diagram:
`Private Governance Repo (Git)
  |-- AGENTS.global.md + projects/<slug>/{AGENTS.md, sync.json, docs/}
  |
  +--> Local POSIX symlinks (.git/info/exclude) --> Product Repos (0 footprint)
  |
  +--> Declarative OAuth2 sync (zero code/secrets) --> 4-Layer Cloud Layer
                                                        [C1] Rules & Arch
                                                        [C2] Live State & Tasks
                                                        [C3] Active Phase Reports
                                                        [C4] Review Buffers
                                                        --> Pointer Notebooks (1 BOOT-*.md)`,
      tradeoffs: [
        "Symlinks + .git/info/exclude over committed internal docs: zero shared-repo footprint at the cost of running one link script per fresh clone.",
        "Two-repo closing commits over single monorepo: keeps private runbooks out of product history with two atomic commits per task.",
        "Fixed FILE_ID updates over manual uploads: prevents stale duplicate context during architecture and code reviews."
      ],
      evidence: [
        "4 structural repositories and active product repos governed under one consistent rule hierarchy and directory taxonomy.",
        "0 governance symlinks or metadata entries leaked into product .gitignore files, commit logs, or pull requests.",
        "2+ independent coding-agent runtimes operating from the exact same rule contract; 0 raw source code, .env, or credentials in the cloud layer."
      ],
      lessons: "Physical separation removes friction in mixed teams; versioned rules beat ad-hoc prompts; archiving completed phase reports preserves context precision over time."
    },
    pt: {
      tag: "Estudo de Caso 04 · Governança",
      title: "Governança de Engenharia Multi-Projeto e Memória Viva Desacoplada",
      stack: "Git (.git/info/exclude), Symlinks POSIX, Manifestos JSON Declarativos, Conventional Commits, Ponte Cloud OAuth2, Markdown",
      summary: "Arquitetura leve de governança que separa fisicamente código de produto e regras privadas via symlinks invisíveis, contratos portáveis entre agentes, gates determinísticos pós-edição e camada viva em nuvem (Git-First) em 4 camadas.",
      metrics: ["0 symlinks vazados", "4 repos estruturais", "2+ runtimes de agente", "Taxonomia 4 camadas", "FILE_IDs imutáveis"],
      expandLabel: "Ler análise técnica completa",
      problem: "Operar vários projetos simultaneamente — combinando repositórios compartilhados e agentes de IA — costuma poluir .gitignore/PRs, gerar perda de contexto entre sessões e incentivar pulo de validações.",
      architecture: "O Modelo 2 separa repositórios de produto de um repositório privado de governança. Um script vincula AGENTS.md e docs-gov/ registrando-os apenas em .git/info/exclude. As regras globais são compartilhadas por symlink entre múltiplos agentes com precedência local por projeto. Git permanece fonte única de verdade; manifestos sync.json espelham apenas Markdown sanitizado em 4 camadas ([C1] regras/arq, [C2] estado/tasks, [C3] fase ativa, [C4] revisão) preservando FILE_IDs imutáveis.",
      diagramLabel: "Diagrama de arquitetura da governança Modelo 2",
      diagram:
`Repositório Privado de Governança (Git)
  |-- AGENTS.global.md + projects/<slug>/{AGENTS.md, sync.json, docs/}
  |
  +--> Symlinks POSIX locais (.git/info/exclude) --> Repos de Produto (0 rastro)
  |
  +--> Sync declarativo OAuth2 (zero código/segredos) --> Camada Viva 4 Camadas
                                                          [C1] Regras & Arq
                                                          [C2] Estado & Tasks
                                                          [C3] Fase Ativa
                                                          [C4] Buffers Revisão
                                                          --> Cadernos-Ponteiro (1 BOOT-*.md)`,
      tradeoffs: [
        "Symlinks + .git/info/exclude vs. docs internas no produto: invisibilidade total exigindo rodar o script uma vez por clone.",
        "Commits em dois repositórios vs. monorepo único: evita vazamento de runbooks privados ao custo de dois commits atômicos.",
        "Updates com FILE_ID fixo vs. reupload manual: elimina duplicatas obsoletas e contexto poluído em revisões."
      ],
      evidence: [
        "4 repositórios estruturais e produtos ativos governados sob a mesma hierarquia de regras e taxonomia documental.",
        "0 symlinks ou metadados de governança vazados para .gitignore compartilhado, histórico ou pull requests de produto.",
        "2+ runtimes independentes de agentes compartilhando o mesmo contrato; 0 arquivos de código, .env ou credenciais na nuvem."
      ],
      lessons: "Separação física elimina atrito em times mistos; regras versionadas superam prompts longos; arquivar relatórios de fases concluídas mantém precisão nas decisões."
    }
  }
];
