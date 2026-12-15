# Mede os tempos das linhas da letra: transcreve o áudio (16 kHz mono) em janelas curtas com Whisper small (sherpa-onnx).
# Uso: ffmpeg -i audio/x.wav -ac 1 -ar 16000 /tmp/x16.wav && python3 transcrever-janelas.py /tmp/x16.wav 2 0.2 saida.json
# Precisa da pasta sherpa-onnx-whisper-small/ (modelo) na pasta atual e de: pip install sherpa-onnx soundfile
import sherpa_onnx, soundfile as sf, sys, json, time
d='sherpa-onnx-whisper-small/'
rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'small-encoder.int8.onnx',decoder=d+'small-decoder.int8.onnx',tokens=d+'small-tokens.txt',language='pt',task='transcribe',num_threads=2)
x,sr=sf.read(sys.argv[1],dtype='float32'); win=float(sys.argv[2]); hop=float(sys.argv[3]); out=[]
t=0.0; t0=time.time()
while t<len(x)/sr-0.5:
    s=rec.create_stream(); s.accept_waveform(sr,x[int(t*sr):int((t+win)*sr)]); rec.decode_stream(s)
    r=s.result; out.append((round(t,2),r.text.strip(), list(getattr(r,'timestamps',[]) or [])[:3]))
    print(f'{t:5.1f} {r.text.strip()}', flush=True); t+=hop
json.dump(out,open(sys.argv[4],'w'),ensure_ascii=False); print('secs',time.time()-t0)
