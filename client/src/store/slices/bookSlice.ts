import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { Book } from "../../utils/type";

// ?_page=${page}&_limit=${size}&title_like=${search}
//  totalPage: Math.ceil(+res.headers["x-total-count"] / 4),
export const getAllBook = createAsyncThunk("getAllBook", async () => {
  const res = await axios.get(`http://localhost:8080/books`);
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return res.data;
});
export const addBook = createAsyncThunk("addBook", async (new_book: Book) => {
  const res = await axios.post(`http://localhost:8080/books`, new_book);
  return res.data;
});
export const deleteBook = createAsyncThunk(
  "deleteBook",
  async (id: number | string) => {
    await axios.delete(`http://localhost:8080/books/${id}`);
    return id;
  }
);
export const editBook = createAsyncThunk("editBook", async (book: Book) => {
  const res = await axios.put(`http://localhost:8080/books/${book.id}`, book);
  return res.data;
});
export const searchBook = createAsyncThunk(
  "searchBook",
  async (keyWord: string) => {
    const res = await axios.put(
      `http://localhost:8080/books/title_like=${keyWord}`
    );
    return res.data;
  }
);
const bookSlice = createSlice({
  name: "book",
  initialState: {
    books: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllBook.pending, (state) => {
        {
          state.loading = true;
        }
      })
      .addCase(getAllBook.fulfilled, (state, action) => {
        {
          state.books = action.payload;
          state.loading = false;
        }
      })
      .addCase(addBook.fulfilled, (state: any, action) => {
        state.books.push(action.payload);
      })
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.books = state.books.filter((item: Book) => {
          return item.id !== action.payload;
        });
      })
      .addCase(editBook.fulfilled, (state: any, action) => {
        const check = state.books.findIndex(
          (item: Book) => item.id === action.payload.id
        );
        if (check !== -1) {
          state.books[check] = action.payload;
        }
      })
      .addCase(searchBook.fulfilled, (state, action) => {
        state.books = action.payload;
      });
  },
});
export default bookSlice.reducer;
