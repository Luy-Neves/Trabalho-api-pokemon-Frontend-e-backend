"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { api } from "@/services/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

const pokemonTypes = [
  { id: "1", name: "Fogo" },
  { id: "2", name: "Agua" },
  { id: "3", name: "Grama" },
  { id: "4", name: "Eletrico" },
  { id: "5", name: "Psiquico" },
  { id: "6", name: "Gelo" },
  { id: "7", name: "Dragao" },
  { id: "8", name: "Sombrio" },
  { id: "9", name: "Lutador" },
  { id: "10", name: "Venenoso" },
  { id: "11", name: "Terra" },
  { id: "12", name: "Voador" },
  { id: "13", name: "Inseto" },
  { id: "14", name: "Pedra" },
  { id: "15", name: "Fantasma" },
  { id: "16", name: "Aco" },
  { id: "17", name: "Fada" },
  { id: "18", name: "Normal" },
];

export const pokemonSchema = z.object({
  name: z.string().min(3, {
    error: "Nome maior que 3 letras",
  }),
  height: z.string().min(1, {
    error: "minimo de peso é 1",
  }),
  weight: z.string().min(1, {
    error: "minimo de peso é 1",
  }),
  description: z.string().optional(),
  baseHp: z.string().min(1, {
    error: "Minimo de 100",
  }),
  baseAttack: z.string().min(1, {
    error: "Minimo de 100",
  }),
  baseDefense: z.string().min(1, {
    error: "Minimo de 100",
  }),
  baseSpeed: z.string().min(1, {
    error: "Minimo de 100",
  }),
  primaryTypeId: z.string().min(1, {
    error: "Minimo de 1",
  }),
});

type Pokemon = z.infer<typeof pokemonSchema>;

interface Props {
  title: string;
  btnText: string;
  type: "update" | "create";
  id?: number;
  defalutValues: {
    name: string;
    height: string;
    weight: string;
    description: string;
    baseHp: string;
    baseAttack: string;
    baseDefense: string;
    baseSpeed: string;
    primaryTypeId: string;
  };
  funcao?: (data: Pokemon) => void;
}

export default function Registro(props: Props) {
  const form = useForm<Pokemon>({
    resolver: zodResolver(pokemonSchema),
    defaultValues: props.defalutValues,
  });
  const router = useRouter();

  useEffect(() => {
    form.reset(props.defalutValues);
  }, [form, props.defalutValues]);

  const handleResgitPoekemon = async (data: Pokemon) => {
    if (props.type === "create") {
      const dados = {
        name: data.name,
        height: Number.parseInt(data.height),
        weight: Number.parseInt(data.weight),
        description: data.description,
        baseHp: Number.parseInt(data.baseHp),
        baseAttack: Number.parseInt(data.baseAttack),
        baseDefense: Number.parseInt(data.baseDefense),
        baseSpeed: Number.parseInt(data.baseSpeed),
        primaryTypeId: Number.parseInt(data.primaryTypeId),
      };

      const response = await api.post("/pokemon", dados);

      if (response.status === 201) {
        alert("Pokemon criado com sucesso!");
        router.replace("/pokemons");
      }
      return;
    }

    if (!props.id) {
      alert("ID do pokemon não informado para atualização.");
      return;
    }

    const dados = {
      name: data.name,
      height: Number.parseInt(data.height),
      weight: Number.parseInt(data.weight),
      description: data.description,
      baseHp: Number.parseInt(data.baseHp),
      baseAttack: Number.parseInt(data.baseAttack),
      baseDefense: Number.parseInt(data.baseDefense),
      baseSpeed: Number.parseInt(data.baseSpeed),
      // primaryTypeId: Number.parseInt(data.primaryTypeId),
    };

    const response = await api.put(`/pokemon/${props.id}`, dados);

    if (response.status === 200 || response.status === 201) {
      alert("Pokemon atualizado com sucesso!");
      router.replace("/pokemons");
    }
  };

  return (
    <Card className="w-[85%]">
      <CardHeader>
        <CardTitle>{props.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleResgitPoekemon)}
            className=" flex flex-row justify-between flex-wrap gap-4 "
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className="w-[45%]">
                  <FormLabel>Nome</FormLabel>
                  <FormControl>
                    <Input placeholder="Nome" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="height"
              render={({ field }) => (
                <FormItem className="w-[45%]">
                  <FormLabel>Altura</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="weight"
              render={({ field }) => (
                <FormItem className="w-[45%]">
                  <FormLabel>Peso</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem className="w-[45%]">
                  <FormLabel>Descriçao</FormLabel>
                  <FormControl>
                    <Input placeholder="Descriçao" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="baseHp"
              render={({ field }) => (
                <FormItem className="w-[45%]">
                  <FormLabel>HP Base</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="100" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="baseAttack"
              render={({ field }) => (
                <FormItem className="w-[45%]">
                  <FormLabel>Ataque Base</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="100" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="baseDefense"
              render={({ field }) => (
                <FormItem className="w-[45%]">
                  <FormLabel>Defesa Base</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="100" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="baseSpeed"
              render={({ field }) => (
                <FormItem className="w-[45%]">
                  <FormLabel>Velocidade Base</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="100" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="primaryTypeId"
              render={({ field }) => (
                <FormItem className="w-[45%]">
                  <FormLabel>Tipo</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      defaultValue={field.value}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Tipos" />
                      </SelectTrigger>
                      <SelectContent>
                        {pokemonTypes.map((type) => (
                          <SelectItem key={type.id} value={type.id}>
                            {type.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="w-full flex items-center justify-center">
              <Button className="w-[35%] cursor-pointer" type="submit">
                {props.btnText}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
