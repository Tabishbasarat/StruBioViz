import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dna, Upload, Eye, Brain, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";

const Home = () => {
  const features = [
    {
      icon: Upload,
      title: "PDB File Upload",
      description: "Easily upload and process Protein Data Bank (PDB) files for instant analysis"
    },
    {
      icon: Eye,
      title: "3D Visualization",
      description: "Real-time interactive 3D rendering of protein structures using advanced molecular viewers"
    },
    {
      icon: Brain,
      title: "Structural Analysis",
      description: "Automated identification of secondary structures, solvent exposure, and binding sites"
    },
    {
      icon: Sparkles,
      title: "Intuitive Interface",
      description: "User-friendly platform designed for students, researchers, and bioinformatics enthusiasts"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6 backdrop-blur-sm border border-primary/20">
            <Dna className="h-4 w-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Protein Structure Exploration Platform</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-4 duration-1000">
            StruBioViz
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-200">
            A lightweight, interactive web platform for protein structure visualization and insightful analysis
          </p>
          
          <div className="flex gap-4 justify-center animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
            <Link to="/analyze">
              <Button size="lg" className="text-lg px-8 shadow-[var(--shadow-elegant)] hover:shadow-[var(--shadow-glow)] transition-all duration-300">
                Start Analyzing
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Key Features</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Powerful tools designed to simplify protein structure analysis for researchers and students
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-[var(--shadow-elegant)] transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/50 backdrop-blur-sm"
              >
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 group-hover:shadow-[var(--shadow-glow)] transition-all duration-300">
                    <feature.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-[var(--shadow-elegant)]">
            <CardHeader>
              <CardTitle className="text-3xl">About StruBioViz</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                Proteins are essential biomolecules that govern cellular processes, therapeutic design, and disease understanding. 
                While established repositories such as the RCSB Protein Data Bank (PDB) provide extensive structural information, 
                the available tools often demand technical expertise or heavy computational resources.
              </p>
              <p>
                StruBioViz is a lightweight and interactive web platform designed to simplify the visualization and preliminary 
                analysis of protein structures. The portal is aimed at learners, early-stage researchers, and bioinformatics 
                enthusiasts who require an accessible environment for structural biology tasks without relying on complex 
                standalone software.
              </p>
              <div className="pt-4">
                <h3 className="font-semibold text-foreground mb-2">Project Details</h3>
                <ul className="space-y-1 text-sm">
                  <li><span className="font-medium text-foreground">Trainee:</span> Tabish Basarat</li>
                  <li><span className="font-medium text-foreground">Roll No:</span> 24MBI38</li>
                  <li><span className="font-medium text-foreground">Semester:</span> 3rd MSc Bioinformatics</li>
                  <li><span className="font-medium text-foreground">Mentor:</span> Prof. S. M. K. Quadri</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Explore Protein Structures?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Upload your PDB files and start analyzing protein structures with our intuitive platform
          </p>
          <Link to="/analyze">
            <Button size="lg" className="text-lg px-8 shadow-[var(--shadow-elegant)] hover:shadow-[var(--shadow-glow)] transition-all duration-300">
              Launch Analysis Dashboard
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border bg-muted/20">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 StruBioViz. A bioinformatics project by Tabish Basarat.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
