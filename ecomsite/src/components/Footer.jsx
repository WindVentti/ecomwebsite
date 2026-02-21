import { Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          
          <div className="col-span-2 md:col-span-1 min-w-0">
            <a href="#" className="flex items-center gap-2 font-bold">
              <Clock className="h-5 w-5 shrink-0" /> HobbyLink
            </a>
            <p className="mt-3 text-sm text-gray-600">
              Products available for your needs, shipped worldwide.
            </p>
          </div>

          {[
            {
              title: "Shop",
              links: ["All Products", "Gunpla", "Figures", "Accessories"],
            },
            {
              title: "Company",
              links: ["About", "Careers", "Sustainability", "Press"],
            },
            {
              title: "Support",
              links: ["Help Center", "Warranty", "Shipping", "Returns"],
            },
          ].map((col) => (
            <div key={col.title} className="min-w-0">
              <h4 className="text-sm font-semibold">{col.title}</h4>
              <ul className="mt-3 space-y-2 text-sm text-gray-600">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-black/70 break-words">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t">
        <div className="mx-auto w-full max-w-7xl flex flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-gray-500 sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} HobbyLink. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#" className="hover:text-black/70">
              Privacy
            </a>
            <a href="#" className="hover:text-black/70">
              Terms
            </a>
            <a href="#" className="hover:text-black/70">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
