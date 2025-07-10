import Card from "../../../components/card/card";
import RegistroCampesinoForm from "../register/page";

export default function Home() {
  return (
    <main className="min-h-screen bg-white-50 flex items-center justify-center">
      <Card>
        <h1 className="text-2xl font-bold text-teal-500 mb-6 text-center flex items-center gap-2 justify-center">
          <span>Registrate!</span>
        </h1>
        <RegistroCampesinoForm />
      </Card>
    </main>
  );
}
