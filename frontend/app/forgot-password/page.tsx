import Link from "next/link"

export default function ForgotPasswordPage(){
    return(
        <main className="min-h-screen flex items-center justify-center">
            <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
                <h1 className="text-xl font-bold mb-4 text-black">
                    Forgot Password
                    <p className="text-gray-600 mb-6">
                        Enter your Email address to receive a password reset link.
                    </p>
                    <input 
                    type="email"
                    placeholder="Email Address"
                    className="w-full border rounded-lg p-3 mb-4"
                    />
                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
                        Send Reset Link
                    </button>
                </h1>
                <Link
                href="/login"
                className="text-blue-600 hover:text-blue-800 hover:underline"
            >
                Have an account? Login
            </Link>
            </div>
        </main>
    )
}