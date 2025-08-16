import { useState, useEffect, useCallback } from 'react';
import { Search, Globe, MapPin, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CityTable } from './components/CityTable';
import { Pagination } from './components/Pagination';
import { CountrySelector } from './components/CountrySelector';
import { fetchCities } from './services/api';
import { ApiResponse, CountryCode } from './types';

function App() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedCountry, setSelectedCountry] = useState<CountryCode>('PL');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');

  const loadCities = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchCities({
        country: selectedCountry,
        page: currentPage,
        limit: itemsPerPage,
        search: ''
      });
      setData(response);
    } catch (err) {
      setError('Failed to fetch cities data. Please try again.');
      console.error('Error fetching cities:', err);
    } finally {
      setLoading(false);
    }
  }, [selectedCountry, currentPage, itemsPerPage]);

  useEffect(() => { loadCities(); }, [loadCities]);
  useEffect(() => { setCurrentPage(1); }, [selectedCountry]);
  const handleItemsPerPageChange = (newLimit: number) => { setItemsPerPage(newLimit); setCurrentPage(1); };

  const totalPages = data ? Math.ceil(data.total / data.limit) : 0;
  const filteredCities = (data?.cities || []).filter(city =>
    city.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
          <div className="flex items-center justify-center mb-2">
            <Globe className="h-8 w-8 text-primary mr-3 animate-pulse" />
            <h1 className="text-3xl font-bold text-foreground">Most Polluted Cities</h1>
          </div>
          <p className="text-muted-foreground">Explore air quality data for cities across Europe</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters Section */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <CountrySelector
                selectedCountry={selectedCountry}
                onCountryChange={setSelectedCountry}
                disabled={loading}
              />
              <div className="flex flex-col space-y-2">
                <label htmlFor="search" className="text-sm font-medium text-foreground">Search Cities</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <Input
                    id="search"
                    type="text"
                    placeholder="Search by city name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    disabled={loading}
                    className="pl-10 focus:scale-105 transition-transform duration-200"
                  />
                </div>
              </div>

              {/* Results Summary with animation */}
              <div className="flex flex-col md:flex-row md:space-x-6 justify-end items-start md:items-center">
                {data && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="flex items-center space-x-2 mb-2 md:mb-0 p-2 bg-card rounded-lg shadow-sm hover:shadow-md"
                    >
                      <MapPin className="w-5 h-5 text-primary animate-pulse" />
                      <div className="flex flex-col">
                        <span className="text-lg font-bold text-primary">{data.total}</span>
                        <span className="text-sm text-muted-foreground">Total cities found</span>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="flex items-center space-x-2 p-2 bg-card rounded-lg shadow-sm hover:shadow-md"
                    >
                      <CheckCircle className="w-5 h-5 text-green-600 animate-pulse" />
                      <div className="flex flex-col">
                        <span className="text-lg font-bold text-green-600">{data.validCityCount}</span>
                        <span className="text-sm text-muted-foreground">Valid cities</span>
                      </div>
                    </motion.div>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Error Message */}
        {error && (
          <Card className="mb-6 border-destructive">
            <CardContent className="p-4">
              <CardTitle className="text-destructive mb-2">Error</CardTitle>
              <CardDescription className="text-destructive mb-3">{error}</CardDescription>
              <Button variant="outline" size="sm" onClick={loadCities}>Try again</Button>
            </CardContent>
          </Card>
        )}

        {/* Cities Table */}
        <div className="mb-6">
          <CityTable
            cities={filteredCities}
            loading={loading}
          />
        </div>

        {/* Pagination */}
        {data && data.total > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            itemsPerPage={itemsPerPage}
            totalItems={data.total}
            onPageChange={setCurrentPage}
            onItemsPerPageChange={handleItemsPerPageChange}
            disabled={loading}
          />
        )}
      </div>
    </div>
  );
}

export default App;