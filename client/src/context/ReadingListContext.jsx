import { createContext, useContext, useEffect, useReducer } from 'react';

const STORAGE_KEY = 'library_reading_list';
const ReadingListContext = createContext(null);

function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      const exists = state.some((item) => item.id === action.payload.id);
      return exists ? state : [...state, action.payload];
    }
    case 'REMOVE_BOOK':
      return state.filter((item) => item.id !== action.payload);
    case 'CLEAR_LIST':
      return [];
    default:
      return state;
  }
}

function loadInitialList() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function ReadingListProvider({ children }) {
  const [items, dispatch] = useReducer(readingListReducer, [], loadInitialList);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addBook = (book) => dispatch({ type: 'ADD_BOOK', payload: book });
  const removeBook = (id) => dispatch({ type: 'REMOVE_BOOK', payload: id });
  const clearList = () => dispatch({ type: 'CLEAR_LIST' });

  return (
    <ReadingListContext.Provider
      value={{ items, count: items.length, addBook, removeBook, clearList }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const ctx = useContext(ReadingListContext);
  if (!ctx) throw new Error('useReadingList must be used inside ReadingListProvider');
  return ctx;
}

