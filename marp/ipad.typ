#import "folien-notizen.typ": folien, ist-frage

#set document(title: "Seminarfachabend · iPad-Karteikarten", author: "Erik Tschöpe")
#set page(
  width: 900pt,
  height: 1200pt,
  margin: (x: 40pt, y: 30pt),
  fill: rgb("#14171c"),
)
#set text(font: "Liberation Sans", size: 23pt, fill: rgb("#f2f4f8"))
#set par(leading: 0.55em)

#let stichpunkt(punkt) = grid(
  columns: (12pt, 1fr),
  column-gutter: 9pt,
  text(fill: rgb("#acb9c9"))[•],
  if ist-frage(punkt) {
    text(punkt, fill: rgb("#9ddaff"), weight: "bold")
  } else {
    punkt
  },
)

#let karte(folie) = block(
  width: 100%,
  height: 560pt,
  inset: (x: 25pt, y: 18pt),
  fill: rgb("#1b2028"),
  radius: 11pt,
  breakable: false,
)[
  #text(size: 16pt, weight: "bold", fill: rgb("#acb9c9"))[
    Folie #folie.nummer / #folien.len()
    #h(1fr)
    #if folie.zeit == "0:00" [Reserve] else [Sprechzeit #folie.zeit]
  ]
  #v(6pt)
  #align(center)[
    #image(
      "dist/seminarfachabend.pdf",
      page: folie.nummer,
      width: 470pt,
      alt: folie.titel,
    )
  ]
  #v(13pt)
  #stack(spacing: 16pt, ..folie.punkte.map(stichpunkt))
]

#for (index, paar) in folien.chunks(2).enumerate() {
  if index > 0 { pagebreak() }
  stack(spacing: 18pt, ..paar.map(karte))
}
