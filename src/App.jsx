import {useState} from 'react'
import SettingsForm from './components/SettingsForm'
import MultiplicationTable from './components/MultiplicationTable'

function App() {
    const [height, setHeight] = useState(8)
    const [width, setWidth] = useState(8)
    const [colorA, setColorA] = useState('#8b5cf6')
    const [colorB, setColorB] = useState('#3b82f6')
    const [showBorders, setShowBorders] = useState(true)
    const [isTableVisible, setIsTableVisible] = useState(false)

    const handleHeightChange = (event) => {
        const {valueAsNumber} = event.target
        setHeight(valueAsNumber)
    }

    const handleWidthChange = (event) => {
        const {valueAsNumber} = event.target
        setWidth(valueAsNumber)
    }

    const handleColorAChange = (event) => {
        setColorA(event.target.value)
    }

    const handleColorBChange = (event) => {
        setColorB(event.target.value)
    }

    const handleShowBordersChange = (event) => {
        setShowBorders(event.target.checked)
    }

    return (
        <main className="grid min-h-screen place-items-center bg-slate-100 px-4 py-8 dark:bg-slate-950">
            <section className="w-full max-w-5xl space-y-5">
                {!isTableVisible ? (
                    <SettingsForm
                        height={height}
                        width={width}
                        colorA={colorA}
                        colorB={colorB}
                        showBorders={showBorders}
                        onHeightChange={handleHeightChange}
                        onWidthChange={handleWidthChange}
                        onColorAChange={handleColorAChange}
                        onColorBChange={handleColorBChange}
                        onShowBordersChange={handleShowBordersChange}
                        onShowTable={() => setIsTableVisible(true)}
                    />
                ) : (
                    <MultiplicationTable
                        height={height}
                        width={width}
                        colorA={colorA}
                        colorB={colorB}
                        showBorders={showBorders}
                        onBackToForm={() => setIsTableVisible(false)}
                    />
                )}
            </section>
        </main>
    )
}

export default App
