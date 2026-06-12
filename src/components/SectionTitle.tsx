type Props = {
  label: string;
  title: string;
};

export default function SectionTitle({
  label,
  title,
}: Props) {
  return (
    <>
      <p className="text-blue-400 tracking-[0.3em] mb-4">
        {label}
      </p>

      <h2 className="text-4xl font-bold mb-8">
        {title}
      </h2>
    </>
  );
}