# PCB Layout 面试题库

PCB Layout 工程师面试通关指南 — 65 道高频面试题，含详细答案与面试要点。

## 在线访问

部署 GitHub Pages 后访问：

```
https://<你的用户名>.github.io/pcb-layout-interview/
```

## 内容覆盖

| 分类 | 题数 | 主要内容 |
|------|------|----------|
| PCB 基础概念 | 5 | 叠层、SI/PI、载流线宽、DRC |
| 设计流程与规范 | 4 | Layout 流程、布局原则、3W/20H |
| 布线规则 | 5 | 优先级、500MHz 布线、跨分割 |
| 高速信号布线 | 5 | DDR、USB、HDMI、传输线 |
| 阻抗匹配 | 4 | 端接方式、阻抗控制 |
| 过孔设计 | 4 | 盲埋孔、换层、Gerber |
| 差分信号 | 4 | 等长、蛇形、参考平面 |
| 散热设计 | 3 | 热过孔、铺铜 |
| EMI/EMC 与串扰 | 5 | 串扰、ESD、模拟数字隔离 |
| DFM 可制造性 | 4 | 测试点、BGA、盲埋孔 |
| BGA 与 HDI | 4 | 0.4mm 扇出、盘中孔 |
| 电源完整性与铺铜 | 4 | 去耦、多电源域 |
| 时钟与 RF 走线 | 3 | 晶振、RF 50Ω |
| 安规设计 | 3 | 爬电距离、USB-C |
| EDA 软件与输出 | 4 | AD/Allegro、Gerber |
| 综合实战题 | 4 | 项目经验、排查流程 |

## 本地预览

直接用浏览器打开 `index.html`，或使用本地服务器：

```bash
cd pcb-layout-interview
python -m http.server 8080
```

访问 http://localhost:8080

## GitHub Pages 部署

1. 在 GitHub 创建仓库 `pcb-layout-interview`
2. 推送本目录代码到 `main` 分支
3. 仓库 Settings → Pages → Source 选择 `main` 分支 `/ (root)`
4. 等待几分钟后访问 `https://<username>.github.io/pcb-layout-interview/`

## 数据来源

- 凡亿课堂面试题库
- 牛客网硬件八股文 / PCB Layout 高频题
- 电子发烧友 PCB 面试汇总
- Cadence / Altium 面试指南
- 面试大师 SI/PI 面经解析

## License

MIT — 仅供学习参考
