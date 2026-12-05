import styles from "./page.module.scss";
import SegmentsRedirectionButton from "@/components/segmentsRedirectionButton";
import { infoSegmentos } from "@/constants/segmentos";
import { Main } from "@/components/main";
import { FiltersSidebar } from "@/components/filtersComponents/filtersSidebar";
import { Suspense } from "react";
import Loading from "@/components/loading";
import { FilterMobileContainer } from "@/components/filtersComponents/filterMobileContainer";
import { IResponsePayload } from "@/@types/responsePayload.interface";

const ProdutosPage = async () => {
  const tags = (await getProductsTags()) ?? [];

  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <div className={styles.contentContainer}>
          <h1>Explore nosso catálogo</h1>
          <p>
            Do canteiro de obras à sua academia ou ambiente planejado, reunimos
            em uma única vitrine nossas soluções para construção, móveis sob
            medida e equipamentos de musculação. Qualidade, resistência e design
            pensados para atender empresas, profissionais e projetos de todos os
            portes.
          </p>
          <div className={styles.segmentos}>
            {infoSegmentos.map((info, index) => (
              <SegmentsRedirectionButton
                key={index}
                src={info.img.src}
                alt={info.img.alt}
                gradient={info.gradient}
                text={info.title}
                link={info.page}
                disabled={info.disabled}
              />
            ))}
          </div>
        </div>
      </div>
      <div className={styles.main}>
        <Suspense fallback={<Loading />}>
          <FilterMobileContainer tags={tags} />
          <FiltersSidebar tags={tags} />
        </Suspense>
        <div className={styles.productsContainer}>
          <Suspense fallback={<Loading />}>
            <Main id="produtos" />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

async function getProductsTags() {
  try {
    const URL = process.env.API_URL;

    const res = await fetch(`${URL}/publicProduct/all`, {
      next: { revalidate: 604800 },
    });

    if (!res.ok) throw new Error("Erro ao buscar tags");
    const data: IResponsePayload<IPublicProduct[]> = await res.json();

    return extractTags(data.data);
  } catch (e) {
    console.error((e as Error).message);
  }
}

function extractTags(products: IPublicProduct[]) {
  const tags: string[] = [];

  products.forEach((product) => {
    product.tags.forEach((t) => {
      if (!hasTag(t, tags)) tags.push(t);
    });
  });

  return tags;
}

function hasTag(tag: string, extractedTags: string[]) {
  return extractedTags.includes(tag);
}

export default ProdutosPage;
