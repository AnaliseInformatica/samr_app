import { TPreload } from "./preload";

declare global {
  interface Window {
    electron: TPreload;
  }

  declare module "*.svg" {
    import { FC, SVGProps } from "react";
    const content: FC<SVGProps<SVGSVGElement>>;
    export default content;
  }

  declare module "*.jpg" {
    const src: string;
    export default src;
  }

  declare module "*.jpeg" {
    const src: string;
    export default src;
  }

  declare module "*.png" {
    const src: string;
    export default src;
  }

  declare module '*.css';
}
