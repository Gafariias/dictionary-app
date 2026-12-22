import type { DictionaryEntry } from "../types/dictionary";
import MeaningSection from "./MeaningSection";
import PlayButton from "./Playbutton";

export default function WorldEntry({entry, onSearch}: {entry: DictionaryEntry, onSearch: (word: string) => void}) {
    const audio = entry.phonetics.find((p) => p.audio)?.audio;
    console.log(entry)
    
    return (
        <section>
            <header className="flex items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-4xl font-bold sm:text-5xl">{entry.word}</h1>
                    <h2 className="text-lg text-neutral-tertiary text-text-strong">{entry.phonetic}</h2>
                </div>

                {audio && <PlayButton key={audio} src={audio} word={entry.word} />}
            </header>

            {entry.meanings.map((meaning, index) => (
              <MeaningSection key={index} meaning={meaning} onSearch={onSearch} />
            ))}

            <hr className="border-1"/>
        </section>
    )
}