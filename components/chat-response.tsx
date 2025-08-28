import { Card } from "@/components/ui/card";
import { useAppSelector } from "@/lib/hooks";
import { findCreatedAgo } from "@/lib/utils/helpers";
import Image from "next/image";

const ChatResponse = () => {
  const selectedPrompt = useAppSelector(
    (state) => state.prompts.selectedPrompt
  );
  return (
    <Card
      id="prompt-card"
      className="w-full max-w-[600px] h-full p-5 mx-auto"
      role="region"
      aria-labelledby="prompt-card-heading"
    >
      <div className="flex flex-col gap-5">
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <Image
              src={selectedPrompt.imageUrl}
              alt={`Generated image preview for ${selectedPrompt.prompt}`}
              width={160}
              height={160}
              priority
              className="h-40 object-cover"
            />

            <div className="flex flex-col gap-2 relative">
              <p id="prompt-id">Prompt ID: {selectedPrompt.id}</p>
              <h2 id="prompt-card-heading" className="text-xl font-semibold">
                {selectedPrompt.prompt}
              </h2>
              <p className="text-gray-500">{selectedPrompt.style}</p>
              <p>{findCreatedAgo(selectedPrompt.createdAt)} </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
export default ChatResponse;
