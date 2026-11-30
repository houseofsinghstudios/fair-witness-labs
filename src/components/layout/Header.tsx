import Link from "next/link";
import { site } from "@/lib/site";
import { LogoMark } from "./LogoMark";
import { MainNav } from "./MainNav";

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="brand">
          <LogoMark />
          <span>{site.name}</span>
        </Link>
        <MainNav />
      </div>
    </header>
  );
}
