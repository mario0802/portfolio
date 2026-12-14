import { Link } from "react-router-dom";
import marioOver from "@/assets/image/marioOver.png";

export const NotFound = () => (
    <div className="flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-center gap-8 px-5 text-center">
        <title>Page not found | Mario Ubilla</title>
        <h1 className="font-pixel text-4xl leading-tight md:text-6xl lg:text-7xl">Game over</h1>
        <img src={marioOver} alt="" className="w-48 md:w-64" />
        <p className="font-pixel text-sm leading-relaxed text-zinc-300 md:text-base">404: this page doesn't exist</p>
        <Link
            to="/"
            className="glow rounded-md bg-black px-6 py-3 font-semibold transition-shadow duration-300 hover:glow-strong"
        >
            Back to home
        </Link>
    </div>
);
