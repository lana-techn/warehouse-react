const SkeletonCategoryCard = () => {
  return (
    <div className="card animate-pulse flex items-center justify-between gap-3 p-4 bg-gray-100 rounded-xl">
      <div className="flex w-full items-center gap-3">
        <div className="size-16 rounded-full bg-gray-300" />
        <div className="flex flex-col gap-2 flex-1">
          <div className="h-5 w-3/4 bg-gray-300 rounded-md" />
          <div className="h-4 w-2/3 bg-gray-300 rounded-md" />
        </div>
      </div>
      <div className="flex items-center gap-2 w-full">
        <div className="h-5 w-20 bg-gray-300 rounded-md" />
      </div>
      <div className="btn min-w-[130px] h-10 bg-gray-300 rounded-md" />
    </div>
  );
};

export default SkeletonCategoryCard;
