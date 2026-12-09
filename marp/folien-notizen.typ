#let folien = read("seminarfachabend.md").split("\n---\n").slice(1).enumerate().map(((index, slide)) => {
  let heading = slide.match(regex("(?m)^#{1,2} (.+)$")).captures.first()
  let note = slide.match(regex("(?s)<!--\nZeit: ([^\n]+)\n(.*?)\n-->")).captures
  (
    nummer: index + 1,
    titel: heading,
    zeit: note.at(0),
    punkte: note.at(1).split("\n").map(line => line.trim("- ", at: start)),
  )
})

#let ist-frage(punkt) = punkt.starts-with("Frage: ") or punkt.starts-with("Rückfrage: ") or punkt.starts-with("Rückfrage ")
