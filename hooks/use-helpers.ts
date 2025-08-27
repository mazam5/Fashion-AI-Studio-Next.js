import { useAppDispatch } from "../lib/hooks";
import { restorePrompts } from "../lib/features/promptsSlice";
import { toast } from "sonner";
const useHelpers = () => {
  const dispatch = useAppDispatch();
  const findCreatedAgo = (timestamp: string) => {
    const postDate = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - postDate.getTime();

    const seconds = Math.floor(diffMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    if (seconds < 60) return `${seconds}s ago`;
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    if (weeks < 5) return `${weeks}w ago`;
    if (months < 12) return `${months}mo ago`;
    return `${years}y ago`;
  };

  const restorePromptsFn = () => {
    const savedPrompts = localStorage.getItem("prompts");
    if (savedPrompts === null) {
      return;
    } else {
      const parsedPrompts = JSON.parse(savedPrompts);
      dispatch(restorePrompts(parsedPrompts)!);
      toast.success("Prompts restored from local storage");
    }
  };

  //

  return {
    findCreatedAgo,
    restorePromptsFn,
  };
};

export default useHelpers;
