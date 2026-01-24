import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export const CardSkeleton = () => {
  return (
    <Card className="h-full">
      <CardHeader className="flex justify-between items-center">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-6 w-6 rounded-full" />
      </CardHeader>
      <CardContent className="flex items-center justify-center">
        <Skeleton className="h-12 w-24" />
      </CardContent>
    </Card>
  );
}
