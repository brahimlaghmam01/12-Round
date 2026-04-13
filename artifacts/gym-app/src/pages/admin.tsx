import { useState } from "react";
import { format } from "date-fns";
import { Download, Trash2, Users, Calendar, BarChart3, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  Body,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableBody
} from "@/components/ui/table";
import {
  useGetAdminStats,
  useListInscriptions,
  useListReservations,
  useDeleteInscription,
  useDeleteReservation,
  getListInscriptionsQueryKey,
  getListReservationsQueryKey,
  getGetAdminStatsQueryKey
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const queryClient = useQueryClient();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "gym2024admin") {
      setIsAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  // Queries
  const { data: stats, isLoading: loadingStats } = useGetAdminStats(
    { adminPassword: password },
    { query: { enabled: isAuthenticated, queryKey: getGetAdminStatsQueryKey({ adminPassword: password }) } }
  );

  const { data: inscriptions = [], isLoading: loadingInsc, error: inscError } = useListInscriptions(
    { adminPassword: password },
    { 
      query: { 
        enabled: isAuthenticated, 
        queryKey: getListInscriptionsQueryKey({ adminPassword: password }),
        retry: 1,
        retryDelay: 1000,
        staleTime: 5 * 60 * 1000 
      } 
    }
  );

  const { data: reservations = [], isLoading: loadingRes, error: resError } = useListReservations(
    { adminPassword: password },
    { 
      query: { 
        enabled: isAuthenticated, 
        queryKey: getListReservationsQueryKey({ adminPassword: password }),
        retry: 1,
        retryDelay: 1000,
        staleTime: 5 * 60 * 1000 
      } 
    }
  );


  // Mutations
  const deleteInsc = useDeleteInscription();
  const deleteRes = useDeleteReservation();

  const handleDeleteInscription = (id: number) => {
    if (confirm("Are you sure you want to delete this inscription?")) {
      deleteInsc.mutate(
        { id, params: { adminPassword: password } },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: getListInscriptionsQueryKey({ adminPassword: password }) });
            queryClient.invalidateQueries({ queryKey: getGetAdminStatsQueryKey({ adminPassword: password }) });
          }
        }
      );
    }
  };

  const handleDeleteReservation = (id: number) => {
    if (confirm("Are you sure you want to delete this reservation?")) {
      deleteRes.mutate(
        { id, params: { adminPassword: password } },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: getListReservationsQueryKey({ adminPassword: password }) });
            queryClient.invalidateQueries({ queryKey: getGetAdminStatsQueryKey({ adminPassword: password }) });
          }
        }
      );
    }
  };

  const downloadCSV = (data: any[], filename: string) => {
    if (!data.length) return;
    
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(","),
      ...data.map(row => 
        headers.map(header => {
          const value = row[header] ?? "";
          return `"${String(value).replace(/"/g, '""')}"`;
        }).join(",")
      )
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${filename}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-card border border-border p-8 text-center rounded-2xl">
          <svg className="w-12 h-12 text-primary mx-auto mb-6" xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
            <line x1="12" x2="12" y1="8" y2="12" />
            <line x1="12" x2="12.01" y1="16" y2="16" />
          </svg>

          <h1 className="font-display text-3xl font-black uppercase text-white mb-6">Restricted Access</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <Input 
              type="password" 
              placeholder="Enter Admin Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-14 rounded-xl text-center text-lg bg-background border-border"
            />
            {loginError && <p className="text-primary text-sm font-bold uppercase tracking-wider">Invalid Authorization</p>}
            <Button type="submit" className="w-full h-14 rounded-xl font-bold uppercase tracking-widest">
              Authenticate
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6">
      <div className="container max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-4">
          <div>
            <h1 className="font-display text-4xl font-black uppercase text-white mb-2">Command Center</h1>
            <p className="text-muted-foreground uppercase tracking-widest text-sm font-bold">Authorized Admin Access</p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => setIsAuthenticated(false)}
            className="rounded-xl border-border"
          >
            End Session
          </Button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard title="Total Inscriptions" value={stats?.totalInscriptions ?? 0} icon={<Users className="w-6 h-6 text-primary" />} />
          <StatCard title="Total Reservations" value={stats?.totalReservations ?? 0} icon={<Calendar className="w-6 h-6 text-primary" />} />
          <StatCard title="Personal Sessions" value={stats?.personalSessions ?? 0} icon={<Activity className="w-6 h-6 text-primary" />} />
          <StatCard title="Group Sessions" value={stats?.groupSessions ?? 0} icon={<BarChart3 className="w-6 h-6 text-primary" />} />
        </div>

        <div className="bg-card border border-border p-6 rounded-2xl">
          <Tabs defaultValue="inscriptions" className="w-full">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <TabsList className="bg-background rounded-xl border border-border p-1">
                <TabsTrigger value="inscriptions" className="rounded-lg font-bold uppercase tracking-wider data-[state=active]:bg-primary data-[state=active]:text-white">
                  Inscriptions
                </TabsTrigger>
                <TabsTrigger value="reservations" className="rounded-lg font-bold uppercase tracking-wider data-[state=active]:bg-primary data-[state=active]:text-white">
                  Reservations
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="inscriptions" className="m-0">
              <div className="flex justify-end mb-4">
                <Button 
                  onClick={() => downloadCSV(inscriptions, "inscriptions")}
                  variant="outline" 
                  className="rounded-xl"
                  disabled={!inscriptions.length}
                >
                  <Download className="w-4 h-4 mr-2" /> Export CSV
                </Button>
              </div>
              <div className="border border-border rounded-xl bg-background overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="font-bold uppercase tracking-wider text-xs">Date</TableHead>
                      <TableHead className="font-bold uppercase tracking-wider text-xs">Name</TableHead>
                      <TableHead className="font-bold uppercase tracking-wider text-xs">Phone</TableHead>
                      <TableHead className="font-bold uppercase tracking-wider text-xs">Email</TableHead>
                      <TableHead className="font-bold uppercase tracking-wider text-xs">Goal</TableHead>
                      <TableHead className="text-right"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
{(loadingInsc || inscError) ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          {inscError ? 'Error loading inscriptions' : 'Loading data...'}
                        </TableCell>
                      </TableRow>
                    ) : inscriptions.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No inscriptions found.</TableCell>
                      </TableRow>
                    ) : (
                      Array.isArray(inscriptions) ? inscriptions.map((insc: any) => (
                        <TableRow key={insc.id} className="border-border">
                          <TableCell className="whitespace-nowrap">{format(new Date(insc.createdAt), "MMM d, yyyy")}</TableCell>
                          <TableCell className="font-medium text-white">{insc.name}</TableCell>
                          <TableCell>{insc.phone}</TableCell>
                          <TableCell>{insc.email || "-"}</TableCell>
                          <TableCell className="uppercase text-xs tracking-wider">{(insc.goal || '').replace(/_/g, ' ').replace(/([A-Z])/g, ' $1').trim()}</TableCell>
                          <TableCell className="text-right">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg"
                              onClick={() => handleDeleteInscription(insc.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      )) : (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-8 text-destructive">Error loading data</TableCell>
                        </TableRow>
                      )
                    )}

                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="reservations" className="m-0">
              <div className="flex justify-end mb-4">
                <Button 
                  onClick={() => downloadCSV(reservations, "reservations")}
                  variant="outline" 
                  className="rounded-xl"
                  disabled={!reservations.length}
                >
                  <Download className="w-4 h-4 mr-2" /> Export CSV
                </Button>
              </div>
              <div className="border border-border rounded-xl bg-background overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="font-bold uppercase tracking-wider text-xs">Session Date</TableHead>
                      <TableHead className="font-bold uppercase tracking-wider text-xs">Time</TableHead>
                      <TableHead className="font-bold uppercase tracking-wider text-xs">Name</TableHead>
                      <TableHead className="font-bold uppercase tracking-wider text-xs">Phone</TableHead>
                      <TableHead className="font-bold uppercase tracking-wider text-xs">Type</TableHead>
                      <TableHead className="font-bold uppercase tracking-wider text-xs">Goal</TableHead>
                      <TableHead className="text-right"></TableHead>
                    </TableRow>

                  </TableHeader>
                  <TableBody>
{(loadingRes || resError) ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                          {resError ? 'Error loading reservations' : 'Loading data...'}
                        </TableCell>
                      </TableRow>
                    ) : reservations.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">No reservations found.</TableCell>
                      </TableRow>
                    ) : (
                      Array.isArray(reservations) ? reservations.map((res: any) => (
                        <TableRow key={res.id} className="border-border">
                          <TableCell className="whitespace-nowrap font-medium">{format(new Date(res.date), "MMM d, yyyy")}</TableCell>
                          <TableCell className="text-white font-bold">{res.time}</TableCell>
                          <TableCell className="text-white">{res.name}</TableCell>
                          <TableCell>{res.phone}</TableCell>
                          <TableCell className="uppercase text-xs tracking-wider font-bold">{res.session_type || res.sessionType}</TableCell>
                          <TableCell className="uppercase text-xs tracking-wider">{(res.goal || '').replace(/_/g, ' ').replace(/([A-Z])/g, ' $1').trim() || '-'}</TableCell>
                          <TableCell className="text-right">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg"
                              onClick={() => handleDeleteReservation(res.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      )) : (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center py-8 text-destructive">Error loading data</TableCell>
                        </TableRow>
                      )
                    )}

                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string; value: number; icon: React.ReactNode }) {
  return (
    <div className="bg-card border border-border p-6 flex flex-col justify-between rounded-2xl">
      <div className="flex justify-between items-start mb-4">
        <p className="text-muted-foreground font-bold uppercase tracking-wider text-xs w-2/3">{title}</p>
        <div className="bg-background p-2 border border-border rounded-lg">
          {icon}
        </div>
      </div>
      <p className="font-display font-black text-4xl text-white">{value}</p>
    </div>
  );
}

function ShieldAlertIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <line x1="12" x2="12" y1="8" y2="12" />
      <line x1="12" x2="12.01" y1="16" y2="16" />
    </svg>
  );
}
