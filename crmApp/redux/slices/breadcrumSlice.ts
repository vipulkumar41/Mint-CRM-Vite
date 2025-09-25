import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface BreadcrumbItem {
  path: string;
  title: string;
}

interface BreadcrumbState {
  breadcrumbs: BreadcrumbItem[];
}

const initialState: BreadcrumbState = {
  breadcrumbs: [],
};

export const breadcrumbSlice = createSlice({
  name: 'breadcrumb',
  initialState,
  reducers: {
    setBreadcrumbs: (state, action: PayloadAction<BreadcrumbItem[]>) => {
      state.breadcrumbs = action.payload;
    },
    resetBreadcrumbs: (state) => {
      state.breadcrumbs = [];
    },
  },
});

export const { setBreadcrumbs, resetBreadcrumbs } = breadcrumbSlice.actions;

export default breadcrumbSlice.reducer;