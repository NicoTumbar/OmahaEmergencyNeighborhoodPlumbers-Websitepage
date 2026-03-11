import React from "react";
import { ContainerScroll } from "./ui/container-scroll-animation";

export default function Showcase() {
  return (
    <div className="flex flex-col overflow-hidden bg-white">
      <ContainerScroll
        titleComponent={
          <>
            <h2 className="text-4xl font-semibold text-primary-dark">
              Unleash the power of <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none text-primary-sea">
                Expert Plumbing
              </span>
            </h2>
          </>
        }
      >
        <img
          src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=1400"
          alt="Professional plumbing work"
          className="mx-auto rounded-2xl object-cover h-full w-full object-center"
          draggable={false}
          referrerPolicy="no-referrer"
        />
      </ContainerScroll>
    </div>
  );
}
