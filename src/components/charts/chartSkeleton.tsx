import { Skeleton } from "@/components/ui/skeleton"

export const ChartSkeleton = () => {
  return (
    <div className="w-full h-full flex flex-col gap-4 p-4">
      <Skeleton className="h-6 w-48 mx-auto" />
      <div className="flex-1 flex items-end justify-around gap-2">
        <Skeleton className="w-full h-[60%]" />
        <Skeleton className="w-full h-[80%]" />
        <Skeleton className="w-full h-[70%]" />
        <Skeleton className="w-full h-[90%]" />
        <Skeleton className="w-full h-[75%]" />
        <Skeleton className="w-full h-[85%]" />
        <Skeleton className="w-full h-[65%]" />
      </div>
      <Skeleton className="h-4 w-full" />
    </div>
  );
}
