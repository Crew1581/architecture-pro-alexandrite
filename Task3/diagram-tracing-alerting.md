# Диаграмма: трейсинг + автоматический мониторинг/алертинг

```mermaid
flowchart LR
  subgraph Core
    ShopBE[Shop BE]:::new
    CRMBE[CRM BE]:::new
    MESBE[MES BE]:::new
    Pricing[Pricing Workers]:::new
    MQ[(RabbitMQ)]
    DB[(DB clusters)]
    Cache[(Cache)]
  end

  subgraph Observability
    OTel[OTel SDK]:::new
    Jaeger[(Jaeger)]
    Prom[Prometheus]
    Grafana[Grafana]
    Alert[Alertmanager]
  end

  ShopBE --> MQ --> CRMBE
  ShopBE --> MESBE --> Pricing
  ShopBE --> DB
  CRMBE --> DB
  MESBE --> DB
  ShopBE --> Cache
  MESBE --> Cache

  ShopBE -.traces.-> Jaeger
  CRMBE -.traces.-> Jaeger
  MESBE -.traces.-> Jaeger
  Pricing -.traces.-> Jaeger

  Jaeger --> Prom
  Prom --> Grafana
  Prom --> Alert

  classDef new fill:#e6ffe6,stroke:#009900,color:#000,stroke-width:2px;
``` 