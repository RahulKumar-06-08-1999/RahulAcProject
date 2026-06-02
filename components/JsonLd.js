// Renders JSON-LD <script> tags safely via dangerouslySetInnerHTML.
// Pass an array of schema objects (or a single object).

export default function JsonLd({ data }) {
  if (!data) return null;
  const arr = Array.isArray(data) ? data : [data];
  return (
    <>
      {arr.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
