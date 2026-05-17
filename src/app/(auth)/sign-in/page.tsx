"use client";

import Link from "next/link";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { Eye, Lock, Mail, Send, TrendingUp } from "lucide-react";

export default function SignInPage() {
  const [email, setEmail] = useState("demo@tradepilot.local");
  const [password, setPassword] = useState("TradePilot123!");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl: "/dashboard"
    });

    setIsLoading(false);

    if (result?.ok) {
      window.location.assign(result.url ?? "/dashboard");
      return;
    }

    setError("Identifiants invalides. Utilisez le compte démo prérempli.");
  }

  return (
    <main className="grid min-h-screen bg-ink text-white lg:grid-cols-[0.9fr_1.4fr]">
      <BrandPanel />
      <section className="flex items-center justify-center p-6 lg:p-12">
        <div className="tradepilot-card w-full max-w-2xl rounded-xl p-8 lg:p-12">
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-xl border border-primary/50 bg-primary/10 text-primary shadow-glow">
            <Lock className="h-10 w-10" />
          </div>
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold">Se connecter</h1>
            <p className="mt-3 text-violet-100/70">Retrouvez votre cockpit de discipline.</p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <label className="form-control">
              <span className="label-text mb-2 text-violet-100">Email</span>
              <span className="input input-bordered flex h-14 items-center gap-3 border-white/10 bg-ink/70">
                <Mail className="h-5 w-5 text-violet-200/60" />
                <input
                  className="grow bg-transparent"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="demo@tradepilot.local"
                  type="email"
                  value={email}
                />
              </span>
            </label>
            <label className="form-control">
              <span className="label-text mb-2 text-violet-100">Mot de passe</span>
              <span className="input input-bordered flex h-14 items-center gap-3 border-white/10 bg-ink/70">
                <Lock className="h-5 w-5 text-violet-200/60" />
                <input
                  className="grow bg-transparent"
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="TradePilot123!"
                  type="password"
                  value={password}
                />
                <Eye className="h-5 w-5 text-violet-200/60" />
              </span>
            </label>
            {error ? <p className="rounded-md border border-error/30 bg-error/10 px-3 py-2 text-sm text-error">{error}</p> : null}
            <button
              className="btn btn-primary h-14 w-full border-0 bg-gradient-to-r from-primary to-secondary text-base text-white"
              disabled={isLoading}
              type="submit"
            >
              {isLoading ? "Connexion..." : "Ouvrir mon cockpit"}
            </button>
          </form>

          <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-sm text-violet-100/70">
            Compte démo : <span className="text-white">demo@tradepilot.local</span> /{" "}
            <span className="text-white">TradePilot123!</span>
          </div>
          <div className="divider my-8 text-violet-100/40">ou continuer avec</div>
          <div className="grid gap-3 sm:grid-cols-2">
            <button className="btn h-12 border-white/10 bg-ink/60 text-white" type="button">Google</button>
            <button className="btn h-12 border-white/10 bg-ink/60 text-white" type="button">Apple</button>
          </div>
          <p className="mt-8 text-center text-violet-100/70">
            Pas encore de compte ?{" "}
            <Link className="font-semibold text-primary" href="/sign-up">
              Créer un compte
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

function BrandPanel() {
  return (
    <aside className="relative hidden overflow-hidden border-r border-white/10 p-12 lg:block">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(139,61,255,0.35),transparent_28rem),linear-gradient(180deg,#090921_0%,#190a3c_58%,#070818_100%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-72 bg-[radial-gradient(ellipse_at_bottom,rgba(185,92,255,0.55),transparent_60%),linear-gradient(180deg,transparent,#12082b)]" />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="mb-28 flex items-center gap-4">
            <Send className="h-12 w-12 fill-primary text-primary" />
            <div className="text-3xl font-bold leading-tight">
              TradePilot
              <span className="block text-primary">Journal</span>
            </div>
          </div>
          <h2 className="text-5xl font-bold leading-tight">
            Votre journal.
            <br />
            Votre edge.
            <br />
            <span className="text-primary">Votre succès.</span>
          </h2>
          <p className="mt-8 max-w-sm text-xl leading-relaxed text-violet-100/75">
            Suivez vos trades, analysez vos performances et devenez le trader que vous visez.
          </p>
        </div>
        <div className="space-y-6">
          {[
            ["Analyse avancée", "Des statistiques claires et approfondies"],
            ["Sécurisé & privé", "Vos données restent protégées"],
            ["Performance", "Identifiez vos forces et vos axes d’amélioration"]
          ].map(([title, text]) => (
            <div className="flex gap-4" key={title}>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold">{title}</p>
                <p className="text-violet-100/60">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
