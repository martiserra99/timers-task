import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "flex items-center justify-center gap-2 rounded-xl text-base font-medium transition-colors focus-visible:outline-none",
  {
    variants: {
      variant: {
        primary:
          "bg-indigo-500 text-white hover:bg-indigo-600 focus-visible:bg-indigo-600 active:bg-indigo-700 [&_svg]:stroke-white",
        secondary:
          "border border-neutral-200 bg-white text-neutral-950 hover:bg-neutral-50 focus-visible:bg-neutral-50 active:bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white dark:hover:bg-neutral-600 dark:focus-visible:bg-neutral-600 dark:active:bg-neutral-500 [&_svg]:stroke-neutral-900 dark:[&_svg]:stroke-white",
      },
      size: {
        normal: "h-12 px-6",
        icon: "size-10 [&_svg]:size-5",
      },
    },
  },
);
