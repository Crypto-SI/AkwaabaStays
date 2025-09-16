import Footer from '@/components/akwaaba/footer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Logo from '@/components/akwaaba/logo';

const BrandGuidePage = () => {
    const colors = [
        { name: 'Gold', hex: '#C19A37', description: 'luxury, wealth, sunlight' },
        { name: 'Deep Green', hex: '#1F4D3A', description: 'nature, eco, Ghana identity' },
        { name: 'Sand Beige', hex: '#F2E7D5', description: 'hospitality, warmth, balance' },
        { name: 'Charcoal Black', hex: '#1E1E1E', description: 'text, contrast, elegance' },
        { name: 'White', hex: '#FFFFFF', description: 'clean space, minimalism' },
    ];

    return (
        <div className="flex min-h-screen flex-col bg-background">
            <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm shadow-md">
                <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
                    <Logo />
                    <div className="flex items-center gap-2">
                        <Button variant="outline" asChild>
                            <Link href="/">Home</Link>
                        </Button>
                    </div>
                </div>
            </header>
            <main className="flex-1 py-16 md:py-24">
                <div className="container mx-auto max-w-4xl px-4 md:px-6">
                    <h1 className="text-4xl font-bold text-primary md:text-5xl mb-8 font-headline">Akwaaba Stays – Brand Guide v1</h1>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-primary mb-4 font-headline">Logo Usage</h2>
                        <div className="space-y-4 text-lg text-muted-foreground">
                            <div>
                                <h3 className="font-bold text-xl text-primary/90 mb-2">Primary</h3>
                                <p>Circular badge with palm + chalet silhouette, gold-on-green or green-on-sand.</p>
                            </div>
                            <div>
                                <h3 className="font-bold text-xl text-primary/90 mb-2">Secondary</h3>
                                <p>Wordmark (“Akwaaba Stays”) in serif, used standalone in headers.</p>
                            </div>
                            <div>
                                <h3 className="font-bold text-xl text-primary/90 mb-2">Clear space</h3>
                                <p>Minimum padding equal to the height of the “A” in “Akwaaba.”</p>
                            </div>
                            <p className="font-semibold text-destructive/80">Do not distort, recolor outside palette, or use on busy backgrounds without contrast block.</p>
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-primary mb-4 font-headline">Colour Palette</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-6">
                            {colors.map(color => (
                                <div key={color.name}>
                                    <div className="w-full h-24 rounded-lg shadow-inner border" style={{ backgroundColor: color.hex }}></div>
                                    <h4 className="font-bold mt-2">{color.name}</h4>
                                    <p className="text-sm text-muted-foreground">{color.hex}</p>
                                    <p className="text-sm text-muted-foreground italic">{color.description}</p>
                                </div>
                            ))}
                        </div>
                        <div>
                            <h3 className="font-bold text-xl text-primary/90 mb-2">Usage:</h3>
                            <ul className="list-disc list-inside space-y-2 text-lg text-muted-foreground">
                                <li><strong>Backgrounds:</strong> Sand / White</li>
                                <li><strong>Primary accents:</strong> Gold</li>
                                <li><strong>Secondary accents:</strong> Green</li>
                                <li><strong>Text:</strong> Charcoal / White on dark</li>
                            </ul>
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-primary mb-4 font-headline">Typography</h2>
                        <div className="space-y-4 text-lg text-muted-foreground">
                            <div>
                                <h3 className="font-bold text-xl text-primary/90 mb-2">Headings (Luxury Serif)</h3>
                                <p className="font-headline text-3xl">Playfair Display or Cormorant Garamond</p>
                            </div>
                            <div>
                                <h3 className="font-bold text-xl text-primary/90 mb-2">Body (Modern Sans)</h3>
                                <p className="font-body text-xl">Inter or Montserrat</p>
                            </div>
                            <div>
                                <h3 className="font-bold text-xl text-primary/90 mb-2">Accents/Buttons</h3>
                                <p className="font-body font-bold text-xl">Bold Sans (Inter Bold)</p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold text-primary mb-4 font-headline">Art Style</h2>
                        <div className="space-y-4 text-lg text-muted-foreground">
                            <div>
                                <h3 className="font-bold text-xl text-primary/90 mb-2">Photography</h3>
                                <p>Bright, natural light, eco-luxury chalets, Ghanaian coastline, palm trees, cultural heritage (avoid stocky corporate images).</p>
                            </div>
                            <div>
                                <h3 className="font-bold text-xl text-primary/90 mb-2">Illustrations</h3>
                                <p>Minimal line art (palms, waves, sun, Adinkra symbols).</p>
                            </div>
                            <div>
                                <h3 className="font-bold text-xl text-primary/90 mb-2">Shapes</h3>
                                <p>Circular / rounded corners to echo the logo badge.</p>
                            </div>
                             <div>
                                <h3 className="font-bold text-xl text-primary/90 mb-2">Tone</h3>
                                <p>Minimalist luxury, warm, welcoming (“akwaaba” = welcome).</p>
                            </div>
                        </div>
                    </section>

                </div>
            </main>
            <Footer />
        </div>
    );
}

export default BrandGuidePage;
