"use client";

import Registro from "@/components/Forms/Registro";
import { api } from "@/services/api";
import { Pokemon } from "@/types/pokemon";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function AtualizarPokemon() {
  const routeParams = useParams<{ id: string }>();
  const id = routeParams?.id;

  const [pokemon, setPokemon] = useState<Pokemon | null>(null);

  const getPokemon = async () => {
    if (!id) return;

    const res = await api.get(`/pokemon/${id}`);

    setPokemon(res.data.data);
  };

  useEffect(() => {
    getPokemon();
  }, [id]);

  return (
    <main className="w-full min-h-dvh flex items-center justify-center bg-gray-900">
      {pokemon && (
        <Registro
          title="Atualizar"
          type="update"
          id={id ? Number(id) : undefined}
          btnText="Atualizar"
          defalutValues={{
            name: pokemon.name ?? "",
            height: pokemon.height?.toString() ?? "",
            weight: pokemon.weight?.toString() ?? "",
            description: pokemon.description ?? "",
            baseHp: pokemon.baseHp?.toString() ?? "",
            baseAttack: pokemon.baseAttack?.toString() ?? "",
            baseDefense: pokemon.baseDefense?.toString() ?? "",
            baseSpeed: pokemon.baseSpeed?.toString() ?? "",
            primaryTypeId: pokemon.PokemonType?.[0]?.typeId?.toString() ?? "",
          }}
        />
      )}
    </main>
  );
}
