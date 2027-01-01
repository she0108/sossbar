import type { NotificationItem as NotificationItemType } from '../notification.types';

import { NotificationItem } from './notification-item';

type NotificationPopoverContentProps = {
  /** 아직 받지 못했으면 undefined */
  notifications?: NotificationItemType[];
  isError: boolean;
  onRetry: () => void;
  onMarkAllRead: () => void;
  onSelectNotification: (notificationId: number) => void;
};

export const NotificationPopoverContent = ({
  notifications,
  isError,
  onRetry,
  onMarkAllRead,
  onSelectNotification,
}: NotificationPopoverContentProps) => {
  if (!notifications) {
    return (
      <div role="status" className="text-body-sm text-text-subtle px-6 py-12 text-center font-medium">
        {isError ? (
          <>
            <p>알림을 불러오지 못했어요</p>
            <button type="button" onClick={onRetry} className="text-text-primary mt-2 hover:underline">
              다시 시도
            </button>
          </>
        ) : (
          <p>알림을 불러오는 중이에요</p>
        )}
      </div>
    );
  }

  const unreadCount = notifications.filter((item) => !item.isRead).length;

  if (notifications.length === 0) {
    return <p className="text-body-sm text-text-subtle px-6 py-12 text-center font-medium">새 알림이 없어요</p>;
  }

  return (
    <>
      <div className="hidden items-center justify-between px-4 pt-4 pb-3 lg:flex">
        <p className="text-heading-xs text-text-basic leading-normal font-bold">알림</p>
        {unreadCount > 0 ? (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="text-detail-xs text-text-primary leading-normal font-medium hover:underline"
          >
            {unreadCount}건
          </button>
        ) : null}
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain lg:max-h-[min(320px,60vh)] lg:flex-auto">
        {notifications.map((notification) => (
          <NotificationItem
            key={notification.notificationId}
            notification={notification}
            onSelect={onSelectNotification}
          />
        ))}
      </div>
    </>
  );
};
