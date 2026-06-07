import RecipeSelector from "@/components/RecipeSelector/RecipeSelector";
import LiquorShelf from "@/components/LiquorShelf/LiquorShelf";
import MixingArea from "@/components/MixingArea/MixingArea";
import ResultArea from "@/components/ResultArea/ResultArea";
import NavBar from "@/components/NavBar/NavBar";

export default function Home() {
  return (
    <div className="h-screen bg-[#0f0a07] text-[#FFF8E7] overflow-hidden relative">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,0,0,0.15),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(212,175,55,0.08),transparent_50%)]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8' viewBox='0 0 8 8'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='M0 0h4v4H0V0zm4 4h4v4H4V4z'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col h-screen min-h-0">
        <NavBar />

        <RecipeSelector />

        <main className="flex-1 p-2 lg:p-3 overflow-hidden flex flex-col min-h-0">
          <div className="max-w-7xl mx-auto w-full flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-3">
            <div className="lg:col-span-3 h-full min-h-0">
              <LiquorShelf />
            </div>
            <div className="lg:col-span-6 h-full min-h-0">
              <MixingArea />
            </div>
            <div className="lg:col-span-3 h-full min-h-0">
              <ResultArea />
            </div>
          </div>
        </main>

        <footer className="shrink-0 px-6 py-3 border-t border-[#D4AF37]/10 bg-[#0f0a07]/80">
          <p className="text-center text-[#D4AF37]/30 text-xs">
            请适度饮酒 · 禁止酒后驾车 · 未成年人禁止饮酒
          </p>
        </footer>
      </div>
    </div>
  );
}
