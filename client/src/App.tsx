import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navigation from "@/components/Navigation";
import Home from "@/pages/home";
import Explore from "@/pages/explore";
import Indicators from "@/pages/indicators";
import Metrics from "@/pages/metrics";
import IndicatorDetail from "@/pages/indicator-detail";
import MetricDetail from "@/pages/metric-detail";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/explore" component={Explore} />
      <Route path="/indicators" component={Indicators} />
      <Route path="/metrics" component={Metrics} />
      <Route path="/indicators/:id" component={IndicatorDetail} />
      <Route path="/metrics/:id" component={MetricDetail} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-navy text-warm-white">
          <Navigation />
          <Toaster />
          <Router />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
