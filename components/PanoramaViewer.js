"use client";
import { useEffect, useRef } from "react";
import * as PhotoSphereViewer from "photo-sphere-viewer";
import "photo-sphere-viewer/dist/photo-sphere-viewer.css";

export default function PanoramaViewer({ src }) {
  const containerRef = useRef(null);
  const viewerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current && !viewerRef.current) {
      viewerRef.current = new PhotoSphereViewer.Viewer({
        container: containerRef.current,
        panorama: src,
        navbar: ["zoom", "fullscreen"],
        touchmoveTwoFingers: true,
      });
    }

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, [src]);

  return (
    <div
      ref={containerRef}
      className="w-full h-[500px] rounded-2xl overflow-hidden shadow-lg"
    />
  );
}