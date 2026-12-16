/** Grey shapes shown in place of content while a page is getting ready. */
const Bone = ({ className }: { className: string }) => (
  <div className={`relative overflow-hidden bg-ink/[0.06] ${className}`}>
    <span className="shimmer absolute inset-0" />
  </div>
);

export function HotelsSkeleton() {
  return (
    <div className="container-x pb-10 pt-32" role="status" aria-label="Loading hotels">
      <Bone className="h-4 w-32 rounded-full" />
      <Bone className="mt-4 h-14 w-80 max-w-full rounded-2xl" />
      <Bone className="mt-8 h-14 w-full rounded-2xl" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[280px_1fr]">
        <Bone className="hidden h-[560px] rounded-3xl lg:block" />
        <div className="grid gap-6 pt-10 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="overflow-hidden rounded-3xl bg-white ring-1 ring-ink/5">
              <Bone className="aspect-[4/3]" />
              <div className="space-y-3 p-5">
                <Bone className="h-6 w-3/4 rounded-lg" />
                <Bone className="h-4 w-1/2 rounded-lg" />
                <Bone className="mt-6 h-8 w-1/3 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HotelSkeleton() {
  return (
    <div className="container-x pt-28" role="status" aria-label="Loading hotel">
      <Bone className="h-4 w-24 rounded-full" />
      <Bone className="mt-8 h-14 w-[28rem] max-w-full rounded-2xl" />
      <Bone className="mt-4 h-5 w-64 rounded-lg" />
      <Bone className="mt-8 h-[480px] rounded-3xl" />
    </div>
  );
}

export function BookingSkeleton() {
  return (
    <div className="container-x pb-10 pt-32" role="status" aria-label="Loading booking">
      <Bone className="h-12 w-96 max-w-full rounded-2xl" />
      <Bone className="mt-12 h-10 rounded-full" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <Bone className="h-[560px] rounded-3xl" />
        <Bone className="h-[480px] rounded-3xl" />
      </div>
    </div>
  );
}
