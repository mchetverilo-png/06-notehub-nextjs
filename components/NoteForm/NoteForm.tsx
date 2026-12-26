"use client";

import { ErrorMessage, Field, Form, Formik } from "formik";
import type { FormikHelpers } from "formik";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNote } from "@/lib/api";
import type { NewNote, NoteTag } from "@/types/note";
import styles from "./NoteForm.module.css";

interface NoteFormProps {
  onClose: () => void;
}

const TAG_OPTIONS: NoteTag[] = [
  "Todo",
  "Work",
  "Personal",
  "Meeting",
  "Shopping",
];

const INITIAL_VALUES: NewNote = {
  title: "",
  content: "",
  tag: "Todo",
};

const NoteSchema = Yup.object().shape({
  title: Yup.string()
    .required("Please enter a title")
    .min(3, "Too short: minimum 3 characters")
    .max(50, "Too long: maximum 50 characters"),
  content: Yup.string().max(500, "Too long: maximum 500 characters"),
  tag: Yup.mixed<NoteTag>()
    .required("Please choose a tag")
    .oneOf(TAG_OPTIONS, "Unknown tag"),
});

function NoteForm({ onClose }: NoteFormProps) {
  const queryClient = useQueryClient();

  const { mutate, isPending, isError } = useMutation({
    mutationFn: (note: NewNote) => createNote(note),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      onClose();
    },
  });

  const handleSubmit = (
    values: NewNote,
    { resetForm }: FormikHelpers<NewNote>,
  ): void => {
    mutate(values, { onSuccess: () => resetForm() });
  };

  return (
    <Formik<NewNote>
      initialValues={INITIAL_VALUES}
      validationSchema={NoteSchema}
      onSubmit={handleSubmit}
    >
      <Form className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="title">Title</label>
          <Field id="title" type="text" name="title" className={styles.input} />
          <ErrorMessage
            name="title"
            component="span"
            className={styles.error}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="content">Content</label>
          <Field
            as="textarea"
            id="content"
            name="content"
            rows={8}
            className={styles.textarea}
          />
          <ErrorMessage
            name="content"
            component="span"
            className={styles.error}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="tag">Tag</label>
          <Field as="select" id="tag" name="tag" className={styles.select}>
            {TAG_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Field>
          <ErrorMessage name="tag" component="span" className={styles.error} />
        </div>

        {isError && (
          <span className={styles.error}>
            Could not create the note. Try again.
          </span>
        )}

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={styles.submitButton}
            disabled={isPending}
          >
            Create note
          </button>
        </div>
      </Form>
    </Formik>
  );
}

export default NoteForm;
