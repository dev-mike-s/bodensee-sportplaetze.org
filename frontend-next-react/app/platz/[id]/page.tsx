// root/app/detail/page.tsx

import DataImage from "../../../components/dataImage";
import {prisma} from "@/lib/prisma";

export interface ISportfield {
    id: number;
    name: string | null;
    rating: number;
    city: string;
    street: string | null;
    sports: string[] | null;
    floor?: string | null;
    description?: string | null;
}

type Props = {
  params: {
    id: string;
  };
};

// Dynamic route for sportfield details page, 
// fetching data from Prisma ORM 
// based on the provided ID.
export default async function SportsFieldPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await params;

  console.log(id);

  const sportField = await prisma.sportField.findUnique({
    where: {
      id: Number(id),
    },
    include: {
      address: {
        include: {
          locality: true,
        },
      },
      sportFieldType: {
        include: {
          sportType: true,
        },
      },
    },
  });

  return (
    <main className="max-w-3xl mx-auto p-4">

      <h1 className="text-4xl font-bold text-green-600 mb-6">
        {sportField?.name}
      </h1>

      <p>
        <b>Ort:</b>{" "}
        {sportField?.address?.locality?.name}
      </p>

      <p>
        <b>Straße:</b>{" "}
        {sportField?.address?.street}
      </p>

      <p>
        <b>Boden:</b>{" "}
        {sportField?.floor}
      </p>

      <p>
        <b>Bewertung:</b>{" "}
        {sportField?.rating}
      </p>

      <p>
        <b>Beschreibung:</b>{" "}
        {sportField?.description}
      </p>

      <p>
        <b>Sportarten:</b>{" "}
        {sportField?.sportFieldType
          .map(x => x.sportType.name)
          .join(", ")}
      </p>

    </main>
  );
}