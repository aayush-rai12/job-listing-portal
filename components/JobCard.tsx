"use client";

import { Job } from "@/types/job";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, } from "./ui/dialog";
import {
  Building2,
  MapPin,
  Calendar,
  DollarSign,
  Users,
  Briefcase,
  Clock,
  XCircleIcon,
  AlertTriangleIcon,
  RocketIcon
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface JobCardProps {
  job: Job;
}

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

const getAvatarColor = (name: string) => {
  const colors = [
    "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

export const JobCard = ({ job }: JobCardProps) => {
  const isRemote = job.is_remote_work === 1;
  const [open, setOpen] = useState(false);
  const [showSurprise, setShowSurprise] = useState(false);


  return (
    <Card className="group relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-primary/10 border-border/50 hover:border-primary/20 h-full flex flex-col bg-card/50 backdrop-blur-sm">
      <CardHeader className="p-6 pb-2">
        <div className="flex items-start gap-4">
          <div className={cn(
            "h-12 w-12 rounded-xl flex items-center justify-center font-bold text-lg shrink-0 shadow-sm transition-transform group-hover:scale-110 duration-300 text-wrap",
            getAvatarColor(job.company)
          )}>
            {getInitials(job.company)}
          </div>
          <div className="flex flex-col min-w-0 flex-grow gap-1.5">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-bold text-xl leading-tight group-hover:text-primary transition-colors truncate text-wrap">
                {job.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground/80">
              <Building2 className="h-3.5 w-3.5 shrink-0" />
              <span className="font-medium truncate">{job.company}</span>
            </div>

            <div className="pt-0.5">
              <Badge variant="outline" className="rounded-full px-2.5 py-0 text-[10px] font-bold uppercase tracking-wider border-primary/20 text-primary bg-primary/5">
                {job.job_category}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6 pt-2 pb-4 flex-grow space-y-5">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="gap-1.5 rounded-full px-3 py-1 bg-secondary/50 text-foreground/80 border-transparent hover:bg-secondary">
            <Briefcase className="h-3.5 w-3.5" />
            {job.employment_type}
          </Badge>
          {isRemote && (
            <Badge variant="secondary" className="gap-1.5 rounded-full px-3 py-1 bg-green-500/10 text-green-600 dark:text-green-400 border-transparent hover:bg-green-500/20">
              <MapPin className="h-3.5 w-3.5" />
              Remote
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-4 text-sm mt-2">
          <div className="flex items-center gap-2.5 text-muted-foreground group-hover:text-foreground/80 transition-colors">
            <div className="h-8 w-8 rounded-lg bg-muted/50 flex items-center justify-center shrink-0">
              <MapPin className="h-4 w-4 text-orange-500" />
            </div>
            <span className="truncate">{job.location}</span>
          </div>
          <div className="flex items-center gap-2.5 text-muted-foreground group-hover:text-foreground/80 transition-colors">
            <div className="h-8 w-8 rounded-lg bg-muted/50 flex items-center justify-center shrink-0">
              <DollarSign className="h-4 w-4 text-green-500" />
            </div>
            <span className="font-semibold text-foreground/90">${job.salary_from.toLocaleString()} - ${job.salary_to.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-2.5 text-muted-foreground group-hover:text-foreground/80 transition-colors">
            <div className="h-8 w-8 rounded-lg bg-muted/50 flex items-center justify-center shrink-0">
              <Users className="h-4 w-4 text-blue-500" />
            </div>
            <span>{job.number_of_opening} Opening{job.number_of_opening !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center gap-2.5 text-muted-foreground group-hover:text-foreground/80 transition-colors">
            <div className="h-8 w-8 rounded-lg bg-muted/50 flex items-center justify-center shrink-0">
              <Clock className="h-4 w-4 text-purple-500" />
            </div>
            <span>{job.qualifications.toLowerCase().includes('years') ? job.qualifications.match(/\d+ years/)?.[0] : 'Entry Level'}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0 mt-auto border-t border-border/50 bg-muted/5">
        <div className="flex items-center justify-between w-full mt-5">
          <div className="flex flex-col">
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Expires on</span>
            <span className="text-sm font-semibold flex items-center gap-1">
              <Calendar className="h-3 w-3 text-primary" />
              {job.application_deadline}
            </span>
          </div>
          <Button className="font-bold px-8 rounded-xl shadow-lg shadow-primary/20 transition-all hover:shadow-primary/40 group-hover:scale-105 cursor-pointer" onClick={() => setOpen(true)}>
            Apply Now
          </Button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-xl flex items-center gap-2">
                  <RocketIcon className="w-5 h-5 text-primary" /> Apply for {job.title}
                </DialogTitle>
                <p className="text-muted-foreground text-xs mt-1 text-center">
                  Yeh! this is a demo project!
                </p>
              </DialogHeader>

              <div className="space-y-4 text-sm mt-1 border border-primary rounded-lg p-2 ">
                <div className="bg-muted p-3 rounded-lg border space-y-1">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-muted-foreground" />
                    <span><strong>Company:</strong> {job.company}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span><strong>Location:</strong> {job.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-muted-foreground" />
                    <span><strong>Employment Type:</strong> {job.employment_type}</span>
                  </div>
                </div>

                {/* Hidden clickable surprise trigger */}
                <div
                  className="cursor-pointer font-bold text-red-500  dark:text-red-300 text-sm text-center  hover:bg-secondary hover:text-primary hover:font-bold transition-colors border border-primary rounded-lg p-2"
                  onClick={() => setShowSurprise(!showSurprise)}
                >
                  Click here for a little surprise!
                </div>

                {/* Surprise message */}
                {showSurprise && (
                  <div className="bg-purple-50 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 p-3 rounded-lg text-sm border border-purple-200/30 space-y-2">
                    <p>
                      "I won’t claim to be the perfect candidate, sir, but I can promise a
                      candidate who thinks differently, works passionately, and learns fast.
                      You’ll get many good applicants—but my energy is a little… different... Thanks!"
                    </p>

                    <div className="flex flex-center items-center justify-center flex-col gap-1 mt-2 text-sm bg-secondary rounded-lg p-2 border border-primary">
                      <p>Happy to connect with you and your team.</p>
                      <p>My Email: <a href="mailto:ayush.wrk1212@gmail.com" className="underline hover:text-primary">ayush.wrk1212@gmail.com</a></p>
                    </div>
                  </div>
                )}

                <div className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 p-3 rounded-lg text-xs border border-yellow-300/30 flex items-center gap-2">
                  <AlertTriangleIcon className="w-5 h-5" />
                  <span>
                    Hold up! You can't really apply here. All job listings are fake
                    for this demo – powered by a JSON API.
                  </span>
                </div>

                <p className="text-muted-foreground text-xs text-center">
                  Just have some fun with learning!
                </p>
              </div>

              <div className="flex justify-center gap-2 mt-1 ">
                <Button className="cursor-pointer" variant="outline" onClick={() => setOpen(false)}>
                  Close
                </Button>

                <Button className="cursor-pointer"
                  onClick={() => {
                    alert(
                      "Soory Boss! Submission blocked! This is a demo project, no real applications are sent."
                    );
                    setOpen(false);
                  }}
                >
                  <XCircleIcon className="inline w-4 h-4 mr-1" />
                  Submit (Fake)
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardFooter>
    </Card>
  );
};

