import { supabase } from "@/src/supabaseClient";
import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fakeBaseQuery(),

  tagTypes: ["alltours"],

  endpoints: (builder) => ({

    getProducts: builder.query({

      async queryFn() {
        const { data, error } = await supabase
          .from("alltours")
          .select("*")
          .order("id", { ascending: true });

        if (error) return { error };

        return { data };
      },

      providesTags: ["alltours"],
    }),

    addProduct: builder.mutation({

      async queryFn(newProduct) {
        const { data, error } = await supabase
          .from("alltours")
          .insert([newProduct])
          .select();

        if (error) return { error };
        return { data };
      },

      
      invalidatesTags: ["alltours"],
    }),

    
    editProduct: builder.mutation({

     
      async queryFn({ id, ...updates }) {
        
        const { data, error } = await supabase
          .from("alltours")
          .update(updates)
          .eq("id", id)
          .select();

        if (error) return { error };
        return { data };
      },

      invalidatesTags: ["alltours"],
    }),

    deleteProduct: builder.mutation({

      async queryFn(id) {
        const { error } = await supabase
          .from("alltours")
          .delete()
          .eq("id", id);

        if (error) return { error };

        return { data: id };
      },

      invalidatesTags: ["alltours"],
    }),

  }),
});


export const {
  useGetProductsQuery,
  useAddProductMutation,
  useEditProductMutation,
  useDeleteProductMutation,
} = productsApi;