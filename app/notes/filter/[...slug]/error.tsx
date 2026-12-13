'use client';

import ApiError from '@/components/ApiError/ApiError';

interface NotesErrorProps {
  error: Error;
}

const NotesError = ({ error }: NotesErrorProps) => {
  return (
    <ApiError message={`Could not fetch the list of notes. ${error.message}`} />
  );
};

export default NotesError;
