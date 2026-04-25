import { create } from "zustand";
import { register as registerRequest } from "../../../shared/api";
import { getFields as getFieldsRequest } from "../../../shared/api";

export const useAccountStore = create((set ,get) => ({
    fields: [],
    loading: false,
    error: null,
    getFields: async () => {
        try {
            set({ loading: true, error: null });
            const response = await getFieldsRequest();
            console.log(response);
            set({ 
                fields: response.data.data, 
                loading: false 
            });
        } catch (error) {
            set ({
                error: error.response?.data?.message || "Error al obtener los campos",
                loading: false
            })
        }
    },

    register: async (formData) => {
                try {
                    set({ loading: true, error: null });
                    const response = await registerRequest(formData);
                    console.log(response);
                    set({ loading: false });
                    return { success: true, message: "Cuenta creada exitosamente" };
                } catch (error) {
                    set({ loading: false });
                    return { success: false, message: error.response?.data?.message || "Error al crear la cuenta" };
                }
            },
    
      fetchAccounts: async (apiFn = getFieldsRequest, options = {}) => {
        const { force = false } = options;
        const state = get();
        // evitar llamadas duplicadas
        if (state.loading) return;

        if (!force && state.fields.length > 0) return;

        set({ loading: true, error: null });

        try {
            const fetcher = typeof apiFn === "function" ? apiFn : getFieldsRequest;
            const response = await fetcher();
            set({ fields: response.data?.data || [], loading: false });

        } catch (error) {
            set({ error: error.response?.data?.message || error.message || "Error al cargar accounts", loading: false });
        }

    }
    
}))