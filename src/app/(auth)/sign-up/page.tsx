import Link from "next/link";
import { CheckSquare, Eye, Globe2, Lock, Mail, Send, UserPlus } from "lucide-react";

export default function SignUpPage() {
  return (
    <main className="grid min-h-screen bg-ink text-white lg:grid-cols-[0.9fr_1.4fr]">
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
            <h1 className="text-5xl font-bold leading-tight">
              Votre journal.
              <br />
              Votre edge.
              <br />
              <span className="text-primary">Votre succès.</span>
            </h1>
            <p className="mt-8 max-w-sm text-xl leading-relaxed text-violet-100/75">
              Construisez votre discipline de trader prop firm dès le premier trade.
            </p>
          </div>
          <p className="text-sm text-violet-100/45">© 2026 TradePilot Journal. Tous droits réservés.</p>
        </div>
      </aside>

      <section className="flex items-center justify-center p-6 lg:p-12">
        <div className="tradepilot-card w-full max-w-2xl rounded-xl p-8 lg:p-12">
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-xl border border-primary/50 bg-primary/10 text-primary shadow-glow">
            <UserPlus className="h-10 w-10" />
          </div>
          <div className="mb-8 text-center">
            <h2 className="text-4xl font-bold">Sign up</h2>
            <p className="mt-3 text-violet-100/70">Créez votre compte et commencez votre aventure.</p>
          </div>
          <form className="space-y-4">
            <AuthInput icon="user" label="Nom complet" placeholder="Entrez votre nom complet" />
            <AuthInput icon="mail" label="Email" placeholder="Entrez votre email" />
            <AuthInput icon="lock" label="Mot de passe" placeholder="Créez un mot de passe" password />
            <AuthInput icon="lock" label="Confirmer le mot de passe" placeholder="Confirmez votre mot de passe" password />
            <AuthInput icon="globe" label="Pays de résidence" placeholder="Sélectionnez votre pays" />
            <AuthInput icon="globe" label="Fuseau horaire" placeholder="Sélectionnez votre fuseau horaire" />
            <label className="flex items-center gap-3 pt-2 text-sm text-violet-100/75">
              <CheckSquare className="h-5 w-5 text-primary" />
              J’accepte les <span className="text-primary">Conditions d’utilisation</span> et la{" "}
              <span className="text-primary">Politique de confidentialité</span>
            </label>
            <button className="btn btn-primary h-14 w-full border-0 bg-gradient-to-r from-primary to-secondary text-base text-white">
              Créer mon compte
            </button>
          </form>
          <p className="mt-8 text-center text-violet-100/70">
            Vous avez déjà un compte ?{" "}
            <Link className="font-semibold text-primary" href="/sign-in">
              Se connecter
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

function AuthInput({
  label,
  placeholder,
  password,
  icon
}: {
  label: string;
  placeholder: string;
  password?: boolean;
  icon: "user" | "mail" | "lock" | "globe";
}) {
  const Icon = icon === "mail" ? Mail : icon === "lock" ? Lock : icon === "globe" ? Globe2 : UserPlus;

  return (
    <label className="form-control">
      <span className="label-text mb-2 text-violet-100">{label}</span>
      <span className="input input-bordered flex h-14 items-center gap-3 border-white/10 bg-ink/70">
        <Icon className="h-5 w-5 text-violet-200/60" />
        <input className="grow bg-transparent" placeholder={placeholder} type={password ? "password" : "text"} />
        {password ? <Eye className="h-5 w-5 text-violet-200/60" /> : null}
      </span>
    </label>
  );
}
