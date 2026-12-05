import styles from "../styles.module.scss";
import { Main } from "@/components/main";
import { HeroSectionProductsPage } from "@/components/heroSectionProdutcsPage";
import { Suspense } from "react";
import Loading from "@/components/loading";
import { Metadata } from "next";
import { MdKeyboardArrowDown } from "react-icons/md";
import Script from "next/script";
import { ContactProductsPageSection } from "@/components/contactsProductsPageSection";

export const revalidate = 7200;

const jsonLd = {
  "@context": "https://schema.org/",
  "@type": "Product",
  name: "Masseira para Obras",
  description:
    "Plataforma de trabalho metálica para serviços em altura, com capacidade de 300kg, escada integrada e rodízios reforçados. Indicada para construção civil, manutenção industrial e instalações que exigem segurança e mobilidade elevadas.",
  offers: {
    "@type": "Offer",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
  },
};

export const metadata: Metadata = {
  title: "Carro Plataforma – Plataforma de Trabalho",
  description:
    "Há mais de 10 anos no mercado, o Grupo Du Car traz qualidade e inovação em todos os seus segmentos de atuação.",
};

export default function ProdutoPge() {
  return (
    <>
      <Script
        id="dommetal-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={<Loading />}>
        <div className={styles.page}>
          <HeroSectionProductsPage paginaAnterior="dom metal" />
          <div className={styles.tituloProdutos}>
            <MdKeyboardArrowDown className={styles.arrow} />
            <h2>Nossa linha completa de Plataformas de Trabalho</h2>
          </div>
          <Main id="produtos" targetProductType={"plataforma"} />
          <hr className={styles.hr} />
          <ContactProductsPageSection />
        </div>
      </Suspense>
    </>
  );
}
