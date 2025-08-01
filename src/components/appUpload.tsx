import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, File, X } from "lucide-react";
import {useRef, useState} from "react";
import {Input} from "@/components/ui/input";

const AppUpload = () => {
    const [isDragging, setIsDragging] = useState(false);
    const [uploadedFile, setUploadedFile] = useState<string | null>(null);

    const inputRef = useRef<HTMLInputElement>(null);
    const handleDivClick = () => {
        inputRef.current?.click();
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        // Simulate file upload
        setUploadedFile("MyApp.apk");
    };

    const clearFile = () => {
        setUploadedFile(null);
    };

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Upload className="w-5 h-5" />
                    App Upload
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {!uploadedFile ? (
                    <div
                        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                            isDragging
                                ? "border-primary bg-primary/5"
                                : "border-border hover:border-primary/50"
                        }`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={handleDivClick}
                    >
                        <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                        <p className="text-sm font-medium mb-2">
                            Drop your APK or IPA file here
                        </p>
                        <p className="text-xs text-muted-foreground mb-4">
                            or click to browse files
                        </p>
                        <Input
                            type="file"
                            ref={inputRef}
                            style={{ display: "none" }} />
                    </div>
                ) : (
                    <div className="border rounded-lg p-4 bg-muted/20">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <File className="w-8 h-8 text-primary" />
                                <div>
                                    <p className="font-medium text-sm">{uploadedFile}</p>
                                    <p className="text-xs text-muted-foreground">2.4 MB</p>
                                </div>
                            </div>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={clearFile}
                                className="h-8 w-8 p-0"
                            >
                                <X className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                )}

                <div className="space-y-2">
                    <Button className="w-full" disabled={!uploadedFile}>
                        Install & Launch
                    </Button>
                    <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" size="sm" disabled={!uploadedFile}>
                            Install Only
                        </Button>
                        <Button variant="outline" size="sm" disabled={!uploadedFile}>
                            App Info
                        </Button>
                    </div>
                </div>

                <div className="pt-2 border-t">
                    <p className="text-xs text-muted-foreground mb-2">Recent Apps</p>
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 p-2 rounded hover:bg-muted/50 cursor-pointer">
                            <File className="w-4 h-4 text-muted-foreground" />
                            <span className="text-xs">TestApp.apk</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 rounded hover:bg-muted/50 cursor-pointer">
                            <File className="w-4 h-4 text-muted-foreground" />
                            <span className="text-xs">DemoApp.ipa</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default AppUpload;
