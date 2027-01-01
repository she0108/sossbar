export const NotificationListLoading = () => (
  <div role="status" className="flex flex-col">
    <div className="hidden px-4 pt-4 pb-3 lg:block">
      <div className="bg-action-gray-light h-6 w-10 animate-pulse rounded-sm" />
    </div>
    {Array.from({ length: 3 }, (_, index) => (
      <div key={index} className="flex min-h-[89px] flex-col gap-2 py-3 pr-4 pl-9">
        <div className="bg-action-gray-light h-4 w-1/2 animate-pulse rounded-sm" />
        <div className="bg-action-gray-light h-4 w-4/5 animate-pulse rounded-sm" />
        <div className="bg-action-gray-light h-3 w-16 animate-pulse rounded-sm" />
      </div>
    ))}
    <span className="sr-only">알림을 불러오는 중</span>
  </div>
);
