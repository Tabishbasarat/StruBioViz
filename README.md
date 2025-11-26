# StruBioViz - Protein Structure Visualization Platform

A lightweight, client-side web application for interactive protein structure visualization and analysis.

![StruBioViz](https://img.shields.io/badge/Built%20with-Lovable-ff69b4)
![React](https://img.shields.io/badge/React-18.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)

## 🧬 About

**StruBioViz** is a browser-based platform for visualizing and analyzing protein structures directly in your web browser. No server-side processing required - everything runs locally for fast, private analysis.

### 🎓 Academic Project

- **Student**: Tabish Basarat
- **Roll No**: 24MBI38
- **Program**: MSc Bioinformatics (3rd Semester)
- **Mentor**: Prof. S. M. K. Quadri

## ✨ Features

- 🗂️ **PDB File Upload** - Drag-and-drop or select Protein Data Bank files
- 🔬 **Interactive 3D Visualization** - Real-time molecular structure viewer powered by Mol*
- 📊 **Client-Side Analysis** - Instant structural analysis including:
  - Protein metadata extraction (name, resolution)
  - Chain, residue, and atom counting
  - Secondary structure identification
  - All processing happens in your browser
- 🎨 **Modern UI** - Beautiful, responsive design with scientific aesthetics
- ⚡ **No Backend Required** - Pure client-side application for privacy and speed
- 🔒 **Private** - Your PDB files never leave your computer

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd strubioviz

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:8080` to see the application.

## 🧪 Usage

1. **Upload a PDB File**
   - Navigate to the Analysis Dashboard
   - Drag and drop a `.pdb` file or click to select
   - Download sample files from [RCSB PDB](https://www.rcsb.org)

2. **Analyze the Structure**
   - Click "Analyze Structure" button
   - Analysis happens instantly in your browser

3. **Explore Results**
   - Rotate and zoom the 3D molecular visualization
   - View structural parameters (chains, residues, atoms)
   - Check protein metadata (name, resolution)
   - Reset camera view with the reset button

## 🛠️ Tech Stack

**Frontend**
- React 18 + TypeScript
- Vite (Build tool & dev server)
- Tailwind CSS + shadcn/ui components
- Mol* Viewer (3D molecular visualization)
- React Router (Navigation)

**Architecture**
- 100% client-side application
- No backend or database required
- Local PDB file parsing
- Browser-based structural analysis

## 📂 Project Structure

```
strubioviz/
├── src/
│   ├── components/
│   │   ├── MoleculeViewer.tsx    # Mol* 3D viewer component
│   │   ├── AnalysisResults.tsx   # Analysis display component
│   │   ├── Navbar.tsx            # Navigation component
│   │   └── ui/                   # shadcn/ui components
│   ├── pages/
│   │   ├── Index.tsx             # Landing page
│   │   ├── Home.tsx              # Home page
│   │   ├── AnalyzeDashboard.tsx  # Main analysis interface
│   │   └── NotFound.tsx          # 404 page
│   ├── lib/
│   │   └── utils.ts              # Utility functions
│   ├── index.css                 # Design system & global styles
│   └── main.tsx                  # App entry point
├── public/                       # Static assets
└── package.json                  # Dependencies
```

## 🎨 Design System

StruBioViz features a scientific design system with:
- Professional blue/cyan color palette
- Smooth gradients and elegant shadows
- Fully responsive layouts
- Semantic color tokens for consistent theming
- Dark mode support

## 🧬 Sample PDB Files

Test the platform with these protein structures:
- [Insulin (1AI0)](https://files.rcsb.org/download/1AI0.pdb) - Small hormone protein
- [Hemoglobin (1HHO)](https://files.rcsb.org/download/1HHO.pdb) - Oxygen transport protein
- [Lysozyme (1LYZ)](https://files.rcsb.org/download/1LYZ.pdb) - Enzyme structure

## 🔬 Analysis Capabilities

### Basic Information Extraction
- Protein name and classification
- Structure resolution
- Number of chains, residues, and atoms
- PDB header metadata

### Structural Analysis
- Secondary structure detection (α-helices, β-sheets, turns)
- Residue composition
- Atom distribution
- Molecular weight estimation

All analysis is performed client-side using JavaScript for instant results.

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates optimized static files in the `dist/` directory.

### Deploy to Static Hosting

Deploy the `dist/` folder to any static hosting service:

- **Vercel**: `vercel deploy`
- **Netlify**: `netlify deploy`
- **GitHub Pages**: Push to `gh-pages` branch
- **Cloudflare Pages**: Connect repository

## 🐛 Troubleshooting

**3D Viewer Not Loading**
- Ensure the PDB file is valid
- Check browser console for errors
- Try a different PDB file
- Clear browser cache

**File Upload Issues**
- Verify file has `.pdb` extension
- Check file size (< 50MB recommended)
- Ensure file is not corrupted

**Analysis Errors**
- Confirm PDB file format is correct
- Check that file contains ATOM records
- Try re-downloading the PDB file

## 📊 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🔒 Privacy & Security

- **No data transmission**: All processing happens locally
- **No data storage**: Files are not saved anywhere
- **Session-only**: Analysis results cleared on page refresh
- **Open source**: Transparent codebase

## 🤝 Contributing

This is an academic project, but suggestions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Make your changes
4. Commit (`git commit -am 'Add feature'`)
5. Push (`git push origin feature/improvement`)
6. Create a Pull Request

## 📚 Resources

- [Mol* Viewer Documentation](https://molstar.org/viewer-docs/)
- [RCSB Protein Data Bank](https://www.rcsb.org/)
- [PDB File Format Guide](https://www.wwpdb.org/documentation/file-format)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)

## 📄 License

Academic project for educational purposes.

## 🙏 Acknowledgments

- **RCSB Protein Data Bank** for structural data standards
- **Mol* Team** for the powerful visualization library
- **Prof. S. M. K. Quadri** for academic guidance and mentorship
- **Lovable Platform** for development tools

## 📧 Contact

**Tabish Basarat**
- Roll No: 24MBI38
- Program: MSc Bioinformatics (3rd Semester)
- Project: StruBioViz - Protein Structure Visualization Platform

---

**Built with ❤️ using React, TypeScript, and Mol***

*Making protein structure analysis accessible through the browser*
