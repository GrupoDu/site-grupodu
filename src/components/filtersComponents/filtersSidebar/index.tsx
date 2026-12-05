"use client";

import styles from "./styles.module.scss";
import { FilterBlock } from "../filterBlock";
import { Button } from "../../ui/buttons/button";
import { clearProductsFilter } from "@/utils/clearProductsFilter";
import { usePathname } from "next/navigation";
import { productsFiltersList } from "@/constants/productsFiltersList";
import { BarLoader } from "react-spinners";

export const FiltersSidebar = ({ tags }: { tags: string[] }) => {
  const pathname = usePathname();

  if (tags.length < 1 || !tags) {
    return (
      <div className={styles.filtersContainer}>
        <h3>Filtros</h3>
        <BarLoader color={"gray"} />
        <Button
          disabled={true}
          type="button"
          click={() => clearProductsFilter(pathname)}
        >
          Limpar filtros
        </Button>
      </div>
    );
  }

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
