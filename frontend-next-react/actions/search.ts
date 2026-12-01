'use server'

    import {prisma} from "@/lib/prisma";

    /* Server Action for components/searchBar.tsx 'handleSearch':
     * With Prisma as ORM (Fullstack Next.js).
     */

    export type RawSportfield = {
        id: number;
        name: string | null;
        rating: number;
        address: {
            id: number;
            name: string | null;
            street: string | null;
            zipcode: number;
            localityId: number;
            locality: {
                id: number;
                name: string;
                localityType: string | null;
            };
        } | null;
        sportFieldType: {
            sportFieldId: number;
            sportTypeId: number;
            sportType: {
                id: number;
                name: string | null;
            }
        } [],
    };

    export async function handleSearch(city: string, sport: string) {

        console.log("LOG: Anfrage in actions angekommen!");

        if (!city && !sport) {
            return [];
        }

        try {
            const result = await prisma.sportField.findMany({
                where: {
                    sportFieldType: {
                        some: {
                            sportType: {
                                name: sport,
                            }
                        }
                    },
                    address: {
                        locality: {
                                name: city,
                        },
                    }
                },

                include: {
                    address: {
                        include: {
                            locality: true,
                        }
                    },
                    sportFieldType: {
                        include: {
                            sportType: true,
                        }
                    }
                },

            });
            console.log("---LOG: 'search.ts': ");
            console.log(result);

            return result.map((r) => ({
                id: r.id,
                name: r.name,
                rating: r.rating,
                city: r.address?.locality.name ?? "",
                street: r.address?.street ?? "",
                zipcode: r.address?.zipcode ?? null,
                sports: r.sportFieldType.map((s) => s.sportType.name ?? ""),
            }));
        } catch (error) {
            console.error("---LOG: Fehler: " );
            console.error(error);
            return null;
        }
    }