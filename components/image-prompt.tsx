"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import useFormHook from "@/hooks/use-form";
import { useAppSelector } from "@/lib/hooks";
import { Square, WandSparkles } from "lucide-react";
import ChatResponse from "./chat-response";
import ImageUploadPreview from "./image-upload-preview";
import Image from "next/image";

const fashionStyles: string[] = [
  "Editorial",
  "Streetwear",
  "Vintage",
  "Minimalist",
  "Grunge",
];

const ImagePrompt = () => {
  const selectedPrompt = useAppSelector(
    (state) => state.prompts.selectedPrompt
  );
  const { form, loading, abortRequest, onSubmit, firstPrompt } = useFormHook();

  const uploadedFile = form.watch("image");

  return (
    <div className="w-full flex justify-center gap-5 items-center h-full">
      <div className="gap-5 flex flex-col items-center">
        <div>{selectedPrompt?.id && <ChatResponse />}</div>
        <div>
          {firstPrompt && (
            <h2 className="text-2xl text-center font-semibold mb-5 font-sans2">
              Ask me about <span className="text-violet-500">fashion</span>
            </h2>
          )}
        </div>
        <Card
          data-testid="image-prompt-form-card"
          role="form"
          aria-label="Image prompt generation form"
          id="prompt-form-card"
          className="p-5 w-[500px] rounded-4xl"
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Prompt */}
              <FormField
                control={form.control}
                name="prompt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor="prompt" className="hidden sr-only">
                      Prompt
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        data-testid="prompt-textarea"
                        {...field}
                        id="prompt"
                        name="prompt"
                        placeholder="Enter prompt"
                        aria-required="true"
                        className="w-full resize-none overflow-y-auto h-20"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex items-center gap-5">
                <ImageUploadPreview
                  file={uploadedFile}
                  onRemove={() => form.setValue("image", "")}
                  onChange={(file) => form.setValue("image", file)}
                />

                <FormField
                  control={form.control}
                  name="style"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel
                        htmlFor="style-select"
                        className="hidden sr-only"
                      >
                        Style
                      </FormLabel>
                      <FormControl>
                        <Select
                          {...field}
                          name="style"
                          aria-required="true"
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <SelectTrigger
                            data-testid="style-select"
                            id="style-select"
                            name="style-select"
                            className="w-[180px]"
                            aria-label="Select fashion style"
                          >
                            <SelectValue placeholder="Select Style" />
                          </SelectTrigger>
                          <SelectContent>
                            {fashionStyles.map((style) => (
                              <SelectItem
                                aria-label={style}
                                value={style}
                                key={style}
                                data-testid={`style-option-${style}`}
                              >
                                {style}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {loading ? (
                  <Button
                    type="button"
                    title="Abort request"
                    aria-label="Abort request"
                    onClick={abortRequest}
                    className="bg-violet-700 text-white font-semibold hover:bg-violet-600 focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <Square aria-hidden="true" className="text-white" />
                    <span className="sr-only">Abort request</span>
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    data-testid="generate-button"
                    title="Generate"
                    aria-label="Generate"
                    className="bg-violet-700 text-white font-semibold hover:bg-violet-600 focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <WandSparkles aria-hidden="true" />
                    Generate
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </Card>
        <div>
          {form.formState.isDirty && (
            <div className="flex flex-wrap items-center gap-5">
              <div className="text-center">
                <div>
                  <h2 className="text-xl font-semibold text-center font-sans2">
                    Live Preview
                  </h2>
                  <p>
                    Prompt:
                    {form.getValues().prompt}
                  </p>
                  <p>
                    Style:
                    {form.getValues().style}
                  </p>
                  {form.getValues().image && (
                    <Image
                      src={URL.createObjectURL(form.watch("image"))}
                      alt="Preview"
                      width={100}
                      height={100}
                    />
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImagePrompt;
