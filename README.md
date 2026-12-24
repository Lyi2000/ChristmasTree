# 拾光圣诞 · 3D 手势粒子树（GitHub Pages 纯静态版）

这是一个纯静态网站：没有后端、没有数据库。上传到 GitHub Pages 后，朋友打开 HTTPS 链接就能看树、点照片球；摄像头手势识别在浏览器本地运行。

## 上传到 GitHub Pages

1. 在 GitHub 新建一个 Public 仓库（任意名字，比如 `shiguang-christmas`）。
2. 进入仓库 → **Add file → Upload files**，把本文件夹里的**所有文件和文件夹**（包括隐藏的 `.nojekyll`）上传到仓库根目录，然后 **Commit changes**。
3. 进入仓库 **Settings → Pages**：
   - Source 选 **Deploy from a branch**
   - Branch 选 **main**，目录选 **/ (root)**，点 **Save**
4. 等 1–3 分钟，打开 GitHub Pages 给出的地址：
   - 仓库名不是 `<你的用户名>.github.io`：`https://<你的用户名>.github.io/<仓库名>/`
   - 仓库名是 `<你的用户名>.github.io`：`https://<你的用户名>.github.io/`

## 使用说明

- 首次加载约需下载 29 MB（3D 库、手势模型、照片、音乐），等页面出来即可。
- 点右上角「**开启手势**」→ 允许使用摄像头 → 把手放到镜头前。
- 浏览器不允许网页无点击就出声；打开后**点一下页面任意位置**（或点「开启手势」）即开始播放 BGM，之后会自动单曲循环。右下角「♪ 音乐 开 / 关」可以随时开关。
- 必须使用 GitHub Pages 的 **https** 地址；不要直接双击 `index.html` 用 `file://` 打开（浏览器会禁止摄像头）。
- 上传时请保持整个目录结构不变（`photos/`、`vendor/`、`public/models/` 等都要上传）。

## 文件说明

| 路径 | 内容 |
|---|---|
| `index.html` | 首页 |
| `christmas.css` | 页面样式 |
| `app.bundle.js` | 3D 圣诞树主程序 |
| `hand-worker.bundle.js` | 手势识别 Worker |
| `custom-config.json` | 标题、照片文案等配置 |
| `photos/` | 16 张照片 |
| `vendor/` | Three.js 与 MediaPipe 手势运行库 |
| `public/models/hand_landmarker.task` | 手部识别模型 |
| `bgm.m4a` / `bgm.ogg` | 背景音乐（优先 m4a） |
| `sw.js` | 用于兼容 GitHub Pages 子目录路径 |
| `.nojekyll` | 让 GitHub Pages 原样发布文件 |

## 说明

- 这个目录已经适配 **仓库子目录** 和 **用户名根站点** 两种 GitHub Pages 地址，不必改名或改动代码。
- 如果之后需要修改标题、文案等，改 `custom-config.json` 后重新上传覆盖即可。
