import { debounce } from "@/lib/form/debounce";
import { useEffect } from "react";
import { useForm, type FieldValues, type UseFormProps } from "react-hook-form";

interface Props<T extends FieldValues> extends UseFormProps<T> {
  formId: string;
  version: string;
}

const getStorageKey = (formId: string, version: string) =>
  `form.draft.${formId}.${version}`;

export function usePersistedForm<T extends FieldValues>({
  formId,
  version,
  ...options
}: Props<T>) {
  const storageKey = getStorageKey(formId, version);

  const form = useForm({
    ...options,
    defaultValues: async () => {
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          return {
            ...options.defaultValues,
            ...JSON.parse(raw),
          };
        }
      } catch {
        localStorage.removeItem(storageKey);
      }
      return options.defaultValues as T;
    },
  });

  useEffect(() => {
    const save = debounce((values: Partial<T>) => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(values));
      } catch {}
    });

    const unsubscribe = form.subscribe({
      formState: {
        values: true,
      },
      callback: ({ values }) => {
        save(values);
      },
    });

    return () => {
      unsubscribe();
      save.cancel();
    };
  }, [form, storageKey]);

  return {
    ...form,
  };
}

export const clearStorage = (formId: string, version: string) =>
  localStorage.removeItem(getStorageKey(formId, version));
