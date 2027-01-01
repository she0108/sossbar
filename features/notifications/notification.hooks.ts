'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { NotificationItem } from './notification.types';

import {
  fetchNotifications,
  fetchUnreadCount,
  markAllNotificationsRead,
  markNotificationRead,
} from './notification.api';
import { notificationKeys } from './notification.query-keys';

/** 알림창이 열려 있을 때만 목록을 요청한다. 열 때마다 최신 목록을 받도록 staleTime은 0으로 둔다. */
export const useNotifications = (isOpen: boolean) =>
  useQuery({
    queryKey: notificationKeys.all,
    queryFn: fetchNotifications,
    enabled: isOpen,
    throwOnError: false,
    staleTime: 0,
  });

export const useUnreadCount = () =>
  useQuery({
    queryKey: notificationKeys.unreadCount,
    queryFn: fetchUnreadCount,
    throwOnError: false,
    staleTime: 30_000,
  });

export const useNotificationActions = () => {
  const queryClient = useQueryClient();

  const markAllRead = useMutation({
    mutationFn: markAllNotificationsRead,
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: notificationKeys.all });
      const previous = queryClient.getQueryData<NotificationItem[]>(notificationKeys.all);
      queryClient.setQueryData<NotificationItem[]>(
        notificationKeys.all,
        (current) => current?.map((item) => ({ ...item, isRead: true })) ?? [],
      );
      return { previous };
    },
    onError: (_error, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(notificationKeys.all, context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.all });
    },
  });

  const markRead = useMutation({
    mutationFn: markNotificationRead,
    onMutate: async (notificationId) => {
      await queryClient.cancelQueries({ queryKey: notificationKeys.all });
      const previous = queryClient.getQueryData<NotificationItem[]>(notificationKeys.all);
      queryClient.setQueryData<NotificationItem[]>(
        notificationKeys.all,
        (current) =>
          current?.map((item) => (item.notificationId === notificationId ? { ...item, isRead: true } : item)) ?? [],
      );
      return { previous };
    },
    onError: (_error, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(notificationKeys.all, context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.all });
    },
  });

  return { markAllRead, markRead };
};
