import { PostgrestError } from "@supabase/supabase-js";

export interface IProductResponse {
  products: IPublicProduct[];
  error?: PostgrestError | null;
}
