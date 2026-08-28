import { redirect } from "next/navigation";

export default function BookingRedirectPage() {
  redirect("/matches/create");
}
