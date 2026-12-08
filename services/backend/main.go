package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
)

type MenuItem struct {
	ID          string `json:"id"`
	Title       string `json:"title"`
	Description string `json:"description"`
	Action      string `json:"action"`
}

type MenuResponse struct {
	Status string     `json:"status"`
	Bot    string     `json:"bot"`
	Items  []MenuItem `json:"items"`
}

func enableCors(w *http.ResponseWriter) {
	(*w).Header().Set("Access-Control-Allow-Origin", "*")
	(*w).Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
	(*w).Header().Set("Access-Control-Allow-Headers", "Content-Type")
}

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	mux := http.NewServeMux()

	mux.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		enableCors(&w)
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]string{"status": "ok", "service": "go-backend"})
	})

	mux.HandleFunc("/api/menu", func(w http.ResponseWriter, r *http.Request) {
		enableCors(&w)
		if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusOK)
			return
		}
		w.Header().Set("Content-Type", "application/json")

		response := MenuResponse{
			Status: "active",
			Bot:    "Test Bot Menu",
			Items: []MenuItem{
				{ID: "1", Title: "Consultar Saldo", Description: "Verificar balance actual de la cuenta", Action: "balance"},
				{ID: "2", Title: "Últimas Transacciones", Description: "Historial reciente de operaciones", Action: "txs"},
				{ID: "3", Title: "Soporte Técnico", Description: "Contactar con asistencia automatizada", Action: "support"},
			},
		}

		json.NewEncoder(w).Encode(response)
	})

	log.Printf("Go Backend API corriendo en el puerto %s", port)
	if err := http.ListenAndServe("0.0.0.0:"+port, mux); err != nil {
		log.Fatalf("Error al iniciar servidor: %v", err)
	}
}
