import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";

import type { Book } from "./types";
import { useDispatch } from "react-redux";
import { addBook, editBook } from "../store/slices/bookSlice";

interface Props {
  open: boolean;
  initial?: Partial<Book>;
  onClose: () => void;
}

const BookForm: React.FC<Props> = ({ open, initial = {}, onClose }) => {
  const [title, setTitle] = useState(initial.title ?? "");
  const [author, setAuthor] = useState(initial.author ?? "");
  const [year, setYear] = useState(initial.year ?? new Date().getFullYear());
  const [category, setCategory] = useState(initial.category ?? "");
  const [error, setError] = useState<{
    title?: string;
    author?: string;
    year?: string;
    category?: string;
  }>({});
  const dispatch: any = useDispatch();
  useEffect(() => {
    setTitle(initial.title ?? "");
    setAuthor(initial.author ?? "");
    setYear(initial.year ?? new Date().getFullYear());
    setCategory(initial.category ?? "");
    setError({});
  }, [initial, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newError: {
      title?: string;
      author?: string;
      year?: string;
      category?: string;
    } = {};
    let harError = false;
    if (!title.trim()) {
      newError.title = "Tên không được để trống";
      harError = true;
    }
    if (!author.trim()) {
      newError.author = "Author không được để trống";
      harError = true;
    }
    if (!year || year <= 0) {
      newError.year = "Year không được để trống";
      harError = true;
    }
    if (!category.trim()) {
      newError.category = "Category không được để trống";
      harError = true;
    }
    setError(newError);
    if (harError) {
      return;
    }
    if (initial.id) {
      const update_Book = {
        id: Number(initial.id),
        title,
        author,
        year: Number(year),
        category,
      };
      dispatch(editBook(update_Book));
    } else {
      const new_Book = {
        title,
        author,
        year: Number(year),
        category,
      };
      dispatch(addBook(new_Book));
    }
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{initial.id ? "Edit Book" : "Add Book"}</DialogTitle>
        <DialogContent className="flex flex-col gap-[15px] space-y-4 !pt-2">
          <TextField
            error={!!error.title}
            label={error.title ? error.title : "Title"}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
            focused
            // required
          />
          <TextField
            error={!!error.author}
            label={error.author ? error.author : "Author"}
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            fullWidth
            // required
          />
          <TextField
            error={!!error.year}
            label={error.year ? error.year : "Year"}
            type="number"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            fullWidth
          />
          <TextField
            error={!!error.category}
            label={error.category ? error.category : "Category"}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            fullWidth
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            {initial.id ? "Save" : "Add"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default BookForm;
