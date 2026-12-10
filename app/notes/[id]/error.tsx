'use client';

import ApiError from '@/components/ApiError/ApiError';

type Props = {
  error: Error;
};

const NoteDetailsError = ({ error }: Props) => {
  return (
    <ApiError message={`Could not fetch note details. ${error.message}`} />
  );
};

export default NoteDetailsError;
