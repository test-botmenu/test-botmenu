FROM golang:1.22-alpine AS builder

WORKDIR /app

COPY go.mod ./
RUN go mod download

COPY main.go ./
RUN CGO_ENABLED=0 GOOS=linux go build -o botmenu-backend main.go

FROM alpine:3.20
WORKDIR /app
COPY --from=builder /app/botmenu-backend .

EXPOSE 8080

CMD ["./botmenu-backend"]
