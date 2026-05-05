import { LoginForm } from "@/components/ui/login-form"

export default function Page() {
  return (
    <div className="flex  w-full items-center justify-center  bg-white  ">
      <div className="w-full  md:max-w-lg lg:max-w-xl  shadow-lg border-gray-200   bg-white  ">
        <LoginForm />
      </div>
    </div>
  )
}
