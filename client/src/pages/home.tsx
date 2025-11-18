import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, AlertCircle, CheckCircle, Info, Pill, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Medication } from "@shared/schema";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);
  const [searchAttempted, setSearchAttempted] = useState(false);

  // Fetch all medications from the API
  const { data: medications, isLoading, error } = useQuery<Medication[]>({
    queryKey: ["/api/medications"],
  });

  // Search functionality with case-insensitive partial matching
  useEffect(() => {
    if (!medications || searchQuery.trim().length === 0) {
      setSelectedMedication(null);
      return;
    }

    const query = searchQuery.toLowerCase().trim();
    
    // Search in generic name and brand names
    const match = medications.find((med) => {
      const genericMatch = med.genericName.toLowerCase().includes(query);
      const brandMatch = med.brandNames.toLowerCase().includes(query);
      return genericMatch || brandMatch;
    });

    setSelectedMedication(match || null);
  }, [searchQuery, medications]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSearchAttempted(query.length > 0);
  };

  const handleReset = () => {
    setSearchQuery("");
    setSelectedMedication(null);
    setSearchAttempted(false);
  };

  const showNoResults = searchAttempted && !selectedMedication && searchQuery.length > 0 && !isLoading;

  // Available medications for suggestions
  const availableMedications = medications?.map((med) => med.genericName) || [
    "Lisinopril",
    "Metformin",
    "Amlodipine",
    "Atorvastatin",
    "Levothyroxine",
    "Omeprazole",
    "Sertraline",
    "Azithromycin",
    "Gabapentin",
    "Hydrochlorothiazide",
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border py-6 md:py-8">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-2">
            Hope Street Health - Medication Lookup
          </h1>
          <p className="text-base md:text-lg text-muted-foreground text-center">
            Quick, reliable medication information for our community
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 md:px-8 py-6 md:py-8">
        {/* Search Section */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Type medication name..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="h-14 pl-12 pr-4 text-lg rounded-lg"
              data-testid="input-medication-search"
              autoFocus
              disabled={isLoading}
            />
            {isLoading && (
              <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground animate-spin" />
            )}
          </div>
          <div className="text-center">
            <p className="text-sm md:text-base text-muted-foreground mb-3">
              Try searching:
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <Button
                variant="outline"
                size="default"
                onClick={() => handleSearch("Lisinopril")}
                className="min-h-11"
                data-testid="button-suggestion-lisinopril"
              >
                Lisinopril
              </Button>
              <Button
                variant="outline"
                size="default"
                onClick={() => handleSearch("Metformin")}
                className="min-h-11"
                data-testid="button-suggestion-metformin"
              >
                Metformin
              </Button>
              <Button
                variant="outline"
                size="default"
                onClick={() => handleSearch("Zoloft")}
                className="min-h-11"
                data-testid="button-suggestion-zoloft"
              >
                Zoloft
              </Button>
            </div>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <Card className="border-destructive" data-testid="error-state">
            <CardContent className="pt-6 pb-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-6 w-6 text-destructive flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-1">
                    Unable to Load Medications
                  </h3>
                  <p className="text-base text-muted-foreground">
                    We're having trouble loading the medication database. Please try refreshing
                    the page.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Loading State */}
        {isLoading && !medications && (
          <div className="text-center space-y-4" data-testid="loading-state">
            <div className="flex justify-center">
              <Loader2 className="h-12 w-12 text-primary animate-spin" />
            </div>
            <p className="text-base md:text-lg text-muted-foreground">
              Loading medication database...
            </p>
          </div>
        )}

        {/* Medication Information Card */}
        {!isLoading && selectedMedication && (
          <div className="space-y-6" data-testid="medication-card">
            <Card className="overflow-visible">
              <CardHeader className="space-y-2 pb-4">
                <CardTitle className="text-2xl md:text-3xl font-bold text-foreground">
                  {selectedMedication.genericName}
                </CardTitle>
                {selectedMedication.brandNames && (
                  <p className="text-base md:text-lg text-muted-foreground italic">
                    Brand names: {selectedMedication.brandNames}
                  </p>
                )}
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Primary Use */}
                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <div className="bg-success/10 p-2 rounded-lg flex-shrink-0">
                      <CheckCircle className="h-5 w-5 text-success" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-bold text-foreground mb-1">
                        Primary Use
                      </h3>
                      <p className="text-base md:text-lg text-foreground leading-relaxed">
                        {selectedMedication.primaryUse}
                      </p>
                    </div>
                  </div>
                </div>

                {/* How to Take */}
                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg flex-shrink-0">
                      <Pill className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-bold text-foreground mb-1">
                        How to Take
                      </h3>
                      <p className="text-base md:text-lg text-foreground leading-relaxed">
                        {selectedMedication.howToTake}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Warnings */}
                <div className="bg-destructive rounded-lg p-4 md:p-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-6 w-6 text-destructive-foreground flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-bold text-destructive-foreground mb-2">
                        Important Warnings
                      </h3>
                      <p className="text-base md:text-lg text-destructive-foreground leading-relaxed font-medium">
                        {selectedMedication.warnings}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Common Side Effects */}
                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <div className="bg-accent p-2 rounded-lg flex-shrink-0">
                      <Info className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-bold text-foreground mb-1">
                        Common Side Effects
                      </h3>
                      <p className="text-base md:text-lg text-foreground leading-relaxed">
                        {selectedMedication.sideEffects}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Search Again Button */}
            <Button
              onClick={handleReset}
              size="lg"
              className="w-full md:w-auto md:min-w-48 min-h-12 text-lg"
              data-testid="button-search-again"
            >
              Search Again
            </Button>
          </div>
        )}

        {/* No Results State */}
        {showNoResults && (
          <div className="space-y-6" data-testid="no-results">
            <Card>
              <CardContent className="pt-6 pb-6 text-center space-y-4">
                <div className="flex justify-center">
                  <div className="bg-muted p-4 rounded-full">
                    <Search className="h-8 w-8 text-muted-foreground" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                    No medication found for "{searchQuery}"
                  </h3>
                  <p className="text-base md:text-lg text-muted-foreground mb-4">
                    The medication you're looking for isn't in our database yet.
                  </p>
                  <p className="text-base md:text-lg text-foreground font-medium mb-4">
                    Try searching for one of these common medications:
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 justify-center max-w-2xl mx-auto">
                  {availableMedications.map((med) => (
                    <Button
                      key={med}
                      variant="secondary"
                      size="default"
                      onClick={() => handleSearch(med)}
                      className="min-h-11 px-6"
                      data-testid={`badge-medication-${med.toLowerCase()}`}
                    >
                      {med}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Initial Empty State */}
        {!isLoading && !searchAttempted && !selectedMedication && !error && (
          <div className="text-center space-y-6" data-testid="empty-state">
            <div className="flex justify-center">
              <div className="bg-primary/10 p-6 rounded-full">
                <Search className="h-12 w-12 text-primary" />
              </div>
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                Search for a Medication
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
                Enter the name of a medication in the search box above to see detailed information
                about how to take it safely.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-12 py-6">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center space-y-2">
          <p className="text-sm md:text-base text-muted-foreground">
            This tool provides general medication information. Always consult your healthcare
            provider for medical advice.
          </p>
          <p className="text-sm text-muted-foreground font-medium">
            Hope Street Health Center
          </p>
        </div>
      </footer>
    </div>
  );
}
