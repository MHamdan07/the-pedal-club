import { redirect } from "next/navigation";

export default function ShortMatchRedirect({
  params,
}: {
  params: { publicCode: string };
}) {
  redirect(`/matches/${params.publicCode}`);
}
