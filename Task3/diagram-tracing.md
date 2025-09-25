# Диаграмма: базовый трейсинг (контейнеры)

```mermaid
flowchart LR
  subgraph Internet
    UserB2C[Покупатель (B2C)]
    PartnerB2B[Партнёр (B2B API)]
  end

  subgraph Shop[Онлайн-магазин (Vue + Spring Boot)]
    ShopFE[FE]
    ShopBE[BE]
  end

  subgraph CRM[CRM (Vue + Spring Boot)]
    CRMFE[FE]
    CRMBE[BE]
  end

  subgraph MES[MES (React + C#)]
    MESFE[FE]
    MESBE[BE]
    Pricing[Pricing Workers]
  end

  MQ[(RabbitMQ)]
  DBshop[(DB Shop)]
  DBcrm[(DB CRM)]
  DBmes[(DB MES)]
  Cache[(Redis / Cache)]

  %% Tracing components (new)
  Jaeger[(Jaeger UI/Query)]:::new

  UserB2C --> ShopFE --> ShopBE
  PartnerB2B --> ShopBE
  ShopBE -- events --> MQ
  MQ --> CRMBE
  MQ --> MESBE
  MESBE --> Pricing
  ShopBE --> DBshop
  CRMBE --> DBcrm
  MESBE --> DBmes
  MESFE --> MESBE
  CRMBE --> Cache
  MESBE --> Cache

  %% OTel SDK injection
  class ShopBE new;
  class CRMBE new;
  class MESBE new;
  class Pricing new;

  ShopBE -. traces .-> Jaeger
  CRMBE -. traces .-> Jaeger
  MESBE -. traces .-> Jaeger
  Pricing -. traces .-> Jaeger

  classDef new fill:#ffe5e5,stroke:#ff0000,color:#000,stroke-width:2px;
``` 