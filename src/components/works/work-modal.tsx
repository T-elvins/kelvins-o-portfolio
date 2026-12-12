"use client";
import React from "react";
import Link from "next/link";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
  useModal,
} from "../ui/animated-modal";
import { FloatingDock } from "../ui/floating-dock";
import SmoothScroll from "../smooth-scroll";
import { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const CloseButton = () => {
  const { setOpen } = useModal();
  return (
    <button
      onClick={() => setOpen(false)}
      className="px-2 py-1 bg-gray-200 text-black dark:bg-black dark:border-black dark:text-white border border-gray-300 rounded-md text-sm w-28"
    >
      Close
    </button>
  );
};

const ProjectContents = ({ project }: { project: Project }) => (
  <>
    <h4 className="text-lg md:text-2xl text-neutral-600 dark:text-neutral-100 font-bold text-center mb-8">
      {project.title}
    </h4>
    <div className="flex flex-col md:flex-row md:justify-evenly max-w-screen overflow-hidden md:overflow-visible">
      {project.skills.frontend?.length > 0 && (
        <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
          <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500">
            Frontend
          </p>
          <FloatingDock items={project.skills.frontend} />
        </div>
      )}
      {project.skills.backend?.length > 0 && (
        <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
          <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500">
            Backend
          </p>
          <FloatingDock items={project.skills.backend} />
        </div>
      )}
    </div>
    {project.content}
  </>
);

/** Wraps any card or row. Clicking it opens the full case study. */
export function WorkModal({
  project,
  children,
  className,
}: {
  project: Project;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Modal>
      <ModalTrigger
        className={cn(
          "bg-transparent p-0 text-left block w-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground",
          className
        )}
      >
        {children}
      </ModalTrigger>
      <ModalBody className="md:max-w-4xl md:max-h-[80%] overflow-auto">
        <SmoothScroll isInsideModal={true}>
          <ModalContent>
            <ProjectContents project={project} />
          </ModalContent>
        </SmoothScroll>
        <ModalFooter className="gap-4">
          <CloseButton />
          {project.live && project.live !== "#" && (
            <Link href={project.live} target="_blank" rel="noopener">
              <button className="bg-black text-white dark:bg-white dark:text-black text-sm px-3 py-1 rounded-md border border-black min-w-28">
                {project.liveLabel ?? "Visit"}
              </button>
            </Link>
          )}
        </ModalFooter>
      </ModalBody>
    </Modal>
  );
}
