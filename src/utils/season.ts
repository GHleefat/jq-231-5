import { Season, Recipe } from "../types";
import { recipes } from "../data/recipes";

export function getSeason(date: Date = new Date()): Season {
  const month = date.getMonth();
  if (month >= 2 && month <= 4) return "spring";
  if (month >= 5 && month <= 7) return "summer";
  if (month >= 8 && month <= 10) return "autumn";
  return "winter";
}

export function getSeasonLabel(season: Season): string {
  switch (season) {
    case "spring":
      return "春季";
    case "summer":
      return "夏季";
    case "autumn":
      return "秋季";
    case "winter":
      return "冬季";
    case "all":
      return "四季";
    default:
      return season;
  }
}

export function getSeasonIcon(season: Season): string {
  switch (season) {
    case "spring":
      return "🌸";
    case "summer":
      return "☀️";
    case "autumn":
      return "🍂";
    case "winter":
      return "❄️";
    case "all":
      return "🌍";
    default:
      return "🍸";
  }
}

export function getSeasonalRecipes(season: Season): Recipe[] {
  return recipes.filter(
    (r) => !r.isHidden && (r.season === season || r.season === "all"),
  );
}

export function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function getDailyRecommendation(date: Date = new Date()): Recipe {
  const season = getSeason(date);
  const seasonal = getSeasonalRecipes(season);
  const pool = seasonal.length > 0 ? seasonal : recipes.filter((r) => !r.isHidden);

  const seed =
    date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  const idx = Math.floor(seededRandom(seed) * pool.length);
  return pool[idx];
}

export function getSpecialDayRecipe(date: Date = new Date()): {
  recipe: Recipe | null;
  reason: string;
} {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if (month === 12 && day === 25) {
    const recipe = recipes.find((r) => r.id === "manhattan");
    if (recipe) return { recipe, reason: "圣诞特别推荐" };
  }
  if (month === 2 && day === 14) {
    const recipe = recipes.find((r) => r.id === "cosmopolitan");
    if (recipe) return { recipe, reason: "情人节浪漫之选" };
  }
  if (month === 7 && day === 4) {
    const recipe = recipes.find((r) => r.id === "mojito");
    if (recipe) return { recipe, reason: "夏日派对特饮" };
  }
  if (month === 10 && day === 31) {
    const recipe = recipes.find((r) => r.id === "bloody-mary");
    if (recipe) return { recipe, reason: "万圣节约会特饮" };
  }
  if (month === 1 && day === 1) {
    const recipe = recipes.find((r) => r.id === "martini");
    if (recipe) return { recipe, reason: "新年优雅开启" };
  }

  return { recipe: null, reason: "" };
}

export function formatDate(timestamp: number): string {
  const d = new Date(timestamp);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const hour = String(d.getHours()).padStart(2, "0");
  const minute = String(d.getMinutes()).padStart(2, "0");
  return `${year}-${month}-${day} ${hour}:${minute}`;
}

export function formatDateShort(timestamp: number): string {
  const d = new Date(timestamp);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${month}/${day}`;
}
