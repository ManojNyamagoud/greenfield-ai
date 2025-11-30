"use client";
import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Droplets, MapPin, Wind, Thermometer, Sun } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

const cropTypes = [
    "Wheat", "Corn", "Soybeans", "Rice", "Cotton", "Barley", "Oats", "Rye", 
    "Sorghum", "Millet", "Potatoes", "Sweet Potatoes", "Tomatoes", "Onions", 
    "Garlic", "Lettuce", "Cabbage", "Broccoli", "Cauliflower", "Carrots", 
    "Cucumbers", "Peppers", "Apples", "Bananas", "Oranges", "Grapes", 
    "Strawberries", "Blueberries", "Sugarcane", "Sugar Beets", "Canola", 
    "Sunflower", "Peanuts", "Almonds", "Coffee", "Tea", "Cocoa"
];

const mockWeatherData = {
  temperature: "28°C",
  humidity: "65%",
  wind: "10 km/h",
  precipitation: "5%",
};

const mockDailySchedule = [
  { time: "06:00 AM", duration: "30 mins", amount: "15 mm" },
  { time: "06:00 PM", duration: "45 mins", amount: "25 mm" },
];

const mockForecast = [
  { day: "Today", usage: "40 mm" },
  { day: "Tomorrow", usage: "35 mm" },
  { day: "Day 3", usage: "38 mm" },
  { day: "Day 4", usage: "20 mm (Rain expected)" },
  { day: "Day 5", usage: "42 mm" },
  { day: "Day 6", usage: "45 mm" },
  { day: "Day 7", usage: "43 mm" },
];

export default function IrrigationAdvisorPage() {
  const [location, setLocation] = useState<string | null>(null);
  const [crop, setCrop] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const { toast } = useToast();

  const handleGetLocation = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation(`Lat: ${latitude.toFixed(2)}, Lon: ${longitude.toFixed(2)}`);
        setLoading(false);
        toast({
          title: "Location Acquired",
          description: "Your location has been successfully updated.",
        });
      },
      () => {
        setLocation("Permission Denied");
        setLoading(false);
        toast({
          title: "Location Access Denied",
          description: "Please enable location services to use this feature.",
          variant: "destructive",
        });
      }
    );
  };
  
  const getAdvice = () => {
    if(!location || location === "Permission Denied" || !crop) {
       toast({
          title: "Missing Information",
          description: "Please provide location and crop type.",
          variant: "destructive",
        });
        return;
    }
    setLoading(true);
    setTimeout(() => {
        setShowResults(true);
        setLoading(false);
    }, 1000);
  }


  return (
    <div className="container mx-auto p-0">
      <div className="mb-8">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Smart Irrigation Advisor
        </h1>
        <p className="text-muted-foreground">
          Get personalized irrigation schedules based on your location and crop.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Configuration</CardTitle>
              <CardDescription>
                Set your location and crop type.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="font-medium">Location</label>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    onClick={handleGetLocation}
                    disabled={loading}
                    className="w-full justify-start text-left"
                  >
                    <MapPin className="mr-2 h-4 w-4" />
                    {loading && location === null ? "Getting..." : location ? location : "Get Location"}
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="font-medium">Crop Type</label>
                <Select onValueChange={setCrop} value={crop}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a crop" />
                  </SelectTrigger>
                  <SelectContent>
                    {cropTypes.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={getAdvice} disabled={loading} className="w-full">
                {loading && !showResults ? "Getting Advice..." : "Get Advice"}
              </Button>
            </CardContent>
          </Card>

          {showResults && (
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Current Weather</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2"><Thermometer className="h-5 w-5 text-primary"/> Temperature: {mockWeatherData.temperature}</div>
                    <div className="flex items-center gap-2"><Droplets className="h-5 w-5 text-primary"/> Humidity: {mockWeatherData.humidity}</div>
                    <div className="flex items-center gap-2"><Wind className="h-5 w-5 text-primary"/> Wind: {mockWeatherData.wind}</div>
                    <div className="flex items-center gap-2"><Sun className="h-5 w-5 text-primary"/> Precipitation: {mockWeatherData.precipitation}</div>
                </CardContent>
            </Card>
          )}

        </div>

        <div className="lg:col-span-2">
            {!showResults ? (
                <Card className="h-full">
                    <CardContent className="flex h-full min-h-[400px] flex-col items-center justify-center p-6">
                        <div className="text-center">
                            <Droplets className="mx-auto h-12 w-12 text-muted-foreground" />
                            <h3 className="mt-4 text-lg font-semibold">Irrigation Advice</h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                            Recommendations will appear here once you provide your location and crop type.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-8">
                    <Card>
                    <CardHeader>
                        <CardTitle>Today's Irrigation Schedule for {crop}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Time</TableHead>
                            <TableHead>Duration</TableHead>
                            <TableHead className="text-right">Water Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockDailySchedule.map((item) => (
                            <TableRow key={item.time}>
                                <TableCell>{item.time}</TableCell>
                                <TableCell>{item.duration}</TableCell>
                                <TableCell className="text-right">{item.amount}</TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                        </Table>
                    </CardContent>
                    </Card>

                    <Card>
                    <CardHeader>
                        <CardTitle>7-Day Water Usage Forecast</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Day</TableHead>
                            <TableHead className="text-right">Estimated Water Usage</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockForecast.map((item) => (
                            <TableRow key={item.day}>
                                <TableCell>{item.day}</TableCell>
                                <TableCell className="text-right">{item.usage}</TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                        </Table>
                    </CardContent>
                    </Card>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
