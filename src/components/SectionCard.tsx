interface Props {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export default function SectionCard({ title, icon, children, className = '' }: Props) {
  return (
    <section className={`bg-white rounded-2xl border border-gray-200 p-6 shadow-sm ${className}`}>
      <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-4">
        {icon}
        {title}
      </h2>
      {children}
    </section>
  );
}
