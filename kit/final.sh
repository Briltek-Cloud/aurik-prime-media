# usage: final.sh in.mp4 mix.wav out.mp4 maxrate bufsize
J=$(ffmpeg -hide_banner -i $2 -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
I=$(echo "$J"|python3 -c "import json,sys;d=json.load(sys.stdin);print(f\"measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}\")")
ffmpeg -y -loglevel error -i $1 -i $2 -map 0:v -map 1:a -c:v libx264 -preset slow -tune animation -crf ${CRF:-24} -maxrate $4 -bufsize $5 -profile:v high -level 4.1 -pix_fmt yuv420p -g 60 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -af "loudnorm=I=-14:TP=-1.5:LRA=11:$I,aresample=48000" -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -shortest $3
ls -la $3; ffmpeg -hide_banner -i $3 -af ebur128=peak=true -f null - 2>&1 | grep -A20 Summary | grep -E " I:|Peak:"
