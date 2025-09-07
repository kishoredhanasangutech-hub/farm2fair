
import React, { useState, useMemo, useEffect } from 'react';
import { Product } from '../types';
import { getProducts } from '../lib/api';
import ProductCard from '../components/ProductCard';
import FilterSearch from '../components/filters/FilterSearch';
import FilterSelect from '../components/filters/FilterSelect';

const MarketplacePage = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    milletType: 'all',
    price: 'all',
    location: 'all',
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const productsData = await getProducts();
        setAllProducts(productsData);
      } catch (err) {
        setError('Failed to fetch products. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const { uniqueMilletTypes, uniqueLocations } = useMemo(() => {
    const milletTypes = new Set(allProducts.map(p => p.milletType));
    const locations = new Set(allProducts.map(p => p.location));
    return {
        uniqueMilletTypes: ['all', ...Array.from(milletTypes)],
        uniqueLocations: ['all', ...Array.from(locations)]
    };
  }, [allProducts]);

  const milletTypeOptions = uniqueMilletTypes.map(type => ({ value: type, label: type === 'all' ? 'All Types' : type }));
  const locationOptions = uniqueLocations.map(loc => ({ value: loc, label: loc === 'all' ? 'All Locations' : loc }));
  const priceOptions = [
    { value: 'all', label: 'Default' },
    { value: 'low-to-high', label: 'Low to High' },
    { value: 'high-to-low', label: 'High to Low' },
  ];

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const filteredProducts = useMemo(() => {
    return allProducts
      .filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter(product => 
        filters.milletType === 'all' || product.milletType === filters.milletType
      )
      .filter(product =>
        filters.location === 'all' || product.location === filters.location
      )
      .sort((a, b) => {
        if (filters.price === 'low-to-high') return a.price - b.price;
        if (filters.price === 'high-to-low') return b.price - a.price;
        return 0;
      });
  }, [searchTerm, filters, allProducts]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Filters Sidebar */}
      <aside className="w-full md:w-1/4 lg:w-1/5 md:pr-8 md:border-r">
        <div className="sticky top-24 space-y-6">
            <h2 className="text-2xl font-bold">Filters</h2>
            <FilterSearch
                label="Search Products"
                placeholder="Search for millets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <FilterSelect
                label="Millet Type"
                id="milletType"
                name="milletType"
                value={filters.milletType}
                onChange={handleFilterChange}
                options={milletTypeOptions}
            />
            <FilterSelect
                label="Price"
                id="price"
                name="price"
                value={filters.price}
                onChange={handleFilterChange}
                options={priceOptions}
            />
            <FilterSelect
                label="Location"
                id="location"
                name="location"
                value={filters.location}
                onChange={handleFilterChange}
                options={locationOptions}
            />
        </div>
      </aside>

      {/* Product Grid */}
      <main className="flex-1">
        <h1 className="text-3xl font-bold mb-6">Explore the Marketplace</h1>
        {isLoading ? (
          <p>Loading products...</p>
        ) : error ? (
            <p className="text-destructive">{error}</p>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground mt-12">No products found matching your criteria.</p>
        )}
      </main>
    </div>
  );
};

export default MarketplacePage;
