import notificationApi from '@/app/services/notifications';
import { Notifications } from '@/app/services/notifications/type';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notifications[]>([]);

  const query = useQuery({
    queryKey: ['userNotifications'],
    queryFn: notificationApi.getNotifications,
    staleTime: 1 * 30 * 1000,
    refetchOnWindowFocus: true,
    refetchInterval: 2 * 30 * 1000,
  });

  useEffect(() => {
    if (query.data) {
      setNotifications(query.data);
    }
  }, [query.data]);

  return { notifications, query };
}
