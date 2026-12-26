// node suara.js <folder>: narasi ElevenLabs + waktu tiap huruf. API key disisipkan oleh proxy environment.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const dir=path.resolve(process.argv[2]),text=fs.readFileSync(path.join(dir,'naskah.txt'),'utf8').trim();
const VOICE='0dLja7W5stfR8syCuIuz'; // Pangestu Rahmat N
const out=execFileSync('curl',['-sS','--fail-with-body','-m','90','-H','Content-Type: application/json','-d',
 JSON.stringify({text,model_id:'eleven_multilingual_v2'}),
 `https://api.elevenlabs.io/v1/text-to-speech/${VOICE}/with-timestamps?output_format=mp3_44100_128`],{maxBuffer:1e9});
const r=JSON.parse(out);
fs.writeFileSync(path.join(dir,'suara.mp3'),Buffer.from(r.audio_base64,'base64'));
const a=r.alignment;
fs.writeFileSync(path.join(dir,'waktu.json'),JSON.stringify({text:a.characters.join(''),start:a.character_start_times_seconds,end:a.character_end_times_seconds}));
console.log('durasi narasi',a.character_end_times_seconds.at(-1));
