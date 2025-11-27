'use client';
import SchedulerAdmin from '@/components/shared/scheduler-admin/SchedulerAdmin';
import Load from '@/components/ui/load/Load';
import Scheduler from '@/components/ui/scheduler/Scheduler';
import { ENV } from '@/config/env';
import { useAuth } from '@/context/AuthContext';
import { Role } from '@/enum/role.enum';
import { useQuery } from '@/hooks/useQuery';
import { AppointmentResponse } from '@/interfaces/response.interface';
// import { CitasMock } from '@/mock/citas.mock';
import { getRangeForDate, getTodayRange } from '@/utils/dates';
import axios from 'axios';
import { useState } from 'react';

export default function AppointmentPage() {
  const { token, user: userData } = useAuth();
  const [date, setDate] = useState(() => getTodayRange());

  const { isLoading, data } = useQuery<AppointmentResponse[]>({
    queryFn: async () => {
      const url = new URL('/appointments', ENV.api_base_url);

      url.searchParams.append('startDate', date.start.toISOString());
      url.searchParams.append('endDate', date.end.toISOString());

      const res = await axios.get(url.toString(), {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    },
    dependencies: [date],
  });

  return (
    <div className="mt-4 h-full w-full flex-1">
      <Load isLoading={isLoading} />
      {userData?.user.role === Role.ADMIN ? (
        <SchedulerAdmin
          defaultDate={date.start}
          onChangeDate={(date) => {
            setDate(getRangeForDate(date));
          }}
          schedulers={data?.payload.body.data}
          // schedulers={CitasMock}
        />
      ) : (
        <Scheduler />
      )}
    </div>
  );
}
