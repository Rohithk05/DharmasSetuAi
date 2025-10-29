
import React, { useState, useMemo } from 'react';
import { lawyers } from '../data/lawyers';
import LawyerCard from '../components/LawyerCard';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';

const LawyerDirectoryPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [specializationFilter, setSpecializationFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('name-asc');

  const specializations = useMemo(() => ['all', ...Array.from(new Set(lawyers.map(l => l.specialization)))], []);
  const cities = useMemo(() => ['all', ...Array.from(new Set(lawyers.map(l => l.city)))], []);

  const filteredAndSortedLawyers = useMemo(() => {
    let result = lawyers
      .filter(lawyer => 
        lawyer.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter(lawyer => 
        specializationFilter === 'all' || lawyer.specialization === specializationFilter
      )
      .filter(lawyer => 
        cityFilter === 'all' || lawyer.city === cityFilter
      );

    switch (sortOrder) {
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        break;
    }

    return result;
  }, [searchTerm, specializationFilter, cityFilter, sortOrder]);

  return (
    <div>
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h1 className="text-3xl font-bold text-brand-primary mb-2">Lawyer Directory</h1>
        <p className="text-gray-600">Find the legal expert you need.</p>
        
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Input 
                id="search"
                label="Search by Name"
                type="text"
                placeholder="e.g., Ananya Sharma"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
            />
            <Select 
                id="specialization"
                label="Filter by Specialization"
                value={specializationFilter}
                onChange={e => setSpecializationFilter(e.target.value)}
            >
                {specializations.map(spec => <option key={spec} value={spec}>{spec === 'all' ? 'All Specializations' : spec}</option>)}
            </Select>
            <Select 
                id="city"
                label="Filter by City"
                value={cityFilter}
                onChange={e => setCityFilter(e.target.value)}
            >
                {cities.map(city => <option key={city} value={city}>{city === 'all' ? 'All Cities' : city}</option>)}
            </Select>
            <Select 
                id="sort"
                label="Sort by"
                value={sortOrder}
                onChange={e => setSortOrder(e.target.value)}
            >
                <option value="name-asc">Name (A-Z)</option>
                <option value="name-desc">Name (Z-A)</option>
            </Select>
        </div>
      </div>

      {filteredAndSortedLawyers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAndSortedLawyers.map(lawyer => (
            <LawyerCard key={lawyer.id} lawyer={lawyer} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-brand-primary">No Lawyers Found</h2>
            <p className="text-gray-500 mt-2">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
};

export default LawyerDirectoryPage;
