"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ReservationForm = dynamic(() => import("./ReservationForm"));

export default function HomeReservationForm() {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "600px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className="min-h-32">
      {visible ? <ReservationForm /> : (
        <button type="button" className="manna-button manna-button-primary" onClick={() => setVisible(true)}>
          예약 신청 열기
        </button>
      )}
    </div>
  );
}
