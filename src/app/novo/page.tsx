import Registro from "@/components/Forms/Registro";

export default function Home() {
  return (
    <main className="w-full min-h-dvh flex items-center justify-center bg-gray-900">
      <Registro
        title="Registro"
        type="create"
        defalutValues={{
          name: "Pikachu",
          height: "",
          weight: "",
          description:
            "Um Pokémon do tipo Elétrico conhecido por suas bochechas vermelhas.",
          baseHp: "",
          baseAttack: "",
          baseDefense: "",
          baseSpeed: "",
          primaryTypeId: "",
        }}
        btnText="Cadastrar"
      />
    </main>
  );
}
