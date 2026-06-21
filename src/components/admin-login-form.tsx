"use client";

import * as React from "react";
import { ShieldCheck, UserRound, Lock, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";

export function AdminLoginForm() {
  const [adminId, setAdminId] = React.useState("");
  const [password, setPassword] = React.useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: wire up to real auth once the backend is ready
    console.log({ adminId, password });
  }

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-6 ">
      {/* Icon + heading */}
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="flex w-16 items-center justify-center rounded-xl border border-slate-300 bg-white py-3.5">
          <ShieldCheck className="size-6 text-blue-900" aria-hidden="true" />
        </div>
        <h1 className="pt-4 text-3xl font-semibold text-zinc-900">
          Administrator Access
        </h1>
        <p className="text-base text-gray-700">
          Authorized personnel only. All access attempts are logged and
          monitored.
        </p>
      </div>

      {/* Card: this was a div in the export, now a real <form> inside Card */}
      <Card className="w-full gap-0 rounded-lg border-slate-300 py-0 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
        <CardContent className="p-10">
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="admin-id">Admin ID</FieldLabel>
                <div className="relative">
                  <UserRound
                    className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-500"
                    aria-hidden="true"
                  />
                  <Input
                    id="admin-id"
                    name="adminId"
                    placeholder="Enter your system identifier"
                    autoComplete="username"
                    required
                    className="h-auto rounded-sm py-3.5 pl-10 pr-4 text-base"
                    value={adminId}
                    onChange={(e) => setAdminId(e.target.value)}
                  />
                </div>
              </Field>

              <Field>
                <FieldLabel htmlFor="admin-password">
                  Secure Password
                </FieldLabel>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-500"
                    aria-hidden="true"
                  />
                  {/* Real password input — was a div showing literal dots */}
                  <Input
                    id="admin-password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="h-auto rounded-sm py-3.5 pl-10 pr-4 text-base"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </Field>

              {/* Was a div in the export — now a real submit button */}
              <Button
                type="submit"
                className="h-auto rounded-sm bg-blue-900 py-3.5 text-sm font-mono  hover:bg-blue-800"
              >
                Continue to MFA
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>

      {/* Footer actions — were divs, now real buttons */}
      <div className="flex items-center justify-center gap-6">
        <Button
          type="button"
          variant="link"
          className="h-auto p-0 text-sm font-medium text-gray-700 hover:text-gray-900"
          onClick={() => {
            // TODO: route to reset flow once it exists
          }}
        >
          Emergency Reset
        </Button>
        <span aria-hidden="true" className="size-1 rounded-full bg-slate-300" />
        <Button
          type="button"
          variant="link"
          className="h-auto p-0 text-sm font-medium text-gray-700 hover:text-gray-900"
          onClick={() => {
            // TODO: route to contact flow once it exists
          }}
        >
          Contact Network Admin
        </Button>
      </div>
    </div>
  );
}
