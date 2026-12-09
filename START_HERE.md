# 给 Agent 的开场说明（先读这个）

这是一整套「从一个主题做出知识讲解视频」的技能包（xiaopu-motion-generator，MIT）。
画面用 Remotion 代码逐帧画，人声用 Fish Audio，最后在本机用 ffmpeg 渲染成片。

## Agent 第一步
1. 把本文件夹当作 skill 目录：`export SK="$(pwd)"`。
2. 完整读一遍 `SKILL.md`，按里面的十一个环节走：主题 → 脚本 → 口播稿+人声 → 风格帧 → 分镜 → 小样 → 分镜片段 → 样片 → 音乐 → 音效 → 成片。每个环节交付后停下来等用户说「行」。
3. 跑环境自检：`bash "$SK/scripts/doctor.sh"`，缺什么装什么（Node ≥18、ffmpeg、Python 3.9+ 和 `pip3 install numpy pillow jieba`）。
4. 新项目从 `template/` 复制出来，不要直接改模板。

## 声音（Fish Audio）
- 需要两个环境变量，只从环境读，不要写进文件、不要打印：
  - `FISH_API_KEY`：Fish Audio 后台的 API Key
  - `FISH_VOICE_ID`：用户自己的音色模型 ID，本包默认 `1c47c9d5829e4f268f644de567cc6131`（已写在 .env.example）
- 合成命令见 SKILL.md 第 3 环节：`python3 "$SK/scripts/tts.py" --proj <proj> --voice "$FISH_VOICE_ID" --check`

## 字幕时间码、配乐、音效
- 有 `ELEVENLABS_API_KEY`：按 SKILL.md 默认走。
- 没有：逐字时间码用 whisper 的 word timestamps，转成 `public/voice/check/<段id>.scribe.json`（`words: [{text, type:"word", start, end}]`）；配乐用现成曲子；音效用模板自带的合成音效。

## 规矩
- 人声是 AI 合成，发布时声明「内容由 AI 生成」（references/compliance.md）。
- Remotion 对个人和小团队免费，公司规模大了需要买授权。
- `template/public/library/props` 的道具图不要单独拿去做图库。
