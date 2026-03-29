import {useMemo} from 'react'

function MultiplicationTable({height, width, colorA, colorB, showBorders, onBackToForm}) {
    const gridBorderColor = '#94a3b8'

    //https://github.com/blib-la/blibla-comfyui-extensions/discussions/18
    const getContrastTextColor = (hexColor) => {
        const hex = hexColor.replace('#', '')
        const value = parseInt(hex, 16)
        const r = (value >> 16) & 255
        const g = (value >> 8) & 255
        const b = value & 255
        const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
        return luminance > 0.6 ? '#0f172a' : '#ffffff'
    }

    const gridCells = useMemo(() => {
        const cells = []

        cells.push(
            <div
                key="corner"
                className={`flex min-h-10 items-center justify-center rounded text-sm text-white font-bold border-white bg-slate-800 ${showBorders ? 'border' : ''}`}
            >
                x
            </div>,
        )

        for (let colIndex = 0; colIndex < width; colIndex += 1) {
            const right = colIndex + 1
            cells.push(
                <div
                    key={`top-${colIndex}`}
                    className={`flex min-h-10 items-center justify-center rounded text-sm text-white font-bold border-white bg-slate-800 ${showBorders ? 'border' : ''}`}
                >
                    {right}
                </div>,
            )
        }

        for (let rowIndex = 0; rowIndex < height; rowIndex += 1) {
            const left = rowIndex + 1
            cells.push(
                <div
                    key={`left-${rowIndex}`}
                    className={`flex min-h-10 items-center justify-center rounded text-sm text-white font-bold border-white bg-slate-800 ${showBorders ? 'border' : ''}`}
                >
                    {left}
                </div>,
            )

            for (let colIndex = 0; colIndex < width; colIndex += 1) {
                const right = colIndex + 1
                const value = left * right
                const cellColor = ((rowIndex * colIndex) % 6 === 0) ? colorA : colorB

                cells.push(
                    <div
                        key={`cell-${rowIndex}-${colIndex}`}
                        className={`flex min-h-10 items-center justify-center rounded px-1 py-1 text-sm border-white font-semibold ${showBorders ? 'border' : ''}`}
                        style={{
                            borderColor: gridBorderColor,
                            backgroundColor: cellColor,
                            color: getContrastTextColor(cellColor),
                        }}
                    >
                        {value}
                    </div>,
                )
            }
        }

        return cells
    }, [height, width, colorA, colorB, showBorders])

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Tabliczka mnozenia</h2>
                <button
                    type="button"
                    onClick={onBackToForm}
                    className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-slate-300"
                >
                    Powrot do formularza
                </button>
            </div>

            <div
                className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-3 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                <div
                    className="grid gap-1"
                    style={{gridTemplateColumns: `repeat(${width + 1}, minmax(2rem, 1fr))`}}
                >
                    {gridCells}
                </div>
            </div>
        </div>
    )
}

export default MultiplicationTable
