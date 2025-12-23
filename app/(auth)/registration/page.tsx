import { Card } from "@/components/ui/card";
import Link from "next/link";
import { RegistrationForm } from "./components/RegistrationForm";

export default function Registration() {
  return (
    <div className="mx-auto px-4 py-12 h-full">
      <div className="max-w-md mx-auto my-auto">
        <Card className="p-8">
          <h1 className="mb-6 text-center">Реєстрація</h1>
          <RegistrationForm />
          <div className="mt-6 text-center">
            <p className=" text-slate-600">
              Вже є акаунт?{" "}
              <Link
                href="/login"
                className=" inline-block text-slate-600 hover:underline"
              >
                Увійти
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
