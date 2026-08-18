# GitHub Pages 部署指南

网站已就绪，按以下步骤发布到 GitHub Pages（约 5 分钟）。

## 方式一：网页创建仓库 + 命令行推送

### 1. 在 GitHub 创建仓库

1. 打开 https://github.com/new
2. 仓库名：`pcb-layout-interview`
3. 选择 **Public**（GitHub Pages 免费托管需要公开仓库）
4. **不要**勾选「Add a README」（本地已有代码）
5. 点击 Create repository

### 2. 推送代码

在 PowerShell 中执行（将 `你的用户名` 替换为 GitHub 用户名）：

```powershell
cd "D:\桌面\project\qrs\pcb-layout-interview"
git remote add origin https://github.com/你的用户名/pcb-layout-interview.git
git push -u origin main
```

首次推送会提示登录 GitHub（浏览器或 Personal Access Token）。

### 3. 开启 GitHub Pages

1. 打开仓库 → **Settings** → **Pages**
2. **Source** 选择 **Deploy from a branch**
3. **Branch** 选 `main`，文件夹选 `/ (root)`
4. 点击 **Save**
5. 等待 1~3 分钟，访问：

```
https://你的用户名.github.io/pcb-layout-interview/
```

---

## 方式二：安装 GitHub CLI 一键发布

```powershell
winget install GitHub.cli
gh auth login
cd "D:\桌面\project\qrs\pcb-layout-interview"
gh repo create pcb-layout-interview --public --source=. --remote=origin --push
gh api repos/{owner}/pcb-layout-interview/pages -X POST -f build_type=legacy -f source[branch]=main -f source[path]=/
```

---

## 本地预览

```powershell
cd "D:\桌面\project\qrs\pcb-layout-interview"
python -m http.server 8080
```

浏览器打开 http://localhost:8080

---

## 更新内容后重新发布

```powershell
cd "D:\桌面\project\qrs\pcb-layout-interview"
git add -A
git commit -m "更新题库"
git push
```

Pages 会自动更新，通常 1~2 分钟内生效。
