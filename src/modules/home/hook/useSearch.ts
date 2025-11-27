import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { HeroSchema, HeroSchemaType } from '../schemas/HeroSchema';
import { useRouter } from 'next/navigation';

interface DefaultValues {
  specialty: string;
  location: string;
}

export function useSearch(
  specialtyData?: string[],
  locationData?: string[],
  defaultValues?: DefaultValues,
) {
  const { control, setValue, handleSubmit } = useForm({
    resolver: zodResolver(HeroSchema),
    defaultValues,
  });

  const specialty = useWatch({
    control,
    name: 'specialty',
  });
  const district = useWatch({
    control,
    name: 'location',
  });

  const findedSpecialty = specialtyData?.find((e) => e == specialty);
  const findedDistrict = locationData?.find((e) => e == district);
  const router = useRouter();

  const onSubmit = (value: HeroSchemaType) => {
    router.push(`/buscar?specialty=${value.specialty}&location=${value.location}`);
  };

  return {
    setValue,
    handleSubmit,
    findedSpecialty,
    findedDistrict,
    onSubmit,
  };
}
