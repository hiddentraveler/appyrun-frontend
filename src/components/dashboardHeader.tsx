import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Smartphone, Settings, User, Power } from "lucide-react";

const DashboardHeader = () => {
    return (
        <header className="border-b bg-card/50 backdrop-blur-sm">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 text-emerald-600 rounded-lg flex items-center justify-center">
                                <Smartphone/>
                            </div>
                            <div>
                                <h1 className="text-xl font-bold">Appyrun</h1>
                            </div>
                        </div>
                        <Badge variant="outline" className="text-emerald-300">
                            Session Active
                        </Badge>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-sm font-medium">Device: Pixel 6</p>
                            <p className="text-xs text-muted-foreground">Android 11 • API 30</p>
                        </div>

                        <div className="flex gap-2">
                            <Button variant="destructive" size="sm">
                                <Power className="w-4 h-4 mr-2" />
                                End Session
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default DashboardHeader;
