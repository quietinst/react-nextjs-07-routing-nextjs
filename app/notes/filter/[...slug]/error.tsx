'use client';

import ApiError from '@/components/ApiError/ApiError';

type Props = {
  error: Error;
};

const NotesError = ({ error }: Props) => {
  return (
    <ApiError message={`Could not fetch the list of notes. ${error.message}`} />
  );
};

export default NotesError;
