
import { useState, useEffect, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { H1BCase, SearchFilters } from '@/types/h1b';
import { applyH1BFilters } from '@/lib/h1bFilters';

export const useH1BData = () => {
  const [data, setData] = useState<H1BCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);
  const [totalEmployers, setTotalEmployers] = useState(0);
  const [totalStates, setTotalStates] = useState(0);
  const [averageSalary, setAverageSalary] = useState(0);
  const [totalOccupations, setTotalOccupations] = useState(0);
  const latestRequest = useRef(0);

  const fetchStats = async () => {
    try {
      // Get total unique employers
      const { data: employersData, error: employersError } = await supabase
        .from('healthcare_h1b_cases')
        .select('EMPLOYER_NAME')
        .not('EMPLOYER_NAME', 'is', null);

      if (employersError) throw employersError;

      const uniqueEmployers = new Set(employersData.map(item => item.EMPLOYER_NAME)).size;
      setTotalEmployers(uniqueEmployers);

      // Get total unique states
      const { data: statesData, error: statesError } = await supabase
        .from('healthcare_h1b_cases')
        .select('WORKSITE_STATE')
        .not('WORKSITE_STATE', 'is', null);

      if (statesError) throw statesError;

      const uniqueStates = new Set(statesData.map(item => item.WORKSITE_STATE)).size;
      setTotalStates(uniqueStates);

      // Get total unique occupations (using SOC_TITLE for healthcare occupations)
      const { data: occupationsData, error: occupationsError } = await supabase
        .from('healthcare_h1b_cases')
        .select('SOC_TITLE')
        .not('SOC_TITLE', 'is', null);

      if (occupationsError) throw occupationsError;

      const uniqueOccupations = new Set(occupationsData.map(item => item.SOC_TITLE)).size;
      setTotalOccupations(uniqueOccupations);

    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  const fetchData = async (filters?: SearchFilters, page: number = 1, pageSize: number = 20, sortBy?: string, sortOrder: 'asc' | 'desc' = 'desc') => {
    // Only the newest request may update the state, so a slow older search can't overwrite it.
    const requestId = ++latestRequest.current;
    try {
      setLoading(true);

      let queryBuilder = supabase
        .from('healthcare_h1b_cases')
        .select('*', { count: 'exact' });

      // Keyword + refine filters (multiple values are matched with "in")
      queryBuilder = applyH1BFilters(queryBuilder, filters);

      // Apply sorting
      let sortColumn = 'WAGE_RATE_OF_PAY_FROM'; // default to salary
      if (sortBy === 'wage_rate_of_pay_from') sortColumn = 'WAGE_RATE_OF_PAY_FROM';
      else if (sortBy === 'employer_name') sortColumn = 'EMPLOYER_NAME';
      else if (sortBy === 'year') sortColumn = 'Year';
      else if (sortBy === 'case_number') sortColumn = 'CASE_NUMBER';
      
      queryBuilder = queryBuilder.order(sortColumn, { ascending: sortOrder === 'asc' });

      // Apply pagination
      const from = (page - 1) * pageSize;
      const to = from + pageSize - 1;
      queryBuilder = queryBuilder.range(from, to);

      const { data: queryResult, error: queryError, count } = await queryBuilder;
      if (requestId !== latestRequest.current) return;

      if (queryError) {
        console.error('Supabase query error:', queryError);
        throw queryError;
      }

      // Cast the data directly since field names match
      const mappedData: H1BCase[] = (queryResult || []) as H1BCase[];
      
      setData(mappedData);
      setTotalCount(count || 0);
      setError(null);
    } catch (err) {
      if (requestId !== latestRequest.current) return;
      console.error('Error fetching H1B data:', err);
      setError(err instanceof Error ? err.message : 'An error occurred');
      setData([]);
      setTotalCount(0);
    } finally {
      if (requestId === latestRequest.current) setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    fetchStats();
  }, []);

  return {
    data,
    loading,
    error,
    totalCount,
    totalEmployers,
    totalStates,
    totalOccupations,
    refetch: fetchData
  };
};
