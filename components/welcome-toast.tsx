"use client";

import { useEffect } from "react";
import { toast } from "sonner";

export function WelcomeToast() {
  useEffect(() => {
    // ignore if screen height is too small
    if (window.innerHeight < 650) return;
    if (!document.cookie.includes("welcome-toast=2")) {
      toast("🛍️ ¡Te damos la bienvenida a DepaDopamina!", {
        id: "welcome-toast",
        duration: Infinity,
        onDismiss: () => {
          document.cookie = "welcome-toast=2; max-age=31536000; path=/";
        },
        description: (
          <>
            Descubre decoraciones únicas que llenan tu espacio de alegría y personalidad.{" "}
            <a
              href="/search"
              className="text-[#FFB5A7] hover:underline font-medium"
            >
              Explorar colección
            </a>
            .
          </>
        ),
      });
    }
  }, []);

  return null;
}
