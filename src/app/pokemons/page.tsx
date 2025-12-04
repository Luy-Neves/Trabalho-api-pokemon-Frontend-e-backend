"use client";

import { Button } from "@/components/ui/button";
import { api } from "@/services/api";
import { Pokemon } from "@/types/pokemon";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Pokemons() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  const getPokemons = async () => {
    const res = await api.get("/pokemon");

    setPokemons(res.data.data);
  };

  const deletePokemon = async (id: number) => {
    await api.delete(`pokemon/${id}`);

    await getPokemons();
  };

  useEffect(() => {
    getPokemons();
  }, []);

  return (
    <main className="w-full min-h-dvh flex flex-col gap-4 items-center justify-center bg-gray-900">
      <div className="w-[200px] flex flex-col justify-center items-center">
        <h1 className="text-white">Listagem de Pokemons</h1>

        <Link href="novo">
          <Button className="bg-blue-500 hover:bg-blue-600 text-white cursor-pointer mt-4">
            Novo Pokemon
          </Button>
        </Link>
      </div>
      {pokemons.map((pokemon) => (
        <div
          key={pokemon.id}
          className="w-[400px] flex flex-row items-center justify-between bg-white p-10 rounded-2xl gap-2"
        >
          <p>{pokemon.name}</p>
          <div className="w-[150px] flex fle-row space-x-1">
            <Link href={`/atualizar/${pokemon.id}`}>
              <Button className="bg-gray-500 hover:bg-gray-600 text-white cursor-pointer">
                Editar
              </Button>
            </Link>
            <Button
              onClick={(e) => deletePokemon(pokemon.id)}
              className="bg-red-500 hover:bg-red-600 text-white cursor-pointer"
            >
              Deletar
            </Button>
          </div>
        </div>
      ))}
    </main>
  );
}
