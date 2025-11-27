import { MoonLoader } from "react-spinners";

interface LoadProps {
  isLoading: boolean;
}

export default function Load({ isLoading }: LoadProps) {
  if (!isLoading) return null;

  return (
    <div className="fixed w-full top-0 right-0 h-screen bg-black/30 z-50 flex items-center justify-center">
      <MoonLoader size={40} />
    </div>
  );
}
