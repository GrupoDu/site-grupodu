"use client";

import { CardProduto } from "../cardsComponents/cardProduto";
import styles from "./styles.module.scss";
import Loading from "../loading";
import { useFetchProductsData } from "@/hooks/useFetchProductsData";
import { useLoading } from "@/hooks/useLoading";
import { useSearchParams } from "next/navigation";

export const Main = ({
  id,
  targetProductType,
}: {
  id: string;
  targetProductType?: string;
}) => {
  const searchParams = useSearchParams();
  const productType = searchParams.get("tags") ?? "";
  const productsData = useFetchProductsData(
    targetProductType ? targetProductType : productType
  );
  const { isLoading } = useLoading();
  const isProductsEmpty = !productsData || productsData.length < 1;
  const productImage = (image: string[]) =>
    image.length < 1 ? ["https://placehold.net/600x600.png"] : image;

  if (isLoading) return <Loading />;

  if (isProductsEmpty && !isLoading) {
    return (
      <main className={styles.main} id={id} style={{ display: "flex" }}>
        <div className={styles.emptyListText}>
          <h3>
            Nenhum produto encontrado da categoria{" "}
            {decodeURIComponent(productType)} encontrado.
          </h3>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.main} id={id} style={{ display: "grid" }}>
      {productsData.map((product) => (
        <CardProduto
          key={product.uuid}
          productName={product.name}
          images={productImage(product.images)}
          description={product.description}
          features={product.features}
          variants={product.variants}
          tags={product.tags}
        />
      ))}
    </main>
  );
};
