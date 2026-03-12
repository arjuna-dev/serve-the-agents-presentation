---
name: voicefx-ffmpeg
description: Apply funny voice effects to audio files using ffmpeg filters.
homepage: https://ffmpeg.org
metadata:
  {
    "openclaw":
      {
        "emoji": "🎙️",
        "requires": { "bins": ["ffmpeg"] },
        "install":
          [
            {
              "id": "brew",
              "kind": "brew",
              "formula": "ffmpeg",
              "bins": ["ffmpeg"],
              "label": "Install ffmpeg (brew)",
            },
            {
              "id": "apt",
              "kind": "download",
              "url": "https://ffmpeg.org/download.html",
              "label": "Install ffmpeg (see downloads)",
            },
          ],
      },
  }
---

# voicefx-ffmpeg

Use `ffmpeg` to apply voice effects to an input audio file and write an output audio file.

## Inputs and outputs

Preferred workflow
• Convert the voice note to wav first for predictable results
• Produce wav for processing, then export to your desired format (m4a, mp3, ogg)

Example convert
• `ffmpeg -i in.m4a in.wav`
• `ffmpeg -i out.wav out.m4a`

## Core effects

### Chipmunk (higher pitch, similar duration)

Preset
• `ffmpeg -i in.wav -af "asetrate=44100*1.33,atempo=1/1.33,aresample=44100" out_chipmunk.wav`

Notes
• Increase 1.33 to 1.4 for more extreme
• If atempo errors, keep atempo within 0.5 to 2.0 and chain multiple atempo filters if needed

### Deep voice (lower pitch, similar duration)

Preset
• `ffmpeg -i in.wav -af "asetrate=44100*0.75,atempo=1/0.75,aresample=44100" out_deep.wav`

### Robot (metallic, ring mod style)

Preset
• `ffmpeg -i in.wav -af "tremolo=f=80:d=0.9" out_robot.wav`

Optional extra bite
• `ffmpeg -i in.wav -af "tremolo=f=80:d=0.9,acrusher=bits=6:mode=log" out_robot_crush.wav`

### Echo

Preset
• `ffmpeg -i in.wav -af "aecho=0.8:0.9:60:0.4" out_echo.wav`

Tweak ideas
• Larger delay and lower decay gives a cavern feel
• Smaller delay gives slapback

### Telephone (thin, lo fi band limited)

Preset
• `ffmpeg -i in.wav -af "highpass=f=300,lowpass=f=3400" out_telephone.wav`

Optional grit
• `ffmpeg -i in.wav -af "highpass=f=300,lowpass=f=3400,acrusher=bits=8" out_telephone_grit.wav`

### Tremolo (wobble)

Preset
• `ffmpeg -i in.wav -af "tremolo=f=7:d=0.7" out_tremolo.wav`

### Flanger (sci fi sweep)

Preset
• `ffmpeg -i in.wav -af "flanger" out_flanger.wav`

### Bitcrush (8 bit style)

Preset
• `ffmpeg -i in.wav -af "acrusher=bits=6:mode=log" out_bitcrush.wav`

### Vibrato (cartoon wobble)

Preset
• `ffmpeg -i in.wav -af "vibrato=f=6:d=0.7" out_vibrato.wav`

### Chorus (thick, dreamy doubling)

Preset
• `ffmpeg -i in.wav -af "chorus=0.7:0.9:55:0.4:0.25:2" out_chorus.wav`

## Stacking effects

You can combine filters with commas inside one `-af` string.

Examples
• Chipmunk plus chorus  
 `ffmpeg -i in.wav -af "asetrate=44100*1.33,atempo=1/1.33,aresample=44100,chorus=0.7:0.9:55:0.4:0.25:2" out_chipmunk_chorus.wav`

• Telephone plus echo  
 `ffmpeg -i in.wav -af "highpass=f=300,lowpass=f=3400,aecho=0.8:0.9:50:0.35" out_phone_echo.wav`

## Tips

• Always write to a new output path, never overwrite the input
• If the input sample rate is not 44100, either resample first or replace 44100 with the real sample rate
• For voice notes that are not wav, convert to wav before applying effects
• If an effect sounds too extreme, reduce the numbers rather than adding more filters