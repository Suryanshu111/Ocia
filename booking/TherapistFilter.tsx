
"use client";

import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export interface FilterValues {
    name: string;
    specialty: string;
}

interface TherapistFilterProps {
  onApplyFilters: (filters: FilterValues) => void;
}

export default function TherapistFilter({ onApplyFilters }: TherapistFilterProps) {
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");

  const handleApply = () => {
    onApplyFilters({ name, specialty });
  };
  
  return (
    <div className="p-4 rounded-lg bg-card border shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div className="relative lg:col-span-2">
                <label htmlFor="search-name" className="block text-sm font-medium text-muted-foreground mb-1">Search by name</label>
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground mt-2" />
                <Input 
                    id="search-name"
                    placeholder="e.g. Jane Doe" 
                    className="pl-10"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>
            <div>
                 <label htmlFor="specialty-filter" className="block text-sm font-medium text-muted-foreground mb-1">Specialty</label>
                <Select onValueChange={(value) => setSpecialty(value === "all" ? "" : value)}>
                    <SelectTrigger id="specialty-filter">
                        <SelectValue placeholder="All Specialties" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Specialties</SelectItem>
                        <SelectItem value="Stuttering">Stuttering</SelectItem>
                        <SelectItem value="Autism">Autism</SelectItem>
                        <SelectItem value="Aphasia">Aphasia</SelectItem>
                        <SelectItem value="Accent Reduction">Accent Reduction</SelectItem>
                        <SelectItem value="Voice Disorders">Voice Disorders</SelectItem>
                        <SelectItem value="Speech Delay">Speech Delay</SelectItem>
                        <SelectItem value="Lisp">Lisp</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div>
                <label htmlFor="sort-filter" className="block text-sm font-medium text-muted-foreground mb-1">Sort by</label>
                <Select>
                    <SelectTrigger id="sort-filter">
                        <SelectValue placeholder="Relevance" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="rating-desc">Rating: High to Low</SelectItem>
                        <SelectItem value="price-asc">Price: Low to High</SelectItem>
                        <SelectItem value="price-desc">Price: High to Low</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <Button onClick={handleApply} className="w-full">
                Apply Filters
            </Button>
        </div>
    </div>
  );
}
