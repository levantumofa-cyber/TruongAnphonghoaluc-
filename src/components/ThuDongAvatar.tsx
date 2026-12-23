export type ThuDongPose = 'vui' | 'suynghi' | 'khen' | 'nhac';

interface ThuDongAvatarProps {
  pose: ThuDongPose;
  /** Size, border and background classes; the picture itself is transparent. */
  className?: string;
  /** "mat" is a close-up of the face for small circles, "nguoi" shows the hands and props. */
  crop?: 'mat' | 'nguoi';
}

/** 书童 "Thư đồng" picture. Decorative: the text beside it always carries the meaning. */
export default function ThuDongAvatar({ pose, className = '', crop = 'mat' }: ThuDongAvatarProps) {
  return (
    <img
      src={`/assets/thudong/${pose}${crop === 'mat' ? '-mat' : ''}.webp`}
      alt=""
      aria-hidden="true"
      draggable={false}
      data-thu-dong-pose={pose}
      className={`shrink-0 select-none object-contain ${className}`}
    />
  );
}
