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
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <Smartphone className="w-5 h-5 text-primary-foreground" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold">Appyrun</h1>
                                <p className="text-sm text-muted-foreground">Mobile Device Testing Platform</p>
                            </div>
                        </div>
                        <Badge variant="secondary" className="bg-success/20 text-success">
                            Session Active
                        </Badge>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-sm font-medium">Device: Pixel 6</p>
                            <p className="text-xs text-muted-foreground">Android 11 • API 30</p>
                        </div>

                        <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                                <Settings className="w-4 h-4 mr-2" />
                                Settings
                            </Button>
                            <Button variant="outline" size="sm">
                                <User className="w-4 h-4 mr-2" />
                                Account
                            </Button>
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
