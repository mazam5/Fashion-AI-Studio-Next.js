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
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import useFormHook from "@/hooks/use-form";
import { useAppSelector } from "@/lib/hooks";
import { Square, X } from "lucide-react";
import useHelpers from "@/hooks/use-helpers";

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
  const { findCreatedAgo } = useHelpers();
  const { form, loading, abortRequest, onSubmit } = useFormHook();

  return (
    <div className={`m-5`}>
      {selectedPrompt?.id && (
        <div className="flex justify-start items-center my-5">
          <Card id="prompt-card" className="w-[600px] h-full p-5">
            <div className="flex flex-col gap-5">
              <div className="flex justify-between items-center">
                <div className="flex gap-2">
                  <Image
                    src={selectedPrompt.imageUrl}
                    alt="Preview"
                    width={160}
                    height={160}
                    priority
                    className="h-40 object-cover"
                  />

                  <div className="flex flex-col gap-2 relative">
                    <p>{selectedPrompt.id}</p>
                    <h2 className="text-xl font-semibold">
                      {selectedPrompt.prompt}
                    </h2>
                    <p className="text-gray-500">{selectedPrompt.style}</p>
                    <p>{findCreatedAgo(selectedPrompt.createdAt)} </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
      <div
        className={`flex ${
          !selectedPrompt?.id ? "justify-center" : "justify-end"
        }`}
      >
        <Card id="prompt-card" className="w-[600px] p-5 ">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {form.watch("image") ? (
                <div className="flex justify-center">
                  <div className="relative">
                    <Button
                      className="absolute -top-2 -right-2 cursor-pointer"
                      onClick={() => form.setValue("image", "")}
                    >
                      <X className="text-red-500 hover:text-white hover:scale-110 transition-all duration-200" />
                    </Button>
                    <Image
                      src={URL.createObjectURL(form.watch("image"))}
                      alt="Preview"
                      width={300}
                      height={200}
                      className="h-[250px] rounded-md object-cover"
                      priority
                    />
                  </div>
                </div>
              ) : (
                <div className="w-[250px] h-[250px] mx-auto">
                  <FormField
                    control={form.control}
                    name="image"
                    render={({ field }) => (
                      <FormItem className="w-full h-full">
                        <FormLabel
                          htmlFor="image-upload"
                          className="w-full h-full flex flex-col hover:border-gray-500 items-center justify-center gap-2 border border-dashed border-gray-300 rounded-md cursor-pointer"
                        >
                          <span className="font-medium font-sans2">Image</span>
                          <p className="text-sm text-gray-500">
                            Click to upload image
                          </p>
                        </FormLabel>
                        <FormControl>
                          <Input
                            id="image-upload"
                            type="file"
                            autoFocus
                            accept=".png,.jpg,.jpeg"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                field.onChange(file); // save File into RHF state
                              }
                            }}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              <FormField
                control={form.control}
                name="prompt"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        {...field}
                        id="prompt"
                        name="prompt"
                        placeholder="Enter prompt"
                        className="w-full h-20 resize-none overflow-y-auto"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end gap-5">
                <FormField
                  control={form.control}
                  name="style"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select Style" />
                          </SelectTrigger>
                          <SelectContent>
                            {fashionStyles.map((style) => (
                              <SelectItem value={style} key={style}>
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
                    title="Abort"
                    onClick={abortRequest}
                    className="bg-violet-500 text-white font-semibold hover:bg-violet-400"
                  >
                    <Square className="bg-white" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    className="bg-violet-500 text-white font-semibold hover:bg-violet-400"
                  >
                    Generate
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </Card>
      </div>
    </div>
  );
};
export default ImagePrompt;
