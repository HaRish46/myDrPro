import { cn } from "@/lib/utils";

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function PageContainer({ children, className }: PageContainerProps) {
  return <div className={cn("relative flex min-h-screen flex-col", className)}>{children}</div>;
}

interface MaxWidthProps {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}

const maxWidthMap = {
  default: "max-w-7xl",
  narrow: "max-w-4xl",
  wide: "max-w-[1400px]",
};

export function MaxWidth({ children, className, size = "default" }: MaxWidthProps) {
  return <div className={cn("mx-auto w-full px-6", maxWidthMap[size], className)}>{children}</div>;
}

interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
  id?: string;
}

export function SectionContainer({ children, className, size = "default", id }: SectionContainerProps) {
  return (
    <section id={id} className={cn("relative py-24", className)}>
      <MaxWidth size={size}>{children}</MaxWidth>
    </section>
  );
}

interface GridLayoutProps {
  children: React.ReactNode;
  className?: string;
  cols?: 1 | 2 | 3 | 4;
  gap?: "sm" | "md" | "lg";
}

const colMap = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

const gapMap = { sm: "gap-3", md: "gap-4", lg: "gap-8" };

export function GridLayout({ children, className, cols = 3, gap = "md" }: GridLayoutProps) {
  return <div className={cn("grid", colMap[cols], gapMap[gap], className)}>{children}</div>;
}

interface HeroLayoutProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function HeroLayout({ children, className, id }: HeroLayoutProps) {
  return (
    <section id={id} className={cn("relative flex min-h-[80vh] items-center overflow-hidden pt-32 pb-16", className)}>
      {children}
    </section>
  );
}
