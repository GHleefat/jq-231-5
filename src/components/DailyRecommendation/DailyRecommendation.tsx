import { useMemo } from "react";
import { Recipe } from "../../types";
import { useCocktailStore } from "../../store/useCocktailStore";
import { recipes, ingredients } from "../../data/recipes";
import {
  getSeason,
  getSeasonLabel,
  getSeasonIcon,
  getDailyRecommendation,
  getSpecialDayRecipe,
  getSeasonalRecipes,
} from "../../utils/season";
import NavBar from "../NavBar/NavBar";
import { Sparkles, Calendar, Play, RefreshCw, Flame, Award } from "lucide-react";

export default function DailyRecommendation() {
  const { selectRecipe, completedRecipes, phase } = useCocktailStore();

  const today = useMemo(() => new Date(), []);
  const currentSeason = getSeason(today);
  const dailyRecipe = useMemo(() => getDailyRecommendation(today), [today]);
  const specialDay = useMemo(() => getSpecialDayRecipe(today), [today]);
  const seasonalRecipes = useMemo(
    () => getSeasonalRecipes(currentSeason),
    [currentSeason],
  );

  const featuredRecipe: Recipe = specialDay.recipe || dailyRecipe;
  const isSpecial = !!specialDay.recipe;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "text-green-400 bg-green-400/10 border-green-400/30";
      case "medium":
        return "text-yellow-400 bg-yellow-400/10 border-yellow-400/30";
      case "hard":
        return "text-red-400 bg-red-400/10 border-red-400/30";
      default:
        return "text-gray-400";
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "简单";
      case "medium":
        return "中等";
      case "hard":
        return "困难";
      default:
        return difficulty;
    }
  };

  const getActionLabel = (action: string) => {
    switch (action) {
      case "shake":
        return "摇荡法";
      case "stir":
        return "搅拌法";
      case "build":
        return "直调法";
      default:
        return action;
    }
  };

  const handleStartMixing = (recipe: Recipe) => {
    if (phase !== "mixing") {
      selectRecipe(recipe.id);
    }
  };

  const dateStr = `${today.getFullYear()}年${today.getMonth() + 1}月${today.getDate()}日`;
  const weekDays = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
  const weekDayStr = weekDays[today.getDay()];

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

        <div className="shrink-0 px-6 py-4 border-b border-[#D4AF37]/20 bg-gradient-to-r from-[#2C1810]/50 via-[#1a0f0a]/50 to-[#2C1810]/50">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="w-7 h-7 text-[#D4AF37]" />
              <div>
                <h1 className="font-serif text-2xl text-[#D4AF37] tracking-wide">
                  每日推荐
                </h1>
                <p className="text-[#FFF8E7]/50 text-xs">
                  Daily Recommendation · {dateStr} {weekDayStr}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">
              <span className="text-xl">{getSeasonIcon(currentSeason)}</span>
              <span className="text-[#D4AF37] text-sm font-medium">
                {getSeasonLabel(currentSeason)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#D4AF37]/40">
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  background: `linear-gradient(135deg, ${featuredRecipe.color}20 0%, transparent 70%)`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#2C1810] via-[#1a0f0a]/95 to-[#0f0a07]" />

              {isSpecial && (
                <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#2C1810] text-xs font-bold shadow-lg">
                  <Award className="w-3.5 h-3.5" />
                  <span>{specialDay.reason}</span>
                </div>
              )}

              <div className="relative p-6 lg:p-8">
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
                  <div className="relative shrink-0">
                    <div className="w-36 h-36 lg:w-44 lg:h-44 rounded-full shadow-2xl border-4 border-[#D4AF37]/40 flex items-center justify-center animate-float">
                      <div
                        className="w-full h-full rounded-full shadow-inner"
                        style={{ backgroundColor: featuredRecipe.color }}
                      />
                    </div>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#2C1810] border border-[#D4AF37]/40">
                      <span className="text-[#D4AF37] text-xs">
                        {featuredRecipe.glassType === "cocktail"
                          ? "鸡尾酒杯"
                          : featuredRecipe.glassType === "highball"
                            ? "高球杯"
                            : featuredRecipe.glassType === "rocks"
                              ? "古典杯"
                              : "飓风杯"}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="font-serif text-3xl lg:text-4xl text-[#D4AF37]">
                        {featuredRecipe.name}
                      </h2>
                      {completedRecipes.includes(featuredRecipe.id) && (
                        <span className="px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-xs border border-green-500/30">
                          ✓ 已完成
                        </span>
                      )}
                    </div>
                    <p className="text-[#FFF8E7]/50 italic text-sm mb-4">
                      {featuredRecipe.nameEn}
                    </p>

                    <p className="text-[#FFF8E7]/80 leading-relaxed mb-4">
                      {featuredRecipe.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mb-5">
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full border ${getDifficultyColor(
                          featuredRecipe.difficulty,
                        )}`}
                      >
                        {getDifficultyLabel(featuredRecipe.difficulty)}
                      </span>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30">
                        {getActionLabel(featuredRecipe.action)}
                      </span>
                      {featuredRecipe.season && (
                        <span className="text-xs px-2.5 py-1 rounded-full bg-[#FFF8E7]/5 text-[#FFF8E7]/60 border border-[#FFF8E7]/10">
                          {getSeasonIcon(featuredRecipe.season)}{" "}
                          {getSeasonLabel(featuredRecipe.season)}
                        </span>
                      )}
                    </div>

                    <div className="bg-[#0f0a07]/60 rounded-xl p-4 mb-5 border border-[#D4AF37]/10">
                      <p className="text-[#D4AF37]/70 text-xs font-medium mb-3 uppercase tracking-wider">
                        配方配料
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {featuredRecipe.ingredients.map((ri) => {
                          const ing = ingredients.find(
                            (i) => i.id === ri.ingredientId,
                          );
                          return (
                            <div
                              key={ri.ingredientId}
                              className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#1a0f0a] border border-[#D4AF37]/10"
                            >
                              <span className="flex items-center gap-2 text-sm text-[#FFF8E7]">
                                <span className="text-lg">{ing?.icon}</span>
                                <span>{ing?.name}</span>
                              </span>
                              <span className="text-[#D4AF37] text-sm font-medium">
                                {ri.amount}ml
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleStartMixing(featuredRecipe)}
                        disabled={phase === "mixing"}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B8960C] text-[#2C1810] font-bold hover:shadow-lg hover:shadow-[#D4AF37]/30 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <Play className="w-5 h-5" />
                        <span>开始调制</span>
                      </button>
                      <div className="flex items-center gap-1.5 text-[#FFF8E7]/40 text-xs">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>每日更新 · 明天再来看看</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <Flame className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-serif text-xl text-[#D4AF37]">
                  {getSeasonLabel(currentSeason)}应季特调
                </h3>
                <div className="flex-1 h-px bg-gradient-to-r from-[#D4AF37]/30 to-transparent" />
                <span className="text-[#FFF8E7]/30 text-sm">
                  共 {seasonalRecipes.length} 款
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {seasonalRecipes.map((recipe: Recipe) => (
                  <div
                    key={recipe.id}
                    className="group relative bg-gradient-to-br from-[#1a0f0a] to-[#2C1810] rounded-xl border border-[#D4AF37]/20 overflow-hidden hover:border-[#D4AF37]/50 transition-all duration-300"
                  >
                    <div
                      className="h-24 relative"
                      style={{
                        background: `linear-gradient(135deg, ${recipe.color}40 0%, transparent 100%)`,
                      }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div
                          className="w-16 h-16 rounded-full shadow-inner border-2 border-white/10"
                          style={{ backgroundColor: recipe.color }}
                        />
                      </div>
                    </div>

                    <div className="p-4 pt-3">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <h4 className="font-serif text-[#FFF8E7] text-lg">
                            {recipe.name}
                          </h4>
                          <p className="text-[#D4AF37]/50 text-xs italic">
                            {recipe.nameEn}
                          </p>
                        </div>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full border ${getDifficultyColor(
                            recipe.difficulty,
                          )}`}
                        >
                          {getDifficultyLabel(recipe.difficulty)}
                        </span>
                      </div>

                      <p className="text-[#FFF8E7]/50 text-xs line-clamp-2 mb-3 mt-2">
                        {recipe.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex -space-x-1">
                          {recipe.ingredients.slice(0, 4).map((ri) => {
                            const ing = ingredients.find(
                              (i) => i.id === ri.ingredientId,
                            );
                            return (
                              <span
                                key={ri.ingredientId}
                                className="text-base"
                                title={ing?.name}
                              >
                                {ing?.icon}
                              </span>
                            );
                          })}
                        </div>

                        <button
                          onClick={() => handleStartMixing(recipe)}
                          disabled={phase === "mixing"}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-medium hover:bg-[#D4AF37] hover:text-[#2C1810] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <Play className="w-3 h-3" />
                          <span>调制</span>
                        </button>
                      </div>
                    </div>

                    {completedRecipes.includes(recipe.id) && (
                      <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                        <span className="text-[#fff] text-xs">✓</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <RefreshCw className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-serif text-xl text-[#D4AF37]">探索所有酒款</h3>
                <div className="flex-1 h-px bg-gradient-to-r from-[#D4AF37]/30 to-transparent" />
              </div>

              <div className="flex flex-wrap gap-2">
                {recipes
                  .filter((r: Recipe) => !r.isHidden)
                  .map((recipe: Recipe) => (
                    <button
                      key={recipe.id}
                      onClick={() => handleStartMixing(recipe)}
                      disabled={phase === "mixing"}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#1a0f0a] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/5 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <div
                        className="w-6 h-6 rounded-full shadow-inner"
                        style={{ backgroundColor: recipe.color }}
                      />
                      <span className="text-[#FFF8E7] text-sm">
                        {recipe.name}
                      </span>
                      {recipe.season && (
                        <span className="text-sm">
                          {getSeasonIcon(recipe.season)}
                        </span>
                      )}
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
