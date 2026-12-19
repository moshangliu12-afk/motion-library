# 3D 模型目录（Objaverse，约 80 万个）

给 three.js 镜头找现成 3D 模型：手表、手机、汽车、机器人、人物动作……比用代码拼几何体真实得多。

## 找模型
```sh
python find_model.py 手表                      # 中文常用道具会自动转英文
python find_model.py "sports car" --limit 20
python find_model.py robot --animated          # 只要自带动画的
python find_model.py --get <uid> -o 工程/assets/models/
```
首次运行下载目录（约 208MB，来自江小道动效素材库整理的 SQLite，按固定提交校验），之后离线查。预览页：`https://sketchfab.com/3d-models/<uid>`。

## 授权（每个模型单独看）
- 默认只列可商用：CC BY 4.0（约 70 万个，成片要署名作者）、CC BY-SA、CC0。
- `--license all` 才会列出禁止商用的 by-nc / by-nc-sa。
- `--get` 会同时写 `<uid>.CREDIT.txt`，里面有署名原文，放进视频简介或片尾。

## 放进镜头
`three-loader/model3d.js`：three.js r170 + GLTFLoader，灯光、雾、渐隐地面和猫学长 stage3d.js 一致，用 `S3D.put` 合成到 2D 画布。
```js
await M3D.load('w','assets/models/old_wrist_watch.glb',{size:4,focus:'body_r_low_Clock_mat_0',lift:3.5});
const c=M3D.render({id:'w',rx:1.1,ry:.1,cam:{d:8,pitch:.3,ty:3.5},nodes:{minute:{ry:1.2},second:{ry:.5}}});
S3D.put(ctx,c,1,.3);
```
- `focus`：以某个部件为中心和尺寸基准（表头居中，表带出画）。
- `nodes`：按节点名单独转部件（指针、车轮、门）；节点名写错会报错并列出可用名。
- `anim`：模型自带动画播放到第几秒。

## 例子
`examples/watch_shot.html`：4 秒手表推近 + 指针走动（2026-12-19 在猫学长 v4.4 副本里试跑通过，预览 `watch_shot_preview.mp4`）。
模型 "Old Wrist Watch DH" by TwilightFox, CC BY 4.0。
