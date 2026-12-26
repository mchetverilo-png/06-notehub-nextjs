"use client";

import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useDebouncedCallback } from "use-debounce";
import SearchBox from "@/components/SearchBox/SearchBox";
import Pagination from "@/components/Pagination/Pagination";
import NoteList from "@/components/NoteList/NoteList";
import Modal from "@/components/Modal/Modal";
import NoteForm from "@/components/NoteForm/NoteForm";
import { fetchNotes } from "@/lib/api";
import styles from "./NotesPage.module.css";

function NotesClient() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);

  const { data, isLoading, isError, error, isSuccess } = useQuery({
    queryKey: ["notes", { page: currentPage, search: searchQuery }],
    queryFn: () => fetchNotes({ page: currentPage, search: searchQuery }),
    placeholderData: keepPreviousData,
  });

  const handleSearch = useDebouncedCallback((value: string): void => {
    setSearchQuery(value.trim());
    setCurrentPage(1);
  }, 400);

  const openForm = (): void => setIsFormOpen(true);
  const closeForm = (): void => setIsFormOpen(false);

  if (isError) {
    throw error;
  }

  const notes = data?.notes ?? [];
  const pageCount = data?.totalPages ?? 0;

  return (
    <div className={styles.app}>
      <header className={styles.toolbar}>
        <SearchBox onSearch={handleSearch} />
        {pageCount > 1 && (
          <Pagination
            pageCount={pageCount}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}
        <button type="button" className={styles.button} onClick={openForm}>
          Create note +
        </button>
      </header>

      {isLoading && <p>Loading, please wait...</p>}
      {isSuccess && notes.length === 0 && <p>No notes found.</p>}
      {notes.length > 0 && <NoteList notes={notes} />}

      {isFormOpen && (
        <Modal onClose={closeForm}>
          <NoteForm onClose={closeForm} />
        </Modal>
      )}
    </div>
  );
}

export default NotesClient;
