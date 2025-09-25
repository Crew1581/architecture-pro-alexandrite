# Диаграмма логирования (контейнеры)

```mermaid
flowchart LR
  subgraph Apps
    ShopBE[Shop BE]
    CRMBE[CRM BE]
    MESBE[MES BE]
    Workers[Pricing Workers]
  end

  subgraph Observability
    FB[Fluent Bit DaemonSet]:::new
    LS[(OpenSearch/Elasticsearch)]:::new
    Dash[OpenSearch Dashboards/Kibana]:::new
  end

  ShopBE -->|stdout JSON| FB
  CRMBE -->|stdout JSON| FB
  MESBE -->|stdout JSON| FB
  Workers -->|stdout JSON| FB

  FB --> LS
  LS --> Dash

  classDef new fill:#ffe5e5,stroke:#ff0000,color:#000,stroke-width:2px;
``` 