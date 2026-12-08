import { categoryNav, linkTo } from "./data";

// White sticky category bar; links carry the permanent orange underline
// (source: #block-homemenu, box-shadow inset 0 -1.2px 0 #ee7523).
export function CategoryNav() {
  return (
    <div className="sticky top-[70px] z-30 hidden w-full bg-white shadow md:block">
      <ul className="mx-auto flex h-[70px] max-w-screen-2xl items-center justify-around px-2 md:px-6 xl:px-7">
        {categoryNav.map((item) => (
          <li key={item.label}>
            <a
              href={linkTo(item.href)}
              className="block pb-[3px] font-arial text-sm font-semibold leading-5 text-[#333333] [box-shadow:inset_0_-1.2px_0_#ee7523]"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
