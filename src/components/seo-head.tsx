import { useSeo } from "@/lib/seo";

type SeoHeadProps = {
  title: string;
  description: string;
  canonicalPath: string;
};

export function SeoHead(props: SeoHeadProps) {
  useSeo(props);
  return null;
}
