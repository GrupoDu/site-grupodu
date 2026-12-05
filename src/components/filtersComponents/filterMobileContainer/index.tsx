"use client";

import styles from "./styles.module.scss";
import { productsFiltersList } from "@/constants/productsFiltersList";
import { FilterBlock } from "../../filtersComponents/filterBlock";
import { FiltersMobile } from "../../filtersComponents/filtersMobile";
import { useHandleOpenFilterMobile } from "@/hooks/useHandleOpenFilterMobile";
import { Button } from "../../ui/buttons/button";
import { clearProductsFilter } from "@/utils/clearProductsFilter";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { ButtonDecoration } from "@/components/ui/buttons/buttonDecoration";

/** Componente que renderiza um container de filtros para dispositivos móveis */
export const FilterMobileContainer = ({ tags }: { tags: string[] }) => {
  const { filterIsOpen, openFilterMobile, closeFilterMobile } =
    useHandleOpenFilterMobile();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const actualFilter = searchParams.get("filter") || "";

  useEffect(() => {
    closeFilterMobile();
  }, [actualFilter]);

  return (
    <>
      <FiltersMobile openFilterClickEvent={openFilterMobile} />
      <div
        className={`${styles.filterBlockMobile} ${filterIsOpen && styles.filterMobileOpen}`}
      >
        <FilterBlock tags={tags} />
        <ButtonDecoration
          theme="#040826"
          border="#040826"
          color="white"
          borderRadius="4px"
          type="button"
          click={() => clearProductsFilter(pathname)}
        >
          Limpar Filtros
        </ButtonDecoration>
        <Button type="button" click={closeFilterMobile}>
          Fechar filtros
        </Button>
      </div>
    </>
  );
};
