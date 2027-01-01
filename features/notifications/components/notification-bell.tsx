'use client';

import { useState } from 'react';

import { XIcon } from '@/shared/assets/icons';
import { cn } from '@/shared/lib/cn';

import { BellFilled } from './bell-filled';
import { NotificationPopoverContent } from './notification-popover-content';
import { useNotificationActions, useNotifications, useUnreadCount } from '../notification.hooks';

const POPOVER_ID = 'notification-popover';

type NotificationBellProps = {
  className?: string;
};

export const NotificationBell = ({ className }: NotificationBellProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { data: notifications, isError, refetch } = useNotifications(isOpen);
  const { data: unreadCount = 0 } = useUnreadCount();
  const { markAllRead, markRead } = useNotificationActions();

  return (
    <>
      <button
        type="button"
        popoverTarget={POPOVER_ID}
        aria-haspopup="dialog"
        aria-label={unreadCount > 0 ? `알림 ${unreadCount}건` : '알림'}
        className={cn(
          'inline-flex size-11 items-center justify-center rounded-lg outline-none [anchor-name:--notification-bell] lg:size-10',
          'hover:bg-surface-gray-subtler focus-visible:ring-border-primary focus-visible:ring-2',
          className,
        )}
      >
        <BellFilled unreadCount={unreadCount} />
      </button>

      <div
        id={POPOVER_ID}
        popover="auto"
        role="dialog"
        aria-label="알림"
        onToggle={(event) => setIsOpen(event.newState === 'open')}
        className={cn(
          'bg-surface-white fixed flex-col overflow-hidden open:flex',
          // 모바일: 전체 화면
          'inset-0 h-dvh max-h-none w-screen max-w-none',
          // 데스크톱: 종 아래. anchor positioning 미지원 브라우저는 헤더 오른쪽 아래에 고정
          'lg:border-border-gray-light lg:inset-auto lg:top-[76px] lg:right-5 lg:h-auto lg:w-[360px] lg:rounded-xl lg:border lg:shadow-[0px_8px_24px_0px_rgba(0,0,0,0.12)]',
          'lg:supports-[top:anchor(bottom)]:top-[calc(anchor(--notification-bell_bottom)+8px)] lg:supports-[top:anchor(bottom)]:right-[anchor(--notification-bell_right)]',
          // 열고 닫는 효과
          'scale-96 opacity-0 transition-[opacity,scale,display,overlay] transition-discrete duration-250 ease-out motion-reduce:transition-none lg:origin-top-right',
          'open:scale-100 open:opacity-100 starting:open:scale-96 starting:open:opacity-0',
        )}
      >
        <div className="border-divider-gray-light flex h-[61px] shrink-0 items-center justify-between border-b px-5 lg:hidden">
          <p className="text-body-base text-text-basic font-bold">알림</p>
          <button
            type="button"
            popoverTarget={POPOVER_ID}
            popoverTargetAction="hide"
            aria-label="닫기"
            className="hover:bg-surface-gray-subtler focus-visible:ring-border-primary inline-flex size-11 items-center justify-center rounded-lg outline-none focus-visible:ring-2"
          >
            <XIcon width={24} height={24} />
          </button>
        </div>
        <NotificationPopoverContent
          notifications={notifications}
          isError={isError}
          onRetry={() => refetch()}
          onMarkAllRead={() => markAllRead.mutate()}
          onSelectNotification={(notificationId) => markRead.mutate(notificationId)}
        />
      </div>
    </>
  );
};
