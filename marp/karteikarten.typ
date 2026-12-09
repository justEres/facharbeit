#import "folien-notizen.typ": folien, ist-frage

#set page(paper: "a4", margin: 10mm)
#set text(font: "Liberation Sans", size: 13pt, fill: rgb("#18202a"))
#set par(leading: 0.62em)
#set list(spacing: 0.6em, marker: [•])

#let cards = folien.filter(folie => folie.zeit != "0:00").map(folie => {
  let points = folie.punkte.map(cue => {
    if ist-frage(cue) {
      text(fill: rgb("#253f6b"), weight: "bold", cue)
    } else {
      cue
    }
  })
  block(
    width: 100%,
    height: 134mm,
    inset: 7mm,
    stroke: 0.55pt + rgb("#818b99"),
    breakable: false,
  )[
    #text(size: 10pt, fill: rgb("#4f5c6e"), weight: "bold")[
      FOLIE #folie.nummer #h(1fr) #folie.zeit
    ]
    #v(3mm)
    #text(size: 16pt, weight: "bold", folie.titel)
    #v(4mm)
    #list(..points)
  ]
})

#for (index, group) in cards.chunks(4).enumerate() {
  if index > 0 { pagebreak() }
  grid(columns: (1fr, 1fr), gutter: 3mm, ..group)
}
