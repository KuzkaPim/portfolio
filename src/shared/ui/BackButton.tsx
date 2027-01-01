import { IoArrowBack } from 'react-icons/io5';

interface BackButtonProps {
  label: string;
  onClick: () => void;
}

export const BackButton = ({ label, onClick }: BackButtonProps) => {
  return (
    <nav>
      <button
        type="button"
        aria-label={label}
        onClick={onClick}
        className={`
        h-11 p-2.5 gap-2.5
        relative flex items-center text-sm text-navigation rounded-full
        backdrop-blur-md border border-navigation/10 cursor-pointer
        transition-all duration-250 group
        bg-accent/30
        hover:bg-accent/50
        active:scale-98
      `}
      >
        <IoArrowBack
          aria-hidden
          className="size-5.5 shrink-0 group-hover:-translate-x-0.5 transition duration-150"
        />
        <span className="hidden lg:inline">{label}</span>
      </button>
    </nav>
  );
};
