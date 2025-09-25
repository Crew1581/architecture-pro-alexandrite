# Диаграмма последовательностей (чтение/запись и кеширование)

```mermaid
sequenceDiagram
  participant FE as MES FE
  participant BE as MES BE
  participant Cache as Redis Cache
  participant DB as MES DB
  participant MQ as RabbitMQ (events)

  rect rgb(245,245,245)
  Note over FE,DB: Чтение списка заказов (Cache-Aside)
  FE->>BE: GET /orders?status=new&page=1
  BE->>Cache: GET orders:list:new:page:1
  alt cache hit
    Cache-->>BE: list
    BE-->>FE: 200 list (cached)
  else cache miss
    Cache-->>BE: MISS
    BE->>DB: SELECT last N orders WHERE status=new ORDER BY createdAt DESC LIMIT ...
    DB-->>BE: rows
    BE->>Cache: SET orders:list:new:page:1 = rows (TTL=30s)
    BE-->>FE: 200 list
  end
  end

  rect rgb(235,255,235)
  Note over FE,DB: Изменение статуса заказа (инвалидация по ключу + Pub/Sub)
  FE->>BE: POST /orders/{id}/status {to}
  BE->>DB: UPDATE orders SET status=to WHERE id={id}
  DB-->>BE: OK
  BE->>MQ: publish event OrderStatusChanged(id, from, to)
  BE-->>FE: 200 updated
  MQ-->>BE: consume OrderStatusChanged
  BE->>Cache: DEL order:{id}:summary
  BE->>Cache: DEL orders:list:{from}:page:1
  BE->>Cache: DEL orders:list:{to}:page:1
  BE->>Cache: DEL orders:aggregate:counters
  Note over BE: (опционально) обновить counters и первые страницы
  end

  rect rgb(235,235,255)
  Note over BE,Cache: Refresh-Ahead (фон)
  BE->>Cache: TTL orders:list:new:page:1
  alt TTL < 10s
    BE->>DB: SELECT last N orders ...
    DB-->>BE: rows
    BE->>Cache: SET orders:list:new:page:1 = rows (TTL=30s)
  else
    Note over BE: пропустить
  end
  end
``` 