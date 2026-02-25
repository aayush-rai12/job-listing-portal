import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Skeleton } from "./ui/skeleton";

export const JobCardSkeleton = () => {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="p-5 pb-2">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2 flex-1">
            <Skeleton className="h-5 w-[60%]" />
            <Skeleton className="h-4 w-[40%]" />
          </div>
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
      </CardHeader>

      <CardContent className="p-5 pt-4 pb-4 space-y-4">
        <div className="flex gap-2">
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>

        <div className="grid grid-cols-2 gap-y-3">
          <Skeleton className="h-4 w-[80%]" />
          <Skeleton className="h-4 w-[80%]" />
          <Skeleton className="h-4 w-[60%]" />
          <Skeleton className="h-4 w-[60%]" />
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0 mt-auto border-t">
        <div className="flex items-center justify-between w-full mt-4">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-9 w-24" />
        </div>
      </CardFooter>
    </Card>
  );
};
