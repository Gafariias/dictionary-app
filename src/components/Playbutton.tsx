import { useRef, useState } from "react";
import PlayIcon from "../assets/icons/icon-play.svg?react";

export default function PlayButton({src, word}: {src: string, word: string}) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [failed, setFailed] = useState(false);

    function play() {
        const audio = audioRef.current;
        if (!audio) return;
        if (failed) audio.load();
        setFailed(false);
        audio.currentTime = 0;
        audio.play().catch(() => setFailed(true));
    }
    
    return(
        <>
            <audio ref={audioRef} src={src} preload="none" />
            <button
                type="button"
                onClick={play}
                aria-label={`Play pronunciation of ${word}`}
                className="group shrink-0 cursor-pointer rounded-full focus-visible:outline-player"
            >
                <PlayIcon
                    aria-hidden="true"
                    className="size-12 sm:size-18 [&_circle]:transition-opacity [&_path]:transition-[fill] group-hover:[&_circle]:opacity-100 group-hover:[&_path]:fill-white"
                />
            </button>
        </>
    )
}