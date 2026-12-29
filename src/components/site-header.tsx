import { Link, useLocation, useMatches, useNavigate, useSearch } from "@tanstack/react-router";
import { departmentNames } from "../lib/imported-catalogue";

const departments = [
  ["nursery", "/shop/nursery"], ["primary", "/shop/primary"], ["secondary", "/shop/secondary"],
  ["alevel", "/shop/alevel"], ["university", "/shop/university"], ["stories", "/shop/stories"],
  ["reference", "/shop/reference"], ["stationery", "/shop/stationery"], ["faith", "/shop/faith"], ["more", "/shop/more"],
] as const;

export function SiteHeader() {
  const navigate = useNavigate();
  const pathname = useLocation({ select: location => location.pathname });
  const search = useSearch({ strict: false });
  const q = "q" in search ? search.q ?? "" : "";
  const bookDepartment = useMatches({ select: matches => {
    const data = matches.at(-1)?.loaderData;
    return data && typeof data === "object" && "department" in data && typeof data.department === "string" ? data.department : null;
  } });
  return <header className="bg-white sticky top-0 z-30 [view-transition-name:hd]">
    <div className="in top items-center gap-[clamp(10px,2vw,28px)] mx-auto max-w-[1320px]">
      <Link className="min-h-[44px]" aria-label="Fresh Teacher’s Bookshop, home" to="/">
        <img src="/fresh-teacher-bookshop.svg" alt="Fresh Teacher’s Bookshop" width="140" height="44" />
      </Link>
      <form className="sf flex-1 mx-auto max-w-[640px] relative" role="search" action="/shop" method="get" onSubmit={event => {
        event.preventDefault();
        const value = String(new FormData(event.currentTarget).get("q") ?? "").trim();
        void navigate({ to: "/shop", search: { ...(value ? { q: value } : {}), page: 1 } });
      }}>
        <input key={q} className="bg-white h-[48px] w-full" id="q" name="q" type="search" placeholder="Search" aria-label="Search the shop" autoComplete="off" defaultValue={q} />
      </form>
    </div>
    <nav className="dp" aria-label="Departments">
      <div className="in gap-[4px] mx-auto max-w-[1320px] overflow-x-auto [scrollbar-width:none]">
        {departments.map(([department, to]) => <Link key={department} className="flex-none font-medium" to={to} search={{ page: 1 }} aria-current={pathname === to || (pathname.startsWith("/product-page/") && bookDepartment === department) ? "page" : undefined}>{departmentNames[department]}</Link>)}
      </div>
    </nav>
  </header>;
}
