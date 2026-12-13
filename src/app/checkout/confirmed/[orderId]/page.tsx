import type { Metadata } from "next";
import { Suspense } from "react";
import Confirmation from "@/components/checkout/Confirmation";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Your tickets | Plato",
  robots: { index: false },
};

export default function ConfirmedPage({ params }: PageProps<"/checkout/confirmed/[orderId]">) {
  return (
    <>
      <div className="print:hidden">
        <Navbar />
      </div>
      <main className="mx-auto w-full max-w-7xl px-5 pb-24 pt-2 sm:px-8">
        <Suspense fallback={<p className="py-20 text-center text-muted">Loading your tickets...</p>}>
          {params.then(({ orderId }) => (
            <Confirmation orderId={orderId} />
          ))}
        </Suspense>
      </main>
    </>
  );
}