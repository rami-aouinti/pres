export const topics = [
  {
    "id": 1,
    "category": "Allgemein",
    "title": "Einführung",
    "description": "Ich habe Telekommunikation und IT studiert und 2018 meinen Master in Berlin abgeschlossen. Seitdem arbeite ich in der Softwareentwicklung, vor allem im Backend. Mein Schwerpunkt liegt auf APIs, Datenbanken, Systemintegration und modernen Softwarearchitekturen. Mir ist wichtig, nicht nur Funktionen zu entwickeln, sondern auch die Architektur und die langfristige Wartbarkeit zu verstehen."
  },
  {
    "id": 2,
    "category": "Allgemein",
    "title": "Berufserfahrung",
    "description": "Ich habe bei verschiedenen Unternehmen als Softwareentwickler gearbeitet. Bei TKDeutschland habe ich mich insbesondere mit PHP, Symfony, REST-APIs und Microservices beschäftigt. Dazu gehörten auch die Integration externer Systeme, automatisierte Prozesse, Tests und die Zusammenarbeit mit anderen Entwicklern."
  },
  {
    "id": 3,
    "category": "Allgemein",
    "title": "Warum diese Stelle?",
    "description": "Die Stelle interessiert mich, weil sie nicht nur klassische Backend-Entwicklung umfasst, sondern auch API-Design, Sicherheit, Integration und Architektur. Das sind Themen, mit denen ich mich bereits beschäftigt habe und in denen ich mich weiterentwickeln möchte. Ich sehe die Position als eine interessante berufliche Herausforderung."
  },
  {
    "id": 4,
    "category": "Allgemein",
    "title": "Warum DEVK?",
    "description": "An der DEVK finde ich besonders interessant, dass ein etabliertes Versicherungsunternehmen seine IT und seine Schnittstellen modernisiert. Ich möchte in einem Umfeld arbeiten, in dem IT eine wichtige Rolle für die Geschäftsprozesse spielt und in dem ich langfristig Verantwortung übernehmen und mich fachlich weiterentwickeln kann."
  },
  {
    "id": 5,
    "category": "Allgemein",
    "title": "Wo sehe ich mich in fünf Jahren?",
    "description": "Ich möchte mich in Richtung API- und Integrationsarchitektur weiterentwickeln, technische Verantwortung übernehmen und gemeinsam mit dem Team nachhaltige Standards entwickeln."
  },
  {
    "id": 6,
    "category": "Allgemein",
    "title": "Warum ein Wechsel?",
    "description": "Bei meinem letzten Arbeitgeber hat sich die technische Ausrichtung verändert. Ich möchte meine Erfahrung in der Backend-Entwicklung nutzen und mich stärker mit API-Architektur, Sicherheit und Systemintegration beschäftigen."
  },
  {
    "id": 7,
    "category": "Architektur",
    "title": "API Design & Lifecycle",
    "description": "Für mich beginnt eine API mit den Anforderungen der Konsumenten. Danach definiere ich Ressourcen, HTTP-Methoden, Statuscodes, Fehlerformate und den Vertrag mit OpenAPI. Zum Lifecycle gehören Entwicklung, Tests, Veröffentlichung, Monitoring, Versionierung und schließlich die kontrollierte Ablösung alter Versionen."
  },
  {
    "id": 8,
    "category": "Architektur",
    "title": "Event-driven Architecture",
    "description": "Bei einer ereignisgetriebenen Architektur reagieren Systeme auf fachliche Ereignisse, ohne dass der Produzent alle Konsumenten kennen muss. Wichtig sind dabei zuverlässige Zustellung, Retry, Idempotenz und Monitoring. Bei TKDeutschland habe ich mit Temporal für asynchrone Prozesse gearbeitet. In eigenen Projekten beschäftige ich mich zusätzlich mit RabbitMQ und dem Outbox Pattern."
  },
  {
    "id": 9,
    "category": "Architektur",
    "title": "Cloud & On-Premises",
    "description": "Bei hybriden Integrationen müssen Cloud-Dienste und lokale Systeme sicher miteinander kommunizieren. Dazu gehören Netzwerkverbindungen, TLS, Identitäten, Berechtigungen und die Überwachung der Schnittstellen. Bei TKDeutschland habe ich beispielsweise externe Microsoft-basierte Systeme integriert. In Azure wären VPN, ExpressRoute oder private Endpunkte mögliche Bausteine, abhängig von den Anforderungen."
  },
  {
    "id": 10,
    "category": "Architektur",
    "title": "Microservices & SOA",
    "description": "SOA organisiert Geschäftsprozesse über klar definierte Services. Microservices gehen häufig weiter und setzen auf unabhängige Deployments und eigene fachliche Verantwortlichkeiten. Entscheidend sind klare Grenzen, stabile Verträge und möglichst wenig Kopplung."
  },
  {
    "id": 11,
    "category": "Security",
    "title": "API Gateway & Threat Protection",
    "description": "Ein Gateway ist ein zentraler Einstiegspunkt für APIs. Es kann Routing, TLS, Token-Validierung, Rate Limiting und Größenlimits übernehmen. Gegen Angriffe sind zusätzlich passende WAF-Regeln, Eingabevalidierung und Monitoring wichtig. In meinem eigenen API-Plattform-Projekt habe ich Kong mit Rate Limiting und Keycloak kombiniert."
  },
  {
    "id": 12,
    "category": "Security",
    "title": "OAuth 2.0, OIDC & JWT",
    "description": "OAuth 2.0 regelt den delegierten Zugriff auf Ressourcen. OpenID Connect ergänzt die Identitätsprüfung. JWT ist ein Tokenformat. Bei der Validierung prüfe ich unter anderem Signatur, Issuer, Audience und Ablaufzeit. Für Machine-to-Machine-Kommunikation eignet sich Client Credentials."
  },
  {
    "id": 13,
    "category": "Security",
    "title": "Access Control",
    "description": "Authentifizierung beantwortet, wer der Aufrufer ist. Autorisierung bestimmt, was er tun darf. Dafür nutze ich Rollen, Scopes und fachliche Prüfungen im Backend. Im eigenen Projekt habe ich Keycloak-Rollen und Scopes mit Symfony-Votern kombiniert."
  },
  {
    "id": 14,
    "category": "Security",
    "title": "Azure Entra ID & API Management",
    "description": "Microsoft Entra ID stellt Identitäten und Tokens bereit. Azure API Management veröffentlicht und verwaltet APIs und setzt Policies durch, etwa JWT-Validierung oder Rate Limiting. Im eigenen Projekt erfüllen Keycloak und Kong vergleichbare Aufgaben, wobei die Produkte unterschiedliche Funktionen und Betriebsmodelle haben."
  },
  {
    "id": 15,
    "category": "Integration",
    "title": "REST & Schnittstellen",
    "description": "Bei REST achte ich auf klare Ressourcen, konsistente Statuscodes und nachvollziehbare Fehler. Bei TKDeutschland habe ich Symfony und API Platform verwendet und externe Schnittstellen integriert, unter anderem für die Gerätesynchronisation."
  },
  {
    "id": 16,
    "category": "Integration",
    "title": "Streaming & Messaging",
    "description": "Messaging eignet sich für asynchrone Aufgaben, während Event Streaming zusätzlich die Verarbeitung und gegebenenfalls das erneute Lesen von Ereignissen ermöglicht. RabbitMQ und Kafka haben unterschiedliche Stärken. Die Auswahl hängt von Zustellung, Reihenfolge, Datenmenge und den Konsumenten ab."
  },
  {
    "id": 17,
    "category": "Integration",
    "title": "Self-Service iPaaS",
    "description": "Eine Self-Service-Integrationsplattform soll Teams ermöglichen, standardisierte Integrationen selbst aufzubauen. Dafür braucht man wiederverwendbare Konnektoren, Vorlagen, sichere Credentials, Monitoring und klare Verantwortlichkeiten. Azure Logic Apps oder andere iPaaS-Lösungen können dafür eingesetzt werden."
  },
  {
    "id": 18,
    "category": "Governance",
    "title": "API Governance",
    "description": "API Governance bedeutet für mich klare und verständliche Standards für Naming, Versionierung, Sicherheit, Dokumentation und Fehlerformate. Automatisierte OpenAPI-Prüfungen und Contract Tests in der CI helfen, diese Regeln zuverlässig umzusetzen."
  },
  {
    "id": 19,
    "category": "Governance",
    "title": "API as a Product",
    "description": "Eine API ist nicht nur eine technische Schnittstelle, sondern ein Produkt für ihre Konsumenten. Sie benötigt einen Verantwortlichen, gute Dokumentation, stabile Verträge, klare Serviceziele und einen Prozess für Feedback und Änderungen."
  },
  {
    "id": 20,
    "category": "Governance",
    "title": "API Registry & Developer Portal",
    "description": "Eine API Registry hilft Teams, vorhandene Schnittstellen zu finden, Verantwortliche zu identifizieren und Wiederverwendung zu fördern. Ein Developer Portal ergänzt dies durch Dokumentation, Beispiele, Zugangsprozesse und Testmöglichkeiten."
  },
  {
    "id": 21,
    "category": "Qualität",
    "title": "Testing & CI/CD",
    "description": "Ich unterscheide Unit-, Integrations-, Functional- und Contract Tests. In einer Pipeline sollten außerdem statische Analyse, Formatierung, Sicherheitsprüfungen und gegebenenfalls Lasttests laufen. Bei meinen Symfony-Projekten arbeite ich mit PHPUnit und PHPStan."
  },
  {
    "id": 22,
    "category": "Qualität",
    "title": "Observability",
    "description": "Für den Betrieb sind Logs, Metriken und Traces wichtig. Correlation IDs helfen, Requests über mehrere Services zu verfolgen. In meinen eigenen Projekten habe ich mich mit Prometheus, Grafana und zentralem Logging beschäftigt."
  },
  {
    "id": 23,
    "category": "Praxis",
    "title": "TKDeutschland – Microservices",
    "description": "Bei TKDeutschland habe ich an Symfony-basierten Backend-Services gearbeitet, unter anderem für Konfiguration, Medien und Benachrichtigungen. Für asynchrone Abläufe haben wir Temporal eingesetzt. Dazu kamen externe Integrationen, Redis, Docker und automatisierte Tests."
  },
  {
    "id": 24,
    "category": "Praxis",
    "title": "Enterprise API Platform – Eigenprojekt",
    "description": "Zur praktischen Vertiefung habe ich eine API-Plattform mit Symfony, PostgreSQL, Kong und Keycloak aufgebaut. Dabei habe ich Routing, Rate Limiting, OAuth-Client-Credentials, JWT, Rollen und Scopes sowie automatisierte Tests umgesetzt. Das ist ein persönliches Übungsprojekt, kein Kundenprojekt."
  },
  {
    "id": 25,
    "category": "Allgemein",
    "title": "Fragen an DEVK",
    "description": "Wie ist Ihre aktuelle API-Plattform aufgebaut? Welche Gateway- und Identity-Lösungen nutzen Sie? Wie weit ist die API-Governance bereits entwickelt? Welche Aufgaben soll ich in den ersten sechs Monaten übernehmen?"
  }
];
