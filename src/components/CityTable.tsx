import React from 'react';
import { City } from '../types';
import { MapPin, Thermometer } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

interface CityTableProps {
  cities: City[];
  loading?: boolean;
}

export const CityTable: React.FC<CityTableProps> = ({ cities, loading = false }) => {
  // Get pollution level color and label based on pollution index
  const getPollutionLevel = (pollution: number) => {
    if (pollution < 30) return { variant: 'secondary' as const, label: 'Good' };
    if (pollution < 50) return { variant: 'outline' as const, label: 'Moderate' };
    if (pollution < 70) return { variant: 'destructive' as const, label: 'Unhealthy' };
    return { variant: 'destructive' as const, label: 'Hazardous' };
  };

  if (loading) {
    return (
      <Card>
        <CardContent>
          <div className="p-8 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <p className="mt-4 text-muted-foreground">Loading cities data...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (cities.length === 0) {
    return (
      <Card>
        <CardContent>
          <div className="p-8 text-center">
            <MapPin className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-4 text-muted-foreground">No cities found matching your criteria.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      {/* Desktop table view */}
      <div className="hidden md:block overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                Thumbnail
              </TableHead>
              <TableHead>
                City
              </TableHead>
              <TableHead>
                Country
              </TableHead>
              <TableHead>
                Pollution Index
              </TableHead>
              <TableHead>
                Description
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cities.map((city, index) => {
              const pollutionLevel = getPollutionLevel(city.pollution);
              return (
                <TableRow key={`${city.name}-${index}`}>
                  <TableCell className="whitespace-nowrap">
                    {city.thumbnail ? (
                      <img
                        src={city.thumbnail}
                        alt={city.name}
                        className="h-12 w-12 rounded object-cover"
                      />
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 text-muted-foreground mr-2" />
                      <span className="font-medium">{city.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    <span>{city.country}</span>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    <div className="flex items-center">
                      <Thermometer className="h-4 w-4 text-muted-foreground mr-2" />
                      <span className="font-medium">{city.pollution.toFixed(1)}</span>
                      <Badge variant={pollutionLevel.variant} className="ml-2">
                        {pollutionLevel.label}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="text-muted-foreground line-clamp-2">{city.description}</p>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Mobile card view */}
      <div className="md:hidden">
        {cities.map((city, index) => {
          const pollutionLevel = getPollutionLevel(city.pollution);
          return (
            <div key={`${city.name}-${index}`} className="border-b last:border-b-0 p-4">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center">
                  {city.thumbnail && (
                    <img
                      src={city.thumbnail}
                      alt={city.name}
                      className="h-10 w-10 rounded object-cover mr-2"
                    />
                  )}
                  <MapPin className="h-4 w-4 text-muted-foreground mr-2" />
                  <h3 className="font-medium">{city.name}</h3>
                </div>
                <span className="text-muted-foreground">{city.country}</span>
              </div>

              <div className="flex items-center mb-3">
                <Thermometer className="h-4 w-4 text-muted-foreground mr-2" />
                <span className="font-medium mr-2">
                  {city.pollution.toFixed(1)}
                </span>
                <Badge variant={pollutionLevel.variant}>
                  {pollutionLevel.label}
                </Badge>
              </div>

              <p className="text-muted-foreground">{city.description}</p>
            </div>
          );
        })}
      </div>
    </Card>
  );
};