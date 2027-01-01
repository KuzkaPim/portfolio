import { type MouseEvent, useState } from 'react';

export interface PillRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export const useHoverPill = () => {
  const [pill, setPill] = useState<PillRect | null>(null);

  const showPill = ({ currentTarget }: MouseEvent<HTMLElement>) =>
    setPill({
      left: currentTarget.offsetLeft,
      top: currentTarget.offsetTop,
      width: currentTarget.offsetWidth,
      height: currentTarget.offsetHeight,
    });

  const hidePill = () => setPill(null);

  return { pill, showPill, hidePill };
};
