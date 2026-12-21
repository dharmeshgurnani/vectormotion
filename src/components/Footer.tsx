import Link from 'next/link';
import { repoUrl } from '@/lib/site';

export function Footer() {
    return (
        <footer className="border-t border-border bg-card py-12 md:py-16">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-6">
                    <div className="col-span-2 lg:col-span-2">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-foreground">
                            Vector Motion
                        </Link>
                        <p className="mt-4 text-sm text-muted-foreground w-full max-w-xs">
                            Production-ready dashboard components for Finance, AI/ML, Medical, Education, and E-Commerce.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase mb-4">Product</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/blocks" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    All Blocks
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase mb-4">Resources</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Documentation
                                </Link>
                            </li>
                            <li>
                                <Link href="/docs/getting-started" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Getting Started
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase mb-4">Legal</h3>
                        <ul className="space-y-3">
                            <li>
                                <a href={`${repoUrl}/blob/main/LICENSE`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    MIT License
                                </a>
                            </li>
                            <li>
                                <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Privacy
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase mb-4">Industries</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/blocks/finance" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Finance
                                </Link>
                            </li>
                            <li>
                                <Link href="/blocks/ai-ml" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    AI/ML
                                </Link>
                            </li>
                            <li>
                                <Link href="/blocks/education" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Education
                                </Link>
                            </li>
                            <li>
                                <Link href="/blocks/medical" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    Medical
                                </Link>
                            </li>
                            <li>
                                <Link href="/blocks/e-commerce" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    E-Commerce
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="-mt-24 text-left overflow-hidden">
                    <h2 className="text-[10vw] md:text-[120px] font-black text-transparent bg-clip-text bg-gradient-to-b from-zinc-200 to-transparent dark:from-zinc-800 dark:to-transparent leading-none select-none pointer-events-none tracking-tighter">
                        VECTORMOTION
                    </h2>
                </div>

                <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-border pt-8 text-sm text-muted-foreground">
                    <p>© {new Date().getFullYear()} Vector Motion. Released under the MIT License.</p>
                    <div className="flex gap-2">
                        build with ❤️ by <a href="https://www.dharmeshgurnani.com?utm_source=vectormotion&utm_medium=footer&utm_campaign=vectormotion" target="_blank" rel="noopener noreferrer">@dharmeshgurnani</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
