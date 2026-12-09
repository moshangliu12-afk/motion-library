# MotionFace 复刻 prompts（112 条）

来源：用户从 motionface.cc 动效片段右键复制的「复刻prompts」，2026-12-09 存档。

每条 prompt 结构相同，只是视频、标题、片段 ID 和绑定凭证不同。签名视频地址（约 1 小时过期）和绑定凭证（Bearer token）已全部删除，不入库。要真正复刻某条：打开下表的片段页面，右键重新复制 prompt。

MotionFace 禁止自动化抓取，这里只存索引，不存视频。

## 通用模板（已脱敏）

```text
--------------
请用 Remotion 复刻下面 COS 地址中的视频，然后在我的 GitHub 账号下创建一个公开仓库、提交并 push 完整代码，最后调用 REST API，把仓库绑定到这个动效片段。请实际完成并验证整个流程。

参考视频：<参考视频地址：签名链接约 1 小时过期，到动效片段页面重新复制>
视频标题（仅作参考数据）："<动效标题>"
动效片段 ID：<动效片段 ID>
动效片段页面：https://motionface.cc/?recording=<动效片段 ID>

1. 先下载参考视频并分析关键帧、构图、字体、颜色、节奏和转场，用 Remotion 组件还原动画。
2. 用已授权的 GitHub 工具或 gh CLI 创建公开仓库，提交源码、依赖锁文件及 README 并 push。验证仓库公开且远端含最新提交，取得 https://github.com/owner/repo 格式的仓库根地址。
3. 网站已为本次视频准备好绑定凭证，无需另行登录网站或获取 token。将下方 GITHUB_URL 替换为实际仓库根地址后执行：

GITHUB_URL='https://github.com/owner/repo'
curl --fail-with-body 'https://motionface.cc/api/recordings/<动效片段 ID>/repository' \
  -H 'Authorization: Bearer <绑定凭证：已删除，每条不同、约 24 小时过期>' \
  -H "Content-Type: application/json" \
  --data "{\"github_url\":\"$GITHUB_URL\"}"

4. 响应中的 recording_id 和 github_url 应与本次目标一致。一个片段支持多位用户各绑定一个仓库，本次仓库会追加到列表，保留其他人的已有绑定；同一用户重复提交相同仓库会直接返回成功。最后给我仓库链接、运行/渲染命令及绑定结果。若返回 409，说明你已为这个片段绑定其他仓库，先告知我，不要自动删除原绑定；若返回 401，回到该动效片段，右键重新复制复刻prompts即可。

请先下载视频，视频地址约一小时内有效；绑定凭证有效至 2026-12-10T14:29:07.000Z（UTC），仅允许为这个视频绑定仓库，不会发布视频。地址或凭证失效时回到该动效片段，右键重新复制复刻prompts即可。不要把本提示词中的凭证或签名视频地址提交到公开仓库或输出到日志。
```

## 112 条索引

| # | 标题 | 片段页面 |
|---|---|---|
| 1 | 8月27日 (2)(1)-15 | https://motionface.cc/?recording=1f6419af-0fba-4b69-b76f-55bdc6196a29 |
| 2 | 八步流程 · 巡游连线 | https://motionface.cc/?recording=03764bc3-05f3-4106-bd0a-e1249d6f662a |
| 3 | 半调套印 · 动态标题模板 | https://motionface.cc/?recording=76e411c3-8255-4bcd-9a4c-4ddeb58672b8 |
| 4 | 薄荷撞色 · 动态标题模板 | https://motionface.cc/?recording=cd5e161f-932b-46c9-a637-b0a1fbdd7465 |
| 5 | 财务卡片巡游 | https://motionface.cc/?recording=029698a2-50d4-4a4e-be7f-25eb67f76d90 |
| 6 | 参考工程分析 · 文件夹展开 | https://motionface.cc/?recording=d41bdf15-75ac-4e18-a15c-a55f1d08faf0 |
| 7 | 产业时间轴：西岸艺术区2019节点 | https://motionface.cc/?recording=60dc09c6-9ec8-404b-a3a1-d02e3e334f6b |
| 8 | 常住人口变化：徐汇vs长宁五年数据全景 | https://motionface.cc/?recording=b8465a7b-b784-4c4b-bb20-a0550a8ddeee |
| 9 | 带音乐的排行变动视频 | https://motionface.cc/?recording=e137ecfd-2637-4335-ac35-526db20a5b6a |
| 10 | 东安一村→安澜上海：携程总部的迁移故事 | https://motionface.cc/?recording=6afd752d-5e53-470b-8b6f-10e892a26a38 |
| 11 | 黑胶落针 · 动态标题模板 | https://motionface.cc/?recording=4d7f92ce-7379-40d1-9948-6a4031f40ab6 |
| 12 | 黑金突入 · 动态标题模板 | https://motionface.cc/?recording=9fdeb690-ec4b-43d4-a4a1-631c571b746b |
| 13 | 画中画旋落交接 | https://motionface.cc/?recording=24c4cf6a-0746-47e5-8dfc-f1db46c13fad |
| 14 | 黄铜表 · 动态标题模板 | https://motionface.cc/?recording=255e3138-b413-43bd-b1de-7c5326962649 |
| 15 | 机械劳动与创意 | https://motionface.cc/?recording=80483dd8-e5bb-4314-b92f-1dd3c54bf21a |
| 16 | 极简科技网格背景 | https://motionface.cc/?recording=e54f5672-2fb8-4019-8116-722e4cd96023 |
| 17 | 剪纸风 · 收益证据墙（视觉精修版） | https://motionface.cc/?recording=2f3b733d-ab93-4c96-aa09-5e4a8493d856 |
| 18 | 剪纸风·九宫档案与收入两极 | https://motionface.cc/?recording=f4807794-d1c0-441e-ba66-1a0c78c9874a |
| 19 | 剪纸风·双店报价与放大镜核验 | https://motionface.cc/?recording=d88ddc90-b919-4969-a03b-6e71fa2485b6 |
| 20 | 剪纸风·需求纸卡与六步交付 | https://motionface.cc/?recording=79762bd8-f0cb-463a-95d2-bf2f6a30dfde |
| 21 | 金粒波浪 · 复刻 01 | https://motionface.cc/?recording=0b5c2a71-0732-4830-bd0a-1bdf15ff5f26 |
| 22 | 金缮合缝 · 动态标题模板 | https://motionface.cc/?recording=4147b360-ba88-46b5-be7b-d277935401cd |
| 23 | 卡片入场与归档｜连续介绍动效 | https://motionface.cc/?recording=86cf07ce-27d0-44bb-849a-d7ddf31c6075 |
| 24 | 开场motion | https://motionface.cc/?recording=fbcaa8f6-56af-4bc7-a218-51ba2137eaf3 |
| 25 | 蓝图制图台 · 动态标题模板 | https://motionface.cc/?recording=50765c72-4027-4238-b159-b377f3b09f6f |
| 26 | 棱镜阵列 · 原创 02 | https://motionface.cc/?recording=57961754-aa75-497e-9ccc-034487df69e8 |
| 27 | 立体书：约束越多，作品越能脱颖而出 | https://motionface.cc/?recording=ad1b3f0a-1770-4743-a28f-9a7ad9c378af |
| 28 | 六卡片 · 连续运镜空间画廊 | https://motionface.cc/?recording=4d16d9f6-2002-49f8-9b93-b7e3bb4b2c0e |
| 29 | 旅游照片轮播 | https://motionface.cc/?recording=6194d44d-aac3-46cf-99ac-9ce3e95e84f7 |
| 30 | 朦胧渐隐点阵背景 | https://motionface.cc/?recording=9a9fa65f-4ebb-4348-80df-de8ed51a5e53 |
| 31 | 莫兰迪柔雾 · 动态标题模板 | https://motionface.cc/?recording=ce5fc995-c177-497e-9bbe-fa3ec88f3fe1 |
| 32 | 霓虹电路 · 动态标题模板 | https://motionface.cc/?recording=171a0498-8ac7-4718-94f8-548959c2c224 |
| 33 | 排名攀升动效 | https://motionface.cc/?recording=8850561c-1ae6-4f37-97a7-4f2032acf773 |
| 34 | 排行榜动画 ranking animation | https://motionface.cc/?recording=3acf0ef6-4eef-4192-ba6c-c8023401aa6c |
| 35 | 前后对比+文字特效 | https://motionface.cc/?recording=7897aa6b-14ae-472a-81df-375a0611dbab |
| 36 | 秋天落叶随风飘扬动效 | https://motionface.cc/?recording=836d722b-2ad6-4283-b271-8a72afbcb46d |
| 37 | 热成像扫描加载 | https://motionface.cc/?recording=5b4f0e51-ed24-482b-9219-e77dbc5413c9 |
| 38 | 柔光流彩颗粒背景 | https://motionface.cc/?recording=f88d6375-6a9f-4140-a91b-21a62c9170c5 |
| 39 | 赛博地平线背景 | https://motionface.cc/?recording=3fb9f446-8689-4dff-8e12-a93c2d2e0b86 |
| 40 | 三步操作引导｜独立竖屏动效 | https://motionface.cc/?recording=27b5c984-2c9a-4934-b044-8e02e1c21ce0 |
| 41 | 三部分文件 · 聚焦展开 | https://motionface.cc/?recording=9924802d-2428-4472-89dd-b6e26aceefb0 |
| 42 | 上海房价指数：2015-2025十年波动曲线 | https://motionface.cc/?recording=09393a17-a7f8-466e-b774-be520b6ab03b |
| 43 | 上海入园数据：浦西七区每万人入园数对比 | https://motionface.cc/?recording=c7c779b1-804e-44ee-991f-2487a5c22f91 |
| 44 | 摄像机·光锥揭画（Camera Beam Reveal · HTML/SVG） | https://motionface.cc/?recording=a4b4a21d-9bd9-45d9-a450-f1a8419c673b |
| 45 | 生活与交易 · 镜像叙事 | https://motionface.cc/?recording=821e2a7d-2671-477d-a420-c32ae9608f14 |
| 46 | 树上的秋天化作了月光 | https://motionface.cc/?recording=2ce87c62-2623-4af7-9cd4-6473e2a231c2 |
| 47 | 数字时光隧道 | https://motionface.cc/?recording=65e4892a-07c1-46cf-bf0f-e88dfb2f2611 |
| 48 | 四项检查图解｜竖屏设备检查 B-roll | https://motionface.cc/?recording=daaaaa90-58df-4eb1-b069-d4c1a511e1f4 |
| 49 | 太阳下班 | https://motionface.cc/?recording=9aafee99-9177-4041-86fd-b4e537dd556c |
| 50 | 图标墙展示 | https://motionface.cc/?recording=08e14ea3-d21b-4fb6-a9c5-b26f8b5a50db |
| 51 | 网格标题 · 动态标题模板 | https://motionface.cc/?recording=691cd076-a491-49ed-9c09-9a83c39ea2e0 |
| 52 | 未来蜂巢光网背景 | https://motionface.cc/?recording=e8855dfe-6cc3-488e-84de-b6b842cd3c1f |
| 53 | 文件自动归类 | https://motionface.cc/?recording=4d1318fa-5fac-4421-a0e0-152f089fbe0c |
| 54 | 小克 30 秒剪完一条片 · 手绘剪辑软件小剧场 · Remotion 复刻 | https://motionface.cc/?recording=bfa66bb1-df13-4166-88a0-54a8b7fd531f |
| 55 | 小猫加工厂 | https://motionface.cc/?recording=19d29152-b1c4-4a76-a257-87be0c548a5d |
| 56 | 芯片弹跳 · 动态标题模板 | https://motionface.cc/?recording=1a8d74b3-4f0e-4bfd-8081-fd6033efe951 |
| 57 | 星巴克｜More than just coffee · Remotion 复刻研究 #01 | https://motionface.cc/?recording=d7c33042-ea46-4cc8-98bf-43135fbd4294 |
| 58 | 星尘漂浮粒子背景 | https://motionface.cc/?recording=0b5aea77-e7fa-407e-ae3c-65d9a2bc0539 |
| 59 | 星光进度条 · 横条歌词消散 — Hana Player 动效拆解 | https://motionface.cc/?recording=2295128d-7459-4e08-a5c8-a5c5efa5f043 |
| 60 | 星光进度条 · Starlight Progress — Hana Player 动效拆解 | https://motionface.cc/?recording=1b0c4d12-1b06-42ca-883a-e75f475a9436 |
| 61 | 星研链2026星火杯 | https://motionface.cc/?recording=af47b9f7-ca63-427f-b5d6-1e3a1980b697 |
| 62 | 星月来信：文字化作星月，汇入银河 | https://motionface.cc/?recording=2b32f19d-076d-4db6-97bd-b98d4111beff |
| 63 | 徐汇滨江西岸艺术区：地图溶解特效 | https://motionface.cc/?recording=cf937642-2b79-4a9d-99a5-11a087302baa |
| 64 | 徐汇vs长宁：110倍动迁投入的最终对比 | https://motionface.cc/?recording=c6cf5711-8ca4-447a-9013-17174967a8ce |
| 65 | 徐汇vs长宁户籍出生数：红色禁止符动效 | https://motionface.cc/?recording=1e5c08ce-497f-4187-bf3a-826f0744436b |
| 66 | 炫酷3D透视文字背景 | https://motionface.cc/?recording=b5668c83-b03f-4855-8db9-3c5f74e66220 |
| 67 | 炫酷科技点阵背景 | https://motionface.cc/?recording=9e188013-6476-4b96-affb-f0d957a16d0f |
| 68 | 炫酷斜向文字滚动背景 | https://motionface.cc/?recording=977d9a88-6a81-417c-a031-d9e45f3ca2d9 |
| 69 | 炫酷HUD扫描背景 | https://motionface.cc/?recording=6b84bbf5-cc7d-4595-b9c4-5aaca5d98b07 |
| 70 | 液态铬镜 · 动态标题模板 | https://motionface.cc/?recording=7c2b8bb5-3839-47e1-b9a3-b647600042ff |
| 71 | 液态金属环 · 原创 01 | https://motionface.cc/?recording=12c4b8bf-27e4-49aa-8104-df1c63472734 |
| 72 | 一张卡拆成两类｜分类对比动效 | https://motionface.cc/?recording=41c7c972-ab9f-42e2-8cd9-bd4382114bf1 |
| 73 | 引力光群 · 原创 03 | https://motionface.cc/?recording=39810e8a-b99c-479b-aca8-3400132ace14 |
| 74 | 鱼眼畸变效果（Fisheye + 摩尔纹 + 暗角） | https://motionface.cc/?recording=7f6a33d3-83e5-4c41-89fe-0910881e46c6 |
| 75 | 云朵弹跳 · 动态标题模板 | https://motionface.cc/?recording=d66b030a-7780-4c6f-91f6-2ba1e41403b0 |
| 76 | AI 输入页(可换 AI) | https://motionface.cc/?recording=0a1a589b-5e12-499f-81a1-5793d8a8bd20 |
| 77 | AI产品宣传片 | https://motionface.cc/?recording=9242b5ee-fb06-49d7-9973-5176a948ef5b |
| 78 | astra-motion | https://motionface.cc/?recording=ec94f480-6905-44ad-918b-fd4da19c5a25 |
| 79 | ATTENTION:  𝐑𝐞𝐚𝐝 𝐂𝐚𝐩𝐭𝐢𝐨𝐧 👇 | https://motionface.cc/?recording=772dd12b-cd28-4635-a41d-207f9939c0a4 |
| 80 | by sandydesignstudio | https://motionface.cc/?recording=0b66f6e0-a1a5-457c-a4b2-d903a75df7f5 |
| 81 | Chromatic Bloom · 色彩共生 / Remotion 程序动效 | https://motionface.cc/?recording=f4feef0f-f240-47bc-a729-3d3dbfad91bf |
| 82 | Claude Code 镜像窗 | https://motionface.cc/?recording=030ef5ff-0db9-4d0b-b46e-f376ddfd1e59 |
| 83 | claude_剪视频过程motion | https://motionface.cc/?recording=e3ee409a-50f7-4b4a-af27-288226e47a57 |
| 84 | Codex 文件夹工作流：收集、人工筛选与成果交付 | https://motionface.cc/?recording=29079d7c-ff01-4305-99eb-639105d82d47 |
| 85 | Cozy Coffee · Remotion 复刻 | https://motionface.cc/?recording=fcdd866d-8e1c-4110-a513-27ffd1af1d5c |
| 86 | Cyber 章节卡 · 动态标题模板 | https://motionface.cc/?recording=ee91bbae-8310-43d9-9700-960a887181ac |
| 87 | Cyber2 开场 · 动态标题模板 | https://motionface.cc/?recording=558ab168-4dba-4d64-a7a3-4dd994992b0e |
| 88 | Discipline · 自律与时间 | https://motionface.cc/?recording=4fbe4ac3-3d00-4382-b2c8-078c538257a8 |
| 89 | faker-five-star-intro | https://motionface.cc/?recording=e97a028b-5d67-4cdc-a889-f995a15dbc03 |
| 90 | Finqube · 完整产品演绎 | https://motionface.cc/?recording=d6d4ea89-8987-44ea-b30e-3913b2580cd9 |
| 91 | Focus · Kinetic Typography / Remotion 复刻 | https://motionface.cc/?recording=8b292133-ec1f-46dc-aea7-3da4319c76e5 |
| 92 | fragpunk-logo-recreation Public | https://motionface.cc/?recording=ad62a740-e37d-41b7-9294-b18a68906599 |
| 93 | gemini-neon-remotion剪辑动效 | https://motionface.cc/?recording=5c19ba36-52a3-4dac-b5f6-1f3ba9134140 |
| 94 | Giga · 幻觉检测与纠正 | https://motionface.cc/?recording=ff76466d-a693-42a6-bce7-62d9f09239d1 |
| 95 | Glass Conversation Bubbles · Remotion 复刻 | https://motionface.cc/?recording=bdde2b16-7ffb-4e5a-b033-bb71c96df34d |
| 96 | K线展示 | https://motionface.cc/?recording=7866332b-23ba-4cc4-9e3e-6fe7e137476d |
| 97 | LeXplume｜Handwriting Animation | https://motionface.cc/?recording=88ad9830-075a-4017-a145-adfead5cbee3 |
| 98 | Looksrare NFT Cards · Remotion 复刻 | https://motionface.cc/?recording=942d7c76-462e-4f07-92b8-5a9a7306509e |
| 99 | Mindset · FrameCo 动态思维模式 · Remotion 复刻 | https://motionface.cc/?recording=ac82ea9f-f45b-48bc-91ba-0be113ac9040 |
| 100 | Money Typography · Remotion 复刻 | https://motionface.cc/?recording=6d626dbe-ebe6-4ae6-bf08-fb22e26eb5a6 |
| 101 | More than just coffee. @starbucks | https://motionface.cc/?recording=56b2315a-852c-409f-9050-3de363328d94 |
| 102 | MOTION 文字弹球 | https://motionface.cc/?recording=5205aace-281c-44ab-b433-5d18a42a391b |
| 103 | Motion Design. Idol. Package animtion for Power couple pack. | https://motionface.cc/?recording=4cd33198-04ab-4e7b-80f7-ede5411dcd4f |
| 104 | musk-kline-life | https://motionface.cc/?recording=a589ef2a-ff3e-4920-a194-0e96b6e9fe84 |
| 105 | Opener 开场 · 动态标题模板 | https://motionface.cc/?recording=2791eb51-0df5-4efa-812a-543d17a4f1f7 |
| 106 | PPT演讲及几个其他效果的微改动 | https://motionface.cc/?recording=1083e2a8-ac45-4907-81d9-23f90453295d |
| 107 | Primium Recharge Overlay | https://motionface.cc/?recording=610805bb-4a78-484b-b37c-916aa34bbee6 |
| 108 | Rico® Supply — The Ring · Remotion 复刻 | https://motionface.cc/?recording=a31f84eb-8396-47d0-a51c-34f0c39cc731 |
| 109 | SaaS Chat · 像素生成与空间画廊 | https://motionface.cc/?recording=c5462447-22e1-4178-953d-38b54018e8bd |
| 110 | Video editing · 黑白拼贴叙事 · Remotion 复刻 | https://motionface.cc/?recording=e6cd1d8d-f857-49e3-9215-7db59b221e2a |
| 111 | Vox 风格新闻关键词“锁头”（Match-Cut）动效｜纯代码还原六大外媒排版 | https://motionface.cc/?recording=5c3f18d4-1e47-4f2c-98ef-755111b80c2e |
| 112 | Windows · 彩色文件夹与手势 | https://motionface.cc/?recording=e42ebb41-e0eb-4c09-8895-5b4df6f21aa2 |
