import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/lib/i18n";
import NotFound from "@/pages/not-found";

import { Layout } from "@/components/layout";
import Home from "@/pages/home";
import InscriptionPage from "@/pages/inscription";
import ReservationPage from "@/pages/reservation";
import CoachPage from "@/pages/coach";
import ServicesPage from "@/pages/services";
import ContactPage from "@/pages/contact";
import AdminPage from "@/pages/admin";
import PaymentPage from "@/pages/payment";
import CoachVideos from "@/pages/VideoDisplay";


const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/inscription" component={InscriptionPage} />
        <Route path="/reservation" component={ReservationPage} />
        <Route path="/coach" component={CoachPage} />
        <Route path="/services" component={ServicesPage} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/admin" component={AdminPage} />
        <Route path="/payment" component={PaymentPage} />
        <Route path="/videos" component={CoachVideos} />
        <Route component={NotFound} />

      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
