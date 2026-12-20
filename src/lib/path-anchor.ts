/** Mốc trên Lộ trình: id của nút bài / truyện / kiểm tra chặng, để quay về đúng chỗ vừa học. */
// slug bài ("bai-3-quoc-tich", "hsk2-bai-1-…") và truyện ("truyen-1-…") đã là duy nhất, dùng luôn làm id
export const lessonAnchor = (slug: string) => slug;
export const storyAnchor = (slug: string) => slug;
export const testAnchor = (unitId: string) => `kiem-tra-${unitId}`;

/** Link về Lộ trình, cuộn tới mốc và làm sáng nút đó */
export const pathHref = (anchor: string) => `/hoc#${anchor}`;
