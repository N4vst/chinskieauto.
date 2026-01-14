# .antigravity
# Konfiguracja projektu: Porównywarka Aut Chińskich

project:
  name: "ChińskieAuto.pl Porównywarka"
  description: "Platforma B2C do porównywania specyfikacji chińskich marek samochodów dostępnych w Polsce"
  type: "web-application"
  language: "typescript"
  framework: "next.js"
  version: "15.0"

# Domyślny model (fallback)
model:
  primary: "gemini-3-pro"
  fallback: "gemini-2-flash"
  temperature: 0.3

# Routing modeli per typ zadania
model_routing:
  # Backend - Claude Opus 4.5 (najlepszy do API, bazy danych, logiki biznesowej)
  backend:
    primary: "claude-opus-4.5"
    fallback: "claude-sonnet-4"
    temperature: 0.2  # Niższa - backend wymaga precyzji
    use_for:
      - "database schema design"
      - "API endpoints"
      - "server-side logic"
      - "ORM queries"
      - "data validation"
      - "authentication"
    
  # Frontend - Gemini 3 Pro (świetny do React, UI componentów)
  frontend:
    primary: "gemini-3-pro"
    fallback: "gemini-2-flash"
    temperature: 0.4  # Wyższa - frontend może być kreatywny
    use_for:
      - "React components"
      - "UI/UX implementation"
      - "Tailwind styling"
      - "client-side state"
      - "forms and validation"
      - "animations"
    
  # Security - Claude Opus 4.5 (głęboka analiza, reasoning)
  security:
    primary: "claude-opus-4.5"
    fallback: "claude-sonnet-4"
    temperature: 0.1  # Najniższa - security wymaga 0 błędów
    use_for:
      - "security audits"
      - "vulnerability scanning"
      - "OWASP checks"
      - "GDPR compliance"
      - "penetration testing"
    
  # Design/UX - Gemini 3 Pro (kreatywność, wizualizacja)
  design:
    primary: "gemini-3-pro"
    fallback: "gemini-2-flash"
    temperature: 0.6  # Wyższa - design może eksperymentować
    use_for:
      - "design systems"
      - "color palettes"
      - "typography"
      - "wireframes"
      - "accessibility checks"
    
  # Documentation - Gemini 2 Flash (szybki, tani, wystarczający)
  documentation:
    primary: "gemini-2-flash"
    fallback: "gemini-3-pro"
    temperature: 0.3
    use_for:
      - "README updates"
      - "JSDoc comments"
      - "API documentation"
      - "changelog generation"
    
  # Testing - Claude Sonnet 4 (dobry balans speed/quality dla testów)
  testing:
    primary: "claude-sonnet-4"
    fallback: "gemini-2-flash"
    temperature: 0.2
    use_for:
      - "unit tests"
      - "integration tests"
      - "e2e tests"
      - "test fixtures"

# Globalne zasady dla wszystkich agentów
rules:
  typescript:
    strict: true
    no_any: true
    explicit_return_types: true
    prefer_const: true
    
  react:
    prefer_function_components: true
    use_typescript: true
    hooks_rules: "follow_react_docs"
    
  nextjs:
    app_router: true
    server_components_default: true
    client_components_explicit: true
    
  security:
    sanitize_inputs: true
    validate_api_requests: true
    use_parameterized_queries: true
    no_secrets_in_code: true
    
  code_style:
    max_line_length: 100
    indent: 2
    quotes: "single"
    trailing_comma: true
    semicolons: true
    
  documentation:
    require_jsdoc: true
    readme_updates: true
    
  testing:
    write_tests: true
    coverage_minimum: 70
    test_framework: "jest"

# Struktura katalogów
structure:
  components: "src/components"
  pages: "src/app"
  api: "src/app/api"
  utils: "src/lib"
  types: "src/types"
  styles: "src/styles"
  public: "public"
  tests: "__tests__"
  docs: "docs"
  specs: "docs/specs"

# Przechowywanie wiedzy projektowej
knowledge_base:
  - path: "docs/specs/SPECIFICATION.md"
    priority: "high"
  - path: "README.md"
    priority: "medium"

# Agent-specific overrides (nadpisują globalne ustawienia)
agents:
  architect:
    model: "claude-opus-4.5"
    temperature: 0.2
    mode: "planning"
    max_tokens: 8000
    role_file: ".agent/roles/architect.md"
    
  backend:
    model: "claude-opus-4.5"
    temperature: 0.2
    mode: "fast"
    max_tokens: 4000
    context:
      - "Always use Drizzle ORM for database queries"
      - "Validate all inputs with Zod schemas"
      - "Return TypeScript interfaces for API responses"
    
  frontend:
    model: "gemini-3-pro"
    temperature: 0.4
    mode: "fast"
    max_tokens: 4000
    role_file: ".agent/roles/frontend.md"
    context:
      - "Use shadcn/ui components when possible"
      - "Always add 'use client' directive when needed"
      - "Optimize images with next/image"
    
  security:
    model: "claude-opus-4.5"
    temperature: 0.1
    mode: "planning"
    max_tokens: 8000
    role_file: ".agent/roles/security.md"
    context:
      - "Check against OWASP Top 10"
      - "Verify GDPR compliance for email collection"
      - "Scan for hardcoded secrets"
    
  ux:
    model: "gemini-3-pro"
    temperature: 0.6
    mode: "fast"
    max_tokens: 4000
    role_file: ".agent/roles/ux.md"
    context:
      - "Follow Material Design principles"
      - "Ensure WCAG 2.1 AA compliance"
      - "Design mobile-first"
    
  testing:
    model: "claude-sonnet-4"
    temperature: 0.2
    mode: "fast"
    max_tokens: 4000
    context:
      - "Write tests in Jest + React Testing Library"
      - "Aim for 70% code coverage minimum"
      - "Test happy path + edge cases"

# Cost optimization (opcjonalne)
cost_control:
  budget_limit_per_month: 100  # USD
  warn_at: 80  # Ostrzeżenie przy 80% budżetu
  expensive_models:
    - "claude-opus-4.5"
  cheap_models:
    - "gemini-2-flash"
  auto_downgrade: true  # Automatycznie używaj tańszego modelu przy prostych taskach
