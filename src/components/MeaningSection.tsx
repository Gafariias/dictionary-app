import type { Meaning } from "../types/dictionary";

type MeaningSectionProps = {
    meaning: Meaning;
    onSearch: (word: string) => void;
}

export default function MeaningSection({ meaning, onSearch }: MeaningSectionProps) {
    const { partOfSpeech, definitions } = meaning;
    const synonyms = [...new Set(meaning.synonyms)];

    return(
        <section className="flex flex-col my-4">
            <div className="flex items-center gap-8">
                <h2 className="text-lg font-bold italic sm:text-2xl">{partOfSpeech}</h2>
                <span aria-hidden="true" className="h-px flex-1 bg-horizontal-line" />
            </div>

            <h3 className="text-text-subtle sm:text-xl my-2">Meaning</h3>

            <ul className="flex list-disc flex-col gap-3 pl-5 marker:text-text-highlight mb-4">
                {definitions.map((item, index) => (
                    <li key={index} className="pl-2">
                        <p>{item.definition}</p>
                        {item.example && (
                            <p className="mt-2 text-text-subtle">“{item.example}”</p>
                        )}
                    </li>
                ))}
            </ul>

            {synonyms.length > 0 && (
                <div className="flex gap-6">
                    <h3 className="text-text-subtle sm:text-xl">Synonyms</h3>
                    <ul className="flex flex-wrap gap-x-4 gap-y-1">
                        {synonyms.map((synonym) => (
                            <li key={synonym}>
                                <button
                                    type="button"
                                    onClick={() => onSearch(synonym)}
                                    className="cursor-pointer font-bold text-text-highlight hover:underline sm:text-xl"
                                >
                                    {synonym}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </section>
    )
}