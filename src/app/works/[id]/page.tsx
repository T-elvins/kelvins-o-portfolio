"use client";

import { useParams } from "next/navigation";
import WorkDetail from "@/components/works/work-detail";

export default function WorkPage() {
  const params = useParams<{ id: string }>();
  return <WorkDetail id={params.id} />;
}
