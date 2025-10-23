import { useState, useRef, useCallback, useEffect } from 'react';

// --- Audio Helper Functions ---

// Decodes a base64 string into a Uint8Array.
function decode(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

// Decodes raw PCM audio data into an AudioBuffer for playback.
async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const useAudioPlayer = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentlyPlayingId, setCurrentlyPlayingId] = useState<number | null>(null);

    const audioContextRef = useRef<AudioContext | null>(null);
    const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
    const audioBufferCache = useRef<Map<number, AudioBuffer>>(new Map());

    const stopAudio = useCallback(() => {
        if (sourceNodeRef.current) {
            sourceNodeRef.current.stop();
            sourceNodeRef.current.onended = null; // Prevent onended from firing on manual stop
            sourceNodeRef.current = null;
        }
        setIsPlaying(false);
        setCurrentlyPlayingId(null);
    }, []);

    const playAudio = useCallback(async (base64Audio: string, id: number) => {
        if (isPlaying && currentlyPlayingId === id) {
            stopAudio();
            return;
        }

        if (isPlaying) {
            stopAudio();
        }

        // Allow stopping audio by passing an empty string
        if (!base64Audio) return;

        try {
            if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
                audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            }
            if (audioContextRef.current.state === 'suspended') {
                await audioContextRef.current.resume();
            }

            let audioBuffer = audioBufferCache.current.get(id);

            if (!audioBuffer) {
                const audioBytes = decode(base64Audio);
                audioBuffer = await decodeAudioData(audioBytes, audioContextRef.current, 24000, 1);
                audioBufferCache.current.set(id, audioBuffer);
            }

            const source = audioContextRef.current.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(audioContextRef.current.destination);
            source.onended = () => {
                if (sourceNodeRef.current === source) {
                    setIsPlaying(false);
                    setCurrentlyPlayingId(null);
                    sourceNodeRef.current = null;
                }
            };
            source.start();
            sourceNodeRef.current = source;
            setIsPlaying(true);
            setCurrentlyPlayingId(id);
        } catch (error) {
            console.error("Error playing audio:", error);
            setIsPlaying(false);
            setCurrentlyPlayingId(null);
        }
    }, [isPlaying, currentlyPlayingId, stopAudio]);

    useEffect(() => {
        return () => {
            stopAudio();
            if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
                audioContextRef.current.close();
            }
        };
    }, [stopAudio]);

    return { playAudio, stopAudio, isPlaying, currentlyPlayingId };
};