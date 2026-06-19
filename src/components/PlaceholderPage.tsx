type Props = {
  title: string;
};

export function PlaceholderPage({ title }: Props) {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-2 text-gray-500">
        Page under construction.
      </p>
    </div>
  );
}