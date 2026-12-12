'use client';

import ApiError from '@/components/ApiError/ApiError';
import Loader from '@/components/Loader/Loader';
import { fetchNoteById } from '@/lib/api';
import { useQuery } from '@tanstack/react-query';
import { useParams, useRouter } from 'next/navigation';
import styles from './NoteDetails.module.css';

const NoteDetailsClient = () => {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const handleBack = () => router.push('/notes/filter/all');

  const {
    data: note,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['note', id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  });

  if (isLoading) return <Loader />;

  if (error || !note) return <ApiError message="Something went wrong." />;

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-GB', { timeZone: 'UTC' });

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.item}>
          <button type="button" className={styles.backBtn} onClick={handleBack}>
            Back
          </button>
          <div className={styles.header}>
            <h2>{note.title}</h2>
          </div>
          <p className={styles.tag}>{note.tag}</p>
          <p className={styles.content}>{note.content}</p>
          <p className={styles.date}>{formatDate(note.createdAt)}</p>
        </div>
      </div>
    </main>
  );
};

export default NoteDetailsClient;
