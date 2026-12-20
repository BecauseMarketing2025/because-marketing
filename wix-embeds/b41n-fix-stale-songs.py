import sys,re,json
p=sys.argv[1]; s=open(p).read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
# A. shared link: use the newest copy of the song at tap time
rep("takeShared() { const s = shared; shared = null;",
    "takeShared() { const s = shared && (Store.songs.find(x => x.id === shared.id) || shared); shared = null;")
# B. when the live catalog arrives, refresh an open song page that was drawn from the built-in copy
rep("    if (cur) { Object.assign(this.current, cur); }\n    this.visible = this.songs.filter(s => this.matches(s));\n    this.emit('songs');",
    "    if (cur) { Object.assign(this.current, cur); }\n    const svOld = this.svOpen && this.svSong, svNew = svOld && songs.find(s => s.id === svOld.id);\n    const svKey = s => [s.a, s.ly, s.vd, s.mv, s.yt, s.art, s.rd ? +s.rd : ''].join('|');\n    this.visible = this.songs.filter(s => this.matches(s));\n    this.emit('songs');\n    if (svNew && svKey(svNew) !== svKey(svOld) && typeof SongView !== 'undefined') SongView.open(svNew, { keepTab: true });")
# C. beat maps: key on the audio file too, so a replaced MP3 gets a fresh map
rep("const key = s => 'bbm.bm.v1.' + (s.yt || s.id);",
    "const key = s => 'bbm.bm.v1.' + (s.yt || (s.id + '.' + hash(s.a)));")
# D. built-in copy of "Someone Else on the Beach" -> the Dec 20 version
m=re.search(r'const SONGS_BAKED = (\[.*?\]);\n',s,re.S); d=json.loads(m.group(1))
it=[x for x in d if x['_id']=='e0725be3-d955-4972-a138-96f3571573df'][0]
it.update({
 "audio":"wix:audio://v1/d12b1c_d0a85e9c664e450fb45975c2026b6b21.mp3/Someone%20else%20on%20the%20Beach.mp3#duration=209",
 "audioUrl":"https://static.wixstatic.com/mp3/d12b1c_d0a85e9c664e450fb45975c2026b6b21.mp3",
 "video":"wix:video://v1/d12b1c_fec6049d5b6444b38f0ffb223f7db5fe/Someone%20Else%20on%20the%20Beach%20(music%20video).mp4#posterUri=d12b1c_fec6049d5b6444b38f0ffb223f7db5fef000.jpg&posterWidth=1280&posterHeight=720",
 "videoUrl":"https://video.wixstatic.com/video/d12b1c_fec6049d5b6444b38f0ffb223f7db5fe/720p/mp4/file.mp4",
 "lyrics":open('/tmp/song/lyrics.html').read(),"releaseDate":"2026-12-18",
 "appleUrl":"https://music.apple.com/us/album/somewhere-else-on-the-beach/6849221302?i=6849221303"})
s=s[:m.start(1)]+json.dumps(d,ensure_ascii=False)+s[m.end(1):]
open(p,'w').write(s); print('ok',len(s))
