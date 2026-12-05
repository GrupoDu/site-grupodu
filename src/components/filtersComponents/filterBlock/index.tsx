"use client";

import styles from "./styles.module.scss";
import React, { useRef } from "react";
import { InputCheckbox } from "@/components/inputCheckbox";

interface IFilter {
  company: string;
  products: string[];
}

/**
 * Componente que renderiza um bloco de filtros
 *
 * @param {{filters: IFilter}} props
 * @param {IFilter} props.filters - Filtros de pesquisa
 * @see IFilter
 */
export const FilterBlock = ({ tags }: { tags: string[] }) => {
  const setTagsSelection = useRef<string[]>([]);

  return (
    <div className={styles.filterBlock}>
      <div className={styles.block}>
        <span className={styles.optionLabel}>Tags</span>
        <ul>
          {tags.map((tag, index) => (
            <li key={index}>
              <InputCheckbox valueListRef={setTagsSelection} value={tag} />
              <span>{formatTagName(tag)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

function formatTagName(tag: string) {
  return `${tag[0].toUpperCase()}${tag.slice(1)}`;
}
