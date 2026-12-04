"use client";

import styles from "./styles.module.scss";
import { FilterBlock } from "../filterBlock";
import { Button } from "../../ui/buttons/button";
import { clearProductsFilter } from "@/utils/clearProductsFilter";
import { usePathname } from "next/navigation";
import { productsFiltersList } from "@/constants/productsFiltersList";

export const FiltersSidebar = ({ tags }: { tags: string[] }) => {
  const pathname = usePathname();

  return (
    <div className={styles.filtersContainer}>
      <h3>Filtros</h3>
      <FilterBlock tags={tags} />
      <Button type="button" click={() => clearProductsFilter(pathname)}>
        Limpar filtros
      </Button>
    </div>
  );
};
