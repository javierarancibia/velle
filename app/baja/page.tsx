import { Email, LegalPage, P } from "@/components/LegalPage";
import { emailFromLink } from "@/lib/unsubscribe";

// Unsubscribe page, linked from the footer of every offer email
// (lib/unsubscribe.ts). Opening the link changes nothing: the button does,
// so mail scanners that open links don't unsubscribe anyone.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Darse de baja — Velle",
  robots: { index: false, follow: false },
};

type Search = { e?: string; t?: string; hecho?: string; error?: string };

export default async function BajaPage({ searchParams }: { searchParams: Promise<Search> }) {
  const { e, t, hecho, error } = await searchParams;

  if (hecho) {
    return (
      <LegalPage title="Te hemos dado de baja">
        <P>No volverás a recibir emails de ofertas ni novedades. Los emails de tus pedidos te seguirán llegando.</P>
        <P>
          ¿Ha sido un error? Escríbenos a <Email /> y te volvemos a apuntar.
        </P>
      </LegalPage>
    );
  }

  const email = emailFromLink(e, t);
  if (error || !email) {
    return (
      <LegalPage title="No hemos podido darte de baja">
        <P>
          {error === "2" ? "Algo ha fallado al guardar tu baja." : "El enlace no es válido o está incompleto."} Escríbenos a{" "}
          <Email /> con el asunto &ldquo;Baja&rdquo; y te damos de baja a mano.
        </P>
      </LegalPage>
    );
  }

  return (
    <LegalPage title="Darse de baja">
      <P>
        Vas a dejar de recibir emails de ofertas y novedades en <span className="text-foreground">{email}</span>. Los
        emails de tus pedidos te seguirán llegando.
      </P>
      <form method="post" action={`/api/baja?e=${encodeURIComponent(e!)}&t=${encodeURIComponent(t!)}&desde=pagina`}>
        <button
          type="submit"
          className="mt-6 rounded-full bg-accent px-8 py-3 text-sm font-medium uppercase tracking-wide text-white"
        >
          Darme de baja
        </button>
      </form>
    </LegalPage>
  );
}
