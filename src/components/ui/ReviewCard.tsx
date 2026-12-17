import { motion } from "framer-motion";
import { Star } from "lucide-react";

export interface TextReview {
  id: string;
  company?: string;
  companyIcon?: "fiverr" | "denmark" | "waveless" | "goodwell" | "ollio";
  rating: string;
  /** Numeric star fill out of 5 (5 = five full stars, 4.9 = four and a half). */
  stars?: number;
  quote: string;
  author: string;
  role: string;
  avatar: string;
  /** Which part of the photo to keep in frame when cropped to the square avatar. */
  avatarPosition?: "top" | "center";
}

/** Five stars, filled up to `filled` (e.g. 5 = all full, 4.9 = last one half). */
export function StarRow({
  size = 13,
  color = "#fe4800",
  filled = 4.5,
}: {
  size?: number;
  color?: string;
  filled?: number;
}) {
  return (
    <div className="flex items-center gap-[2px]" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => {
        const amount = Math.max(0, Math.min(1, filled - i));

        if (amount >= 1) {
          return (
            <Star
              key={i}
              style={{ width: size, height: size }}
              className="shrink-0"
              fill={color}
              color={color}
              strokeWidth={0}
            />
          );
        }

        return (
          <span
            key={i}
            className="relative inline-block shrink-0"
            style={{ width: size, height: size }}
          >
            <Star
              style={{ width: size, height: size }}
              className="absolute inset-0 text-slate-300"
              fill="currentColor"
              strokeWidth={0}
            />
            {amount > 0 && (
              <span
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: size * amount }}
              >
                <Star
                  style={{ width: size, height: size }}
                  fill={color}
                  color={color}
                  strokeWidth={0}
                />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export function ReviewCard({ review, index }: { review: TextReview; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="h-full rounded-[24px] bg-[#d0d4d9] p-2 flex flex-col gap-2 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.03)] border border-slate-100/80 hover:bg-[#c8cdd3] transition-colors"
    >
      {/* White section: rating stars on the left, quote text */}
      <div className="p-[10px] flex flex-1 flex-col rounded-[18px] bg-white">
        {/* Top: stars on the left, numeric rating on the right */}
        <div className="flex items-center justify-between gap-2">
          <StarRow size={13} filled={review.stars ?? 4.5} />
          <span className="font-heading font-semibold text-[13px] sm:text-[14px] text-slate-800">
            {review.rating}
          </span>
        </div>

        {/* Body quote */}
        <p className="my-4 font-body text-[13.5px] sm:text-[14.5px] text-slate-600 leading-relaxed font-normal">
          {review.quote}
        </p>
      </div>

      {/* Reviewer info (in the grey frame): avatar/name/role on left, quotation glyph on right */}
      <div className="mt-auto px-1.5 pb-1 flex items-center gap-3">
        <div className="aspect-square h-12 w-12 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-[12px] border border-slate-200/60">
          <img
            src={review.avatar}
            alt={review.author}
            loading="lazy"
            className={`h-full w-full object-cover ${
              review.avatarPosition === "top" ? "object-top" : "object-center"
            }`}
            style={
              review.avatarPosition === "top"
                ? { transform: "scale(1.8)", transformOrigin: "top center" }
                : undefined
            }
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-heading font-semibold text-sm sm:text-[15px] text-[#0d1a2b] leading-snug truncate">
            {review.author}
          </div>
          <div className="font-body text-xs sm:text-[13px] text-slate-500 font-normal truncate mt-0.5">
            {review.role || "Verified Client"}
          </div>
        </div>
        <svg
          width="26"
          height="20"
          viewBox="0 0 30 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          className="text-slate-400 shrink-0"
          aria-hidden="true"
        >
          <path d="M12.8571 0V12.8571H6.42857C6.42857 16.4057 9.30857 19.2857 12.8571 19.2857V24C6.71143 24 1.71429 19.0029 1.71429 12.8571C1.71429 5.82857 6.71143 0 12.8571 0ZM30 0V12.8571H23.5714C23.5714 16.4057 26.4514 19.2857 30 19.2857V24C23.8543 24 18.8571 19.0029 18.8571 12.8571C18.8571 5.82857 23.8543 0 30 0Z" />
        </svg>
      </div>
    </motion.div>
  );
}

export default ReviewCard;
