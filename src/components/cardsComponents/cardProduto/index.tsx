"use client";

import styles from "./styles.module.scss";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import { LuCheckCheck } from "react-icons/lu";
import { BulletProduct } from "../../bulletsComponents/bulletProduct";
import { ProductImages } from "@/components/displayProductImage";
import { useState } from "react";

type CardProdutoProps = {
  productName: string;
  images: string[];
  description: string;
  features: string[];
  tags: string[];
  variants?: string[];
};

export const CardProduto = (props: CardProdutoProps) => {
  const { description, features, images, productName, variants, tags } = props;
  const hasVariants = !!variants && variants.length > 0;
  const [variant, setVariant] = useState("");

  const message: string = encodeURIComponent(
    `Ola, gostaria de saber mais sobre o produto ${productName} ${variant}`
  );
  const number: string = "5581999040919";

  return (
    <div className={styles.produtoContainer}>
      <div className={styles.imageContainer}>
        <div className={styles.tags}>
          {tags.map((tag) => (
            <Tag tag={tag} />
          ))}
        </div>
        <ProductImages images={images} />
      </div>
      <div className={styles.productInfo}>
        <div className={styles.title}>
          <h4>{productName}</h4>
          {hasVariants && (
            <select
              name="variants"
              id=""
              onChange={(e) => setVariant(e.target.value)}
            >
              <option value="" selected={true} disabled={true}>
                Escolha uma variante
              </option>
              {variants.map((v, index) => (
                <option key={index} value={v}>
                  {v}
                </option>
              ))}
            </select>
          )}
        </div>
        <hr />
        <div className={styles.bulletsContainer}>
          <p>{description}</p>
        </div>
      </div>
      <Link
        href={`https://wa.me/${number}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.button}
      >
        <span>
          Entrar em contato <FaWhatsapp color="white" className={styles.icon} />
        </span>
        {variant && (
          <span className={styles.variant}>
            Saber mais sobre {productName} {variant}
          </span>
        )}
      </Link>
    </div>
  );
};

function Tag({ tag }: { tag: string }) {
  return <div className={styles.tag}>{tag}</div>;
}
