function SettingsForm({
                          height,
                          width,
                          colorA,
                          colorB,
                          showBorders,
                          onHeightChange,
                          onWidthChange,
                          onColorAChange,
                          onColorBChange,
                          onShowBordersChange,
                          onShowTable,
                      }) {
    return (
        <form
            className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-700 dark:bg-slate-900">
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Tabliczka mnozenia</h1>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                    <label htmlFor="height" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                        Wysokosc
                    </label>
                    <input
                        id="height"
                        name="height"
                        type="number"
                        min="1"
                        max="20"
                        value={height}
                        onChange={onHeightChange}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none ring-violet-400 focus:ring-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                    />
                </div>

                <div className="space-y-1">
                    <label htmlFor="width" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                        Szerokosc
                    </label>
                    <input
                        id="width"
                        name="width"
                        type="number"
                        min="1"
                        max="20"
                        value={width}
                        onChange={onWidthChange}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none ring-violet-400 focus:ring-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                    />
                </div>

                <div className="space-y-1">
                    <label htmlFor="colorA" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                        Kolor A
                    </label>
                    <input
                        id="colorA"
                        name="colorA"
                        type="color"
                        value={colorA}
                        onChange={onColorAChange}
                        className="h-11 w-full cursor-pointer rounded-lg border border-slate-300 bg-white p-1 dark:border-slate-600 dark:bg-slate-800"
                    />
                </div>

                <div className="space-y-1">
                    <label htmlFor="colorB" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                        Kolor B
                    </label>
                    <select
                        id="colorB"
                        name="colorB"
                        value={colorB}
                        onChange={onColorBChange}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none ring-violet-400 focus:ring-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                    >
                        <option value="#8b5cf6">Fiolet</option>
                        <option value="#3b82f6">Niebieski</option>
                        <option value="#10b981">Zielony</option>
                        <option value="#f59e0b">Pomaranczowy</option>
                        <option value="#ef4444">Czerwony</option>
                        <option value="#0f172a">Grafit</option>
                        <option value="#06b6d4">Turkusowy</option>
                        <option value="#14b8a6">Morski</option>
                        <option value="#84cc16">Limonkowy</option>
                        <option value="#eab308">Zolty</option>
                        <option value="#f97316">Mandarynkowy</option>
                        <option value="#ec4899">Rozowy</option>
                        <option value="#a855f7">Purpurowy</option>
                        <option value="#6366f1">Indygo</option>
                        <option value="#1d4ed8">Granatowy</option>
                        <option value="#22c55e">Szmaragdowy</option>
                        <option value="#525252">Szary</option>
                    </select>
                </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 pt-1">
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">Pokaz obramowania</span>
                <label htmlFor="showBorders" className="inline-flex cursor-pointer items-center gap-3">
                    <input
                        id="showBorders"
                        name="showBorders"
                        type="checkbox"
                        checked={showBorders}
                        onChange={onShowBordersChange}
                        className="sr-only"
                    />
                    <span
                        className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
                            showBorders ? 'bg-violet-500' : 'bg-slate-400'
                        }`}
                    >
            <span
                className={`pointer-events-none absolute left-0.5 h-6 w-6 rounded-full bg-white transition-transform ${
                    showBorders ? 'translate-x-5' : 'translate-x-0'
                }`}
            ></span>
          </span>
                    <span className="min-w-8 text-sm font-bold text-slate-900 dark:text-slate-100">
            {showBorders ? 'ON' : 'OFF'}
          </span>
                </label>
            </div>

            <button
                type="button"
                onClick={onShowTable}
                className="mt-5 w-full rounded-lg bg-violet-500 px-4 py-2 font-medium text-white transition hover:bg-violet-600"
            >
                Pokaz tabliczke mnozenia
            </button>
        </form>
    )
}

export default SettingsForm
