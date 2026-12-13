import styles from './SearchBox.module.css';

interface SearchBoxProps {
  initialValue: string;
  onChange: (value: string) => void;
}
const SearchBox = ({ initialValue, onChange }: SearchBoxProps) => {
  return (
    <input
      className={styles.input}
      type="text"
      placeholder="Search notes"
      aria-label="Search notes"
      defaultValue={initialValue}
      onChange={e => onChange(e.target.value)}
    />
  );
};

export default SearchBox;
