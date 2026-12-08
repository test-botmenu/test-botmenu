'use client';

import { useEffect, useState } from 'react';

interface MenuItem {
  id: string;
  title: string;
  description: string;
  action: string;
}

interface MenuData {
  status: string;
  bot: string;
  items: MenuItem[];
}

export default function Home() {
  const [menu, setMenu] = useState<MenuData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  // In Railway, you can point NEXT_PUBLIC_API_URL to your Go backend service public URL.
  // Defaults to localhost:8080 for local testing.
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

  useEffect(() => {
    fetch(`${apiUrl}/api/menu`)
      .then((res) => {
        if (!res.ok) throw new Error('Error al conectar con el backend de Go');
        return res.json();
      })
      .then((data: MenuData) => {
        setMenu(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [apiUrl]);

  return (
    <main className="max-w-xl w-full mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xs uppercase tracking-wider text-cyan-400 font-semibold bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-800/50">
            Monorepo Next.js + Go
          </span>
          <h1 className="text-2xl font-bold mt-2 text-white">
            {menu ? menu.bot : 'Test Bot Menu'}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${loading ? 'bg-yellow-500 animate-pulse' : error ? 'bg-red-500' : 'bg-green-500 animate-pulse'}`} />
          <span className="text-xs text-slate-400">
            {loading ? 'Conectando...' : error ? 'Desconectado' : 'Conectado a Go'}
          </span>
        </div>
      </div>

      {loading && (
        <div className="text-center py-12 text-slate-400">
          Cargando menú desde el backend de Go...
        </div>
      )}

      {error && (
        <div className="bg-red-950/50 border border-red-800 text-red-200 p-4 rounded-xl text-sm mb-6">
          <p className="font-semibold">Error de conexión:</p>
          <p>{error}</p>
          <p className="text-xs mt-2 text-red-400">Asegúrate de que el backend de Go esté corriendo en {apiUrl}</p>
        </div>
      )}

      {menu && (
        <div className="space-y-4">
          <p className="text-sm text-slate-300">
            Selecciona una opción del menú interactivo del bot:
          </p>

          <div className="grid gap-3">
            {menu.items.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedAction(item.action)}
                className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
                  selectedAction === item.action
                    ? 'bg-cyan-950/40 border-cyan-500 text-white shadow-lg shadow-cyan-950'
                    : 'bg-slate-800/60 border-slate-700 hover:bg-slate-800 text-slate-200'
                }`}
              >
                <div>
                  <h3 className="font-semibold text-base">{item.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{item.description}</p>
                </div>
                <span className="text-xs font-mono bg-slate-900 px-2 py-1 rounded text-cyan-400 border border-slate-700">
                  /{item.action}
                </span>
              </button>
            ))}
          </div>

          {selectedAction && (
            <div className="mt-6 p-4 bg-slate-950 rounded-xl border border-slate-800 text-sm">
              <span className="text-slate-400">Acción seleccionada:</span>
              <span className="font-mono text-cyan-400 ml-2 font-bold">/{selectedAction}</span>
              <p className="text-xs text-slate-500 mt-1">
                Esta solicitud se procesaría en el backend de Go.
              </p>
            </div>
          )}
        </div>
      )}

      <div className="mt-8 pt-4 border-t border-slate-800 text-center text-xs text-slate-500">
        Railway Monorepo &bull; Next.js (TS) + Go
      </div>
    </main>
  );
}
