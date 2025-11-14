const SkeletonWarehouseCard = () => {
  return (
    <div className="card animate-pulse flex items-center justify-between gap-3 p-4 bg-gray-100 rounded-xl">
      {/* Image + Info */}
      <div className="flex items-center gap-3 w-[360px] shrink-0">
        <div className="size-[86px] rounded-2xl bg-gray-300" />
        <div className="flex flex-col gap-2 flex-1">
          <div className="h-5 w-3/4 bg-gray-300 rounded" />
          <div className="h-4 w-1/2 bg-gray-300 rounded" />
        </div>
      </div>

      {/* Products */}
      <div className="h-5 w-24 bg-gray-300 rounded-md" />

      {/* Actions */}
      <div className="flex items-center gap-4">
        <div className="h-10 w-[130px] bg-gray-300 rounded-md" />
        <div className="h-10 w-[130px] bg-gray-300 rounded-md" />
      </div>
    </div>
  );
};

export default SkeletonWarehouseCard;
