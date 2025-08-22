
"use client";

import { useState } from 'react';
import TherapistList from "@/components/booking/TherapistList";
import TherapistFilter, { FilterValues } from "@/components/booking/TherapistFilter";
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';

export default function BookSessionPage() {
  const [filters, setFilters] = useState<FilterValues>({
    name: "",
    specialty: "",
  });

  const handleApplyFilters = (newFilters: FilterValues) => {
    setFilters(newFilters);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto p-4 md:p-8">
          <div className="my-8 text-center">
              <h1 className="text-3xl md:text-4xl font-bold font-headline">Find Your Therapist</h1>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">Browse our diverse team of licensed speech-language pathologists and select a therapist that's right for you.</p>
          </div>
          <TherapistFilter onApplyFilters={handleApplyFilters} />
          <TherapistList specialtyFilter={filters.specialty} nameFilter={filters.name} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
