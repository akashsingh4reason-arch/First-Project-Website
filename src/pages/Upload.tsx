import { useState } from "react";
import { useNavigate } from "react-router";
import { trpc } from "@/providers/trpc";
import { useAuth } from "@/hooks/useAuth";
import { Upload as UploadIcon, Plus, X, FileImage } from "lucide-react";
import { toast } from "sonner";
import Footer from "@/sections/Footer";

export default function Upload() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const utils = trpc.useUtils();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [developer, setDeveloper] = useState("");
  const [publisher, setPublisher] = useState("");
  const [price, setPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createGame = trpc.game.create.useMutation({
    onSuccess: () => {
      utils.game.list.invalidate();
      toast.success("Game uploaded successfully!");
      navigate("/");
    },
    onError: (err) => {
      toast.error(err.message || "Failed to upload game");
      setIsSubmitting(false);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !developer || !publisher || !price || !coverImage) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    createGame.mutate({
      title,
      slug,
      description,
      developer,
      publisher,
      price: parseFloat(price),
      discountPrice: discountPrice ? parseFloat(discountPrice) : undefined,
      coverImage,
      bannerImage: coverImage,
      fileSize: fileSize || undefined,
      featured: false,
      trending: false,
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] pt-20">
        <div className="max-w-2xl mx-auto px-6 py-20 text-center">
          <UploadIcon className="w-16 h-16 text-[#64748B] mx-auto mb-4" />
          <h1 className="font-['Orbitron'] text-2xl font-bold text-white mb-2">
            Sign in to upload games
          </h1>
          <p className="text-[#A0AEC0] mb-6">
            You need to be signed in to upload your games to GameVault
          </p>
          <button
            onClick={() => navigate("/login")}
            className="px-6 py-3 bg-gradient-to-r from-[#7B2FF7] to-[#00D4FF] text-white font-semibold rounded-full hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] transition-all"
          >
            Sign In
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] pt-20">
      <div className="max-w-3xl mx-auto px-6 pb-20">
        <div className="mb-8">
          <h1 className="font-['Orbitron'] text-3xl sm:text-4xl font-bold text-white mb-2">
            Upload Your Game
          </h1>
          <p className="text-[#A0AEC0]">
            Share your creation with the GameVault community
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-[#16213E]/50 rounded-2xl p-6 sm:p-8 border border-white/5"
        >
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Game Title <span className="text-[#FF0080]">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter your game title"
              required
              className="w-full bg-[#0F1923] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#64748B] focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Description <span className="text-[#FF0080]">*</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell players about your game..."
              rows={5}
              required
              className="w-full bg-[#0F1923] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#64748B] focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all resize-none"
            />
          </div>

          {/* Developer & Publisher */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Developer <span className="text-[#FF0080]">*</span>
              </label>
              <input
                type="text"
                value={developer}
                onChange={(e) => setDeveloper(e.target.value)}
                placeholder="Studio name"
                required
                className="w-full bg-[#0F1923] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#64748B] focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Publisher <span className="text-[#FF0080]">*</span>
              </label>
              <input
                type="text"
                value={publisher}
                onChange={(e) => setPublisher(e.target.value)}
                placeholder="Publisher name"
                required
                className="w-full bg-[#0F1923] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#64748B] focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all"
              />
            </div>
          </div>

          {/* Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Price ($) <span className="text-[#FF0080]">*</span>
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="29.99"
                min="0"
                step="0.01"
                required
                className="w-full bg-[#0F1923] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#64748B] focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Discount Price ($) <span className="text-[#64748B]">(optional)</span>
              </label>
              <input
                type="number"
                value={discountPrice}
                onChange={(e) => setDiscountPrice(e.target.value)}
                placeholder="19.99"
                min="0"
                step="0.01"
                className="w-full bg-[#0F1923] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#64748B] focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all"
              />
            </div>
          </div>

          {/* Cover Image */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Cover Image URL <span className="text-[#FF0080]">*</span>
            </label>
            <div className="flex gap-3">
              <input
                type="url"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="https://example.com/cover.jpg"
                required
                className="flex-1 bg-[#0F1923] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#64748B] focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all"
              />
            </div>
            {coverImage && (
              <div className="mt-3 relative w-32 h-44 rounded-lg overflow-hidden border border-white/10">
                <img
                  src={coverImage}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={() => setCoverImage("")}
                />
                <button
                  type="button"
                  onClick={() => setCoverImage("")}
                  className="absolute top-1 right-1 p-1 rounded-full bg-black/60 text-white hover:bg-black/80"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>

          {/* File Size */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              File Size <span className="text-[#64748B]">(optional)</span>
            </label>
            <input
              type="text"
              value={fileSize}
              onChange={(e) => setFileSize(e.target.value)}
              placeholder="e.g. 45 GB"
              className="w-full bg-[#0F1923] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#64748B] focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all"
            />
          </div>

          {/* Submit */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-[#7B2FF7] to-[#00D4FF] text-white font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] transition-all disabled:opacity-50 flex items-center justify-center gap-2 text-lg"
            >
              <UploadIcon className="w-5 h-5" />
              {isSubmitting ? "Uploading..." : "Upload Game"}
            </button>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
}
