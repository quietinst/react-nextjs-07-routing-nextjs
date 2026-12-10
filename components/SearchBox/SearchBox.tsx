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
      defaultValue={initialValue}
      onChange={e => onChange(e.target.value)}
      placeholder="Search notes"
    />
  );
};

export default SearchBox;
