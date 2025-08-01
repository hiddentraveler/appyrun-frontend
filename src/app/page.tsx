"use client";

import dynamic from "next/dynamic";
import DashboardHeader from "@/components/dashboardHeader";
import AppUpload from "@/components/appUpload";
const AndroidVncViewer = dynamic(() => import("@/components/AndroidVncViewer"), { ssr: false });

export default function Home() {
  return (
      <div className="min-h-screen bg-background">
        <DashboardHeader />

        <main className="container mx-auto px-6 py-6">
          <div className="grid grid-cols-12 gap-6 h-[calc(100vh-12rem)]">
            {/* Phone Mockup - Center */}
            <div className="col-span-5 items-center justify-center">
              <AndroidVncViewer />
            </div>

            {/* Right Panel - Developer Tools */}
            <div className="col-span-7">
                <AppUpload />
            </div>
          </div>
        </main>
      </div>
  );
}
