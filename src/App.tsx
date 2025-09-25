import { Fejlec } from "./components/Fejlec"
import { Lablec } from "./components/Lablec"
import ListJSONData from "./components/Lista"
import FelsorolasJSONData from "./components/Felsorolas"
import Tablazat from "./components/Tablazat"
import { KepMegjelenites } from "./components/Kepek"

const listaJSON = [
  "Modern családi ház",
  "Rusztikus parasztház",
  "Vidéki villa",
  "Tengerparti nyaraló",
  "Lakópark lakás"
]

const felsorolasJSON = [
  "Tágas nappali",
  "Napelemes tető",
  "Hatalmas kert",
  "Fedett terasz",
  "Dupla garázs"
]

const tablazatJSON = [
  {
    "tipus": "Modern családi ház",
    "szobaszam": 5,
    "ar_millio_ft": 65
  },
  {
    "tipus": "Rusztikus parasztház",
    "szobaszam": 4,
    "ar_millio_ft": 42
  },
  {
    "tipus": "Vidéki villa",
    "szobaszam": 6,
    "ar_millio_ft": 120
  },
  {
    "tipus": "Tengerparti nyaraló",
    "szobaszam": 3,
    "ar_millio_ft": 85
  },
  {
    "tipus": "Lakópark lakás",
    "szobaszam": 2,
    "ar_millio_ft": 30
  }
]


function App() {

  return (
    <main className="container">
      <div className="row">

        <Fejlec />
        <ListJSONData data={listaJSON} />
        <FelsorolasJSONData data={felsorolasJSON} />
        <Tablazat data={tablazatJSON} />
        <KepMegjelenites />
        <Lablec />
      </div>
    </main>
  )
}

export default App
