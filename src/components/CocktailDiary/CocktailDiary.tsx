import { useState, useRef } from "react";
import { DiaryEntry, Recipe, AddedIngredient } from "../../types";
import { useCocktailStore } from "../../store/useCocktailStore";
import { recipes, ingredients } from "../../data/recipes";
import { formatDate, formatDateShort } from "../../utils/season";
import NavBar from "../NavBar/NavBar";
import {
  Plus,
  X,
  Star,
  Trash2,
  Edit2,
  Save,
  Camera,
  ChevronDown,
  ChevronUp,
  BookOpen,
} from "lucide-react";

export default function CocktailDiary() {
  const { diaryEntries, addDiaryEntry, updateDiaryEntry, deleteDiaryEntry } =
    useCocktailStore();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedRecipeId, setSelectedRecipeId] = useState("");
  const [notes, setNotes] = useState("");
  const [rating, setRating] = useState(5);
  const [photo, setPhoto] = useState<string | undefined>(undefined);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const visibleRecipes = recipes.filter((r: Recipe) => !r.isHidden);

  const resetForm = () => {
    setSelectedRecipeId("");
    setNotes("");
    setRating(5);
    setPhoto(undefined);
    setEditingId(null);
    setShowForm(false);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (!selectedRecipeId) return;

    const recipe = recipes.find((r) => r.id === selectedRecipeId);
    if (!recipe) return;

    const addedIngredients: AddedIngredient[] = recipe.ingredients.map((ri, idx) => {
      const ing = ingredients.find((i) => i.id === ri.ingredientId);
      return {
        id: ri.ingredientId,
        name: ing?.name || "",
        nameEn: ing?.nameEn || "",
        type: ing?.type || "other",
        color: ing?.color || "#FFFFFF",
        icon: ing?.icon || "🍸",
        defaultAmount: ing?.defaultAmount || 0,
        amount: ri.amount,
        order: idx,
      };
    });

    if (editingId) {
      updateDiaryEntry(editingId, { notes, rating, photo });
    } else {
      addDiaryEntry({
        recipeId: recipe.id,
        recipeName: recipe.name,
        recipeNameEn: recipe.nameEn,
        notes,
        rating,
        photo,
        ingredients: addedIngredients,
      });
    }

    resetForm();
  };

  const startEdit = (entry: DiaryEntry) => {
    setEditingId(entry.id);
    setSelectedRecipeId(entry.recipeId);
    setNotes(entry.notes);
    setRating(entry.rating);
    setPhoto(entry.photo);
    setShowForm(true);
  };

  const groupedByMonth = diaryEntries.reduce((acc, entry) => {
    const d = new Date(entry.createdAt);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(entry);
    return acc;
  }, {} as Record<string, DiaryEntry[]>);

  const monthLabels = (key: string) => {
    const [year, month] = key.split("-");
    return `${year}年${parseInt(month)}月`;
  };

  return (
    <div className="h-screen bg-[#0f0a07] text-[#FFF8E7] overflow-hidden relative">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,0,0,0.15),transparent_60%)]" />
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
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="w-7 h-7 text-[#D4AF37]" />
              <div>
                <h1 className="font-serif text-2xl text-[#D4AF37] tracking-wide">
                  调酒日记
                </h1>
                <p className="text-[#FFF8E7]/50 text-xs">
                  Cocktail Diary · 记录每一次创作
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4AF37] text-[#2C1810] font-medium hover:bg-[#E5C158] transition-all duration-200 shadow-lg shadow-[#D4AF37]/20"
            >
              <Plus className="w-4 h-4" />
              <span>添加记录</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="max-w-4xl mx-auto">
            {diaryEntries.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-96 text-center">
                <div className="text-6xl mb-4 opacity-30">📔</div>
                <p className="text-[#FFF8E7]/50 font-serif text-lg mb-2">
                  还没有调酒记录
                </p>
                <p className="text-[#FFF8E7]/30 text-sm mb-6">
                  开始记录你的每一杯创作吧
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg border-2 border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>写下第一篇日记</span>
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                {Object.entries(groupedByMonth).map(([month, entries]) => (
                  <div key={month}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 border-2 border-[#D4AF37]/30 flex items-center justify-center">
                        <span className="text-[#D4AF37] font-serif text-sm font-bold">
                          {month.split("-")[1]}
                        </span>
                      </div>
                      <h2 className="font-serif text-lg text-[#D4AF37]">
                        {monthLabels(month)}
                      </h2>
                      <div className="flex-1 h-px bg-gradient-to-r from-[#D4AF37]/30 to-transparent" />
                      <span className="text-[#FFF8E7]/30 text-sm">
                        {entries.length} 篇
                      </span>
                    </div>

                    <div className="relative ml-6 pl-6 border-l-2 border-[#D4AF37]/15 space-y-4">
                      {entries.map((entry, idx) => {
                        const recipe = recipes.find(
                          (r) => r.id === entry.recipeId,
                        );
                        const isExpanded = expandedId === entry.id;

                        return (
                          <div key={entry.id} className="relative">
                            <div className="absolute -left-[31px] top-5 w-3 h-3 rounded-full bg-[#D4AF37] border-2 border-[#0f0a07] shadow-[0_0_8px_rgba(212,175,55,0.5)]" />
                            <div className="absolute -left-[42px] top-14 text-[10px] text-[#FFF8E7]/40 whitespace-nowrap rotate-0">
                              {formatDateShort(entry.createdAt)}
                            </div>

                            <div className="bg-gradient-to-br from-[#1a0f0a] to-[#2C1810] rounded-xl border border-[#D4AF37]/20 overflow-hidden hover:border-[#D4AF37]/40 transition-all duration-300">
                              <div className="p-4">
                                <div className="flex items-start justify-between gap-3 mb-3">
                                  <div className="flex items-center gap-3">
                                    <div
                                      className="w-12 h-12 rounded-full shadow-inner border border-white/10 shrink-0"
                                      style={{
                                        backgroundColor: recipe?.color || "#888",
                                      }}
                                    />
                                    <div>
                                      <h3 className="font-serif text-[#FFF8E7] text-lg">
                                        {entry.recipeName}
                                      </h3>
                                      <p className="text-[#D4AF37]/60 text-xs italic">
                                        {entry.recipeNameEn}
                                      </p>
                                      <p className="text-[#FFF8E7]/40 text-xs mt-1">
                                        {formatDate(entry.createdAt)}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-0.5">
                                      {[1, 2, 3, 4, 5].map((n) => (
                                        <Star
                                          key={n}
                                          className={`w-4 h-4 ${
                                            n <= entry.rating
                                              ? "text-[#D4AF37] fill-[#D4AF37]"
                                              : "text-[#FFF8E7]/20"
                                          }`}
                                        />
                                      ))}
                                    </div>
                                  </div>
                                </div>

                                {entry.photo && (
                                  <div className="mb-3 rounded-lg overflow-hidden">
                                    <img
                                      src={entry.photo}
                                      alt={entry.recipeName}
                                      className="w-full h-48 object-cover"
                                    />
                                  </div>
                                )}

                                {entry.notes && (
                                  <div className="bg-[#0f0a07]/50 rounded-lg p-3 mb-2">
                                    <p className="text-[#FFF8E7]/70 text-sm leading-relaxed whitespace-pre-wrap">
                                      {entry.notes}
                                    </p>
                                  </div>
                                )}

                                <div className="flex items-center justify-between pt-2">
                                  <button
                                    onClick={() =>
                                      setExpandedId(
                                        isExpanded ? null : entry.id,
                                      )
                                    }
                                    className="flex items-center gap-1 text-xs text-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors"
                                  >
                                    {isExpanded ? (
                                      <>
                                        <ChevronUp className="w-3.5 h-3.5" />
                                        收起配料
                                      </>
                                    ) : (
                                      <>
                                        <ChevronDown className="w-3.5 h-3.5" />
                                        查看配料
                                      </>
                                    )}
                                  </button>

                                  <div className="flex items-center gap-1">
                                    <button
                                      onClick={() => startEdit(entry)}
                                      className="p-2 rounded-lg text-[#FFF8E7]/40 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all"
                                    >
                                      <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                      onClick={() => deleteDiaryEntry(entry.id)}
                                      className="p-2 rounded-lg text-[#FFF8E7]/40 hover:text-red-400 hover:bg-red-400/10 transition-all"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </div>

                                {isExpanded && entry.ingredients.length > 0 && (
                                  <div className="mt-3 pt-3 border-t border-[#D4AF37]/10">
                                    <p className="text-[#FFF8E7]/40 text-xs mb-2">
                                      使用配料：
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                      {entry.ingredients.map((ing) => (
                                        <span
                                          key={ing.id}
                                          className="text-xs px-2 py-1 rounded-full bg-[#D4AF37]/10 text-[#D4AF37]/70 border border-[#D4AF37]/20"
                                        >
                                          {ing.icon} {ing.name} {ing.amount}ml
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-gradient-to-br from-[#1a0f0a] to-[#2C1810] rounded-2xl border-2 border-[#D4AF37]/30 shadow-2xl shadow-[#D4AF37]/10 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#D4AF37]/20">
              <h3 className="font-serif text-xl text-[#D4AF37]">
                {editingId ? "编辑日记" : "添加调酒记录"}
              </h3>
              <button
                onClick={resetForm}
                className="p-1.5 rounded-lg text-[#FFF8E7]/50 hover:text-[#FFF8E7] hover:bg-[#FFF8E7]/10 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-[#FFF8E7]/70 text-sm font-medium mb-2">
                  选择鸡尾酒
                </label>
                <select
                  value={selectedRecipeId}
                  onChange={(e) => setSelectedRecipeId(e.target.value)}
                  disabled={!!editingId}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#0f0a07] border-2 border-[#D4AF37]/20 text-[#FFF8E7] focus:border-[#D4AF37] focus:outline-none transition-colors disabled:opacity-50"
                >
                  <option value="">请选择...</option>
                  {visibleRecipes.map((r: Recipe) => (
                    <option key={r.id} value={r.id}>
                      {r.name} ({r.nameEn})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#FFF8E7]/70 text-sm font-medium mb-2">
                  评分
                </label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      onClick={() => setRating(n)}
                      className="p-1 transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          n <= rating
                            ? "text-[#D4AF37] fill-[#D4AF37]"
                            : "text-[#FFF8E7]/20"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[#FFF8E7]/70 text-sm font-medium mb-2">
                  照片
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                {photo ? (
                  <div className="relative rounded-lg overflow-hidden">
                    <img
                      src={photo}
                      alt="Preview"
                      className="w-full h-40 object-cover"
                    />
                    <button
                      onClick={() => setPhoto(undefined)}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-8 rounded-lg border-2 border-dashed border-[#D4AF37]/30 flex flex-col items-center justify-center gap-2 text-[#FFF8E7]/40 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all"
                  >
                    <Camera className="w-8 h-8" />
                    <span className="text-sm">点击上传照片</span>
                  </button>
                )}
              </div>

              <div>
                <label className="block text-[#FFF8E7]/70 text-sm font-medium mb-2">
                  心得笔记
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="记录这次调酒的感受、创新点、下次改进方向..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-[#0f0a07] border-2 border-[#D4AF37]/20 text-[#FFF8E7] placeholder-[#FFF8E7]/20 focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-[#D4AF37]/20 bg-[#0f0a07]/50">
              <button
                onClick={resetForm}
                className="px-4 py-2 rounded-lg text-[#FFF8E7]/60 hover:text-[#FFF8E7] hover:bg-[#FFF8E7]/10 transition-all"
              >
                取消
              </button>
              <button
                onClick={handleSubmit}
                disabled={!selectedRecipeId}
                className="flex items-center gap-2 px-5 py-2 rounded-lg bg-[#D4AF37] text-[#2C1810] font-medium hover:bg-[#E5C158] transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-[#D4AF37]/20"
              >
                <Save className="w-4 h-4" />
                <span>{editingId ? "保存修改" : "添加记录"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
