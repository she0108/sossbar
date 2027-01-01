'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Dialog, Popover } from 'radix-ui';
import { useState } from 'react';

import { XIcon } from '@/shared/assets/icons';
import { DialogAnimatedPortal } from '@/shared/components/dialog';
import { useIsDesktop } from '@/shared/hooks/use-is-desktop';
import { cn } from '@/shared/lib/cn';

import { BellFilled } from './bell-filled';
import { NotificationPopoverContent } from './notification-popover-content';
import { useNotificationActions, useNotifications, useUnreadCount } from '../notification.hooks';

type NotificationBellProps = {
  className?: string;
};

export const NotificationBell = ({ className }: NotificationBellProps) => {
  const isDesktop = useIsDesktop();
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const { data: notifications, isError, refetch } = useNotifications(isOpen);
  const { data: unreadCount = 0 } = useUnreadCount();
  const { markAllRead, markRead } = useNotificationActions();

  const bellButton = (
    <button
      type="button"
      aria-label={unreadCount > 0 ? `알림 ${unreadCount}건` : '알림'}
      className={cn(
        'inline-flex size-11 items-center justify-center rounded-lg outline-none lg:size-10',
        'hover:bg-surface-gray-subtler focus-visible:ring-border-primary focus-visible:ring-2',
        className,
      )}
    >
      <BellFilled unreadCount={unreadCount} />
    </button>
  );

  const content = (
    <NotificationPopoverContent
      notifications={notifications}
      isError={isError}
      onRetry={() => refetch()}
      onMarkAllRead={() => markAllRead.mutate()}
      onSelectNotification={(notificationId) => markRead.mutate(notificationId)}
    />
  );

  if (isDesktop) {
    return (
      <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
        <Popover.Trigger asChild>{bellButton}</Popover.Trigger>
        <AnimatePresence>
          {isOpen ? (
            <Popover.Portal forceMount>
              <Popover.Content
                forceMount
                align="end"
                sideOffset={8}
                collisionPadding={16}
                aria-label="알림"
                className="z-50 outline-none"
              >
                <motion.div
                  className="bg-surface-white border-border-gray-light flex w-[360px] flex-col overflow-hidden rounded-xl border shadow-[0px_8px_24px_0px_rgba(0,0,0,0.12)]"
                  style={{ transformOrigin: 'var(--radix-popover-content-transform-origin)' }}
                  initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                  {content}
                </motion.div>
              </Popover.Content>
            </Popover.Portal>
          ) : null}
        </AnimatePresence>
      </Popover.Root>
    );
  }

  // 모바일은 화면 전체를 덮으므로 포커스와 스크롤을 가두는 Dialog를 쓴다
  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger asChild>{bellButton}</Dialog.Trigger>
      <DialogAnimatedPortal
        open={isOpen}
        overlayClassName="bg-surface-white"
        className="bg-surface-white fixed top-1/2 left-1/2 z-50 flex h-dvh w-screen flex-col outline-none"
        aria-describedby={undefined}
      >
        <div className="border-divider-gray-light flex h-[61px] shrink-0 items-center justify-between border-b px-5">
          <Dialog.Title className="text-body-base text-text-basic font-bold">알림</Dialog.Title>
          <Dialog.Close
            aria-label="닫기"
            className="hover:bg-surface-gray-subtler focus-visible:ring-border-primary inline-flex size-11 items-center justify-center rounded-lg outline-none focus-visible:ring-2"
          >
            <XIcon width={24} height={24} />
          </Dialog.Close>
        </div>
        {content}
      </DialogAnimatedPortal>
    </Dialog.Root>
  );
};
