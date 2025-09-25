import {
  useForm,
  UseFormProps,
  UseFormReturn,
  FieldValues,
  SubmitHandler,
} from 'react-hook-form';

/**
 * A custom hook that wraps useForm to handle submissions with only dirty fields.
 * This is useful for PATCH or partial update API calls.
 *
 * @template TFieldValues The form's field values.
 * @param {UseFormProps<TFieldValues>} props Options to pass directly to useForm.
 * @returns {UseFormReturn<TFieldValues> & { handleSubmit: (onValid: SubmitHandler<TFieldValues>) => (e?: React.BaseSyntheticEvent) => Promise<void> }}
 * Returns all useForm methods, but with a modified handleSubmit that filters dirty fields.
 */
export const useDirtyForm = <TFieldValues extends FieldValues = FieldValues>(
  props?: UseFormProps<TFieldValues>
): UseFormReturn<TFieldValues> => {
  const formMethods = useForm<TFieldValues>(props);
  const { handleSubmit, formState: { dirtyFields } } = formMethods;

  const handleDirtySubmit = (onValid: SubmitHandler<TFieldValues>) => {
    return handleSubmit((data: TFieldValues) => {
      // Create a new object to hold only the dirty fields
      const dirtyData = Object.keys(dirtyFields).reduce((acc, key) => {
        // Ensure the key exists in the data and is marked as dirty
        if (dirtyFields[key as keyof typeof dirtyFields]) {
          acc[key as keyof TFieldValues] = data[key as keyof TFieldValues];
        }
        return acc;
      }, {} as TFieldValues);

      // Call the original onValid function with the filtered data
      return onValid(dirtyData);
    });
  };

  return {
    ...formMethods,
    handleSubmit: handleDirtySubmit,
  } as UseFormReturn<TFieldValues>;
};