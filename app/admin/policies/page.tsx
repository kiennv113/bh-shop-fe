import { getAllPolicies } from "@/lib/policies";

import PolicyManager from "../PolicyManager";

export const dynamic = "force-dynamic";

export default async function AdminPoliciesPage() {
  return <PolicyManager initialPolicies={await getAllPolicies()} />;
}
