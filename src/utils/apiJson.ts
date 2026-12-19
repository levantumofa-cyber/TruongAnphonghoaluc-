/**
 * Reads a JSON body from an /api response. When the platform answers first
 * (e.g. the Vercel Firewall rate limit returns an HTML 429 page), there is no
 * JSON body: return a friendly `{ error }` instead of throwing a parse error.
 */
export async function readApiJson<T extends object>(res: Response): Promise<T & { error?: string }> {
  const text = await res.text();
  try {
    return JSON.parse(text) as T & { error?: string };
  } catch {
    const error =
      res.status === 429
        ? 'Bạn đang gọi AI hơi nhanh. Vui lòng đợi khoảng một phút rồi thử lại nhé.'
        : res.ok
          ? 'Máy chủ trả về dữ liệu không đọc được. Vui lòng thử lại.'
          : 'Không thể kết nối gia sư AI lúc này. Vui lòng thử lại sau giây lát.';
    return { error } as T & { error?: string };
  }
}
