# 码云 Gitee 部署指南

## 为什么 GitHub 登录页 127.0.0.1 打不开？

那是 **OAuth 授权回调** 失败，不是面试网站坏了。Git 登录会在本机临时开一个端口（如 52709），浏览器跳回来时如果程序已退出，就会显示「拒绝了连接请求」。

**码云推送不依赖这个页面**，直接用已保存的 Git 账号密码即可。

---

## 第一步：在码云创建仓库（约 2 分钟）

1. 打开 https://gitee.com/projects/new
2. 仓库名称：`pcb-layout-interview`
3. 路径默认即可
4. **开源**（公开仓库，Gitee Pages 必须公开）
5. **不要**勾选「使用 Readme 文件初始化仓库」
6. 点击创建

---

## 第二步：推送代码

在 PowerShell 中执行：

```powershell
cd "D:\桌面\project\qrs\pcb-layout-interview"
powershell -ExecutionPolicy Bypass -File deploy-gitee.ps1
```

或手动推送：

```powershell
cd "D:\桌面\project\qrs\pcb-layout-interview"
git remote remove gitee 2>$null
git remote add gitee https://gitee.com/你的用户名/pcb-layout-interview.git
git push -u gitee main
```

你的 Git 已配置码云凭证，推送时一般**不需要**再打开浏览器。

---

## 第三步：开启 Gitee Pages

1. 打开仓库 → **服务** → **Gitee Pages**
2. 首次使用需 **实名认证**（1~2 个工作日）
3. 部署分支选 `main`，目录选 `/`（根目录）
4. 点击 **启动** 或 **更新**

---

## 访问地址

```
https://你的用户名.gitee.io/pcb-layout-interview/
```

例如账号为 `15914175565` 时：

```
https://15914175565.gitee.io/pcb-layout-interview/
```

**注意：** 码云 Pages 每次改代码推送后，要在 Pages 页面手动点一次 **更新** 才会生效。

---

## 本地预览（无需部署）

```powershell
cd "D:\桌面\project\qrs\pcb-layout-interview"
python -m http.server 8080
```

浏览器打开 http://localhost:8080
