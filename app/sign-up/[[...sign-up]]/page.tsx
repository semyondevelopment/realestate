import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="container-page py-16 grid place-items-center">
      <SignUp />
    </div>
  );
}
