import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppDispatch } from "@/lib/hooks";
import {
  addPrompt,
  setSelectedPrompt,
  restorePrompts,
} from "@/lib/features/promptsSlice";
import { toast } from "sonner";
import axios from "axios";
import { formSchema } from "@/lib/schemas/formSchema";
import {
  fileToBase64,
  addToLocalStorageArray,
  retryWithBackoff,
} from "@/lib/utils/helpers";
import type { ApiRequestBody } from "@/lib/types";
import z from "zod";

const useFormHook = () => {
  const [loading, setLoading] = useState(false);
  const [firstPrompt, setFirstPrompt] = useState(true);
  const abortControllerRef = useRef<AbortController | null>(null);

  const dispatch = useAppDispatch();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { image: "", prompt: "", style: "" },
  });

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
        setFirstPrompt(false);
        return "Prompt executed successfully!";
      },
      error: (err) => {
        setLoading(false);
        if (axios.isCancel(err)) return "Request aborted";
        console.error(err);
        return "Something went wrong after multiple retries!";
      },
    });
  }

  const abortRequest = () => {
    abortControllerRef.current?.abort();
    setLoading(false);
  };

  const restorePromptsFn = () => {
    try {
      const savedPrompts = localStorage.getItem("prompts");
      if (!savedPrompts) {
        return;
      } else {
        dispatch(restorePrompts(JSON.parse(savedPrompts))!);
        setFirstPrompt(false);
        toast.success("Prompts restored from local storage");
      }
    } catch (error) {
      console.log(error);
      toast.info("history not found");
    }
  };

  return {
    onSubmit,
    abortRequest,
    loading,
    form,
    firstPrompt,
    restorePromptsFn,
  };
};

export default useFormHook;
