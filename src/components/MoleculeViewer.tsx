import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Atom, RotateCw, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MoleculeViewerProps {
  pdbContent: string | null;
}

const MoleculeViewer = ({ pdbContent }: MoleculeViewerProps) => {
  const viewerRef = useRef<HTMLDivElement>(null);
  const pluginRef = useRef<any>(null);

  useEffect(() => {
    if (!pdbContent || !viewerRef.current) return;
    
    const initViewer = async () => {
      try {
        // @ts-ignore - Mol* types are complex
        const { createPluginUI } = await import('molstar/lib/mol-plugin-ui');
        // @ts-ignore
        const { DefaultPluginUISpec } = await import('molstar/lib/mol-plugin-ui/spec');
        // @ts-ignore
        const { renderReact18 } = await import('molstar/lib/mol-plugin-ui/react18');
        
        if (pluginRef.current) {
          pluginRef.current.dispose();
        }

        const plugin = await createPluginUI({
          target: viewerRef.current,
          render: renderReact18,
          spec: {
            ...DefaultPluginUISpec(),
            layout: {
              initial: {
                isExpanded: false,
                showControls: false,
                controlsDisplay: 'reactive',
              },
            },
            components: {
              remoteState: 'none',
            },
          },
        });

        pluginRef.current = plugin;

        // Load PDB data
        const data = await plugin.builders.data.rawData({
          data: pdbContent,
          label: 'PDB Structure'
        });
        
        const trajectory = await plugin.builders.structure.parseTrajectory(
          data,
          'pdb'
        );
        
        await plugin.builders.structure.hierarchy.applyPreset(
          trajectory,
          'default'
        );
        
        plugin.canvas3d?.setProps({ camera: { mode: 'perspective' } });
      } catch (error) {
        console.error('Error initializing Mol* viewer:', error);
        if (viewerRef.current) {
          viewerRef.current.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#888;flex-direction:column;gap:12px;"><div>⚠️ 3D Viewer initialization failed</div><div style="font-size:14px;">The structure data is loaded but the viewer encountered an error.</div></div>';
        }
      }
    };

    initViewer();

    return () => {
      if (pluginRef.current) {
        pluginRef.current.dispose();
        pluginRef.current = null;
      }
    };
  }, [pdbContent]);

  const handleReset = () => {
    if (pluginRef.current) {
      pluginRef.current.managers.camera.reset();
    }
  };

  if (!pdbContent) {
    return (
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Atom className="h-5 w-5 text-primary" />
            3D Molecular Viewer
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gradient-to-br from-muted/20 to-muted/40 rounded-xl h-[600px] flex items-center justify-center border border-border/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.1),transparent_70%)]" />
            <div className="text-center z-10">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 relative">
                <Atom className="h-12 w-12 text-primary animate-spin" style={{ animationDuration: '4s' }} />
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 animate-pulse" />
              </div>
              <p className="text-xl font-semibold mb-2">Interactive 3D Viewer</p>
              <p className="text-sm text-muted-foreground max-w-md">
                Upload a PDB file to visualize protein structures in real-time 3D
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-[var(--shadow-elegant)]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Atom className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <div className="text-xl">3D Molecular Viewer</div>
              <div className="text-xs text-muted-foreground font-normal">Interactive structure visualization</div>
            </div>
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="gap-2"
          >
            <RotateCw className="h-4 w-4" />
            Reset View
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div
          ref={viewerRef}
          className="w-full h-[600px] rounded-xl overflow-hidden bg-gradient-to-br from-background to-muted/20 border border-border/50 shadow-inner"
        />
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <ZoomIn className="h-3 w-3" />
            <span>Scroll to zoom</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1">
            <RotateCw className="h-3 w-3" />
            <span>Drag to rotate</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Maximize2 className="h-3 w-3" />
            <span>Right-click to pan</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MoleculeViewer;
