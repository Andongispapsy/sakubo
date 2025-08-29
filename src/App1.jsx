import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App1() {
    const [count, setCount] = useState(0)

    return (
        <>
            <div className="card border border-gray-500 p-8">
                <span className="text-black font-bold">
                    saKubo
                </span>
            </div>
        </>
    )
}

export default App1
