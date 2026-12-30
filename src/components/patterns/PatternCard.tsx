import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categoryDetails } from "@/data/categories";
import type { DesignPattern } from "@/types/pattern";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export function PatternCard({ pattern }: { pattern: DesignPattern }) {
  return (
    <Card interactive className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant={pattern.category}>
          {categoryDetails[pattern.category].title}
        </Badge>
        <Badge variant="outline">{pattern.difficulty}</Badge>
      </div>
      <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-950">
        <Link
          href={`/patterns/${pattern.slug}`}
          className="rounded-sm hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          {pattern.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
        {pattern.summary}
      </p>
      <Link
        href={`/patterns/${pattern.slug}`}
        className="mt-5 inline-flex w-fit items-center gap-2 rounded text-sm font-semibold text-indigo-700 transition-colors hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        Découvrir le pattern
        <ArrowRight aria-hidden="true" size={16} />
      </Link>
    </Card>
  );
}
