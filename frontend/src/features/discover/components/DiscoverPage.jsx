import React, { Suspense, lazy } from "react";
import { Outlet, useLocation } from "react-router-dom";
import PageLoader from "../../../shared/components/PageLoader";

const Navs = lazy(() => import("./Navs"));

const DiscoverPage = () => {
    const location = useLocation();

    return (
        <main className="min-h-[calc(100svh-3.75rem)] bg-slate-50 text-slate-800 flex flex-col">
            {/* Sticky Category Sub-Navigation */}
            <Suspense fallback={<div className="h-11 bg-white border-b border-slate-200" />}>
                <Navs />
            </Suspense>

            <section className="flex-1 flex flex-col justify-center max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                <Suspense fallback={<PageLoader text="Loading guide..." />}>
                    <div key={location.pathname} className="animate-fade-in">
                        <Outlet />
                    </div>
                </Suspense>
            </section>
        </main>
    );
};

export default DiscoverPage;
