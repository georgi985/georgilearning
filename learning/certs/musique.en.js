/* Music theory and harmony step by step: English version of the modules and test page. */
(function(){
const T = (head, rows) => '<div class="tablewrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';

const modulesEn = [
{ id:"m1", day:"The basics", title:"Sound, notes and the staff", html:`
<p class="lead">Before harmonising a song, you need to read and name what you hear. This first module explains what a musical sound is, how notes are named and how they are written on a staff.</p>
<h2>The four properties of a sound</h2>
${T(["Property","What it is","How it is written"],[
["Pitch","Low or high. It depends on the frequency of vibration (the tuning A vibrates at 440 Hz).","The position of the note on the staff."],
["Duration","How long the sound lasts.","The shape of the note (whole, half, quarter…), see module 2."],
["Dynamics","Loud or soft.","Dynamic marks: <i>p</i> (piano, soft), <i>f</i> (forte, loud), <i>mf</i>, <i>crescendo</i>…"],
["Timbre","The \"colour\" that tells a flute from a guitar playing the same note.","The name of the instrument or voice at the start of the staff."]])}
<h2>Note names</h2>
<p>There are seven note names, which repeat from low to high. English-speaking countries and chord charts use letters; French-speaking countries use syllables:</p>
${T(["Letter","C","D","E","F","G","A","B"],[["French syllable","Do","Ré","Mi","Fa","Sol","La","Si"]])}
<p>After B comes C again, but higher: the distance between two successive Cs is an <b>octave</b>. Two notes an octave apart sound like "the same note", one higher than the other. That is why a man and a woman singing "the same tune" are actually an octave apart.</p>
<h2>The staff and clefs</h2>
<p>The <b>staff</b> (or stave) has five lines and four spaces, counted from the bottom. A note placed higher sounds higher. Notes that are too low or too high use short <b>ledger lines</b>.</p>
<p>The <b>clef</b>, at the start of the staff, names one line; all other notes follow from it.</p>
${T(["Clef","Reference line","Used by"],[
["Treble (G) clef","G on the 2nd line","Women's and children's voices, flute, violin, piano right hand, guitar (which sounds an octave lower than written)."],
["Bass (F) clef","F on the 4th line","Bass voice, double bass, piano left hand."],
["C clef (3rd or 4th line)","C on the clef's line","Viola (3rd line), sometimes cello and trombone (4th line)."]])}
<div class="box key"><h4>Remember in treble clef</h4><p>Lines from the bottom: <b>E, G, B, D, F</b>. Spaces: <b>F, A, C, E</b>. Middle C (the C in the middle of the piano keyboard) sits on a ledger line below the treble staff and on a ledger line above the bass staff.</p></div>
<div class="box key"><h4>Remember in bass clef</h4><p>Lines from the bottom: <b>G, B, D, F, A</b>. Spaces: <b>A, C, E, G</b>.</p></div>
<h2>Numbering octaves</h2>
<p>To say which C you mean, octaves are numbered. Beware, two conventions exist:</p>
${T(["Convention","Middle C","Tuning A (440 Hz)"],[
["International (scientific), used in this course and in software","C4","A4"],
["Traditional French","Do3","La3"]])}
<p>In the rest of the course, "C4" always means middle C.</p>
<h2>The keyboard, a tool to understand everything</h2>
<p>Even if you play guitar or flute, the piano keyboard is the best picture of Western music: the white keys give the seven notes C, D, E, F, G, A, B; the black keys, grouped in twos and threes, give the notes in between (module 3). C is always the white key just left of a group of two black keys.</p>
<div class="box tip"><h4>Study tip</h4><p>Install free notation software (for example MuseScore): write the course exercises in it and hear them immediately. It is also the tool you will later use for your arrangements.</p></div>
`},
{ id:"m2", day:"The basics", title:"Rhythm, metre and tempo", html:`
<p class="lead">Pitch says "which note", rhythm says "when and for how long". This module presents note values, rests and time signatures, essential for reading a song and writing an accompaniment.</p>
<h2>Note values and their rests</h2>
<p>Each value is half the previous one. In a metre where the quarter note is one beat:</p>
${T(["Note (US / UK name)","Value (quarter = 1 beat)","Rest of the same length"],[
["Whole note / semibreve","4 beats","Whole rest"],
["Half note / minim","2 beats","Half rest"],
["Quarter note / crotchet","1 beat","Quarter rest"],
["Eighth note / quaver","1/2 beat","Eighth rest"],
["Sixteenth note / semiquaver","1/4 beat","Sixteenth rest"]])}
<h2>Lengthening a note: the dot and the tie</h2>
<ul><li>A <b>dot</b> after a note adds half its value: a dotted half note is 2 + 1 = 3 beats; a dotted quarter is 1 + 1/2 = 1.5 beats.</li>
<li>A <b>tie</b> (small curve between two notes of the same pitch) adds the two durations: the second note is not replayed. It lets a note last beyond the bar line.</li></ul>
<h2>Bars and time signatures</h2>
<p>Music is divided into <b>bars</b> (measures) separated by vertical bar lines. The <b>time signature</b> (two numbers at the start) gives the content of each bar:</p>
${T(["Time signature","Reading","Example styles"],[
["4/4 (or C)","4 beats, quarter note = one beat","Pop, gospel, most songs"],
["3/4","3 beats, quarter note = one beat","Waltz, many hymns"],
["2/4","2 beats, quarter note = one beat","March, polka"],
["6/8","2 beats, each beat a dotted quarter (3 eighths)","Lullabies, many African and Caribbean rhythms"]])}
<p>There are <b>simple metres</b> (the beat divides into two: 2/4, 3/4, 4/4) and <b>compound metres</b> (the beat divides into three: 6/8, 9/8, 12/8). Beats do not all weigh the same: in 4/4, beat 1 is strongest, beat 3 fairly strong, beats 2 and 4 weak.</p>
<h2>Syncopation and off-beats</h2>
<ul><li><b>Off-beat</b>: a note played on the weak part of the beat, with a rest on the strong part.</li>
<li><b>Syncopation</b>: a note attacked on a weak beat (or weak part) and held over the next strong beat. It gives gospel, jazz, rumba or mbalax their swing.</li></ul>
<h2>Tempo</h2>
<p>Tempo is the speed of the pulse, in beats per minute (for example quarter = 72) or an Italian word: <i>Largo</i> (very slow), <i>Adagio</i> (slow), <i>Andante</i> (walking pace), <i>Moderato</i>, <i>Allegro</i> (fast), <i>Presto</i> (very fast). A metronome or an app gives the tempo.</p>
<div class="box key"><h4>Why it matters for harmony</h4><p>Chords usually change on strong beats. Knowing where a song's strong beats fall already tells you where to place chord changes (module 8).</p></div>
`},
{ id:"m3", day:"The basics", title:"Tones, semitones and the major scale", html:`
<p class="lead">This module explains accidentals (sharp, flat) and builds the major scale, the "rulebook" on which chords and harmony rest.</p>
<h2>Semitone and tone</h2>
<p>The <b>semitone</b> (half step) is the smallest distance used in Western music: the gap between two neighbouring piano keys (white and black, or two whites with no black between), or between two neighbouring frets on a guitar string. A <b>tone</b> (whole step) is two semitones.</p>
<p>Between white keys there is a tone everywhere except between <b>E and F</b> and between <b>B and C</b>, where there is only a semitone (no black key between them).</p>
<h2>Accidentals</h2>
${T(["Sign","Name","Effect"],[
["♯","Sharp","Raises the note a semitone (F♯ = black key right of F)."],
["♭","Flat","Lowers the note a semitone (B♭ = black key left of B)."],
["♮","Natural","Cancels a sharp or flat."],
["𝄪 / 𝄫","Double sharp / double flat","Raises or lowers by two semitones (rare, useful in minor)."]])}
<p>One key can have two names: F♯ and G♭ sound the same. They are <b>enharmonic</b> notes. The right name depends on the key, just as a word's spelling depends on the sentence.</p>
<p>An accidental written before a note lasts until the end of the bar for that note at that pitch.</p>
<h2>The major scale</h2>
<p>A scale is a stepwise series of notes from one note to its octave. The <b>major</b> scale always follows the same pattern:</p>
<div class="box key"><h4>Major scale formula</h4><p><b>Tone – Tone – Semitone – Tone – Tone – Tone – Semitone</b></p><p>C major, on white keys only: C – D – E – F – G – A – B – C. The semitones fall between degrees 3 and 4 (E-F) and 7 and 8 (B-C).</p></div>
<p>To build a major scale on another note, apply the formula and add the accidentals needed. In G: G – A – B – C – D – E – <b>F♯</b> – G. Without F♯ there would be a semitone between E and F instead of a tone, then a tone between F and G instead of a semitone.</p>
<h2>Scale degrees and their names</h2>
<p>Each note of the scale is a <b>degree</b>, numbered in Roman numerals. These numbers are then used to name chords.</p>
${T(["Degree","Name","In C major","Role"],[
["I","Tonic","C","Resting note, \"home\"."],
["II","Supertonic","D","Often prepares the dominant."],
["III","Mediant","E","Decides whether the mode is major or minor."],
["IV","Subdominant","F","Moves away from the tonic."],
["V","Dominant","G","Tension that calls for a return to the tonic."],
["VI","Submediant","A","Tonic of the relative minor (module 5)."],
["VII","Leading note","B","A semitone below the tonic, it \"wants\" to rise to it."]])}
<h2>The key signature</h2>
<p>Instead of writing F♯ every time in a piece in G major, the sharp is placed once and for all at the start of the staff, right after the clef: the <b>key signature</b>. It indicates the key (module 5).</p>
<div class="box tip"><h4>Transposing</h4><p>Transposing a song means moving it to another key while keeping the same degrees. If a song in C is too high for your choir, you can move it to B♭: every note goes down a tone. It is one of an arranger's first decisions.</p></div>
`},
{ id:"m4", day:"The basics", title:"Intervals", html:`
<p class="lead">An interval is the distance between two notes. It is the building block of chords: a chord is just a stack of intervals. Naming and hearing them is essential for harmonising.</p>
<h2>An interval's name: the number</h2>
<p>Count note names, <b>including both notes</b>: from C to E you count C, D, E, three notes: a <b>third</b>. From C to G: a <b>fifth</b>. Second, third, fourth, fifth, sixth, seventh, octave.</p>
<h2>The quality: count semitones</h2>
<p>Two thirds are not always the same size: C-E is 4 semitones, D-F only 3. So we add the <b>quality</b>: major, minor, perfect, augmented, diminished.</p>
${T(["Interval","Semitones","Example from C","Character"],[
["Minor second","1","C – D♭","Very tense, grating"],
["Major second","2","C – D","Tense, melodic step"],
["Minor third","3","C – E♭","Soft, a little sad"],
["Major third","4","C – E","Bright"],
["Perfect fourth","5","C – F","Open, slightly suspended"],
["Augmented fourth / diminished fifth (tritone)","6","C – F♯ / C – G♭","Very unstable, needs resolution"],
["Perfect fifth","7","C – G","Stable, \"hollow\""],
["Minor sixth","8","C – A♭","Soft, expressive"],
["Major sixth","9","C – A","Warm, singing"],
["Minor seventh","10","C – B♭","Moderate tension (dominant chord)"],
["Major seventh","11","C – B","Soft tension, jazz colour"],
["Perfect octave","12","C – C","Complete blend"]])}
<p>Seconds, thirds, sixths and sevenths are <b>major or minor</b>. Fourths, fifths and octaves are <b>perfect</b>. An interval made a semitone larger becomes <b>augmented</b>; a semitone smaller, <b>diminished</b>.</p>
<h2>Consonance and dissonance</h2>
${T(["Family","Intervals","Use in harmony"],[
["Perfect consonances","Unison, perfect fifth, octave","Very stable; beware of parallel motion (module 9)."],
["Imperfect consonances","Thirds and sixths","The heart of harmony: two voices in thirds or sixths always sound good."],
["Dissonances","Seconds, sevenths, tritone (and the fourth above the bass)","Create tension that must resolve to a consonance."]])}
<h2>Inverting an interval</h2>
<p>To invert, move the lower note up an octave: C-E (third) becomes E-C (sixth). Rules: the number becomes <b>9 minus the number</b> (third → sixth, second → seventh, fourth → fifth); major becomes minor and vice versa; perfect stays perfect; augmented becomes diminished.</p>
<h2>Hearing intervals</h2>
<p>A simple way is to link each interval to the opening of a tune you know well (a hymn, a national anthem, a nursery rhyme). Choose your own references and sing them every day: the ear is a harmoniser's first asset.</p>
<div class="box key"><h4>Guitarist's tip</h4><p>On one string, one fret = one semitone. A major third = 4 frets, a perfect fifth = 7 frets. Between two neighbouring strings (except G-B) there is a perfect fourth.</p></div>
`},
{ id:"m5", day:"The basics", title:"The minor mode and keys", html:`
<p class="lead">Many songs are in minor. This module presents the three forms of the minor scale, the key signatures of all keys and the circle of fifths, the road map of harmony.</p>
<h2>The three minor scales</h2>
${T(["Form","Formula / rule","A minor","Use"],[
["Natural","T – ½ – T – T – ½ – T – T","A B C D E F G A","Melodies, popular music"],
["Harmonic","Natural with the 7th degree raised a semitone","A B C D E F <b>G♯</b> A","Harmony: creates a true leading note and a major dominant chord"],
["Melodic","Ascending: 6th and 7th raised; descending: natural form","A B C D E <b>F♯ G♯</b> A","Melodies rising to the tonic"]])}
<p>The essential difference between major and minor is the <b>third</b> above the tonic: major (4 semitones) in major, minor (3 semitones) in minor.</p>
<h2>Relative keys</h2>
<p>Each major key has a <b>relative minor</b> with the same key signature. Its tonic is the 6th degree of the major scale, a minor third lower: C major and A minor, G major and E minor, F major and D minor.</p>
<p>To tell whether a piece with one sharp is in G major or E minor: look at the last bass note (often the tonic) and look for D♯s (the leading note of E minor).</p>
<h2>Key signatures</h2>
<p>Sharps are always added in this order: <b>F, C, G, D, A, E, B</b>. Flats in the reverse order: <b>B, E, A, D, G, C, F</b>.</p>
${T(["Signature","Major","Relative minor","Signature","Major","Relative minor"],[
["None","C","A","—","—","—"],
["1♯","G","E","1♭","F","D"],
["2♯","D","B","2♭","B♭","G"],
["3♯","A","F♯","3♭","E♭","C"],
["4♯","E","C♯","4♭","A♭","F"],
["5♯","B","G♯","5♭","D♭","B♭"],
["6♯","F♯","D♯","6♭","G♭","E♭"],
["7♯","C♯","A♯","7♭","C♭","A♭"]])}
<div class="box key"><h4>Two tricks to read a major key signature</h4><p><b>With sharps</b>: the tonic is a semitone above the last sharp (last sharp C♯ → D major). <b>With flats</b>: the tonic is the second-to-last flat (B♭, E♭ → B♭ major); with one flat, it is F major.</p></div>
<h2>The circle of fifths</h2>
<p>Start from C and go up in fifths (C, G, D, A…): each new key gains one sharp. Going down in fifths (C, F, B♭, E♭…), each key gains one flat. Arranged in a circle like a clock, these keys form the <b>circle of fifths</b>.</p>
<p>The circle is useful everywhere: <b>neighbouring</b> keys (one step apart) share six of seven notes, which makes modulating between them natural; a key's most used chords (I, IV, V) are three neighbouring positions on the circle.</p>
<h2>Modulation</h2>
<p>Modulating means changing key during a piece. You spot it by regular new accidentals and a new cadence. The most common modulations go to closely related keys: to the dominant (C → G), to the relative (C → A minor). In arrangements you often hear a rise of a tone or semitone for the last chorus.</p>
`},
{ id:"m6", day:"Harmony", title:"Chords: triads, inversions and sevenths", html:`
<p class="lead">A chord is a group of at least three notes sounded together. This module explains how to build chords, name them with the two common systems (chord symbols and Roman numerals) and place them on a scale.</p>
<h2>The triad: three notes in thirds</h2>
<p>Start from a note, the <b>root</b>, and stack two thirds: root, <b>third</b>, <b>fifth</b>. C – E – G is the C major chord.</p>
${T(["Type","Stacked thirds (from bottom)","Example on C","Chord symbol","Colour"],[
["Major","Major + minor","C – E – G","C","Stable, bright"],
["Minor","Minor + major","C – E♭ – G","Cm","Stable, dark"],
["Diminished","Minor + minor","C – E♭ – G♭","Cdim or C°","Tense, unstable"],
["Augmented","Major + major","C – E – G♯","Caug or C+","Suspended, strange"]])}
<h2>The chords of the major scale</h2>
<p>Building a triad on each degree using only scale notes always gives the same series of types. This is the most important table of the course.</p>
${T(["Degree","I","II","III","IV","V","VI","VII"],[
["Type","Major","Minor","Minor","Major","Major","Minor","Diminished"],
["Roman numeral","I","ii","iii","IV","V","vi","vii°"],
["In C major","C","Dm","Em","F","G","Am","Bdim"],
["In G major","G","Am","Bm","C","D","Em","F♯dim"]])}
<p>Many books write major chords in upper-case numerals and minor chords in lower case. In harmonic minor, the chord on degree V becomes major (E – G♯ – B in A minor) thanks to the leading note.</p>
<h2>Inversions</h2>
<p>The lowest note, the <b>bass</b>, is not necessarily the root:</p>
${T(["Position","Bass note","Figured bass","Chord symbol","Effect"],[
["Root position","Root","5 (or nothing)","C","Stable"],
["First inversion","Third","6","C/E","Lighter, flowing"],
["Second inversion","Fifth","6/4","C/G","Unstable, limited use (cadence, passing)"]])}
<p>Inversions let you write a bass line that moves by small steps instead of leaping: C – C/B – Am – Am/G – F, for example.</p>
<h2>Seventh chords</h2>
<p>Adding one more third gives a four-note chord.</p>
${T(["Name","Construction","Example","Symbol","Use"],[
["Dominant seventh","Major chord + minor seventh","G – B – D – F","G7","On degree V; tension calling for the tonic"],
["Major seventh","Major chord + major seventh","C – E – G – B","Cmaj7","Soft colour (jazz, gospel, pop)"],
["Minor seventh","Minor chord + minor seventh","D – F – A – C","Dm7","On degree II, before V7"],
["Half-diminished","Diminished chord + minor seventh","B – D – F – A","Bm7♭5 (ø)","Degree II in minor"],
["Diminished seventh","Diminished chord + diminished seventh","G♯ – B – D – F","G♯dim7 (°7)","Very tense, passing"]])}
<h2>Other common chord symbols</h2>
<ul><li><b>sus4 / sus2</b>: the third is replaced by the fourth or second (Csus4 = C – F – G); the chord is "suspended" and often resolves to the normal chord.</li>
<li><b>add9</b>: adds the ninth (the D above the octave) without the seventh.</li>
<li><b>6</b>: adds the sixth (C6 = C – E – G – A).</li>
<li><b>Slash</b>: the note after the slash is the bass (G/B = G chord with B in the bass).</li></ul>
<div class="box key"><h4>Figures for seventh-chord inversions</h4><p>Root position: 7. First inversion: 6/5. Second: 4/3. Third (seventh in the bass): 2 (or 4/2). The seventh in the bass then falls one step.</p></div>
`},
{ id:"m7", day:"Harmony", title:"Harmonic functions, cadences and progressions", html:`
<p class="lead">Chords are not equal: some rest, others create tension. Understanding these functions helps you choose the right chords and punctuate a song as you punctuate a sentence.</p>
<h2>The three functions</h2>
${T(["Function","Main chords","Substitutes","Role"],[
["Tonic (T)","I","vi (and iii)","Rest, starting and ending point."],
["Subdominant (SD)","IV","ii","Moving away, preparation."],
["Dominant (D)","V, V7","vii°","Maximum tension calling for the tonic."]])}
<p>The natural motion of tonal harmony is <b>T → SD → D → T</b>. Chords sharing two notes have the same function: vi (A – C – E) often replaces I (C – E – G); ii (D – F – A) often replaces IV (F – A – C).</p>
<h2>Why the dominant calls for the tonic</h2>
<p>The V7 chord (G – B – D – F in C) contains the <b>leading note</b> B, which wants to rise to C, and the seventh F, which wants to fall to E. Between them lies a tritone, the most unstable interval. Its resolution onto the C chord gives a strong sense of arrival.</p>
<h2>Cadences: musical punctuation</h2>
${T(["Cadence","Progression","Effect","Punctuation equivalent"],[
["Perfect (authentic)","V → I (both in root position, tonic in the melody for the most final)","Full conclusion","Full stop"],
["Half cadence","… → V (ending on the dominant)","Suspension, expecting more","Comma, semicolon"],
["Plagal","IV → I","Gentle conclusion, the hymn \"Amen\"","Full stop, calm tone"],
["Interrupted (deceptive)","V → vi","Surprise: I was expected","Ellipsis"]])}
<h2>The most common progressions</h2>
${T(["Progression","In C major","Where you hear it"],[
["I – IV – V – I","C – F – G – C","Hymns, folk, popular music"],
["I – V – vi – IV","C – G – Am – F","Countless pop songs and worship songs"],
["I – vi – IV – V","C – Am – F – G","1950s ballads, doo-wop"],
["ii – V – I","Dm7 – G7 – Cmaj7","Jazz, gospel"],
["Circle of fifths (vi – ii – V – I)","Am – Dm – G – C","Very strong; each bass falls a fifth"]])}
<h2>Good habits</h2>
<ul><li>The strongest progressions move the bass <b>down a fifth</b> (or up a fourth): ii → V → I.</li>
<li>After V, go almost always to I (or vi for a deceptive cadence); V → IV is rarer in classical style, common in blues and rock.</li>
<li>The second-inversion tonic (I 6/4) placed just before V on a strong beat is a classical cadence formula: it delays and strengthens the arrival of the dominant.</li></ul>
<div class="box key"><h4>The twelve-bar blues</h4><p>I – I – I – I | IV – IV – I – I | V – IV – I – V. In C: C7 – C7 – C7 – C7 | F7 – F7 – C7 – C7 | G7 – F7 – C7 – G7. An excellent progression to practise accompanying.</p></div>
`},
{ id:"m8", day:"Harmony", title:"Harmonising a melody", html:`
<p class="lead">Here is the heart of your goal: starting from a melody alone (a song, a hymn) and finding chords for it. The following method works for any style.</p>
<h2>Step 1: analyse the melody</h2>
<ul><li>Find the <b>key</b>: key signature, last note (often the tonic), altered notes.</li>
<li>Identify the <b>metre</b> and the <b>strong beats</b>.</li>
<li>Split the song into <b>phrases</b> (often 4 bars) and locate the end of each phrase: that is where cadences will fall.</li></ul>
<h2>Step 2: decide the harmonic rhythm</h2>
<p><b>Harmonic rhythm</b> is how often chords change. To start: one chord per bar, or one per half bar in 4/4. A slow song can take a chord per beat; a fast one, a chord every two bars.</p>
<h2>Step 3: chord tones and non-chord tones</h2>
<p>On each strong beat, the melody note should normally belong to the chord: a <b>chord tone</b>. Other notes, especially on weak beats, can be <b>non-chord tones</b>:</p>
${T(["Non-chord tone","Definition","Example over a C chord"],[
["Passing note","Connects two different chord tones by step","C – <b>D</b> – E"],
["Neighbour note","Steps away and returns to the same note","E – <b>F</b> – E"],
["Appoggiatura","Dissonance on the strong beat, resolved by step","<b>F</b> (strong beat) → E"],
["Suspension","Note of the previous chord held over, then resolved down","F held from the F chord, then E"],
["Anticipation","Note of the next chord played early","C played just before the C chord"]])}
<h2>Step 4: choose the chords</h2>
<p>Each scale note belongs to <b>three chords</b> of the key. In C major, the note C belongs to C (root), Am (third) and F (fifth).</p>
${T(["Melody note (C major)","Possible chords"],[
["C","C, Am, F"],["D","G, Dm, Bdim (or G7)"],["E","C, Em, Am"],["F","F, Dm, G7 (seventh)"],["G","C, G, Em"],["A","F, Am, Dm"],["B","G, Em, Bdim"]])}
<p>Choose starting from the <b>end</b>: place the cadences first (V – I at the end of the song, V at the end of intermediate phrases), then fill in the rest with the T → SD → D → T motion.</p>
<h2>Step 5: the bass line</h2>
<p>The bass is the second most important melody. Check that it moves well: roots at cadences, inversions elsewhere to create stepwise lines, and preferably <b>contrary motion</b> to the melody (when the melody rises, the bass falls).</p>
<h2>Step 6: enrich</h2>
<ul><li>Replace I with vi, or IV with ii, for variety.</li>
<li>Add sevenths (V7, ii7) and colours (maj7, add9) depending on the style.</li>
<li>Use a <b>secondary dominant</b>: the dominant of a chord other than I. For example D7 (V7 of V) before G in C major: the F♯ pulls towards G. Written V7/V.</li></ul>
<div class="box"><h4>Guided example</h4><p>Melody in C major, 4/4, one 4-bar phrase, notes on the first beats: E | F | D | C.</p>
<p>The phrase ends on C: perfect cadence, so <b>G7 → C</b> in bars 3 and 4 (D belongs to G7). Bar 1 on E: <b>C</b> (start on the tonic). Bar 2 on F: <b>F</b> or <b>Dm</b> (subdominant). Result: C | F | G7 | C, i.e. I – IV – V7 – I. With Dm in bar 2: C | Dm | G7 | C, i.e. I – ii – V7 – I, smoother (ii and V7 share the note F).</p></div>
`},
{ id:"m9", day:"Harmony", title:"Four-part writing (SATB)", html:`
<p class="lead">Harmonising a song for a choir means writing four singable lines that together form the chords: soprano, alto, tenor and bass. This module gives the classical voice-leading rules, still the foundation of all vocal arranging.</p>
<h2>The four voices and their ranges</h2>
${T(["Voice","Comfortable range (C4 = middle C)","Notation"],[
["Soprano","C4 – G5 (up to A5)","Treble clef, often the melody"],
["Alto","G3 – C5 (up to D5)","Treble clef"],
["Tenor","C3 – G4 (up to A4)","Treble clef with a small 8 below (sounds an octave lower) or bass clef"],
["Bass","E2 – C4 (up to D4)","Bass clef"]])}
<p>For an amateur choir, stay in the middle of each range and avoid long-held extreme notes.</p>
<h2>Voicing a chord</h2>
<ul><li>Three notes for four voices: one note is <b>doubled</b>. In root position, preferably double the <b>root</b>.</li>
<li><b>Never double the leading note</b> (degree 7): it has only one resolution and the two voices would move in parallel octaves.</li>
<li>Spacing: no more than an octave between soprano and alto, or between alto and tenor. The bass may be further from the tenor.</li>
<li>No <b>crossing</b>: each voice stays below the higher voice.</li></ul>
<h2>Connecting chords: voice leading</h2>
<ol><li>If two chords share a <b>common tone</b>, keep it in the same voice.</li>
<li>Move the other voices to the nearest note (<b>stepwise</b> motion).</li>
<li>Favour <b>contrary motion</b> between bass and soprano.</li>
<li>The leading note rises to the tonic; a chord's seventh falls one step.</li></ol>
<h2>Errors to avoid</h2>
${T(["Error","Description","Why"],[
["Parallel fifths","Two voices a perfect fifth apart moving together to another perfect fifth","The voices blend and lose their independence"],
["Parallel octaves","The same at the octave or unison","One voice \"disappears\" into the other"],
["Direct (hidden) fifths and octaves","Reaching a fifth or octave by similar motion in the outer voices, with a leap in the soprano","Similar, lighter effect; tolerated if the soprano moves by step"],
["Awkward melodic intervals","Augmented second, tritone, seventh leap","Hard to sing in tune"],
["Leading note doubled or unresolved","See above","Heavy sound and weak cadence"]])}
<div class="box key"><h4>Checking a harmonisation</h4><p>For each pair of voices (there are six: S-A, S-T, S-B, A-T, A-B, T-B), compare the intervals from one chord to the next. If you read "fifth then fifth" or "octave then octave" with both voices moving, fix it by changing the voicing or the doubling.</p></div>
<h2>Example: I – IV – V – I in C major</h2>
${T(["Voice","C","F","G","C"],[
["Soprano","E4","F4","D4","C4"],
["Alto","C4","C4","B3","C4"],
["Tenor","G3","A3","G3","E3"],
["Bass","C3","F2","G2","C3"]])}
<p>The alto keeps the common C between C and F; at the end, the tenor falls from G to E to supply the third; the leading note B (alto) rises to C; the soprano moves by step and the bass leaps from root to root. In the final chord the root is tripled and the fifth omitted: that is allowed. You may omit a chord's fifth, never the <b>third</b>, which decides the mode.</p>
`},
{ id:"m10", day:"Arranging", title:"Arranging a song", html:`
<p class="lead">Arranging means deciding who plays or sings what, and when, to serve the song. This last module gives a complete method, from choosing the key to the final score, for a choir and for instrumental accompaniment.</p>
<h2>1. Study the song</h2>
<ul><li>The <b>form</b>: verse, chorus, bridge; often labelled A, B, C (for example A A B A, or verse – chorus – verse – chorus – bridge – chorus).</li>
<li>The <b>character</b>: joyful, meditative, festive; the lyrics guide the choices.</li>
<li>The <b>range</b> (ambitus): distance between the lowest and highest melody notes.</li></ul>
<h2>2. Choose the ensemble and the key</h2>
<p>Who is available: choir in 2, 3 or 4 parts, soloist, piano, guitar, bass, percussion, winds? Choose the key that puts the melody in the middle of the singers' range, transposing if needed.</p>
<h2>3. Writing for choir</h2>
${T(["Technique","Description","Effect"],[
["Unison","All voices sing the melody (possibly in octaves)","Strength, clear lyrics; ideal for a first verse"],
["Two parts in thirds or sixths","A second voice follows the melody a third (or sixth) below, staying in the scale","Simple and always pleasant"],
["Drone","One voice holds a note (often the tonic or fifth)","Stability, atmosphere"],
["Homophony","All voices sing the same rhythm in chords","Clear lyrics, hymn style"],
["Countermelody","A voice sings another melody, often in long notes while the melody moves","Richness, renewed interest"],
["Call and response","A soloist sings a phrase, the choir answers","Very present in African music and gospel"],
["Chords on syllables","Voices accompany on \"oo\", \"ah\", \"mm\"","Soft background under a soloist"]])}
<p>A classic plan for a song with several verses: verse 1 in unison, chorus in two parts, verse 2 with a countermelody, final chorus in four parts, possibly a tone higher.</p>
<h2>4. Writing the accompaniment</h2>
<ul><li><b>Piano</b>: left hand on the bass (roots, octaves, walking bass), right hand in block chords, arpeggios or rhythm. Avoid always doubling the melody if the choir already sings it.</li>
<li><b>Guitar</b>: rhythm (strumming, picking); slash chords (G/B) follow the bass line.</li>
<li><b>Bass</b>: roots on strong beats, passing notes connecting chords, locked with the drums or percussion.</li>
<li><b>Melodic instrument</b> (flute, harmonica, violin): introduction, answers between sung phrases, countermelody, never over important lyrics.</li></ul>
<h2>5. Build the running order</h2>
${T(["Section","Idea"],[
["Introduction","The last 2 to 4 bars of the chorus, or an instrumental idea; it gives singers the key and tempo."],
["Verses and choruses","Add voices and instruments progressively (build-up principle)."],
["Interlude","A few instrumental bars to breathe between sections."],
["Modulation","Up a tone before the last chorus, often prepared by the V7 of the new key."],
["Ending (coda)","Perfect cadence, possibly slowing down, or a return of the introduction; a plagal cadence for an \"Amen\"."]])}
<h2>6. Write and check the score</h2>
<ul><li>Write the arrangement in software (MuseScore or other) and listen voice by voice, then together.</li>
<li>Sing each part yourself: if it is hard or boring, simplify or enrich it.</li>
<li>Check ranges, parallel fifths and octaves, and readability (lyrics under each part, dynamics, tempo).</li>
<li>Prepare audio files per part to help singers learn.</li></ul>
<div class="box key"><h4>Copyright</h4><p>Arranging a protected song to distribute, publish or record it normally requires permission from the rights holders (author, publisher, collecting society). Old public-domain songs and your own compositions are free to use.</p></div>
<div class="box tip"><h4>To progress</h4><p>Analyse arrangements you like: listen to one part at a time, write down the chords, spot this module's techniques. Then rearrange a short song every week.</p></div>
`}
];

const examEn = `
<p class="lead">This course is not an official certification: the final test checks that you master the theory before starting your own harmonisations.</p>
<h2>The site test</h2>
<div class="grid">
<div class="card"><span class="stat">40</span><span class="t">questions</span><span class="d">Drawn at random from all modules</span></div>
<div class="card"><span class="stat">60 min</span><span class="t">duration</span><span class="d">Keep a sheet of manuscript paper at hand</span></div>
<div class="card"><span class="stat">70%</span><span class="t">recommended pass mark</span><span class="d">Below that, review the flagged modules</span></div>
</div>
<h2>Getting a recognised qualification</h2>
<p>If you want your level validated, several boards offer music theory exams:</p>
${T(["Board","Exams","Note"],[
["ABRSM (United Kingdom)","Theory, grades 1 to 8; grades 1 to 5 are taken online","Grade 5 theory (or an accepted equivalent) is required to take practical grades 6 to 8."],
["Trinity College London","Theory, grades 1 to 8","Online or paper format depending on the grade."],
["Conservatoires and music schools","Musicianship (solfège) and composition cycles","The natural route in French-speaking countries."]])}
<p>Rules change: always check the arrangements and fees on the board's official website before registering.</p>
<h2>10-week study plan</h2>
${T(["Week","Work"],[["1","Module 1: read treble and bass clef"],["2","Module 2: rhythms, clap and count"],["3","Module 3: build all major scales"],["4","Module 4: intervals, on paper and by ear"],["5","Module 5: minor and key signatures"],["6","Module 6: chords on every degree"],["7","Module 7: cadences and progressions"],["8","Module 8: harmonise three short melodies"],["9","Module 9: write in four parts"],["10","Module 10: arrange a complete song"]])}
`;

const c = CERTS.find(x => x.id === "musique");
c.en = { title:"Music theory and harmony step by step", org:"Georgi Learning course · Music", intro:"A course that starts from notes and rhythm and takes you to harmonising a song in four parts, then arranging it for choir and instruments. Each module explains a concept with examples, then offers worked exercises.", modules:modulesEn, exam:examEn, pages:[] };
c.enQuestions = [];
})();
