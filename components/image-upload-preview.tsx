import { Button } from "@/components/ui/button";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ImagePlus, Trash } from "lucide-react";
import Image from "next/image";

const ImageUploadPreview = ({
  file,
  onRemove,
  onChange,
}: {
  file?: File;
  onRemove: () => void;
  onChange: (file: File) => void;
}) => {
  return file ? (
    <div className="relative">
      <Button
        type="button"
        size="sm"
        className="absolute -top-2 -right-2 cursor-pointer"
        title="Remove image"
        aria-label="Remove uploaded image"
        onClick={onRemove}
      >
        <Trash className="text-red-500 hover:text-white hover:scale-110 transition-all duration-200" />
      </Button>
      <Image
        src={URL.createObjectURL(file)}
        alt="Uploaded image preview"
        width={60}
        height={60}
        className={`rounded-md object-cover h-16 w-16`}
        priority
      />
    </div>
  ) : (
    <FormField
      name="image"
      render={({ field }) => (
        <FormItem className="h-full">
          <FormLabel
            htmlFor="image-upload"
            className="flex flex-col items-center justify-center gap-2 border rounded-md cursor-pointer hover:border-gray-500 w-10 h-10"
          >
            <ImagePlus size={24} />
          </FormLabel>
          <FormControl>
            <Input
              data-testid="image-upload-input"
              id="image-upload"
              name="image"
              type="file"
              accept=".png,.jpg,.jpeg"
              className="sr-only"
              aria-label="Upload image"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  field.onChange(file);
                  onChange(file);
                }
              }}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default ImageUploadPreview;
