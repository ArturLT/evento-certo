import { storeTagClass, type StoreTag } from "@/lib/stores";

type StoreTagsProps = {
  tags: StoreTag[];
  className?: string;
};

export function StoreTags({ tags, className }: StoreTagsProps) {
  return (
    <ul
      className={["store-tags", className].filter(Boolean).join(" ")}
      aria-label="Categorias da loja"
    >
      {tags.map((tag) => (
        <li key={tag} className={storeTagClass(tag)}>
          {tag}
        </li>
      ))}
    </ul>
  );
}
