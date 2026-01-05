# Guida alla Distribuzione e Configurazione

Questa guida ti spiega come far girare il progetto in locale e come metterlo online.

## 1. Configurazione Supabase (Il tuo Backend)

Supabase gestisce il database, l'autenticazione e il caricamento delle immagini.

1.  **Crea un Progetto**: Vai su [supabase.com](https://supabase.com) e crea un nuovo progetto.
2.  **Esegui lo Schema SQL**:
    - Vai nella sezione **SQL Editor** nel dashboard di Supabase.
    - Copia il contenuto del file [`supabase/schema.sql`](file:///c:/Users/niki/bio/supabase/schema.sql) e incollalo nell'editor.
    - Clicca su **Run**. Questo creerà le tabelle `profiles` e `links` con le regole di sicurezza corrette.
3.  **Ottieni le Chiavi API**:
    - Vai in **Project Settings** > **API**.
    - Copia `Project URL` e `anon public API key`.

## 2. Visualizzare il sito in Locale

1.  **Imposta le variabili d'ambiente**:
    - Nella cartella del progetto, crea un file chiamato `.env.local`.
    - Incolla le chiavi ottenute da Supabase:
      ```env
      NEXT_PUBLIC_SUPABASE_URL=il_tuo_url_supabase
      NEXT_PUBLIC_SUPABASE_ANON_KEY=la_tua_chiave_anon
      ```
2.  **Installa e Avvia**:
    - Apri il terminale nella cartella `bio`.
    - Esegui: `npm install`
    - Esegui: `npm run dev`
    - Apri [http://localhost:3000](http://localhost:3000).

## 3. Deploy su Vercel (Mettere il sito online)

Vercel è perfetto per Next.js e il deploy richiederà meno di 2 minuti.

1.  **Carica su GitHub**:
    - Crea una nuova repository su GitHub.
    - Carica il tuo codice (assicurati che `.env.local` sia nel `.gitignore` e NON venga caricato).
2.  **Collega a Vercel**:
    - Vai su [vercel.com](https://vercel.com) e clicca su **Add New** > **Project**.
    - Importa la tua repository GitHub.
3.  **Configura le variabili d'ambiente**:
    - Durante il setup su Vercel, vedrai una sezione **Environment Variables**.
    - Aggiungi `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` con i valori corretti.
4.  **Deploy**: Clicca su **Deploy**. Vercel ti darà un URL pubblico (es. `il-tuo-sito.vercel.app`).

## Note importanti
- **Email Confirmation**: Di default, Supabase richiede la conferma via email per il login. Puoi disabilitarlo in **Authentication** > **Providers** > **Email** (disattiva "Confirm email") se vuoi testare velocemente senza inviare email reali.
- **Username**: Quando ti registri, usa uno username che vuoi usare nel tuo URL (es. `niki`), poi potrai vederlo su `http://localhost:3000/niki`.
