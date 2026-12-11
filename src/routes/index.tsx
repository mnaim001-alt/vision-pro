import { createFileRoute } from "@tanstack/react-router";
import { Catalog } from "@/components/catalog/catalog";

export const Route = createFileRoute("/")({ component: Catalog });
