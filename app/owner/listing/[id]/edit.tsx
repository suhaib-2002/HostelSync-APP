import { useEffect } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { FormScreen } from '@/components/layouts/FormScreen';
import { Skeleton } from '@/components/ui';
import { ListingForm } from '@/components/owner';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchOwnerListings } from '@/store/slices/ownerSlice';

export default function EditListing() {
  const dispatch = useAppDispatch();
  const { id } = useLocalSearchParams<{ id: string }>();
  const room = useAppSelector((s) => s.owner.listings.find((r) => r.id === id));

  useEffect(() => {
    dispatch(fetchOwnerListings());
  }, [dispatch]);

  if (!room) {
    return (
      <FormScreen title="Edit listing" onBack={() => router.back()}>
        <Skeleton width="100%" height={52} />
        <Skeleton width="100%" height={52} />
        <Skeleton width="100%" height={52} />
      </FormScreen>
    );
  }

  return <ListingForm heading="Edit listing" initial={room} />;
}