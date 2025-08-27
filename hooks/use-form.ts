import { ApiRequestBody } from "@/lib/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState } from "react";
import { toast } from "sonner";
import z from "zod";

import { addPrompt, setSelectedPrompt } from "@/lib/features/promptsSlice";
import { useAppDispatch } from "@/lib/hooks";
import axios from "axios";
import { useForm } from "react-hook-form";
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
  prompt: z
    .string()
    .min(3, {
      message: "Give a clear and concise Prompt",
    })
    .max(50, {
      message: "Prompt must be less than 50 characters",
    }),
  style: z.string().min(1, {
    message: "Please select a style",
  }),
});
const useFormHook = () => {
  const [loading, setLoading] = useState(false);

  const dispatch = useAppDispatch();

  const addToLocalStorageArray = <T>(key: string, newObject: T): void => {
    if (typeof window === "undefined") return;

    try {
      const existing = localStorage.getItem(key);
      const array: T[] = existing ? JSON.parse(existing) : [];

      array.push(newObject);

      localStorage.setItem(key, JSON.stringify(array));
    } catch (error) {
      console.error("Error working with localStorage", error);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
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
  };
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
        dispatch(setSelectedPrompt(response.data));
        dispatch(addPrompt(response.data));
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

  const abortRequest = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setLoading(false);
    }
  };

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
  return {
    onSubmit,
    abortRequest,
    loading,
    form,
  };
};

export default useFormHook;
