"use client";

import { Section, SectionHeading } from "@/components/ui/Section";
import { projectPhotos } from "@/config/projects";
import { fadeUp, staggerDelay } from "@/lib/motion";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export function ProjectGallery() {
  return (
    <Section id="projects" tone="surface">
      <SectionHeading
        eyebrow="On the job"
        title={"Real installs. Real\u00a0homes and\u00a0businesses."}
        description="A look at recent Luca Technologies work — doorbells, cameras, networking, and connected devices installed with care."
        align="center"
      />

      <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {projectPhotos.map((photo, index) => (
          <motion.li
            key={photo.src}
            {...fadeUp}
            transition={staggerDelay(index % 4)}
          >
            <Link
              href={photo.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-brand/30 hover:shadow-md"
            >
              <div className="relative aspect-square overflow-hidden bg-surface">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                />
              </div>
            </Link>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}
