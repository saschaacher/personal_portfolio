import type { ComponentProps } from "react";

export const AnimatedBorderButton = ({
  children,
  ...props
}: ComponentProps<"button">) => {
  return (
    <button
      {...props}
      className="relative bg-transparent border border-border 
        text-foreground hover:border-primary/50 transition-all 
        duration-1000 focus:outline-none focus-visible:ring-2 
        focus-visible:ring-primary focus-visible:ring-offset-2 
        disabled:opacity-50 disabled:cursor-not-allowed group 
        px-8 py-4 text-lg font-medium rounded-full overflow-visible 
        animated-border"
    >
      {/* Animated SVG border. The size container lets the rect's corner radius
          be half the button's height (50cqh), matching rounded-full. */}
      <span className="absolute inset-0 pointer-events-none [container-type:size]">
        <svg className="absolute inset-0 w-full h-full overflow-visible">
          {/* pathLength keeps the dash values valid at any button size */}
          <rect
            width="100%"
            height="100%"
            style={{ rx: "50cqh" }}
            pathLength={462}
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="2"
            strokeDasharray="400 550"
            strokeDashoffset="400"
            className="animated-border-path"
          />
        </svg>
      </span>
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};
