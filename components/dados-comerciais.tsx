export function DadosComerciais() {
  const business = process.env.NEXT_PUBLIC_BUSINESS_NAME?.trim();
  const cnpj = process.env.NEXT_PUBLIC_BUSINESS_CNPJ?.trim();
  const address = process.env.NEXT_PUBLIC_BUSINESS_ADDRESS?.trim();
  const email = process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim();
  const privacy = process.env.NEXT_PUBLIC_PRIVACY_URL?.trim();
  const refund = process.env.NEXT_PUBLIC_REFUND_URL?.trim();

  if (!business && !cnpj && !address && !email && !privacy && !refund) return null;

  return (
    <div className="space-y-1 text-sm">
      {business && <p>{business}{cnpj && ` · CNPJ ${cnpj}`}</p>}
      {address && <p>{address}</p>}
      {email && <p><a className="underline underline-offset-2" href={`mailto:${email}`}>{email}</a></p>}
      {(privacy || refund) && (
        <nav aria-label="Informações comerciais" className="flex flex-wrap justify-center gap-x-4 gap-y-1">
          {privacy && <a className="underline underline-offset-2" href={privacy}>Política de privacidade</a>}
          {refund && <a className="underline underline-offset-2" href={refund}>Política de reembolso</a>}
        </nav>
      )}
    </div>
  );
}
