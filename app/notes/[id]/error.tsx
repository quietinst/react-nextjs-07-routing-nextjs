'use client';

import ApiError from '@/components/ApiError/ApiError';

interface NoteDetailsErrorProps {
  error: Error;
}

const NoteDetailsError = ({ error }: NoteDetailsErrorProps) => {
  return (
    <ApiError message={`Could not fetch note details. ${error.message}`} />
  );
};

export default NoteDetailsError;
