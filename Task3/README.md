# Задание 3.1: OpenTelemetry + Jaeger (Kubernetes MVP)

## Что разворачивается
- Jaeger all‑in‑one (OTLP 4317/4318, UI 16686). Сервисы: `simplest-query`, `simplest-collector`.
- Два сервиса: `service-a` (вызывает `service-b`) и `service-b`. Оба отдают трейс в Jaeger через OTLP/HTTP.

## Команды запуска
1) Jaeger:
```bash
kubectl apply -f Task3/k8s/jaeger.yaml
```

2) Сборка образов локально:
```bash
docker build -t service-b:1.0.0 Task3/service-b
docker build -t service-a:1.0.0 Task3/service-a
```
Если используете kind/minikube, загрузите образы в кластер:
```bash
# kind
kind load docker-image service-b:1.0.0
kind load docker-image service-a:1.0.0
# minikube
minikube image load service-b:1.0.0
minikube image load service-a:1.0.0
```

3) Деплой сервисов:
```bash
kubectl apply -f Task3/k8s/service-b.yaml
kubectl apply -f Task3/k8s/service-a.yaml
```

4) Вызов `service-a`, который вызывает `service-b`:
```bash
kubectl exec -it $(kubectl get pods -l app=service-a -o jsonpath='{.items[0].metadata.name}') -- wget -qO- http://service-a:8080
```

5) Jaeger UI:
```bash
kubectl port-forward svc/simplest-query 16686:16686
```
Откройте в браузере: http://localhost:16686 и найдите трейс (Service: service-a).

## Примечания
- Экспорт в Jaeger через OTLP/HTTP (порт 4318). См. переменные окружения в манифестах.
- Для отладки можно увеличить уровень сэмплинга в коде (`AlwaysOnSampler`). 