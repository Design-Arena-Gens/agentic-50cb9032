declare module "react-katex" {
  import type { CSSProperties, ReactNode } from "react";

  export interface KatexBaseProps {
    /**
     * KaTeX math string to render.
     */
    math: string;
    /**
     * Optional callback receiving HTML string produced by KaTeX.
     */
    onRender?: (html: string) => void;
    /**
     * Pass-through class name for the wrapper span/div.
     */
    className?: string;
    /**
     * Additional style declarations.
     */
    style?: CSSProperties;
    /**
     * When true, display math is rendered in display mode.
     */
    children?: ReactNode;
    /**
     * Allow raw text to be rendered while KaTeX is loading.
     */
    errorColor?: string;
  }

  export const InlineMath: React.FC<KatexBaseProps>;
  export const BlockMath: React.FC<KatexBaseProps>;
}
