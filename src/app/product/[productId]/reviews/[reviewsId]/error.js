"use client"

import { useRouter } from "next/navigation"
import {startTransition} from "react"
    
export default function ErrorBoundary({error, reset}){
    const router = useRouter();
    const reload = () => {
        startTransition(() => {
            // reset();
            router.refresh()
            reset()
        })
    }
    return (
        <div>
            {error.message} <button onClick={reload}>Try again</button>
        </div>
    );
}