import { Fejlec } from "./components/Fejlec"
import { Lablec } from "./components/Lablec"
import { KepMegjelenites } from "./components/Kepek"
import { Felsorolas } from "./components/Felsorolas"
import { Lista } from "./components/Lista"
import { Tablazat } from "./components/Tablazat"


function App() {

  return (
    <main className="container">
      <div className="row">

        <Fejlec />
        <Lista />
        <Felsorolas />
        <Tablazat />
        <KepMegjelenites />
        <Lablec />
      </div>
    </main>
  )
}

export default App
