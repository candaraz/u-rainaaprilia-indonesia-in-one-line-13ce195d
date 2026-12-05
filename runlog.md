# Runlog — Indonesia in One Line (run2)

## Tournament (16 candidates, 5 angles)

Angles: beach/island, mountain, food, culture/people, booking hook.

Candidates (short list):
1. Komodo dragon crossing the sand at sunrise (beach)
2. Bali rice terraces at dawn + farmer's coffee (beach/island)
3. Manta rays in Raja Ampat (beach)
4. Pink sand in Komodo at sunrise (beach)
5. Coral gardens of Raja Ampat (beach)
6. Sunrise over Mount Bromo's sea of mist (mountain)
7. Climb Bromo before dawn, volcano lights the valley (mountain)
8. Rendang in Padang, recipe unchanged in a hundred years (food)
9. Soto ayam from a Jakarta street cart at midnight (food)
10. Nasi goreng on a plastic stool in Yogyakarta (food)
11. Toraja coffee on a mountainside as fog lifts (food)
12. Gamelan ringing over Borobudur at sunrise (culture)
13. Kecak fire dance in Uluwatu at sunset (culture)
14. Call to prayer over Yogyakarta at dusk (culture/people)
15. "Book the flight" — satay on a Bali beach at sunset (booking hook)
16. Bromo sunrise + rendang combo (two images — weak on criterion 2, cut early)

Group winners: #1 dragon (beach), #7 Bromo (mountain), #9 soto ayam (food),
#12 gamelan/Borobudur (culture), #15 book-the-flight (hook).

Winners round-robin: the dragon line beat Bromo (Bromo sunrise is a familiar
travel-ad image, weaker on criterion 5), beat soto ayam (food alone is a weaker
flight motivator, criterion 3), beat gamelan/Borobudur (beautiful but a familiar
postcard), and beat the booking-hook line (its satay-on-a-beach image is generic).

Punch-up: the draft tail "where the wild still walks past your breakfast
table" was confusing (beach vs breakfast table). Replaced with the uniqueness
punch — "the only place on earth this happens" — plus the closeness hook
"and it's one flight away", keeping the criterion-1 cue (promotes Indonesia
via one concrete thing) intact through the punch-up.

Final 3-way: dragon vs soto ayam vs gamelan/Borobudur — dragon wins on
uniqueness (Komodo dragons exist nowhere else, so criterion 3 is strongest)
and freshness (criterion 5).

## Winner

"Stand on a Komodo beach at sunrise while a dragon crosses the sand in front of you — the only place on earth this happens, and it's one flight away."

Character count: 148 (verified with node; limit 280).

## Verification

- Ran main.ts twice with node, MAKEFUN_OUTPUT_DIR pointed at two temp dirs.
- Both runs exited cleanly and produced byte-identical entry.txt files matching
  the chosen line exactly (line + trailing newline).
