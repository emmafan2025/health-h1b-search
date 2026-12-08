import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowLeft, Building2, MapPin, Briefcase, Users, Sparkles, TrendingUp, Star, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import H1BSearchPanel from "@/components/H1BSearchPanel";
import ActiveFilterChips from "@/components/ActiveFilterChips";
import SearchResults from "@/components/SearchResults";
import PaginationControls from "@/components/PaginationControls";
import SortControls from "@/components/SortControls";
import Navigation from "@/components/Navigation";
import TopRankings from "@/components/TopRankings";
import EmailSubscription from "@/components/EmailSubscription";
import { useH1BData } from "@/hooks/useH1BData";
import { RefineFilters, SearchScope, PaginationInfo } from "@/types/h1b";
import { useTranslation } from "@/contexts/TranslationContext";
import { EMPTY_REFINE_FILTERS, formatMessage } from "@/lib/h1bFilters";

interface AppliedSearch {
  query: string;
  scope: SearchScope;
  filters: RefineFilters;
}

const Index = () => {
  const { t } = useTranslation();
  // What the visitor is editing in the search area (not applied until they search)
  const [searchQuery, setSearchQuery] = useState("");
  const [searchScope, setSearchScope] = useState<SearchScope>("all");
  const [draftFilters, setDraftFilters] = useState<RefineFilters>(EMPTY_REFINE_FILTERS);
  const [salaryError, setSalaryError] = useState(false);
  // What the current results were searched with
  const [applied, setApplied] = useState<AppliedSearch>({ query: "", scope: "all", filters: EMPTY_REFINE_FILTERS });
  const [showResults, setShowResults] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [sortBy, setSortBy] = useState('wage_rate_of_pay_from');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [ready, setReady] = useState(false);
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);
  
  const { data: h1bData, loading, error, totalCount, totalEmployers, totalStates, totalOccupations, refetch } = useH1BData();

  useEffect(() => {
    if (!loading) setReady(true);
  }, [loading]);

  // Pagination info
  const paginationInfo: PaginationInfo = {
    currentPage,
    pageSize,
    totalCount,
    totalPages: Math.ceil(totalCount / pageSize)
  };

  // Stats based on accurate data from the entire database
  const dataStats = {
    totalEmployers,
    totalCases: totalCount,
    statesCovered: totalStates,
    totalOccupations
  };

  // Popular employers from actual data - updated to use uppercase field names
  const employerCounts = h1bData.reduce((acc, item) => {
    if (item.EMPLOYER_NAME) {
      acc[item.EMPLOYER_NAME] = (acc[item.EMPLOYER_NAME] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);
  
  const popularEmployers = Object.entries(employerCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 8)
    .map(([name]) => name);

  // The single place a search is started from. Anything not passed in keeps its current value,
  // so keyword, filters, sort order and page size always travel together.
  const runSearch = (changes: {
    query?: string;
    scope?: SearchScope;
    filters?: RefineFilters;
    page?: number;
    pageSize?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  } = {}) => {
    const next: AppliedSearch = {
      query: (changes.query ?? applied.query).trim(),
      scope: changes.scope ?? applied.scope,
      filters: changes.filters ?? applied.filters,
    };
    const nextPage = changes.page ?? 1;
    const nextPageSize = changes.pageSize ?? pageSize;
    const nextSortBy = changes.sortBy ?? sortBy;
    const nextSortOrder = changes.sortOrder ?? sortOrder;

    setApplied(next);
    setCurrentPage(nextPage);
    setPageSize(nextPageSize);
    setSortBy(nextSortBy);
    setSortOrder(nextSortOrder);
    setShowResults(true);
    refetch(
      { ...next.filters, searchQuery: next.query, searchScope: next.scope },
      nextPage,
      nextPageSize,
      nextSortBy,
      nextSortOrder,
    );
  };

  // Search button, Enter and Apply Filters all land here: keyword + chosen filters together.
  const handleSubmit = () => {
    const { minSalary, maxSalary } = draftFilters;
    if (minSalary && maxSalary && minSalary > maxSalary) {
      setSalaryError(true);
      setShowFilters(true);
      return;
    }
    setSalaryError(false);
    runSearch({ query: searchQuery, scope: searchScope, filters: draftFilters });
  };

  const handleResetFilters = () => {
    setDraftFilters(EMPTY_REFINE_FILTERS);
    setSalaryError(false);
    if (showResults) {
      runSearch({ query: searchQuery, scope: searchScope, filters: EMPTY_REFINE_FILTERS });
    }
  };

  const handlePageChange = (page: number) => {
    runSearch({ page });
    resultsHeadingRef.current?.focus();
  };

  const handlePageSizeChange = (newPageSize: number) => {
    runSearch({ pageSize: newPageSize });
  };

  const handleSortChange = (newSortBy: string, newSortOrder: 'asc' | 'desc') => {
    runSearch({ sortBy: newSortBy, sortOrder: newSortOrder });
  };

  // Full-page states only before the first load; later searches update the results in place
  // so the search box keeps its text, its focus and its open panel.
  if (!ready) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50">
        <Navigation />
        <div className="flex items-center justify-center pt-32">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mb-4"></div>
            <p className="text-gray-600 text-lg">{t.search.loading}</p>
          </div>
        </div>
      </div>
    );
  }

  if (error && !showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50">
        <Navigation />
        <div className="flex items-center justify-center pt-32">
          <Card className="bg-red-50 border-red-200 max-w-md">
            <CardContent className="p-8 text-center">
              <p className="text-red-600 mb-4">{t.search.failedToLoad}</p>
              <Button onClick={() => window.location.reload()} variant="outline" className="border-purple-200 text-purple-600 hover:bg-purple-50">
                {t.search.retry}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const searchPanel = (size: "hero" | "compact") => (
    <H1BSearchPanel
      size={size}
      query={searchQuery}
      onQueryChange={setSearchQuery}
      scope={searchScope}
      onScopeChange={setSearchScope}
      filters={draftFilters}
      onFiltersChange={(filters) => {
        setDraftFilters(filters);
        setSalaryError(false);
      }}
      filtersOpen={showFilters}
      onFiltersOpenChange={setShowFilters}
      onSubmit={handleSubmit}
      onResetFilters={handleResetFilters}
      salaryError={salaryError}
    />
  );


  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            {/* Search Header */}
            <div className="bg-white rounded-2xl shadow-xl p-5 sm:p-8 mb-8">
              <Button 
                variant="ghost" 
                onClick={() => setShowResults(false)}
                className="mb-4 min-h-11 text-purple-700 hover:bg-purple-50 hover:text-purple-800 focus-visible:ring-purple-600"
              >
                <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                {t.search.newSearch}
              </Button>
              {searchPanel("compact")}
            </div>

            <div className="mb-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 ref={resultsHeadingRef} tabIndex={-1} className="scroll-mt-24 text-2xl font-bold text-gray-800 focus:outline-none">
                  {t.search.searchResults}
                </h2>
                <p role="status" aria-live="polite" aria-atomic="true" className="text-base font-medium text-gray-700">
                  {loading
                    ? t.search.searching
                    : error
                      ? t.search.failedToLoad
                      : formatMessage(t.search.resultsCount, { count: totalCount.toLocaleString() })}
                </p>
              </div>
              <ActiveFilterChips
                query={applied.query}
                scope={applied.scope}
                filters={applied.filters}
                onRemoveQuery={() => {
                  setSearchQuery("");
                  runSearch({ query: "" });
                }}
                onFiltersChange={(filters) => {
                  setDraftFilters(filters);
                  runSearch({ filters });
                }}
                onClearAll={() => {
                  setSearchQuery("");
                  setSearchScope("all");
                  setDraftFilters(EMPTY_REFINE_FILTERS);
                  runSearch({ query: "", scope: "all", filters: EMPTY_REFINE_FILTERS });
                }}
              />
            </div>

            <SortControls 
              sortBy={sortBy} 
              sortOrder={sortOrder} 
              onSortChange={handleSortChange}
            />
            
            {loading ? (
              <div className="py-16 text-center" aria-hidden="true">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
              </div>
            ) : error ? (
              <Card className="bg-red-50 border-red-200">
                <CardContent className="p-8 text-center">
                  <p className="text-red-700 mb-4">{t.search.failedToLoad}</p>
                  <Button onClick={() => runSearch({ page: currentPage })} variant="outline" className="min-h-11 border-purple-300 text-purple-700 hover:bg-purple-50">
                    {t.search.retry}
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <>
                <SearchResults data={h1bData} />
                {totalCount > 0 && (
                  <PaginationControls
                    pagination={paginationInfo}
                    onPageChange={handlePageChange}
                    onPageSizeChange={handlePageSizeChange}
                  />
                )}
              </>
            )}
          </div>
        </div>
        
        <TopRankings />
        <EmailSubscription />
      </div>
    );
  }

  // Enhanced Stats Data
  const enhancedStats = [
    { 
      icon: Building2, 
      label: t.search.stats.healthcareEmployers, 
      value: `${dataStats.totalEmployers.toLocaleString()}+`, 
      color: "from-purple-600 to-blue-600",
      link: "/healthcare-employers",
      trend: "+12%" 
    },
    { 
      icon: Users, 
      label: t.search.stats.h1bCases, 
      value: `${dataStats.totalCases.toLocaleString()}+`, 
      color: "from-purple-500 to-indigo-600",
      link: "/h1b-cases",
      trend: "+8%" 
    },
    { 
      icon: MapPin, 
      label: t.search.stats.statesCovered, 
      value: dataStats.statesCovered.toString(), 
      color: "from-indigo-500 to-blue-600",
      link: "/states-covered",
      trend: "50" 
    },
    { 
      icon: Briefcase, 
      label: t.search.stats.occupations, 
      value: dataStats.totalOccupations.toString(), 
      color: "from-blue-500 to-purple-600",
      link: "/healthcare-occupations",
      trend: "+15%" 
    }
  ];

  // Quick Action Cards
  const quickActions = [
    {
      title: "H1B Data",
      description: "Search comprehensive H1B case database",
      icon: Search,
      color: "from-purple-600 to-blue-600",
      action: () => setShowResults(true)
    },
    {
      title: "Green Card Search",
      description: "Find green card sponsoring employers",
      icon: Star,
      color: "from-indigo-600 to-purple-600",
      link: "/green-card-search"
    },
    {
      title: "Prevailing Wages",
      description: "Check official wage requirements",
      icon: TrendingUp,
      color: "from-blue-600 to-indigo-600",
      link: "/prevailing-wages"
    },
    {
      title: "Forum",
      description: "Connect with healthcare professionals",
      icon: Users,
      color: "from-purple-500 to-blue-500",
      link: "/forum"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50">
      <Navigation />
      
      {/* Main Content Container - Unified Design */}
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center py-20">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Sparkles className="h-4 w-4" />
              Latest H1B Healthcare Data 2025
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-6">
              {t.search.title}
            </h1>
            
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              {t.search.subtitle}
            </p>

            {/* Search: keyword box and refine panel in one card */}
            <div className="relative max-w-3xl mx-auto mb-8">
              <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm">
                <CardContent className="p-5 sm:p-8">
                  {searchPanel("hero")}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Unified Content Grid */}
          <div className="space-y-12">
            {/* Stats Section */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">Platform Statistics</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {enhancedStats.map((stat, index) => (
                  <Link key={index} to={stat.link}>
                    <Card className="group relative overflow-hidden bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-0 h-full">
                      <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
                      <CardContent className="p-6 text-center relative">
                        <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} mb-4`}>
                          <stat.icon className="h-7 w-7 text-white" />
                        </div>
                        <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                        <div className="text-sm text-gray-600 mb-2">{stat.label}</div>
                        <div className="text-sm text-green-600 font-medium">{stat.trend}</div>
                        <ChevronRight className="absolute top-4 right-4 h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Actions Section */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">Quick Actions</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {quickActions.map((action, index) => (
                  <Card 
                    key={index} 
                    className="group cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-0 bg-white h-full"
                    onClick={action.action}
                  >
                    {action.link ? (
                      <Link to={action.link} className="block h-full">
                        <CardContent className="p-6 text-center h-full flex flex-col justify-center items-center">
                          <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br ${action.color} mb-4 mx-auto`}>
                            <action.icon className="h-6 w-6 text-white" />
                          </div>
                          <h3 className="font-semibold text-gray-800 mb-2">{action.title}</h3>
                          <p className="text-sm text-gray-600">{action.description}</p>
                        </CardContent>
                      </Link>
                    ) : (
                      <CardContent className="p-6 text-center h-full flex flex-col justify-center items-center">
                        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br ${action.color} mb-4 mx-auto`}>
                          <action.icon className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-2">{action.title}</h3>
                        <p className="text-sm text-gray-600">{action.description}</p>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            </div>

            {/* Popular Employers Section */}
            {popularEmployers.length > 0 && (
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    {t.search.stats.popularHealthcareEmployers}
                  </h2>
                  <p className="text-gray-600">Click on any employer to search their H1B cases</p>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  {popularEmployers.map((employer) => (
                    <Badge 
                      key={employer}
                      variant="outline" 
                      className="cursor-pointer hover:bg-purple-50 text-purple-700 border-purple-200 px-4 py-2 text-sm transition-all hover:shadow-md hover:scale-105"
                      onClick={() => {
                        setSearchQuery(employer);
                        setSearchScope("employer");
                        runSearch({ query: employer, scope: "employer", filters: draftFilters });
                      }}
                    >
                      {employer}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <TopRankings />
      <EmailSubscription />
    </div>
  );
};

export default Index;