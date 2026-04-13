interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  tag?: "h2" | "h3";
}

export default function SectionHeading({
  title,
  subtitle,
  centered = false,
  tag: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className={`mb-8 ${centered ? "text-center" : ""}`}>
      <Tag className="text-2xl md:text-3xl font-bold text-white">
        <span className="text-yellow-400">{title.split(" ")[0]}</span>{" "}
        {title.split(" ").slice(1).join(" ")}
      </Tag>
      {subtitle && (
        <p className="mt-3 text-gray-400 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
