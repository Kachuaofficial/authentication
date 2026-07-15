export default async function UserProfile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;

  return (
    <div className="flex flex-col items-center">
      <h1>profile</h1>

      <hr />

      <p className="text-4xl text-white">Profile page</p>

      <span>{resolvedParams.id}</span>
    </div>
  );
}
