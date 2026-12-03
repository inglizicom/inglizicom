// sound.tsx — voice, music bed and SFX cues. Each cue fires 2 frames before
// its second so the sound lands with (not after) the visual.
import React from "react";
import { Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";

export type Sfx = [number, string, number]; // [second, file in public/sfx, volume]

export const SoundBed: React.FC<{
  voice: string; sfx: Sfx[]; musicPeak?: [number, number]; music?: string; musicLevel?: number;
}> = ({ voice, sfx, musicPeak, music = "music.wav", musicLevel = 0.16 }) => {
    const { fps, durationInFrames } = useVideoConfig();
    const [swellAt, swellTo] = musicPeak ?? [durationInFrames / fps, musicLevel];
    return (
      <>
        <Audio src={staticFile(voice)} />
        <Audio src={staticFile(music)} volume={(f) => interpolate(
          f, [0, 10, Math.max(11, (swellAt - 3) * fps), Math.max(12, swellAt * fps)], [0, musicLevel, musicLevel, swellTo],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
        {sfx.map(([s, file, vol], i) => (
          <Sequence key={i} from={Math.max(0, Math.round(s * fps) - 2)} durationInFrames={Math.round(2 * fps)} layout="none">
            <Audio src={staticFile(`sfx/${file}.wav`)} volume={vol} />
          </Sequence>
        ))}
      </>
    );
  };
