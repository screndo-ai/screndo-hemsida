// Strukturerad data (schema.org) som ett <script type="application/ld+json">
// i HTML:en från servern. "<" byts mot < så att en text aldrig kan
// avsluta skripttaggen.
export default function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
