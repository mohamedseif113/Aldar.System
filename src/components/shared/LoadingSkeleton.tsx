import { Skeleton } from "@/components/ui/skeleton"

interface LoadingSkeletonProps {
  variant?: "cards" | "table" | "form"
}

export default function LoadingSkeleton({ variant = "table" }: LoadingSkeletonProps) {
  if (variant === "cards") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="p-6 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900/50 space-y-3">
            <div className="flex justify-between items-center">
              <Skeleton className="h-4 w-24 bg-slate-200 dark:bg-slate-800" />
              <Skeleton className="h-8 w-8 rounded-lg bg-slate-200 dark:bg-slate-800" />
            </div>
            <Skeleton className="h-8 w-32 bg-slate-200 dark:bg-slate-800" />
            <Skeleton className="h-3 w-40 bg-slate-200 dark:bg-slate-800" />
          </div>
        ))}
      </div>
    )
  }

  if (variant === "form") {
    return (
      <div className="p-6 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900/50 space-y-6 max-w-2xl">
        <div className="space-y-2">
          <Skeleton className="h-4 w-32 bg-slate-200 dark:bg-slate-800" />
          <Skeleton className="h-10 w-full bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-24 bg-slate-200 dark:bg-slate-800" />
          <Skeleton className="h-10 w-full bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-28 bg-slate-200 dark:bg-slate-800" />
          <Skeleton className="h-24 w-full bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="flex gap-2 justify-end">
          <Skeleton className="h-9 w-20 bg-slate-200 dark:bg-slate-800" />
          <Skeleton className="h-9 w-24 bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    )
  }

  // Table skeleton default
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <Skeleton className="h-9 w-64 bg-slate-200 dark:bg-slate-800" />
        <div className="flex gap-2">
          <Skeleton className="h-9 w-20 bg-slate-200 dark:bg-slate-800" />
          <Skeleton className="h-9 w-24 bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
      <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900/50 overflow-hidden">
        <div className="h-12 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 px-4 flex items-center justify-between gap-4">
          <Skeleton className="h-4 w-12 bg-slate-200 dark:bg-slate-800" />
          <Skeleton className="h-4 w-32 bg-slate-200 dark:bg-slate-800" />
          <Skeleton className="h-4 w-32 bg-slate-200 dark:bg-slate-800" />
          <Skeleton className="h-4 w-16 bg-slate-200 dark:bg-slate-800" />
          <Skeleton className="h-4 w-24 bg-slate-200 dark:bg-slate-800" />
        </div>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-12 border-b border-slate-100 dark:border-slate-800/40 px-4 flex items-center justify-between gap-4">
            <Skeleton className="h-4 w-8 bg-slate-200 dark:bg-slate-800" />
            <Skeleton className="h-4 w-24 bg-slate-200 dark:bg-slate-800" />
            <Skeleton className="h-4 w-28 bg-slate-200 dark:bg-slate-800" />
            <Skeleton className="h-4 w-12 bg-slate-200 dark:bg-slate-800" />
            <Skeleton className="h-4 w-20 bg-slate-200 dark:bg-slate-800" />
          </div>
        ))}
      </div>
    </div>
  )
}
