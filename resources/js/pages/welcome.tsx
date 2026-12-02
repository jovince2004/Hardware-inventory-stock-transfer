import AppLogoIcon from '@/components/app-logo-icon';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowDown, ArrowLeftRight, ArrowRight, Boxes, Package, Warehouse } from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Hardware Inventory & Stock Transfer" />
            <div className="bg-background text-foreground min-h-screen">
                <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 lg:px-8">
                    <Link href={auth.user ? route('dashboard') : '/'} className="flex items-center gap-3" aria-label="Hardware Store home">
                        <AppLogoIcon className="size-9" alt="Hardware Store logo" />
                        <span className="text-sm font-semibold tracking-tight">Hardware Store</span>
                    </Link>

                    <nav className="flex items-center gap-3" aria-label="Account">
                        {auth.user ? (
                            <Link
                                href={route('dashboard')}
                                className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90"
                            >
                                Dashboard
                                <ArrowRight aria-hidden="true" className="size-4" />
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="text-muted-foreground hover:text-foreground px-3 py-2 text-sm font-medium transition-colors"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90"
                                >
                                    Get started
                                    <ArrowRight aria-hidden="true" className="size-4" />
                                </Link>
                            </>
                        )}
                    </nav>
                </header>

                <main className="mx-auto w-full max-w-6xl px-6 pt-12 pb-16 lg:px-8 lg:pt-20 lg:pb-24">
                    <section className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
                        <div className="max-w-xl">
                            <p className="text-primary mb-5 text-xs font-semibold tracking-[0.18em] uppercase">
                                Hardware inventory &amp; stock transfer
                            </p>
                            <h1 className="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                                Keep every part in the right place.
                            </h1>
                            <p className="text-muted-foreground mt-6 max-w-lg text-base leading-7">
                                A clear, reliable way to manage hardware stock, keep warehouse levels up to date, and move items where they’re needed.
                            </p>
                            <div className="mt-8 flex flex-wrap items-center gap-3">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium transition-opacity hover:opacity-90"
                                    >
                                        Open dashboard
                                        <ArrowRight aria-hidden="true" className="size-4" />
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('register')}
                                            className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium transition-opacity hover:opacity-90"
                                        >
                                            Create your account
                                            <ArrowRight aria-hidden="true" className="size-4" />
                                        </Link>
                                        <Link
                                            href={route('login')}
                                            className="border-input hover:bg-muted inline-flex items-center rounded-md border px-5 py-3 text-sm font-medium transition-colors"
                                        >
                                            Log in
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="border-border bg-card relative overflow-hidden rounded-xl border p-6 sm:p-8">
                            <div aria-hidden="true" className="bg-primary/5 absolute -top-20 -right-20 size-64 rounded-full blur-3xl" />
                            <div className="relative">
                                <div className="mb-8 flex items-center justify-between">
                                    <div>
                                        <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">Your stock, organized</p>
                                        <p className="mt-1 text-lg font-semibold">From shelf to destination</p>
                                    </div>
                                    <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-lg">
                                        <Boxes aria-hidden="true" className="size-5" />
                                    </span>
                                </div>

                                <div className="border-border bg-background rounded-lg border p-4">
                                    <div className="flex items-center gap-3">
                                        <span className="bg-muted flex size-10 shrink-0 items-center justify-center rounded-md">
                                            <Package aria-hidden="true" className="text-muted-foreground size-5" />
                                        </span>
                                        <div>
                                            <p className="text-sm font-medium">Hardware inventory</p>
                                            <p className="text-muted-foreground mt-0.5 text-xs">Items and stock levels</p>
                                        </div>
                                    </div>
                                    <div className="text-muted-foreground flex justify-center py-3">
                                        <ArrowDown aria-hidden="true" className="size-4" />
                                    </div>
                                    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                                        <div className="bg-muted/60 rounded-md p-3">
                                            <Warehouse aria-hidden="true" className="text-primary mb-2 size-4" />
                                            <p className="text-xs font-medium">Warehouses</p>
                                        </div>
                                        <ArrowLeftRight aria-hidden="true" className="text-muted-foreground size-4" />
                                        <div className="bg-muted/60 rounded-md p-3">
                                            <ArrowLeftRight aria-hidden="true" className="text-primary mb-2 size-4" />
                                            <p className="text-xs font-medium">Stock transfers</p>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-muted-foreground mt-4 text-center text-xs">
                                    Track items. Manage locations. Move stock with confidence.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="border-border mt-20 grid gap-8 border-t pt-8 sm:grid-cols-3 lg:mt-24" aria-label="Key features">
                        <div className="flex items-start gap-3">
                            <Package aria-hidden="true" className="text-primary mt-0.5 size-5 shrink-0" />
                            <div>
                                <h2 className="text-sm font-semibold">Know what’s in stock</h2>
                                <p className="text-muted-foreground mt-1 text-sm leading-6">Keep hardware items and quantities organized.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Warehouse aria-hidden="true" className="text-primary mt-0.5 size-5 shrink-0" />
                            <div>
                                <h2 className="text-sm font-semibold">Manage your warehouses</h2>
                                <p className="text-muted-foreground mt-1 text-sm leading-6">See where your inventory is stored.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <ArrowLeftRight aria-hidden="true" className="text-primary mt-0.5 size-5 shrink-0" />
                            <div>
                                <h2 className="text-sm font-semibold">Move stock with clarity</h2>
                                <p className="text-muted-foreground mt-1 text-sm leading-6">Keep transfers between locations simple.</p>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
}
