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
import { ApiRequestBody, ApiResponse } from "@/lib/types";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Square, X } from "lucide-react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const imageSchema = {
  size: 10 * 1024 * 1024,
  types: ["image/png", "image/jpeg", "image/jpg"],
};
const formSchema = z.object({
  image: z
    .any()
    .refine((file) => file?.size <= 10000000, "Max file size is 10MB")
    .refine(
      (file) => imageSchema.types.includes(file?.type),
      "Only .png, .jpg, and .jpeg format allowed."
    ),
  prompt: z.string().min(3, {
    message: "Prompt must be at least 3 characters",
  }),
  style: z.string().min(3, {
    message: "Please select a style",
  }),
});

const fashionStyles: string[] = [
  "Editorial",
  "Streetwear",
  "Vintage",
  "Minimalist",
  "Grunge",
];

const ImagePrompt = () => {
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState<ApiResponse | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      image: "",
      prompt: "",
      style: "",
    },
  });

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);

    const base64String = await fileToBase64(values.image);

    const formBody: ApiRequestBody = {
      imageDataUrl: base64String,
      prompt: values.prompt,
      style: values.style,
    };

    abortControllerRef.current = new AbortController();

    const requestPromise = retryWithBackoff(() =>
      axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api`, formBody, {
        signal: abortControllerRef.current?.signal,
      })
    );

    toast.promise(requestPromise, {
      loading: "Running your prompt...",
      success: (response) => {
        addToLocalStorageArray("prompts", response.data);
        setPrompt(response.data);
        setLoading(false);
        form.reset();
        form.setValue("style", "");
        return "Prompt executed successfully!";
      },
      error: (err) => {
        setLoading(false);
        if (axios.isCancel(err)) {
          return "Request aborted";
        }
        console.error(err);
        return "Something went wrong after multiple retries!";
      },
    });
  }

  function abortRequest() {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setLoading(false);
    }
  }

  function fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        const img = new window.Image();
        img.src = reader.result as string;

        img.onload = () => {
          const maxSize = 1920;
          let { width, height } = img;

          // If either dimension exceeds 1920px, scale proportionally
          if (width > maxSize || height > maxSize) {
            const scale = Math.min(maxSize / width, maxSize / height);
            width = Math.floor(width * scale);
            height = Math.floor(height * scale);
          }

          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");

          if (!ctx) {
            reject(new Error("Canvas context not available"));
            return;
          }

          ctx.drawImage(img, 0, 0, width, height);

          const mimeType: string =
            file.type && file.type.startsWith("image/")
              ? file.type
              : "image/jpeg";

          resolve(canvas.toDataURL(mimeType, 0.9));
        };

        img.onerror = (err) => reject(err);
      };

      reader.onerror = (error) => reject(error);

      reader.readAsDataURL(file);
    });
  }

  function addToLocalStorageArray<T>(key: string, newObject: T): void {
    if (typeof window === "undefined") return;

    try {
      const existing = localStorage.getItem(key);
      const array: T[] = existing ? JSON.parse(existing) : [];

      array.push(newObject);

      localStorage.setItem(key, JSON.stringify(array));
    } catch (error) {
      console.error("Error working with localStorage", error);
    }
  }
  async function retryWithBackoff<T>(
    fn: () => Promise<T>,
    retries = 3,
    delay = 1000
  ): Promise<T> {
    try {
      return await fn();
    } catch (error) {
      if (retries <= 0) throw error;

      toast.info(
        `Request failed. Retrying in ${delay / 1000}s... (${retries} left)`
      );
      await new Promise((res) => setTimeout(res, delay));
      return retryWithBackoff(fn, retries - 1, delay * 2); // exponential backoff
    }
  }

  return (
    <div>
      <Card id="prompt-card" className="w-[600px] h-full p-5">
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
                    className="h-[250px] rounded-md "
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
                        className="w-full h-full flex flex-col items-center justify-center gap-2 border border-dashed border-gray-300 rounded-md cursor-pointer"
                      >
                        <span className="font-medium">Image</span>
                        <p className="text-sm text-gray-500">
                          Click to upload image
                        </p>
                      </FormLabel>
                      <FormControl>
                        <Input
                          id="image-upload"
                          type="file"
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
                      autoFocus
                      name="prompt"
                      placeholder="Enter prompt"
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
      {prompt && (
        <div className="flex justify-center items-center mt-5">
          <Card id="prompt-card" className="w-[600px] h-full p-5">
            <div className="flex flex-col gap-5">
              <div className="flex justify-between items-center">
                <div className="flex gap-2">
                  <Image
                    src={prompt.imageUrl}
                    alt="Preview"
                    width={150}
                    height={150}
                  />
                  <div className="flex flex-col gap-2 relative">
                    <p>{prompt.id}</p>
                    <h2 className="text-xl font-semibold">{prompt.prompt}</h2>
                    <p className="text-gray-500">{prompt.style}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
export default ImagePrompt;
