/**
 * Bilingual EN (default) / CS localization for Music Forge Next.
 * Zero external dependencies and safe to import in Node.js (guards browser globals).
 */

const STORAGE_KEY = 'music-forge-lang';
const SUPPORTED = ['en', 'cs'];

const MESSAGES = {
  en: {
    'app.title': 'Music Forge — your own music',
    'brand.homeAria': 'Music Forge home',
    'nav.studio': 'Studio',
    'nav.research': 'Research & Principles',
    'lang.groupAria': 'Language',
    'lang.enTitle': 'Switch to English',
    'lang.csTitle': 'Switch to Czech',

    'top.openProject': 'Open Project',
    'top.saveProject': 'Save Project',
    'unit.bits24': '24-bit',
    'unit.kbps160': '160 kbps',

    'panel.eyebrow': 'FROM IDEA TO MUSIC',
    'panel.heading': 'Start with a feeling.',
    'panel.introLine1': 'Pick a style. Set the mood.',
    'panel.introLine2': 'Create something yours.',

    'seed.label': 'TRACK SEED',
    'seed.inputAria': 'Track seed',
    'seed.randomTitle': 'Pick a new random seed',
    'seed.randomAria': 'New random seed',
    'seed.openSaved': 'Saved Seeds',
    'seed.hint': 'The same seed and settings recreate the same track.',

    'genre.label': 'Genre',
    'genre.count': '{count} genres',
    'mood.label': 'How should it feel?',
    'mood.selectAria': 'All moods',

    'duration.label': 'Track Length',
    'duration.minutesAria': 'Minutes',
    'duration.secondsAria': 'Seconds',
    'duration.unit': 'min : s',

    'bpm.label': 'Tempo',
    'key.label': 'Key',
    'key.auto': 'Auto',
    'energy.label': 'Energy',
    'energy.low': 'Gentle',
    'energy.high': 'Intense',

    'advanced.summary': 'Fine-tune composition',
    'advanced.complexity': 'Arrangement density',
    'advanced.variation': 'Variations & transitions',
    'advanced.humanize': 'Performance humanization',
    'advanced.space': 'Overall mix space',
    'advanced.reset': 'Restore recommended settings',

    'create.primary': 'Create Track',
    'create.preview': 'Quick preview first',
    'create.previewDuration': '30 s',
    'create.localNote': 'Runs locally. No account, no cloud.',

    'workspace.eyebrow': 'YOUR MUSIC WORKSPACE',
    'workspace.titlePlaceholder': 'Track title',
    'workspace.titleAria': 'Track title',
    'workspace.songMetaEmpty': 'Space for your next idea.',
    'workspace.quality': '48 kHz · stereo',
    'workspace.generateTop': '✦ Create Track',

    'player.aria': 'Player',
    'player.master': 'MASTER',
    'player.renderMetaEmpty': 'Ready to compose',
    'player.renderMetaLoaded': 'Rendered in {seconds} s · {peak}',
    'player.renderMetaUpdated': '{seconds} s render · {peak}',
    'player.peakValue': '{db} dBFS peak',
    'player.silence': 'silence',
    'player.waveformAria': 'Track waveform',
    'player.emptyStrong': 'Every track starts with an idea.',
    'player.emptyHint': 'Yours is just one click away from its first notes.',
    'player.seekAria': 'Playback position',
    'player.loopTitle': 'Loop track',
    'player.loopAria': 'Loop track',
    'player.backTitle': 'Back 15 seconds',
    'player.backAria': 'Back 15 seconds',
    'player.stopAria': 'Stop',
    'player.playAria': 'Play',
    'player.pauseAria': 'Pause',
    'player.forwardTitle': 'Forward 15 seconds',
    'player.forwardAria': 'Forward 15 seconds',
    'player.volumeAria': 'Playback volume',

    'export.downloadLabel': 'Download track',
    'export.moreAria': 'More exports',
    'export.moreTitle': 'MIDI and credits',
    'export.midi': 'Download MIDI',
    'export.credits': 'Download credits',
    'export.midiHint': 'MIDI transfers notes; sound color depends on the target instrument.',
    'export.prepare': 'Prepare export',
    'export.readyToast': 'WAV and Opus are ready in both export menus.',
    'export.preparing': 'Preparing exact current mix…',
    'export.needTrack': 'Create a track first.',

    'progress.composing': 'Composing…',
    'progress.composingDetail': 'Composing motifs and arrangement…',
    'progress.cancelling': 'Finishing active tracks and cancelling job…',
    'progress.externalBusy': 'A job opened in another tab is running…',
    'progress.cancel': 'Cancel',

    'arrangement.heading': 'Track Structure',
    'arrangement.emptyNote': 'Motif. Contrast. Return.',
    'arrangement.loadedNote': '{bars} bars · {sections} sections',
    'arrangement.emptyIntro': 'Intro',
    'arrangement.emptyTheme': 'Theme',
    'arrangement.emptyBuild': 'Build',
    'arrangement.emptyPeak': 'Peak',
    'arrangement.emptyOutro': 'Outro',
    'arrangement.harmonyPrefix': 'HARMONY / ',
    'arrangement.sectionLevelLabel': 'Section level',
    'arrangement.sectionSelectAria': 'Track section',
    'arrangement.sectionLevelAria': 'Section level',
    'arrangement.showPeaksTitle': 'Optional peak contour overlay',
    'arrangement.showPeaks': 'Show peaks',

    'mixer.heading': 'Instruments & Mix',
    'mixer.hint': 'Expand a track to view its waveform & curve. ↺ resets the whole track; Backspace on hover resets one control.',
    'mixer.soundCount': '{count} sounds',
    'mixer.searchLibraryTitle': 'Search instrument library',
    'mixer.newMelody': '↝ New Motif',
    'mixer.newSounds': '⤨ New Sounds',
    'mixer.colTrack': 'TRACK / INSTRUMENT',
    'mixer.colVolume': 'VOLUME',
    'mixer.colPan': 'PAN',
    'mixer.colControls': 'CONTROLS',
    'mixer.auto': 'Auto',
    'mixer.rest': 'rest',
    'mixer.instrumentAria': 'Instrument: {name}',
    'mixer.unsuitableBass': ' · unsuitable for bass register',
    'mixer.gainTitle': 'Default volume: {percent} · can be raised manually',
    'mixer.gainAria': 'Volume: {name}',
    'mixer.panAria': 'Pan: {name}',
    'mixer.panCenter': 'Center',
    'mixer.muteAria': 'Mute: {name}',
    'mixer.soloAria': 'Solo: {name}',
    'mixer.editToneAria': 'Edit sound: {name}',
    'mixer.toneHeader': '{name} · instrument sound',
    'mixer.resetTone': 'Reset preset sound',
    'mixer.neutralPreset': ' · 50% = original preset',
    'mixer.resetTrackTitle': 'Restore originally generated instrument, volume, pan, effects and curve',
    'mixer.resetTrackAria': 'Reset entire track: {name}',
    'mixer.undoTrackTitle': 'Undo the last reset of this track',
    'mixer.undoTrackAria': 'Undo track reset',
    'mixer.undoTrackLabel': 'Undo',

    'mix.statusEmpty': 'Instruments are selected based on the track style.',
    'mix.statusReadyToCompose': 'Adjust settings and start composing.',
    'mix.statusNextChanged': 'Settings for the next track changed.',
    'mix.statusLiveDirty': 'Live mix · changes are audible during playback.',
    'mix.statusLiveLoaded': 'Live mix · volume, pan, mute and effects respond immediately.',
    'mix.statusLoadingStems': 'Loading individual stems {done}/{total}…',
    'mix.statusStemsFailed': 'Could not load stems. Try creating the track again.',
    'mix.statusTrackLoading': 'Loading new sound: {name}…',
    'mix.statusTrackLoaded': 'New sound is playing at the same position.',
    'mix.statusTrackFailed': 'Change failed. Previous track sound keeps playing.',
    'mix.statusExportReady': 'WAV and Opus match the current live mix.',
    'mix.statusExportStale': 'Export finished. Live mix has newer changes.',

    'footer.bankEmpty': 'Local sound library',
    'footer.bankSummary': '{genres} genres · {moods} moods · {instruments} instruments, kits and presets',
    'footer.appVersion': 'Instrumental tracks · Music Forge Next 1.1',

    'research.eyebrow': 'CONCRETE DECISIONS BEHIND THE SOUND',
    'research.heading': 'Research you can verify.',
    'research.intro': 'Real recordings, music theory, and verifiable principles. Analysis does not dictate taste — it helps build more cohesive tracks.',
    'research.statTracks': 'tracks · random sample',
    'research.statMinutes': 'of audio analyzed in full',
    'research.statWindows': 'segments with sound tagging',
    'research.p1Label': '01 / COMPOSITION',
    'research.p1Title': 'Familiar motif, new context.',
    'research.p1Body': 'Eight bars establish a musical theme. Returning preserves it; the response and second peak vary it. Chord tones carry accents while passing tones connect the melody. Chord voices move smoothly by short intervals.',
    'research.p2Label': '02 / GROOVE',
    'research.p2Title': 'A steady pulse needs space.',
    'research.p2Body': 'The genre rhythm foundation is enriched with syncopation, ghost notes, and fills at phrase boundaries. Moderate syncopation in Witek et al. supported pleasure and urge to move. It is not a universal formula.',
    'research.p2Link': 'Read the study ↗',
    'research.p3Label': '03 / SOUND',
    'research.p3Title': 'Five controls you can hear.',
    'research.p3Body': 'Brightness shapes harmonics and filter cutoff. Attack and release reshape the preset envelope. Drive adds harmonics. Space balances dry sound and reverb. A neutral envelope respects the original instrument.',
    'research.p3Link': 'Envelope & macro principles in FLEX ↗',
    'research.flHeading': 'Inspiration from FL Studio instruments',
    'research.flBody': 'FLEX combines presets, multisampling, and simple macros. Sytrus uses six operators for FM/RM synthesis, Harmor works on harmonic partials, and 3x Osc uses three oscillators. DirectWave and FPC work with samples and velocity layers. This app uses custom synthesis and separately licensed sound banks; FL Studio plugins and presets are not included.',
    'research.flLinkOverview': 'Official generator overview ↗',
    'research.flLinkSytrus': 'Sytrus ↗',
    'research.flLinkHarmor': 'Harmor ↗',
    'research.tracksHeading': 'Analyzed Recordings',
    'research.searchPlaceholder': 'Find a track…',
    'research.searchAria': 'Find an analyzed track',
    'research.tracksHint': 'Full track: energy, spectrum, stereo width, and rhythmic onsets. Instruments: AST model and independent CLAP text-to-audio matching across three 10-second windows. Both methods yield hypotheses, not confirmed instruments; scores are not directly comparable or calibrated probabilities. Tempo may be half or double the true pulse. Structure boundaries are not manually verified verse/chorus markers.',
    'research.notesHeading': 'Good to know',
    'research.notesBody': 'This is procedural instrumental composition. It generates neither lyrics nor realistic human vocals. Styles share parts of their rules and are not exact artist emulations. NCS and Argofox are record labels represented here by related genres. New tracks never reuse audio slices from analyzed recordings. Preference, emotion, and perceived originality vary between listeners and require listening evaluation.',
    'research.canvasAria': 'Recording energy curve',
    'research.bassRatio': 'Bass ratio',
    'research.keyApprox': 'Key ≈',
    'research.astHeading': 'Instrument estimates / model scores',
    'research.weakEstimate': ' · weak estimate',
    'research.clapHeading': 'CLAP · audio-text similarity (hypothesis ranking)',
    'research.windowsLine': 'Detection windows from {windows}. Structure changes: {sections}.',
    'research.noSectionCandidate': 'no strong candidate',

    'seeds.eyebrow': 'YOUR FAVORITE TRACKS',
    'seeds.heading': 'Saved Seeds',
    'seeds.closeAria': 'Close saved seeds',
    'seeds.nameAria': 'Saved seed name',
    'seeds.namePlaceholder': 'Favorite track name',
    'seeds.saveCurrent': 'Save current form seed',
    'seeds.savePlayed': 'Save playing track',
    'seeds.hint': 'Saves seed, genre, mood, length, instruments and mix. Selecting an item fills the form for the next render; the playing mix keeps going.',
    'seeds.searchAria': 'Find a saved seed',
    'seeds.searchPlaceholder': 'Find name or seed…',
    'seeds.undo': 'Undo remove',
    'seeds.countSaved': '{count} / {capacity} saved',
    'seeds.fillForm': 'Fill form →',
    'seeds.deleteAria': 'Remove: {name}',
    'seeds.emptySearch': 'No seed matches your search.',
    'seeds.emptyList': 'No saved seeds yet. Each item stores the seed and full track settings.',
    'seeds.savedToast': 'Seed {seed} and settings saved.',
    'seeds.loadedToast': 'Seed {seed} and settings loaded. Click Create Track to render.',
    'seeds.deletedToast': 'Item removed. You can use Undo remove.',
    'seeds.libraryErrorPrefix': 'Seed library: {message}',

    'library.eyebrow': 'FIND THE RIGHT COLOR',
    'library.heading': 'Sound Library',
    'library.closeAria': 'Close library',
    'library.roleAria': 'Select track',
    'library.searchPlaceholder': 'Search piano, guitar, pluck…',
    'library.searchAria': 'Search instrument',
    'library.groupAria': 'Instrument category',
    'library.allGroups': 'All categories',
    'library.hint': 'Click to choose a sound for the selected track. It loads individually and seamlessly continues from the current position.',
    'library.selected': 'Selected',
    'library.selectAction': 'Select →',
    'library.empty': 'No instrument in this category matches your search.',
    'library.pickedToast': 'Selected instrument: {name}',

    'curve.summary': 'Volume curve & track waveform',
    'curve.summarySub': 'automate volume over time',
    'curve.svgAria': 'Volume curve for track {role}',
    'curve.toolsHint': 'Click adds a point · drag adjusts · arrows fine-tune · Delete / Backspace removes',
    'curve.removePoint': 'Remove point',
    'curve.reset': 'Flat curve',
    'curve.selectHint': 'Select a point for exact values',
    'curve.pointIndex': 'Point {index} / {total}',
    'curve.pointAria': 'Point {index}: {x}, volume {y}',
    'curve.timeLabel': 'Time',
    'curve.timeAria': 'Selected point time in seconds',
    'curve.levelLabel': 'Volume',
    'curve.levelAria': 'Selected point volume in percent',
    'curve.waveHeading': 'THIS INSTRUMENT WAVEFORM',
    'curve.waveSub': 'RMS · fixed scale · pre-master',
    'curve.waveLoading': 'Loading track…',
    'curve.waveAria': 'Playback position in track {role} waveform',
    'curve.waveTitle': 'Click to seek. Arrows: ±5 seconds. Home / End: start / end.',
    'curve.statusLoadingNew': 'Loading new instrument…',
    'curve.statusLoadingSound': 'Loading sound…',
    'curve.statusSilentTrack': 'Track is silent in this song',
    'curve.statusExact': 'Exact waveform',
    'curve.statusPreview': 'Live preview · refining…',
    'curve.statusPreviewFailed': 'Live preview · exact render failed',
    'curve.valueText': '{current} of {total}',

    'reset.hoverHint': 'Hover + Backspace: restore default value',
    'reset.restoredToast': 'Reset: {label}',
    'reset.defaultLabel': 'default value',

    'common.newTrack': 'New Track',
    'error.http': 'Error {status}',
    'error.durationRange': 'Track length must be between 0:20 and 10:00.',
    'error.secondsRange': 'Seconds must be between 0 and 59.',
    'error.bpmRange': 'Tempo must be between 50 and 200 BPM.',
    'error.seedRange': 'Seed must be an integer between 0 and 2147483647.',
    'error.projectTooLarge': 'Project file is too large.',
    'error.projectUnsupported': 'This is not a supported Music Forge Next 1 project.',
    'error.projectUnknownStyle': 'Project contains an unknown genre or mood.',
    'error.projectInvalidSetting': 'Project contains an invalid setting: {key}',
    'error.projectRange': 'Track length or tempo is out of the supported range.',
    'error.catalogLoad': 'Cannot load sound library: {message}',
    'error.audioLoad': 'Could not load audio. Try creating the track again.',
    'error.liveWavePrefix': 'Mix waveform: {message}',
    'error.exportFailed': 'Export failed.',
    'error.stemLoad': 'Could not load stem.',
    'error.instrumentSuperseded': 'Instrument change was superseded by a newer selection.',

    'toast.cancelled': 'Generation cancelled. Previous track was kept.',
    'toast.previewDone': '30 s preview ready. Use the main button for the full length.',
    'toast.songDone': 'Track is ready.',
    'toast.randomSeed': 'Picked new seed: {seed}',
    'toast.projectSaved': 'Project saved. It stores settings and seed; audio is re-rendered when opened.',
    'toast.projectLoaded': 'Project loaded. Click Create Track to render audio.',
    'toast.settingsReset': 'Recommended settings restored.',
    'toast.trackAlreadyDefault': 'Track already matches its original settings.',
    'toast.trackResetUndone': 'Track reset undone.',
    'toast.trackResetDone': 'Whole track restored to its original generated state. Click Undo to revert.',

    'source.builtInSynth': 'Music Forge · built-in synth',

    'role.drums': 'Drums',
    'role.bass': 'Bass',
    'role.chords': 'Chords',
    'role.lead': 'Lead Melody',
    'role.counter': 'Counter Melody',
    'role.pad': 'Atmosphere',
    'role.arp': 'Arpeggio',
    'role.fx': 'Transitions',

    'family.house': 'HOUSE & DANCE',
    'family.bass': 'BASS MUSIC',
    'family.dnb': 'DRUM & BASS',
    'family.retro': 'RETRO & SYNTH',
    'family.pop': 'POP',
    'family.rock': 'ROCK',
    'family.hiphop': 'HIP HOP & BEATS',
    'family.jazz': 'JAZZ & FUNK',
    'family.world': 'WORLD & LATIN',
    'family.acoustic': 'ACOUSTIC MUSIC',
    'family.classical': 'CLASSICAL & FILM',
    'family.ambient': 'AMBIENT & CHILL',

    'tone.brightness': 'Brightness',
    'tone.brightnessHint': 'Darker ↔ brighter filter',
    'tone.attack': 'Attack',
    'tone.attackHint': 'Snappy ↔ soft note onset',
    'tone.release': 'Release',
    'tone.releaseHint': 'Short ↔ longer note tail',
    'tone.drive': 'Drive',
    'tone.driveHint': 'Clean ↔ softly saturated sound',
    'tone.space': 'Space',
    'tone.spaceHint': 'Dry ↔ more reverb',

    'mood.uplifting': 'Uplifting',
    'mood.happy': 'Happy',
    'mood.energetic': 'Energetic',
    'mood.euphoric': 'Euphoric',
    'mood.playful': 'Playful',
    'mood.hopeful': 'Hopeful',
    'mood.dreamy': 'Dreamy',
    'mood.calm': 'Calm',
    'mood.relaxed': 'Relaxed',
    'mood.melancholic': 'Melancholic',
    'mood.sad': 'Sad',
    'mood.emotional': 'Emotional',
    'mood.nostalgic': 'Nostalgic',
    'mood.romantic': 'Romantic',
    'mood.dark': 'Dark',
    'mood.mysterious': 'Mysterious',
    'mood.tense': 'Tense',
    'mood.aggressive': 'Aggressive',
    'mood.epic': 'Epic',
    'mood.heroic': 'Heroic',
    'mood.groovy': 'Groovy',
    'mood.focused': 'Focused',
    'mood.cinematic': 'Cinematic',
    'mood.bittersweet': 'Bittersweet',

    'genreDesc.melodic-house': 'Soft pluck, open chords and a melodic return.',
    'genreDesc.progressive-house': 'Long build-up, wide chords and a festival chorus.',
    'genreDesc.future-house': 'Short chord stabs, bouncy bass and syncopation.',
    'genreDesc.deep-house': 'Soft keys, seventh chords and a restrained groove.',
    'genreDesc.bass-house': 'Punchy bass, sparse hook and short call-and-response.',
    'genreDesc.tropical-house': 'Marimba, light percussion and an airy summer motif.',
    'genreDesc.electro-house': 'Sharp synths, eighth-note bass and emphatic transitions.',
    'genreDesc.tech-house': 'Rhythmic stabs and percussion with minimal notes.',
    'genreDesc.slap-house': 'Full, short bass and a minimalist dance hook.',
    'genreDesc.future-bounce': 'Bouncy bassline and a syncopated motif.',
    'genreDesc.festival-edm': 'Big build-up, supersaw and two contrasting drops.',
    'genreDesc.future-bass': 'Pulsing wide chords and melodic half-time.',
    'genreDesc.melodic-dubstep': 'Emotional theme, half-time drums and a strong chorus.',
    'genreDesc.dubstep': 'Half-time rhythm, modulated bass and call-and-response.',
    'genreDesc.chillstep': 'Airy pads, piano and a calm half-time groove.',
    'genreDesc.colour-bass': 'Bell-like layers and colourful chord syncopations.',
    'genreDesc.drumstep': 'Fast hi-hats over a heavy half-time rhythm.',
    'genreDesc.midtempo': 'Slow heavy pulse and a dark bass texture.',
    'genreDesc.liquid-dnb': 'Flowing breakbeat, Rhodes and wide pads.',
    'genreDesc.dance-dnb': 'Fast breakbeat and a prominent melodic hook.',
    'genreDesc.neurofunk': 'Syncopated modulated bass and crisp responses.',
    'genreDesc.jungle': 'Broken breakbeat and sub-bass with sparse backing.',
    'genreDesc.synthwave': 'Analog keys, eighth-note bass and a night-time melody.',
    'genreDesc.retrowave': 'Brighter eighties sound and a big chorus.',
    'genreDesc.darksynth': 'Dark eighth-note bass and aggressive synths.',
    'genreDesc.chillwave': 'Dreamy keys, soft rhythm and long reverbs.',
    'genreDesc.trance': 'Sixteenth-note arpeggio and a long melodic build.',
    'genreDesc.psytrance': 'Short sixteenth-note bass and hypnotic arpeggio.',
    'genreDesc.techno': 'Steady pulse, modulation and evolving texture.',
    'genreDesc.uk-garage': 'Two-step rhythm and a pronounced shuffle.',
    'genreDesc.pop': 'Singable instrumental melody, verse and chorus.',
    'genreDesc.dance-pop': 'Clear dance beat and a short catchy hook.',
    'genreDesc.kpop': 'Contrasting verse, pre-chorus and a texture shift in the bridge.',
    'genreDesc.indie-pop': 'Guitars, soft keys and a more natural groove.',
    'genreDesc.electropop': 'Electronic groove and a bright pop melody.',
    'genreDesc.disco': 'Octave bass, keys and rhythmic guitars.',
    'genreDesc.rock': 'Guitar riffs, live drums and a contrasting chorus.',
    'genreDesc.pop-rock': 'Catchy melody over guitars and bass.',
    'genreDesc.indie-rock': 'Guitar answers and a leaner harmonic texture.',
    'genreDesc.post-rock': 'Sustained guitar tones and gradually building layers.',
    'genreDesc.punk-rock': 'Fast eighth notes, power chords and a lean motif.',
    'genreDesc.hiphop': 'Backbeat, syncopated bass and a keys motif.',
    'genreDesc.lofi': 'Rhodes, swing, jazz chords and soft drums.',
    'genreDesc.trap': 'Half-time snare, hi-hat rolls and long sub-bass.',
    'genreDesc.phonk': 'Short bell-like motif and a punchy rhythm.',
    'genreDesc.rnb': 'Extended chords, space and a livelier bassline.',
    'genreDesc.jazz': 'Walking bass, swing and saxophone answers.',
    'genreDesc.smooth-jazz': 'Rhodes, soft bass and a lyrical saxophone line.',
    'genreDesc.funk': 'Sixteenth-note syncopations and a rhythmic bass.',
    'genreDesc.bossa': 'Nylon guitar, Latin bass and light percussion.',
    'genreDesc.reggaeton': 'Dembow, short guitar chords and a dance hook.',
    'genreDesc.afro-house': 'Layered percussion, mallets and a steady dance pulse.',
    'genreDesc.acoustic': 'Fingerpicked guitar, soft bass and a flute motif.',
    'genreDesc.piano': 'Piano motifs, voice leading and natural dynamics.',
    'genreDesc.classical': 'Chamber strings, question and answer, cadences.',
    'genreDesc.cinematic': 'Strings, piano and gradually swelling orchestration.',
    'genreDesc.ambient': 'Slow harmonic pads and sparse bell-like motifs.',
    'genreDesc.chillout': 'Calm rhythm, long chords and open space.',

    'group.piano': 'Piano',
    'group.chromatic': 'Chromatic Percussion',
    'group.organs': 'Organs',
    'group.guitars': 'Guitars',
    'group.basses': 'Basses',
    'group.strings': 'Strings',
    'group.ensemble': 'Ensemble',
    'group.brass': 'Brass',
    'group.reeds': 'Reeds',
    'group.flutes': 'Flutes',
    'group.synthLead': 'Synth Lead',
    'group.synthPad': 'Synth Pad',
    'group.textures': 'Textures',
    'group.ethnic': 'Ethnic',
    'group.percussion': 'Percussion',
    'group.effects': 'Effects',
    'group.drumKits': 'Drum Kits',
    'group.modernSynth': 'Modern Synthesis',

    'section.intro': 'Intro',
    'section.theme': 'Theme',
    'section.peak': 'Peak',
    'section.outro': 'Outro',
    'section.themeA': 'Theme A',
    'section.build': 'Build',
    'section.drop1': 'Drop I',
    'section.break': 'Break',
    'section.themeB': 'Theme B',
    'section.build2': 'Build II',
    'section.drop2': 'Drop II',
    'section.prelude': 'Prelude',
    'section.development': 'Development',
    'section.return': 'Return',
    'section.coda': 'Coda',
    'section.verse1': 'Verse I',
    'section.preChorus': 'Pre-Chorus',
    'section.chorus1': 'Chorus I',
    'section.verse2': 'Verse II',
    'section.bridge': 'Bridge',
    'section.chorus2': 'Chorus II',
  },

  cs: {
    'app.title': 'Music Forge — tvoje vlastní hudba',
    'brand.homeAria': 'Music Forge domů',
    'nav.studio': 'Studio',
    'nav.research': 'Průzkum & principy',
    'lang.groupAria': 'Jazyk',
    'lang.enTitle': 'Přepnout do angličtiny',
    'lang.csTitle': 'Přepnout do češtiny',

    'top.openProject': 'Otevřít projekt',
    'top.saveProject': 'Uložit projekt',
    'unit.bits24': '24 bit',
    'unit.kbps160': '160 kb/s',

    'panel.eyebrow': 'OD NÁPADU K HUDBĚ',
    'panel.heading': 'Začni pocitem.',
    'panel.introLine1': 'Vyber styl. Nalaď atmosféru.',
    'panel.introLine2': 'Vytvoř něco svého.',

    'seed.label': 'SEED SKLADBY',
    'seed.inputAria': 'Seed skladby',
    'seed.randomTitle': 'Vybrat nový náhodný seed',
    'seed.randomAria': 'Nový náhodný seed',
    'seed.openSaved': 'Uložené seedy',
    'seed.hint': 'Stejný seed a nastavení obnoví stejnou skladbu.',

    'genre.label': 'Hudební styl',
    'genre.count': '{count} stylů',
    'mood.label': 'Jak má působit?',
    'mood.selectAria': 'Všechny nálady',

    'duration.label': 'Délka skladby',
    'duration.minutesAria': 'Minuty',
    'duration.secondsAria': 'Sekundy',
    'duration.unit': 'min : s',

    'bpm.label': 'Tempo',
    'key.label': 'Tónina',
    'key.auto': 'Automaticky',
    'energy.label': 'Energie',
    'energy.low': 'Jemná',
    'energy.high': 'Intenzivní',

    'advanced.summary': 'Doladit kompozici',
    'advanced.complexity': 'Plnost doprovodu',
    'advanced.variation': 'Obměny a přechody',
    'advanced.humanize': 'Přirozenost hry',
    'advanced.space': 'Prostor celého mixu',
    'advanced.reset': 'Obnovit doporučené nastavení',

    'create.primary': 'Vytvořit skladbu',
    'create.preview': 'Nejdřív rychlý náhled',
    'create.previewDuration': '30 s',
    'create.localNote': 'Běží u tebe. Bez účtu a bez cloudu.',

    'workspace.eyebrow': 'TVŮJ HUDEBNÍ PROSTOR',
    'workspace.titlePlaceholder': 'Název skladby',
    'workspace.titleAria': 'Název skladby',
    'workspace.songMetaEmpty': 'Místo pro tvůj příští nápad.',
    'workspace.quality': '48 kHz · stereo',
    'workspace.generateTop': '✦ Vytvořit skladbu',

    'player.aria': 'Přehrávač',
    'player.master': 'MASTER',
    'player.renderMetaEmpty': 'Připraveno k tvorbě',
    'player.renderMetaLoaded': 'Vytvořeno za {seconds} s · {peak}',
    'player.renderMetaUpdated': '{seconds} s tvorby · {peak}',
    'player.peakValue': '{db} dBFS peak',
    'player.silence': 'ticho',
    'player.waveformAria': 'Průběh skladby',
    'player.emptyStrong': 'Každá skladba začíná nápadem.',
    'player.emptyHint': 'Ten tvůj je od prvních tónů jen jedno kliknutí.',
    'player.seekAria': 'Pozice přehrávání',
    'player.loopTitle': 'Opakovat skladbu',
    'player.loopAria': 'Opakovat skladbu',
    'player.backTitle': 'Zpět 15 sekund',
    'player.backAria': 'Zpět 15 sekund',
    'player.stopAria': 'Zastavit',
    'player.playAria': 'Přehrát',
    'player.pauseAria': 'Pozastavit',
    'player.forwardTitle': 'Vpřed 15 sekund',
    'player.forwardAria': 'Vpřed 15 sekund',
    'player.volumeAria': 'Hlasitost přehrávání',

    'export.downloadLabel': 'Stáhnout skladbu',
    'export.moreAria': 'Další exporty',
    'export.moreTitle': 'MIDI a autorské údaje',
    'export.midi': 'Stáhnout MIDI',
    'export.credits': 'Stáhnout autorské údaje',
    'export.midiHint': 'MIDI přenáší noty; barvu zvuku určuje cílový nástroj.',
    'export.prepare': 'Připravit export',
    'export.readyToast': 'WAV i Opus jsou připravené v obou nabídkách exportu.',
    'export.preparing': 'Připravuji přesný aktuální mix…',
    'export.needTrack': 'Nejdřív vytvoř skladbu.',

    'progress.composing': 'Skládám…',
    'progress.composingDetail': 'Skládám motivy a aranžmá…',
    'progress.cancelling': 'Dokončuji rozpracované stopy a ruším úlohu…',
    'progress.externalBusy': 'Probíhá úloha otevřená v jiné kartě…',
    'progress.cancel': 'Zrušit',

    'arrangement.heading': 'Stavba skladby',
    'arrangement.emptyNote': 'Motiv. Kontrast. Návrat.',
    'arrangement.loadedNote': '{bars} taktů · {sections} částí',
    'arrangement.emptyIntro': 'Úvod',
    'arrangement.emptyTheme': 'Téma',
    'arrangement.emptyBuild': 'Gradace',
    'arrangement.emptyPeak': 'Vrchol',
    'arrangement.emptyOutro': 'Závěr',
    'arrangement.harmonyPrefix': 'HARMONIE / ',
    'arrangement.sectionLevelLabel': 'Hlasitost části',
    'arrangement.sectionSelectAria': 'Část skladby',
    'arrangement.sectionLevelAria': 'Hlasitost části',
    'arrangement.showPeaksTitle': 'Volitelný obrys zvukových špiček',
    'arrangement.showPeaks': 'Zobrazit špičky',

    'mixer.heading': 'Nástroje & mix',
    'mixer.hint': 'Křivka ukáže průběh stopy. ↺ obnoví celou stopu; Backspace pod kurzorem jednotlivý ovladač.',
    'mixer.soundCount': '{count} zvuků',
    'mixer.searchLibraryTitle': 'Prohledat knihovnu nástrojů',
    'mixer.newMelody': '↝ Nový motiv',
    'mixer.newSounds': '⤨ Nové zvuky',
    'mixer.colTrack': 'STOPA / NÁSTROJ',
    'mixer.colVolume': 'HLASITOST',
    'mixer.colPan': 'PANORAMA',
    'mixer.colControls': 'OVLÁDÁNÍ',
    'mixer.auto': 'Auto',
    'mixer.rest': 'pauza',
    'mixer.instrumentAria': 'Nástroj: {name}',
    'mixer.unsuitableBass': ' · nevhodné pro basový rejstřík',
    'mixer.gainTitle': 'Výchozí hlasitost: {percent} · ručně lze zvýšit',
    'mixer.gainAria': 'Hlasitost: {name}',
    'mixer.panAria': 'Panorama: {name}',
    'mixer.panCenter': 'Střed',
    'mixer.muteAria': 'Ztlumit: {name}',
    'mixer.soloAria': 'Sólo: {name}',
    'mixer.editToneAria': 'Upravit zvuk: {name}',
    'mixer.toneHeader': '{name} · zvuk nástroje',
    'mixer.resetTone': 'Obnovit zvuk presetu',
    'mixer.neutralPreset': ' · 50 % = původní preset',
    'mixer.resetTrackTitle': 'Obnovit původně vygenerovaný nástroj, jeho hlasitost, panorama, efekty a křivku',
    'mixer.resetTrackAria': 'Obnovit celou stopu: {name}',
    'mixer.undoTrackTitle': 'Vrátit poslední reset této stopy',
    'mixer.undoTrackAria': 'Vrátit reset stopy',
    'mixer.undoTrackLabel': 'Zpět',

    'mix.statusEmpty': 'Nástroje se vyberou podle stylu skladby.',
    'mix.statusReadyToCompose': 'Nastav skladbu a spusť tvorbu.',
    'mix.statusNextChanged': 'Zadání pro příští skladbu se změnilo.',
    'mix.statusLiveDirty': 'Živý mix · změny slyšíš při přehrávání.',
    'mix.statusLiveLoaded': 'Živý mix · hlasitost, panorama, mute a efekty reagují okamžitě.',
    'mix.statusLoadingStems': 'Načítám samostatné stopy {done}/{total}…',
    'mix.statusStemsFailed': 'Stopy se nepodařilo načíst. Zkus skladbu vytvořit znovu.',
    'mix.statusTrackLoading': 'Načítám nový zvuk: {name}…',
    'mix.statusTrackLoaded': 'Nový zvuk hraje ve stejném místě skladby.',
    'mix.statusTrackFailed': 'Změna se nepodařila. Hraje předchozí zvuk stopy.',
    'mix.statusExportReady': 'WAV i Opus odpovídají aktuálnímu živému mixu.',
    'mix.statusExportStale': 'Export je hotový. Živý mix mezitím obsahuje další změny.',

    'footer.bankEmpty': 'Lokální zvuková knihovna',
    'footer.bankSummary': '{genres} stylů · {moods} nálad · {instruments} nástrojů, sad a presetů',
    'footer.appVersion': 'Instrumentální skladby · Music Forge Next 1.1',

    'research.eyebrow': 'ZA ZVUKEM JSOU KONKRÉTNÍ ROZHODNUTÍ',
    'research.heading': 'Průzkum, který jde ověřit.',
    'research.intro': 'Skutečné nahrávky, hudební teorie a ověřitelné principy. Analýza neurčuje, co se ti musí líbit. Pomáhá stavět soudržnější skladby.',
    'research.statTracks': 'skladeb · náhodný výběr',
    'research.statMinutes': 'zvuku v celkové analýze',
    'research.statWindows': 'úseků s detekcí zvuků',
    'research.p1Label': '01 / KOMPOZICE',
    'research.p1Title': 'Známý motiv, nový kontext.',
    'research.p1Body': 'Osm taktů vytváří hudební téma. Návrat jej zachová, odpověď a druhý vrchol jej obmění. Akordové tóny nesou důrazy, průchodné tóny propojují melodii. Hlasy akordů hledají krátký pohyb.',
    'research.p2Label': '02 / GROOVE',
    'research.p2Title': 'Pevný puls potřebuje prostor.',
    'research.p2Body': 'Žánrový rytmický základ doplňují synkopy, tiché úhozy a přechody na hranicích frází. Střední míra synkop v experimentu Witek a kol. podporovala příjemnost a chuť k pohybu. Není to univerzální recept.',
    'research.p2Link': 'Přečíst výzkum ↗',
    'research.p3Label': '03 / ZVUK',
    'research.p3Title': 'Pět ovladačů, které uslyšíš.',
    'research.p3Body': 'Jas mění harmonické a filtr. Náběh a doznění upravují obálku konkrétního presetu. Sytost přidává harmonické. Prostor mění poměr suchého zvuku a dozvuků. Neutrální obálka respektuje původní nástroj.',
    'research.p3Link': 'Principy obálek a maker ve FLEX ↗',
    'research.flHeading': 'Inspirace z nástrojů FL Studia',
    'research.flBody': 'FLEX spojuje presety, multisampling a jednoduchá makra. Sytrus používá šest operátorů pro FM/RM a další syntézu, Harmor pracuje s harmonickými složkami, 3x Osc se třemi oscilátory. DirectWave a FPC pracují se vzorky a vrstvami úhozů. Tady používáme vlastní syntézu a samostatně licencované zvukové banky; pluginy ani presety FL Studia nejsou součástí aplikace.',
    'research.flLinkOverview': 'Oficiální přehled nástrojů ↗',
    'research.flLinkSytrus': 'Sytrus ↗',
    'research.flLinkHarmor': 'Harmor ↗',
    'research.tracksHeading': 'Analyzované nahrávky',
    'research.searchPlaceholder': 'Najít skladbu…',
    'research.searchAria': 'Najít analyzovanou skladbu',
    'research.tracksHint': 'Celá nahrávka: energie, spektrum, stereo a rytmické nástupy. Nástroje: model AST a nezávislé porovnání textu se zvukem pomocí CLAP ve třech desetisekundových úsecích. Obě metody dávají hypotézy, nikoli potvrzené nástroje; jejich skóre nelze vzájemně porovnávat ani číst jako procenta jistoty. Tempo může odpovídat polovině nebo dvojnásobku skutečného pulsu. Změny struktury nejsou ručně ověřené hranice slok a refrénů.',
    'research.notesHeading': 'Co je dobré vědět',
    'research.notesBody': 'Jde o procedurální instrumentální kompozici. Nevytváří text ani realistický lidský zpěv. Styly sdílejí část pravidel a nejsou přesnou emulací interpretů. NCS a Argofox jsou vydavatelské značky; jejich zvuk zde zastupují příbuzné žánry. Nové skladby nepoužívají úseky analyzovaných nahrávek. Obliba, emoce a vnímaná originalita se liší mezi posluchači a vyžadují poslechové hodnocení.',
    'research.canvasAria': 'Průběh energie nahrávky',
    'research.bassRatio': 'Podíl basů',
    'research.keyApprox': 'Tónina ≈',
    'research.astHeading': 'Odhady nástrojů / skóre modelu',
    'research.weakEstimate': ' · slabý odhad',
    'research.clapHeading': 'CLAP · podobnost zvuku s popisem (pořadí hypotéz)',
    'research.windowsLine': 'Úseky detekce od {windows}. Změny struktury: {sections}.',
    'research.noSectionCandidate': 'bez výrazného kandidáta',

    'seeds.eyebrow': 'TVÉ OBLÍBENÉ SKLADBY',
    'seeds.heading': 'Uložené seedy',
    'seeds.closeAria': 'Zavřít uložené seedy',
    'seeds.nameAria': 'Jméno uloženého seedu',
    'seeds.namePlaceholder': 'Jméno oblíbené skladby',
    'seeds.saveCurrent': 'Uložit vyplněný seed',
    'seeds.savePlayed': 'Uložit přehrávanou skladbu',
    'seeds.hint': 'Ukládá seed, styl, náladu, délku, nástroje a mix. Vybraná položka vyplní zadání pro další tvorbu; přehrávaný mix pokračuje.',
    'seeds.searchAria': 'Najít uložený seed',
    'seeds.searchPlaceholder': 'Najít jméno nebo seed…',
    'seeds.undo': 'Vrátit odstranění',
    'seeds.countSaved': '{count} / {capacity} uložených',
    'seeds.fillForm': 'Vyplnit zadání →',
    'seeds.deleteAria': 'Odstranit: {name}',
    'seeds.emptySearch': 'Žádný seed neodpovídá hledání.',
    'seeds.emptyList': 'Zatím nemáš uložené seedy. Každá položka uchová seed i úplné nastavení skladby.',
    'seeds.savedToast': 'Seed {seed} a nastavení jsou uložené.',
    'seeds.loadedToast': 'Seed {seed} a nastavení vyplněny. Klikni na Vytvořit skladbu.',
    'seeds.deletedToast': 'Položka odstraněna. Můžeš použít Vrátit odstranění.',
    'seeds.libraryErrorPrefix': 'Knihovna seedů: {message}',

    'library.eyebrow': 'NAJDI SPRÁVNOU BARVU',
    'library.heading': 'Knihovna zvuků',
    'library.closeAria': 'Zavřít knihovnu',
    'library.roleAria': 'Vybrat stopu',
    'library.searchPlaceholder': 'Hledej piano, guitar, pluck…',
    'library.searchAria': 'Vyhledat nástroj',
    'library.groupAria': 'Kategorie nástroje',
    'library.allGroups': 'Všechny kategorie',
    'library.hint': 'Kliknutím vybereš zvuk pro danou stopu. Zvuk se načte samostatně a naváže na právě přehrávané místo.',
    'library.selected': 'Vybraný',
    'library.selectAction': 'Vybrat →',
    'library.empty': 'Tomuto hledání neodpovídá žádný nástroj v této kategorii.',
    'library.pickedToast': 'Vybraný nástroj: {name}',

    'curve.summary': 'Hlasitostní křivka a průběh stopy',
    'curve.summarySub': 'upravit hlasitost v čase',
    'curve.svgAria': 'Hlasitostní křivka stopy {role}',
    'curve.toolsHint': 'Klik přidá bod · tažení upraví · šipky doladí · Delete / Backspace smaže',
    'curve.removePoint': 'Odstranit bod',
    'curve.reset': 'Rovná křivka',
    'curve.selectHint': 'Vyber bod pro přesné hodnoty',
    'curve.pointIndex': 'Bod {index} / {total}',
    'curve.pointAria': 'Bod {index}: {x}, hlasitost {y}',
    'curve.timeLabel': 'Čas',
    'curve.timeAria': 'Čas vybraného bodu v sekundách',
    'curve.levelLabel': 'Hlasitost',
    'curve.levelAria': 'Hlasitost vybraného bodu v procentech',
    'curve.waveHeading': 'PRŮBĚH TOHOTO NÁSTROJE',
    'curve.waveSub': 'RMS · pevné měřítko · před masterem',
    'curve.waveLoading': 'Načítám stopu…',
    'curve.waveAria': 'Pozice přehrávání v průběhu stopy {role}',
    'curve.waveTitle': 'Kliknutím přesuneš přehrávání. Šipky: ±5 sekund. Home / End: začátek / konec.',
    'curve.statusLoadingNew': 'Načítám nový nástroj…',
    'curve.statusLoadingSound': 'Načítám zvuk…',
    'curve.statusSilentTrack': 'Stopa v této skladbě nehraje',
    'curve.statusExact': 'Přesný průběh',
    'curve.statusPreview': 'Živý náhled · zpřesňuji…',
    'curve.statusPreviewFailed': 'Živý náhled · přesný výpočet se nezdařil',
    'curve.valueText': '{current} z {total}',

    'reset.hoverHint': 'Backspace pod kurzorem: obnovit výchozí hodnotu',
    'reset.restoredToast': 'Obnoveno: {label}',
    'reset.defaultLabel': 'výchozí hodnota',

    'common.newTrack': 'Nová skladba',
    'error.http': 'Chyba {status}',
    'error.durationRange': 'Délka musí být mezi 0:20 a 10:00.',
    'error.secondsRange': 'Sekundy musí být mezi 0 a 59.',
    'error.bpmRange': 'Tempo musí být mezi 50 a 200 BPM.',
    'error.seedRange': 'Seed musí být celé číslo od 0 do 2147483647.',
    'error.projectTooLarge': 'Projekt je příliš velký.',
    'error.projectUnsupported': 'Toto není podporovaný projekt Music Forge Next 1.',
    'error.projectUnknownStyle': 'Projekt obsahuje neznámý styl nebo náladu.',
    'error.projectInvalidSetting': 'Projekt obsahuje neplatné nastavení: {key}',
    'error.projectRange': 'Délka nebo tempo jsou mimo podporovaný rozsah.',
    'error.catalogLoad': 'Nelze načíst zvukovou knihovnu: {message}',
    'error.audioLoad': 'Zvuk se nepodařilo načíst. Vytvoř skladbu znovu.',
    'error.liveWavePrefix': 'Průběh mixu: {message}',
    'error.exportFailed': 'Export se nepodařil.',
    'error.stemLoad': 'Stopu nelze načíst.',
    'error.instrumentSuperseded': 'Změna nástroje byla nahrazena novější.',

    'toast.cancelled': 'Generování zrušeno. Předchozí skladba zůstala zachovaná.',
    'toast.previewDone': 'Hotový náhled 30 s. Hlavní tlačítko vytvoří celou délku.',
    'toast.songDone': 'Skladba je připravená.',
    'toast.randomSeed': 'Vybraný nový seed: {seed}',
    'toast.projectSaved': 'Projekt uložený. Obsahuje nastavení a seed; zvuk se při otevření znovu vyrenderuje.',
    'toast.projectLoaded': 'Projekt načtený. Klikni na Vytvořit skladbu pro obnovu zvuku.',
    'toast.settingsReset': 'Doporučené nastavení obnovené.',
    'toast.trackAlreadyDefault': 'Stopa už odpovídá původnímu nastavení.',
    'toast.trackResetUndone': 'Reset stopy vrácen.',
    'toast.trackResetDone': 'Celá stopa obnovená podle původně vygenerované skladby. Tlačítkem Zpět můžeš reset vrátit.',

    'source.builtInSynth': 'Music Forge · vlastní syntéza',

    'role.drums': 'Bicí',
    'role.bass': 'Basa',
    'role.chords': 'Akordy',
    'role.lead': 'Hlavní melodie',
    'role.counter': 'Odpovědi',
    'role.pad': 'Atmosféra',
    'role.arp': 'Arpeggio',
    'role.fx': 'Přechody',

    'family.house': 'HOUSE & DANCE',
    'family.bass': 'BASS MUSIC',
    'family.dnb': 'DRUM & BASS',
    'family.retro': 'RETRO & SYNTH',
    'family.pop': 'POP',
    'family.rock': 'ROCK',
    'family.hiphop': 'HIP HOP & BEATS',
    'family.jazz': 'JAZZ & FUNK',
    'family.world': 'WORLD & LATIN',
    'family.acoustic': 'AKUSTICKÁ HUDBA',
    'family.classical': 'KLASIKA & FILM',
    'family.ambient': 'AMBIENT & CHILL',

    'tone.brightness': 'Jas',
    'tone.brightnessHint': 'Tmavší ↔ otevřenější filtr',
    'tone.attack': 'Náběh',
    'tone.attackHint': 'Krátký ↔ měkký začátek tónu',
    'tone.release': 'Doznění',
    'tone.releaseHint': 'Krátký ↔ delší konec tónu',
    'tone.drive': 'Sytost',
    'tone.driveHint': 'Čistý ↔ jemně zkreslený zvuk',
    'tone.space': 'Prostor',
    'tone.spaceHint': 'Suchý ↔ více dozvuků',

    'mood.uplifting': 'Povznášející',
    'mood.happy': 'Radostná',
    'mood.energetic': 'Energická',
    'mood.euphoric': 'Euforická',
    'mood.playful': 'Hravá',
    'mood.hopeful': 'Nadějná',
    'mood.dreamy': 'Zasněná',
    'mood.calm': 'Klidná',
    'mood.relaxed': 'Uvolněná',
    'mood.melancholic': 'Melancholická',
    'mood.sad': 'Smutná',
    'mood.emotional': 'Emotivní',
    'mood.nostalgic': 'Nostalgická',
    'mood.romantic': 'Romantická',
    'mood.dark': 'Temná',
    'mood.mysterious': 'Tajemná',
    'mood.tense': 'Napjatá',
    'mood.aggressive': 'Agresivní',
    'mood.epic': 'Epická',
    'mood.heroic': 'Hrdinská',
    'mood.groovy': 'Groovy',
    'mood.focused': 'Na soustředění',
    'mood.cinematic': 'Filmová',
    'mood.bittersweet': 'Hořkosladká',

    'genreDesc.melodic-house': 'Jemný pluck, otevřené akordy a melodický návrat.',
    'genreDesc.progressive-house': 'Dlouhá gradace, široké akordy a festivalový refrén.',
    'genreDesc.future-house': 'Krátké akordové staby, pružná basa a synkopy.',
    'genreDesc.deep-house': 'Měkké klávesy, septakordy a střídmý groove.',
    'genreDesc.bass-house': 'Úderná basa, řídký hook a krátké odpovědi.',
    'genreDesc.tropical-house': 'Marimba, lehké perkuse a vzdušný letní motiv.',
    'genreDesc.electro-house': 'Ostré syntezátory, osminová basa a důrazné přechody.',
    'genreDesc.tech-house': 'Rytmické staby a perkuse s malým počtem tónů.',
    'genreDesc.slap-house': 'Plná krátká basa a minimalistický taneční hook.',
    'genreDesc.future-bounce': 'Poskakující basová linka a synkopovaný motiv.',
    'genreDesc.festival-edm': 'Velká gradace, supersaw a dva kontrastní dropy.',
    'genreDesc.future-bass': 'Pulzující široké akordy a melodický half-time.',
    'genreDesc.melodic-dubstep': 'Emotivní téma, half-time bicí a silný refrén.',
    'genreDesc.dubstep': 'Half-time rytmus, modulovaná basa a odpovědi.',
    'genreDesc.chillstep': 'Vzdušné plochy, klavír a klidný half-time.',
    'genreDesc.colour-bass': 'Zvonivé vrstvy a barevné akordové synkopy.',
    'genreDesc.drumstep': 'Rychlé hi-haty nad těžkým half-time rytmem.',
    'genreDesc.midtempo': 'Pomalý těžký puls a temná basová textura.',
    'genreDesc.liquid-dnb': 'Tekoucí breakbeat, Rhodes a široké plochy.',
    'genreDesc.dance-dnb': 'Rychlý breakbeat a výrazný melodický hook.',
    'genreDesc.neurofunk': 'Synkopovaná modulovaná basa a úsečné odpovědi.',
    'genreDesc.jungle': 'Rozlámaný rytmus a subbasa s řídkým doprovodem.',
    'genreDesc.synthwave': 'Analogové klávesy, osminová basa a noční melodie.',
    'genreDesc.retrowave': 'Jasnější osmdesátkový zvuk a velký refrén.',
    'genreDesc.darksynth': 'Temná osminová basa a agresivnější syntezátory.',
    'genreDesc.chillwave': 'Zasněné klávesy, měkký rytmus a dlouhé dozvuky.',
    'genreDesc.trance': 'Šestnáctinové arpeggio a dlouhá melodická gradace.',
    'genreDesc.psytrance': 'Krátká šestnáctinová basa a hypnotické arpeggio.',
    'genreDesc.techno': 'Stálý puls, modulace a postupný vývoj textury.',
    'genreDesc.uk-garage': 'Dvoukrokový rytmus a výrazný shuffle.',
    'genreDesc.pop': 'Zpěvná instrumentální melodie, sloka a refrén.',
    'genreDesc.dance-pop': 'Přehledný taneční rytmus a krátký zapamatovatelný hook.',
    'genreDesc.kpop': 'Kontrastní sloka, předrefrén a změna textury v bridge.',
    'genreDesc.indie-pop': 'Kytary, jemné klávesy a přirozenější rytmus.',
    'genreDesc.electropop': 'Elektronický groove a jasná popová melodie.',
    'genreDesc.disco': 'Oktávová basa, klávesy a rytmické kytary.',
    'genreDesc.rock': 'Kytarové riffy, živé bicí a kontrastní refrén.',
    'genreDesc.pop-rock': 'Zpěvná melodie nad kytarami a basou.',
    'genreDesc.indie-rock': 'Kytarové odpovědi a střídmější harmonická textura.',
    'genreDesc.post-rock': 'Delší kytarové tóny a postupné přibývání vrstev.',
    'genreDesc.punk-rock': 'Rychlé osminy, power akordy a úsporný motiv.',
    'genreDesc.hiphop': 'Backbeat, basová synkopa a klávesový motiv.',
    'genreDesc.lofi': 'Rhodes, swing, jazzové akordy a měkké bicí.',
    'genreDesc.trap': 'Half-time snare, hi-hat rolly a dlouhá subbasa.',
    'genreDesc.phonk': 'Krátký zvonivý motiv a úderný rytmus.',
    'genreDesc.rnb': 'Rozšířené akordy, prostor a živější basová linka.',
    'genreDesc.jazz': 'Chůze basy, swing a odpovědi saxofonu.',
    'genreDesc.smooth-jazz': 'Rhodes, měkká basa a zpěvná saxofonová linka.',
    'genreDesc.funk': 'Šestnáctinové synkopy a rytmická basa.',
    'genreDesc.bossa': 'Nylonová kytara, latinská basa a lehké perkuse.',
    'genreDesc.reggaeton': 'Dembow, krátké kytarové akordy a taneční hook.',
    'genreDesc.afro-house': 'Vrstvené perkuse, mallety a stálý taneční puls.',
    'genreDesc.acoustic': 'Prstová kytara, jemná basa a flétnový motiv.',
    'genreDesc.piano': 'Klavírní motivy, vedení hlasů a přirozená dynamika.',
    'genreDesc.classical': 'Komorní smyčce, otázka a odpověď, kadence.',
    'genreDesc.cinematic': 'Smyčce, klavír a postupně rostoucí orchestrace.',
    'genreDesc.ambient': 'Pomalé harmonické plochy a řídké zvonivé motivy.',
    'genreDesc.chillout': 'Klidný rytmus, dlouhé akordy a prostor.',

    'group.piano': 'Piano',
    'group.chromatic': 'Chromatické perkuse',
    'group.organs': 'Varhany',
    'group.guitars': 'Kytary',
    'group.basses': 'Basy',
    'group.strings': 'Smyčce',
    'group.ensemble': 'Ensemble',
    'group.brass': 'Žestě',
    'group.reeds': 'Dechy',
    'group.flutes': 'Flétny',
    'group.synthLead': 'Synth lead',
    'group.synthPad': 'Synth pad',
    'group.textures': 'Textury',
    'group.ethnic': 'Etnické',
    'group.percussion': 'Perkuse',
    'group.effects': 'Efekty',
    'group.drumKits': 'Bicí sady',
    'group.modernSynth': 'Moderní syntéza',

    'section.intro': 'Úvod',
    'section.theme': 'Téma',
    'section.peak': 'Vrchol',
    'section.outro': 'Závěr',
    'section.themeA': 'Téma A',
    'section.build': 'Gradace',
    'section.drop1': 'Drop I',
    'section.break': 'Nádech',
    'section.themeB': 'Téma B',
    'section.build2': 'Gradace II',
    'section.drop2': 'Drop II',
    'section.prelude': 'Předehra',
    'section.development': 'Rozvinutí',
    'section.return': 'Návrat',
    'section.coda': 'Coda',
    'section.verse1': 'Sloka I',
    'section.preChorus': 'Předrefrén',
    'section.chorus1': 'Refrén I',
    'section.verse2': 'Sloka II',
    'section.bridge': 'Bridge',
    'section.chorus2': 'Refrén II',
  },
};

const GROUP_CS_TO_KEY = {
  'Piano': 'group.piano',
  'Chromatické perkuse': 'group.chromatic',
  'Varhany': 'group.organs',
  'Kytary': 'group.guitars',
  'Basy': 'group.basses',
  'Smyčce': 'group.strings',
  'Ensemble': 'group.ensemble',
  'Žestě': 'group.brass',
  'Dechy': 'group.reeds',
  'Flétny': 'group.flutes',
  'Synth lead': 'group.synthLead',
  'Synth pad': 'group.synthPad',
  'Textury': 'group.textures',
  'Etnické': 'group.ethnic',
  'Perkuse': 'group.percussion',
  'Efekty': 'group.effects',
  'Bicí sady': 'group.drumKits',
  'Moderní syntéza': 'group.modernSynth',
};

const SECTION_CS_TO_KEY = {
  'Úvod': 'section.intro',
  'Téma': 'section.theme',
  'Vrchol': 'section.peak',
  'Závěr': 'section.outro',
  'Téma A': 'section.themeA',
  'Gradace': 'section.build',
  'Drop I': 'section.drop1',
  'Nádech': 'section.break',
  'Téma B': 'section.themeB',
  'Gradace II': 'section.build2',
  'Drop II': 'section.drop2',
  'Předehra': 'section.prelude',
  'Rozvinutí': 'section.development',
  'Návrat': 'section.return',
  'Coda': 'section.coda',
  'Sloka I': 'section.verse1',
  'Předrefrén': 'section.preChorus',
  'Refrén I': 'section.chorus1',
  'Sloka II': 'section.verse2',
  'Bridge': 'section.bridge',
  'Refrén II': 'section.chorus2',
};

const ROLE_CS_TO_KEY = {
  'Bicí': 'role.drums',
  'Basa': 'role.bass',
  'Akordy': 'role.chords',
  'Hlavní melodie': 'role.lead',
  'Odpovědi': 'role.counter',
  'Atmosféra': 'role.pad',
  'Arpeggio': 'role.arp',
  'Přechody': 'role.fx',
};

const BACKEND_CS_TO_EN = {
  'Neplatné ID projektu.': 'Invalid project ID.',
  'Soubor neexistuje.': 'File not found.',
  'Neplatný rozsah.': 'Invalid byte range.',
  'Povolen je pouze místní přístup.': 'Only local access is allowed.',
  'Úloha neexistuje.': 'Job does not exist.',
  'Výsledek zatím není připravený.': 'The result is not ready yet.',
  'Neplatná cesta stopy.': 'Invalid track path.',
  'Neplatná stopa.': 'Invalid track.',
  'Neplatná verze stopy.': 'Invalid track version.',
  'Stopa není dostupná.': 'Track is not available.',
  'Neplatná cesta.': 'Invalid path.',
  'Soubor není přístupný.': 'File is not accessible.',
  'Neplatný export.': 'Invalid export.',
  'Neplatná velikost požadavku.': 'Invalid request size.',
  'Očekáván objekt JSON.': 'Expected a JSON object.',
  'Chybí nastavení seedu.': 'Missing seed settings.',
  'Neplatné nastavení.': 'Invalid settings.',
  'Neplatné ID požadavku.': 'Invalid request ID.',
  'Právě se generuje skladba. Počkejte nebo ji zrušte.': 'A track is already being generated. Please wait or cancel it.',
  'Skládám…': 'Composing…',
  'Úloha už není aktuální.': 'This job is no longer active.',
  'Neznámá akce.': 'Unknown action.',
  'Neplatné ID exportu.': 'Invalid export ID.',
  'Neplatná velikost exportu.': 'Invalid export size.',
  'Jiná úloha už běží.': 'Another job is already running.',
  'Přijímám živý mix…': 'Receiving live mix…',
  'Neplatná metadata exportu.': 'Invalid export metadata.',
  'Nesouhlasí délka exportu.': 'Export duration mismatch.',
  'Přenos mixu byl přerušen.': 'Mix upload was interrupted.',
  'Mix obsahuje neplatné nebo přebuzené vzorky.': 'The mix contains invalid or clipped samples.',
  'Přenos exportu selhal.': 'Export upload failed.',
  'Hotovo': 'Done',
  'Generování bylo zrušeno.': 'Generation was cancelled.',
  'Pracovní data této skladby už nejsou dostupná. Ulož nastavení projektu a skladbu znovu vytvoř.': 'Working data for this track is no longer available. Save the project settings and regenerate the track.',
  'Neznámá stopa.': 'Unknown track.',
  'Nástroj neodpovídá této stopě.': 'This instrument does not match the selected track.',
  'Načítám zvuk stopy…': 'Loading track sound…',
  'Nesouhlasí délka živého mixu.': 'Live mix duration mismatch.',
  'Zapisuji přesný živý mix do WAV…': 'Writing exact live mix to WAV…',
  'Kóduji Opus 160 kb/s…': 'Encoding Opus 160 kbps…',
  'Export je připravený.': 'Export is ready.',
  'FluidSynth se nepodařilo inicializovat.': 'Failed to initialize FluidSynth.',
  'Zvuková banka se nepodařila načíst.': 'Failed to load the sound bank.',
  'FluidSynth render selhal.': 'FluidSynth rendering failed.',
  'Render obsahuje neplatné vzorky.': 'Render contains invalid samples.',
  'Měřím hlasitost a výstupní špičky…': 'Measuring loudness and output peaks…',
  'Zapisuji WAV 24 bit a Opus 160 kb/s…': 'Writing 24-bit WAV and 160 kbps Opus…',
  'Připravuji nástroje a partituru…': 'Preparing instruments and score…',
  'Skladba je připravená.': 'Track is ready.',
  'Knihovna seedů má neplatný formát. Původní soubor zůstal zachovaný.': 'Seed library has an invalid format. The original file was kept intact.',
  'Knihovna je plná (50/50). Nejdřív odstraň některou uloženou položku.': 'Library is full (50/50). Remove a saved item first.',
  'Uložený seed neexistuje.': 'Saved seed does not exist.',
  'Není co obnovit.': 'Nothing to restore.',
  'Knihovna je plná.': 'Library is full.',
};

const BACKEND_EN_TO_CS = Object.fromEntries(Object.entries(BACKEND_CS_TO_EN).map(([cs, en]) => [en, cs]));
Object.assign(BACKEND_EN_TO_CS, {
  'Invalid export path.': 'Neplatná cesta exportu.',
  'Export not found.': 'Export neexistuje.',
  'Project not found.': 'Projekt neexistuje.',
  'Truncated export header.': 'Neúplná hlavička exportu.',
  'Truncated export metadata.': 'Neúplná metadata exportu.',
  'Invalid request body.': 'Neplatné tělo požadavku.',
});

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function loadInitialLang() {
  try {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED.includes(stored)) return stored;
    }
  } catch {
    // Ignore storage errors (e.g. private mode).
  }
  return 'en';
}

let currentLang = loadInitialLang();
const listeners = new Set();

export function getLang() {
  return currentLang;
}

export function onLangChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function t(key, params) {
  const dict = MESSAGES[currentLang] || MESSAGES.en;
  let value = Object.hasOwn(dict, key) ? dict[key] : (Object.hasOwn(MESSAGES.en, key) ? MESSAGES.en[key] : key);
  if (params) {
    value = value.replace(/\{(\w+)\}/g, (match, name) => Object.hasOwn(params, name) ? String(params[name]) : match);
  }
  return value;
}

export function pct(value) {
  return currentLang === 'cs' ? `${value} %` : `${value}%`;
}

export function roleName(roleId, fallback = '') {
  const key = `role.${roleId}`;
  return Object.hasOwn(MESSAGES.en, key) ? t(key) : fallback || roleId;
}

export function familyName(familyId, fallback = '') {
  const key = `family.${familyId}`;
  return Object.hasOwn(MESSAGES.en, key) ? t(key) : fallback || familyId;
}

export function moodName(moodId, fallback = '') {
  const key = `mood.${moodId}`;
  return Object.hasOwn(MESSAGES.en, key) ? t(key) : fallback || moodId;
}

export function genreDescription(genreId, fallback = '') {
  const key = `genreDesc.${genreId}`;
  return Object.hasOwn(MESSAGES.en, key) ? t(key) : fallback;
}

export function groupName(csName) {
  const key = GROUP_CS_TO_KEY[csName];
  return key ? t(key) : csName;
}

export function sourceName(source) {
  if (source === 'Music Forge · vlastní syntéza') return t('source.builtInSynth');
  return source;
}

export function sectionName(csName) {
  const key = SECTION_CS_TO_KEY[csName];
  return key ? t(key) : csName;
}

export function toneLabel(toneKey) {
  return [t(`tone.${toneKey}`), t(`tone.${toneKey}Hint`)];
}

export function translateBackendMessage(message) {
  if (!message) return message;
  const text = String(message);
  if (currentLang === 'cs') {
    if (Object.hasOwn(BACKEND_EN_TO_CS, text)) return BACKEND_EN_TO_CS[text];
    return text;
  }
  if (Object.hasOwn(BACKEND_CS_TO_EN, text)) return BACKEND_CS_TO_EN[text];
  if (text.startsWith('Hotová stopa: ')) {
    const rawRole = text.slice('Hotová stopa: '.length);
    const key = ROLE_CS_TO_KEY[rawRole];
    return `Track ready: ${key ? t(key) : rawRole}`;
  }
  if (text.startsWith('Neplatný preset ')) {
    return `Invalid preset ${text.slice('Neplatný preset '.length)}`;
  }
  return text;
}

export function applyDomTranslations(root) {
  if (typeof document === 'undefined') return;
  const scope = root || document;
  document.documentElement.lang = currentLang;
  document.title = t('app.title');
  for (const el of scope.querySelectorAll('[data-i18n]')) {
    el.textContent = t(el.dataset.i18n);
  }
  for (const el of scope.querySelectorAll('[data-i18n-aria]')) {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  }
  for (const el of scope.querySelectorAll('[data-i18n-title]')) {
    const translated = t(el.dataset.i18nTitle);
    if (el.dataset.resetHint === 'true') {
      el.dataset.resetBaseTitle = translated;
      el.dataset.resetHintLang = t('reset.hoverHint');
      el.setAttribute('title', [translated, el.dataset.resetHintLang].filter(Boolean).join('\n'));
    } else {
      el.setAttribute('title', translated);
    }
  }
  for (const el of scope.querySelectorAll('[data-i18n-placeholder]')) {
    el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
  }
  for (const btn of scope.querySelectorAll('.lang-switch [data-lang]')) {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle('selected', active);
    btn.setAttribute('aria-pressed', String(active));
  }
}

export function setLang(lang, { persist = true, apply = true } = {}) {
  if (!SUPPORTED.includes(lang)) return currentLang;
  const changed = lang !== currentLang;
  currentLang = lang;
  if (persist) {
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors.
    }
  }
  if (apply) applyDomTranslations();
  if (changed) {
    for (const listener of listeners) listener(lang);
    if (typeof window !== 'undefined' && typeof CustomEvent === 'function') {
      window.dispatchEvent(new CustomEvent('mf:langchange', { detail: { lang } }));
    }
  }
  return currentLang;
}

export { MESSAGES };
