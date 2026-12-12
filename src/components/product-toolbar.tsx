import Form from "next/form";
import { Search } from "lucide-react";

export function ProductToolbar({
  query,
  category,
  sort,
  categories,
}: {
  query: string;
  category: string;
  sort: string;
  categories: string[];
}) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <Form action="/" className="relative w-full lg:max-w-sm">
        <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
        <input
          key={query}
          name="q"
          defaultValue={query}
          placeholder="Search the collection..."
          className="field-input pl-11"
          aria-label="Search products"
        />
        {category && <input type="hidden" name="category" value={category} />}
        {sort && <input type="hidden" name="sort" value={sort} />}
      </Form>
      <Form action="/" className="flex flex-wrap gap-2">
        {query && <input type="hidden" name="q" value={query} />}
        <select name="category" defaultValue={category} className="field-select" aria-label="Filter by category">
          <option value="">All categories</option>
          {categories.map((item) => (
            <option value={item} key={item}>{item.replaceAll("-", " ")}</option>
          ))}
        </select>
        <select name="sort" defaultValue={sort} className="field-select" aria-label="Sort products">
          <option value="">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating">Top rated</option>
          <option value="title">Name: A to Z</option>
        </select>
        <button className="button-dark" type="submit">Apply</button>
      </Form>
    </div>
  );
}
