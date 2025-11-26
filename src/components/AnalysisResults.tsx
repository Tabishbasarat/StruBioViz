import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { FileText, Activity, Layers, Droplets } from 'lucide-react';

interface AnalysisResultsProps {
  analysis: {
    protein_name?: string;
    resolution?: number;
    num_chains?: number;
    num_residues?: number;
    num_atoms?: number;
    secondary_structures?: {
      helices: any[];
      sheets: any[];
      turns: any[];
    };
    binding_sites?: any[];
    solvent_exposure?: {
      exposed: number;
      buried: number;
      partiallyExposed: number;
    };
  } | null;
}

const AnalysisResults = ({ analysis }: AnalysisResultsProps) => {
  if (!analysis) {
    return (
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <FileText className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <div className="text-xl">Analysis Results</div>
              <div className="text-xs text-muted-foreground font-normal">Structural insights and metrics</div>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gradient-to-br from-muted/20 to-muted/40 rounded-xl p-10 text-center border border-border/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--accent)/0.1),transparent_70%)]" />
            <div className="relative z-10">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <p className="text-muted-foreground font-medium mb-2">
                No analysis results yet
              </p>
              <p className="text-sm text-muted-foreground">
                Upload and analyze a PDB file to see structural insights
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const totalSS = 
    (analysis.secondary_structures?.helices.length || 0) +
    (analysis.secondary_structures?.sheets.length || 0) +
    (analysis.secondary_structures?.turns.length || 0);

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-[var(--shadow-elegant)]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <FileText className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <div className="text-xl">Analysis Results</div>
            <div className="text-xs text-muted-foreground font-normal">Comprehensive structural insights</div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Basic Information */}
        <div>
          <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg">
            <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <Activity className="h-4 w-4 text-primary" />
            </div>
            Basic Information
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-gradient-to-br from-primary/5 to-transparent border border-border/50">
              <p className="text-xs text-muted-foreground mb-1">Protein Name</p>
              <p className="font-semibold text-sm">{analysis.protein_name || 'N/A'}</p>
            </div>
            <div className="p-4 rounded-lg bg-gradient-to-br from-accent/5 to-transparent border border-border/50">
              <p className="text-xs text-muted-foreground mb-1">Resolution</p>
              <p className="font-semibold text-sm">
                {analysis.resolution ? `${analysis.resolution} Å` : 'N/A'}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-gradient-to-br from-primary/5 to-transparent border border-border/50">
              <p className="text-xs text-muted-foreground mb-1">Chains</p>
              <p className="font-semibold text-sm">{analysis.num_chains || 0}</p>
            </div>
            <div className="p-4 rounded-lg bg-gradient-to-br from-accent/5 to-transparent border border-border/50">
              <p className="text-xs text-muted-foreground mb-1">Residues</p>
              <p className="font-semibold text-sm">{analysis.num_residues || 0}</p>
            </div>
            <div className="p-4 rounded-lg bg-gradient-to-br from-primary/5 to-transparent border border-border/50 md:col-span-2">
              <p className="text-xs text-muted-foreground mb-1">Total Atoms</p>
              <p className="font-semibold text-sm">{analysis.num_atoms || 0}</p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Secondary Structures */}
        <div>
          <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg">
            <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
              <Layers className="h-4 w-4 text-accent" />
            </div>
            Secondary Structures
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 rounded-lg bg-gradient-to-r from-primary/5 to-transparent border border-border/50">
              <div>
                <span className="text-sm font-medium">α-Helices</span>
                <p className="text-xs text-muted-foreground">Alpha helical regions</p>
              </div>
              <Badge variant="secondary" className="text-base px-3 py-1">
                {analysis.secondary_structures?.helices.length || 0}
              </Badge>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-gradient-to-r from-accent/5 to-transparent border border-border/50">
              <div>
                <span className="text-sm font-medium">β-Sheets</span>
                <p className="text-xs text-muted-foreground">Beta sheet structures</p>
              </div>
              <Badge variant="secondary" className="text-base px-3 py-1">
                {analysis.secondary_structures?.sheets.length || 0}
              </Badge>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-gradient-to-r from-primary/5 to-transparent border border-border/50">
              <div>
                <span className="text-sm font-medium">Turns</span>
                <p className="text-xs text-muted-foreground">Turn regions</p>
              </div>
              <Badge variant="secondary" className="text-base px-3 py-1">
                {analysis.secondary_structures?.turns.length || 0}
              </Badge>
            </div>
            <div className="flex justify-between items-center pt-3 border-t-2 border-border p-3 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10">
              <span className="font-semibold">Total Structures</span>
              <Badge className="text-base px-3 py-1">{totalSS}</Badge>
            </div>
          </div>
        </div>

        <Separator />

        {/* Solvent Exposure */}
        {analysis.solvent_exposure && (
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg">
              <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <Droplets className="h-4 w-4 text-primary" />
              </div>
              Solvent Exposure
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 rounded-lg bg-gradient-to-r from-green-500/5 to-transparent border border-green-500/20">
                <div>
                  <span className="text-sm font-medium">Exposed Residues</span>
                  <p className="text-xs text-muted-foreground">Surface accessible</p>
                </div>
                <Badge variant="outline" className="bg-green-500/10 border-green-500/20 text-green-700 dark:text-green-400 text-base px-3 py-1">
                  {analysis.solvent_exposure.exposed}
                </Badge>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-gradient-to-r from-yellow-500/5 to-transparent border border-yellow-500/20">
                <div>
                  <span className="text-sm font-medium">Partially Exposed</span>
                  <p className="text-xs text-muted-foreground">Intermediate accessibility</p>
                </div>
                <Badge variant="outline" className="bg-yellow-500/10 border-yellow-500/20 text-yellow-700 dark:text-yellow-400 text-base px-3 py-1">
                  {analysis.solvent_exposure.partiallyExposed}
                </Badge>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-gradient-to-r from-blue-500/5 to-transparent border border-blue-500/20">
                <div>
                  <span className="text-sm font-medium">Buried Residues</span>
                  <p className="text-xs text-muted-foreground">Core of the protein</p>
                </div>
                <Badge variant="outline" className="bg-blue-500/10 border-blue-500/20 text-blue-700 dark:text-blue-400 text-base px-3 py-1">
                  {analysis.solvent_exposure.buried}
                </Badge>
              </div>
            </div>
          </div>
        )}

        {/* Binding Sites */}
        {analysis.binding_sites && analysis.binding_sites.length > 0 && (
          <>
            <Separator />
            <div>
              <h3 className="font-semibold mb-3">Binding Sites</h3>
              <Badge>{analysis.binding_sites.length} site(s) identified</Badge>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default AnalysisResults;
