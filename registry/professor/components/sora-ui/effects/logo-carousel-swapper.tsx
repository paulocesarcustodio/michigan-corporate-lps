// Source: Sora UI official registry, MIT — https://ui.soralabs.studio/motion/logo-carousel-swapper
// biome-ignore-all lint/performance/noImgElement: Motion animates filter, opacity, and y on native img elements.
// biome-ignore-all lint/correctness/useImageSize: Slot containers use fixed dimensions; logos are object-contain.
// biome-ignore-all lint/suspicious/noArrayIndexKey: Column slots are fixed-position and never reorder.
"use client";

import { cn } from "../../../lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  type ComponentPropsWithoutRef,
  type ReactNode,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const DEFAULT_INTERVAL_MS = 3000;
const DEFAULT_STAGGER_S = 0.14;
const DEFAULT_COLUMNS = 4;
const EXIT_DURATION_S = 0.3;
const ENTER_DURATION_S = 0.42;
/** Opacity-only crossfade when `prefers-reduced-motion: reduce`. */
const REDUCED_MOTION_FADE_DURATION_S = 0.35;

const MOTION_BLUR = "blur(3px)";

/** Minimum rendered logo footprint on narrow viewports (72×76px). */
const MOBILE_LOGO_SIZE_CLASSES =
  "max-sm:h-[76px] max-sm:min-h-[76px] max-sm:w-[72px] max-sm:min-w-[72px] max-sm:max-h-[76px] max-sm:max-w-[72px]";

type LogoCarouselSize = "default" | "lg" | "sm";

/** Vertical travel per size — kept within slot height when combined with overflow clipping. */
const MOTION_OFFSET_Y = {
  default: { enter: 18, exit: -18 },
  lg: { enter: 14, exit: -14 },
  sm: { enter: 14, exit: -14 },
} as const satisfies Record<LogoCarouselSize, { enter: number; exit: number }>;

function motionOffsetForSize(
  size: VariantProps<typeof logoCarouselSwapperSlotVariants>["size"]
) {
  return MOTION_OFFSET_Y[(size ?? "default") as LogoCarouselSize];
}

function enterFrom(offsetY: number) {
  return {
    filter: MOTION_BLUR,
    opacity: 0,
    y: offsetY,
    z: 0,
  } as const;
}

const ENTER_TO = {
  filter: "blur(0px)",
  opacity: 1,
  y: 0,
  z: 0,
} as const;

function exitTo(offsetY: number) {
  return {
    filter: MOTION_BLUR,
    opacity: 0,
    y: offsetY,
    z: 0,
  } as const;
}

/** GSAP power3.in — accelerates out quickly. */
const EXIT_EASE = [0.55, 0.055, 0.675, 0.19] as const;
/** GSAP power4.out — snappy approach, soft landing. */
const ENTER_EASE = [0.165, 0.84, 0.44, 1] as const;

const logoCarouselSwapperVariants = cva("w-full max-w-full overflow-hidden", {
  variants: {
    align: {
      center: "",
      end: "",
      start: "",
    },
    size: {
      default: "",
      lg: "",
      sm: "",
    },
  },
  defaultVariants: {
    align: "center",
    size: "default",
  },
});

const logoCarouselSwapperRowVariants = cva(
  [
    "grid w-full min-w-0 max-w-full grid-cols-2 items-center overflow-hidden py-4",
    "sm:flex sm:flex-row sm:py-6 md:py-8",
  ].join(" "),
  {
    variants: {
      align: {
        center: "justify-items-center sm:justify-center",
        end: "justify-items-end sm:justify-end",
        start: "justify-items-start sm:justify-start",
      },
      size: {
        default: "gap-3 sm:gap-6 md:gap-10",
        lg: "gap-3 sm:gap-8 md:gap-12",
        sm: "gap-2 sm:gap-4 md:gap-6",
      },
    },
    defaultVariants: {
      align: "center",
      size: "default",
    },
  }
);

const logoCarouselSwapperSlotVariants = cva(
  [
    "relative isolate grid place-items-center overflow-hidden",
    "max-sm:h-[76px] max-sm:min-h-[76px] max-sm:w-full",
    "sm:min-w-0 sm:flex-1 sm:basis-0",
  ].join(" "),
  {
    variants: {
      size: {
        default: "sm:h-14 md:h-16",
        lg: "sm:h-16 md:h-20",
        sm: "sm:h-12 md:h-14",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

const logoCarouselSwapperMotionLayerVariants = cva(
  "absolute inset-0 grid place-items-center will-change-[transform,opacity,filter] [transform:translateZ(0)]"
);

const logoCarouselSwapperImageVariants = cva(
  [
    "pointer-events-none select-none object-contain",
    MOBILE_LOGO_SIZE_CLASSES,
    "sm:max-h-[70%] sm:w-auto sm:max-w-[80%]",
  ].join(" "),
  {
    variants: {
      monochrome: {
        false: "",
        true: "brightness-0 dark:invert",
      },
      size: {
        default: "sm:max-h-8 md:max-h-10",
        lg: "sm:max-h-10 md:max-h-12",
        sm: "sm:max-h-7 md:max-h-8",
      },
    },
    defaultVariants: {
      monochrome: false,
      size: "default",
    },
  }
);

export interface LogoCarouselSwapperItem {
  alt: string;
  src: string;
}

/** Null entries reserve empty positions for alternating mosaic compositions. */
export type LogoCarouselSwapperRow = (LogoCarouselSwapperItem | null)[];

export interface LogoCarouselSwapperProps
  extends Omit<ComponentPropsWithoutRef<"div">, "children">,
    VariantProps<typeof logoCarouselSwapperVariants> {
  columns?: number;
  interval?: number;
  monochrome?: boolean;
  paused?: boolean;
  rows: LogoCarouselSwapperRow[];
  slotBackground?: ReactNode | ((slotIndex: number) => ReactNode);
  stagger?: number;
}

function normalizeRows(
  rows: LogoCarouselSwapperRow[],
  columns: number
): LogoCarouselSwapperRow[] {
  return rows
    .map((row) => {
      const next = row.slice(0, columns);

      while (next.length < columns) {
        next.push(null);
      }

      return next;
    })
    .filter((row) => row.length === columns && row.every((item) => item === null || item.src));
}

interface LogoSlotProps {
  columnIndex: number;
  enterOrder: number;
  exitOrder: number;
  item: LogoCarouselSwapperItem | null;
  monochrome: boolean;
  onExitComplete: (columnIndex: number) => void;
  reduceMotion: boolean | null;
  size: VariantProps<typeof logoCarouselSwapperSlotVariants>["size"];
  slotBackground?: ReactNode;
  stagger: number;
}

const LogoSlot = memo(function LogoSlot({
  columnIndex,
  enterOrder,
  exitOrder,
  item,
  monochrome,
  onExitComplete,
  reduceMotion,
  size,
  slotBackground,
  stagger,
}: LogoSlotProps) {
  const exitDelay = exitOrder * stagger;
  // The parent already waits for every exit; only stagger the entering logos.
  const enterDelay = enterOrder * stagger;
  const { enter: enterOffsetY, exit: exitOffsetY } = motionOffsetForSize(size);

  if (reduceMotion) {
    return (
      <div className={logoCarouselSwapperSlotVariants({ size })} data-logo-slot>
        {slotBackground}
        {item && (
          <img
            alt={item.alt}
            className={logoCarouselSwapperImageVariants({ monochrome, size })}
            draggable={false}
            src={item.src}
          />
        )}
      </div>
    );
  }

  return (
    <div className={logoCarouselSwapperSlotVariants({ size })} data-logo-slot>
      {slotBackground}
      <div className="absolute inset-0 overflow-hidden" data-logo-content>
        <AnimatePresence
          initial={false}
          mode="sync"
          onExitComplete={() => onExitComplete(columnIndex)}
        >
          {item && <motion.div
            animate={{
              ...ENTER_TO,
              transition: {
                delay: enterDelay,
                duration: ENTER_DURATION_S,
                ease: ENTER_EASE,
              },
            }}
            className={logoCarouselSwapperMotionLayerVariants()}
            exit={{
              ...exitTo(exitOffsetY),
              transition: {
                delay: exitDelay,
                duration: EXIT_DURATION_S,
                ease: EXIT_EASE,
              },
            }}
            initial={enterFrom(enterOffsetY)}
            key={item.src}
          >
            <img
              alt={item.alt}
              className={logoCarouselSwapperImageVariants({ monochrome, size })}
              draggable={false}
              src={item.src}
            />
          </motion.div>}
        </AnimatePresence>
      </div>
    </div>
  );
});

export function LogoCarouselSwapper({
  align,
  className,
  columns = DEFAULT_COLUMNS,
  interval = DEFAULT_INTERVAL_MS,
  monochrome = false,
  paused = false,
  rows,
  size,
  slotBackground,
  stagger = DEFAULT_STAGGER_S,
  ...props
}: LogoCarouselSwapperProps) {
  const [rowIndex, setRowIndex] = useState(0);
  const [departing, setDeparting] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const exitingSlots = useRef(new Set<number>());
  const reduceMotion = useReducedMotion();

  const normalizedRows = useMemo(
    () => normalizeRows(rows, columns),
    [columns, rows]
  );
  const slotBackgrounds = useMemo(() => Array.from({ length: columns }, (_, index) =>
    typeof slotBackground === "function" ? slotBackground(index) : slotBackground
  ), [columns, slotBackground]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let inView = false;
    const sync = () => setActive(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, { rootMargin: '120px' });
    observer.observe(root);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  const currentRow = normalizedRows[rowIndex] ?? [];
  const nextRow = normalizedRows[(rowIndex + 1) % normalizedRows.length] ?? [];
  const previousRow = normalizedRows[
    (rowIndex - 1 + normalizedRows.length) % normalizedRows.length
  ] ?? [];
  const outgoingSlots = currentRow.flatMap((item, index) =>
    item && item.src !== nextRow[index]?.src ? [index] : []
  );
  const incomingSlots = currentRow.flatMap((item, index) =>
    item && item.src !== previousRow[index]?.src ? [index] : []
  );
  const activeRow = departing
    ? currentRow.map((item, index) => item?.src === nextRow[index]?.src ? item : null)
    : currentRow;

  const completeExit = useCallback((columnIndex: number) => {
    if (!exitingSlots.current.delete(columnIndex)) return;
    if (exitingSlots.current.size > 0) return;

    // A moving brand enters its new slot only after every old copy has exited.
    setRowIndex((current) => (current + 1) % normalizedRows.length);
    setDeparting(false);
  }, [normalizedRows.length]);

  useEffect(() => {
    if (!active || paused || departing || normalizedRows.length < 2) {
      return;
    }

    const intervalId = window.setTimeout(() => {
      const current = normalizedRows[rowIndex];
      const next = normalizedRows[(rowIndex + 1) % normalizedRows.length];
      exitingSlots.current = new Set(
        current.flatMap((item, index) =>
          item && item.src !== next[index]?.src ? [index] : []
        )
      );

      if (reduceMotion || exitingSlots.current.size === 0) {
        setRowIndex((value) => (value + 1) % normalizedRows.length);
        setDeparting(false);
      } else {
        setDeparting(true);
      }
    }, interval);

    return () => {
      window.clearTimeout(intervalId);
    };
  }, [active, departing, interval, normalizedRows, paused, reduceMotion, rowIndex]);

  if (activeRow.length === 0) {
    return null;
  }

  const logoSlots = activeRow.map((item, columnIndex) => (
    <LogoSlot
      columnIndex={columnIndex}
      enterOrder={Math.max(0, incomingSlots.indexOf(columnIndex))}
      exitOrder={Math.max(0, outgoingSlots.indexOf(columnIndex))}
      item={item}
      key={`logo-slot-${columnIndex}`}
      monochrome={monochrome}
      onExitComplete={completeExit}
      reduceMotion={reduceMotion}
      size={size}
      slotBackground={slotBackgrounds[columnIndex]}
      stagger={stagger}
    />
  ));

  if (reduceMotion) {
    return (
      <div
        ref={rootRef}
        className={cn(logoCarouselSwapperVariants({ align, size }), className)}
        {...props}
      >
        <div className="grid *:col-start-1 *:row-start-1">
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              animate={{ opacity: 1 }}
              aria-hidden={props["aria-label"] ? undefined : true}
              className={logoCarouselSwapperRowVariants({ align, size })}
              data-logo-row
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              key={rowIndex}
              transition={{
                duration: REDUCED_MOTION_FADE_DURATION_S,
                ease: "easeInOut",
              }}
            >
              {logoSlots}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className={cn(logoCarouselSwapperVariants({ align, size }), className)}
      {...props}
    >
      <div
        aria-hidden={props["aria-label"] ? undefined : true}
        className={logoCarouselSwapperRowVariants({ align, size })}
        data-logo-row
      >
        {logoSlots}
      </div>
    </div>
  );
}
