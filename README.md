# 社科智联 / 社科智研 · HTML 演示站

湖北省社科联「社科研究与理论宣讲数智化平台」的高保真静态演示原型，V5 起定位升级为「湖北社科数据信息联盟」官网。
纯 HTML + CSS + 原生 JS，无框架、无构建、无第三方依赖，可直接双击运行。

## 版本信息

| 版本 | 日期 | 说明 |
| --- | --- | --- |
| V1 | 2026-09-11 | 首版：门户首页、社科智研产品门户、工作台页面和账号中心 |
| V2 | 2026-09-11 | 对比度、设计令牌、圆角、按钮状态和设计系统整改 |
| V3 | 2026-09-11 | 补全骨架态、研究助手交互和设计体系校准；原项目已归档到 `v3/` |
| V4 | 2026-09-16 | 重构工作台、我的知识、共享社区、社科智审和精读工具；恢复社科智联官网首页并接入产品门户 |
| V4.1 | 2026-09-16 | 20260916-调整项目结构并重构门户首页：社科智联官网作为根 `index.html`，产品门户和工作台迁入 `pages/`，补齐资源并统一页面入口与相对路径 |
| V5 | 2026-09-23 | 大重构：定位升级为「湖北社科数据信息联盟」官网首页；重写门户首页（双智能体入口 / 研究能力 / 联盟共建）；新增智能体广场、知识联盟、项目列表；引入统一工作台壳（workbench-shell / workbench.js），页面导航收归前端壳；设计令牌 tokens.css 扩展重写 |
| V5.1 | 2026-09-27 | 项目详情增强：对话项三点菜单（移出项目 / 删除）、项目资料支持本地上传与删除、资料项改双行布局并隐藏扩展名、列表一屏 5 项滚动、格式筛选新增「全部」默认项 |
| V5.2 | 2026-09-27 | 壳层单源重构：侧栏与用户区合并为 `workbench.js` 内的模板并在运行时注入，5 个页面各删除 926 行重复结构（净减约 1.29 万行）；删除 12 个零引用资源文件 |
| V5.3 | 2026-10-01 | 账户中心成页：新增 `pages/account-center.html`（个人总览 / 账户信息 / 积分中心 / 任务中心 / 消息中心），从工作台用户菜单与设置页进入，菜单访问状态记在本地；新增消息中心数据模块 `assets/js/messages.js` 与「我的文件」数据模块 `assets/js/my-files.js`；积分中心含总览、积分趋势、积分明细、积分规则弹窗、订阅账单（订阅弹窗带二维码）与常见问题；任务中心含签到、当前任务与本月活跃地图；工作台侧栏用户区上方新增任务窗口；登录弹窗独立为 `assets/css/auth-modal.css` 并校正未登录流程；另统一知识联盟 / 智能体广场 / 项目详情 / 我的知识 / 文件查看页的卡片圆角、悬停提示与表单弹窗样式 |
| V5.4 | 2026-10-01 | 官网资讯与社科助手对话过程：新增 `pages/news.html` 资讯列表页（27 条分 3 页）与 `pages/news-article.html` 详情页（`?id=` 定位、上一篇 / 下一篇），正文数据集中在 `assets/js/news-data.js` 由两页共用；社科助手对话过程页整体重构——每条回复补思考过程（默认收起，一级「已完成 +（耗时）」+ 二级执行步骤时间线，点步骤行展开补充说明）、引用资料与生成文件统一成浅底文件卡（图标不带底板、右侧为箭头、点击新窗口进 `reader.html`）、回复底部按钮行上方新增「查看资料引用（数量）/ 查看所有产物（数量）」、右上角新增「自动播报」与「更多」菜单（历史提问 / 文件 / 归档对话 / 移动至项目 / 删除，后三者复用壳层二次确认弹窗）、历史提问支持搜索、页面滚动时顶栏出下边框；设置页补「推荐」「展示思考过程」开关，设置视图用 `?settings=1` 记住刷新、侧栏不再显示选中；「自动联网搜索」开启后项目详情页输入框同步选中；侧栏收起时移出焦点顺序，修掉 Tab 键把页面顶偏的问题 |
| V5.5 | 2026-10-24 | 积分口径对齐产品策划：签到由 5 分改为 10 分/日、共享通过审核 50 分/篇、内容被下载 5 分/次（10 次/日上限）、文档下载 10 分/篇、Agent 对话 20 分/次回复；账户中心规则卡与「查看规则」弹窗、任务列表、积分明细演示数据与积分趋势分项同步重写；积分趋势柱状图改为按分项数排布同宽网格列，修掉刻度标签因继承 24px 左内边距整体右偏、Y 轴刻度因 19.2px 行高与柱顶错位的问题。登录 / 注册弹窗新增「忘记密码」：验证手机号与验证码后设置新密码（两次输入校验），左上角返回键恢复进入前的页签与表单值，密码可见开关改为支持多个密码框。文件查看页下载改为二次确认弹窗并显示所需积分，确认后导出正文 txt；共享社区每页由 9 条改为 18 条并补充 7 条示例文件 |
| V5.6 | 2026-11-13 | 品牌英文名统一：全站「SOCIAL SCIENCE UNION」改为「Hubei Social Sciences Data Alliance」，覆盖官网首页顶栏与页脚、资讯列表 / 详情页顶栏与页脚、统一工作台壳侧栏品牌位（由 `workbench.js` 注入，各工作台页面共用）；配套响应式修复——门户顶栏在 900–959.98px 隐藏英文名避免导航折行，工作台 240px 侧栏英文名收紧为 8px / 0.06em 保证单行完整显示 |
| V5.7 | 2026-11-16 | 官网首页「最新动态」整卡可点：4 张卡片由静态 `article` 改为链接，点击在当前页跳转资讯详情页（`pages/news-article.html?id=4/5/7/8`），不再需要先进列表页；补键盘焦点环（`--ring`）与标题悬停变色，并把卡片悬停选择器提为 `.news-strip .news-card:hover`（原 `.news-card:hover` 一直被后写的 `.reveal.in { transform: none }` 同优先级覆盖，上浮效果实际未生效），再用 `.news-card.reveal` 合并过渡让阴影 / 描边按 `--dur-mid` 过渡。另删除 `portal-home.css` 中重复的全局 `:focus-visible`（后写那条用 `--accent` 奶油色，实际生效且对页面底色对比度约 1.15:1，键盘焦点几乎不可见），全站焦点环统一回 `--ring`；`PROJECT_CONTEXT.md` 版本号同步 V5.7。资讯列表页仍按原约定新窗口打开详情 |
| V5.8 | 2026-11-18 | 会话文件保存到「我的文件」：社科智研工作台 5 张引用资料 / 生成文件卡与「会话文件」面板 3 条产出物新增保存图标按钮（位于箭头左侧），点击写入 `assets/js/my-files.js` 的 `SKMyFiles` 并持久化到 localStorage；保存后切换为对勾书签并禁用，刷新后保持，同名文件在消息卡与文件面板间同步；未登录先弹登录框，登录成功后自动补做保存。卡片由单一 `button` 改为 wrapper + 内部打开按钮 + 兄弟保存按钮，避免按钮嵌套；窄屏 `.message-source-row` 改用 `minmax(0, 1fr)` 防止保存按钮被挤出视口。`pages/my-knowledge.html` 中引用资料只显示格式标签（PDF），`my-files.js` 读取时把历史「引用资料」类型自动迁移为 PDF |
| V5.9 | 2026-12-05 | 新增联盟排行榜页 `pages/alliance-leaderboard.html`（官网子页，导航与页脚镜像首页，本页导航项为选中态；pages/assets/ 下放 7 个资源副本使该页 file:// 双击可直接打开），布局参考数据看板式排行榜——顶部横幅（标题 / 副标题 / 数据更新时间）、概览三卡（联盟知识库 / 知识贡献者 / 知识使用者，数字滚动动画）、三栏排行区（共享热度条形图带「共享文件 / 知识主题」tab 切换、成员单位 Top10 前三奖牌徽章、积分排行前三大卡按 2-1-3 排布冠军居中 + 4-10 名列表）；共享文件榜下载数与知识联盟页演示数据对齐。样式独立为 `assets/css/alliance-leaderboard.css`（仅引用 tokens.css 全站令牌），交互在 `assets/js/alliance-leaderboard.js`（数字滚动 + tab 重绘条形图，`prefers-reduced-motion` 降级）。官网首页新增两个入口——导航「知识联盟」右侧「联盟排行榜」（桌面导航与移动抽屉同步）与共建生态按钮行「联盟章程」左侧按钮，均新开标签页 |
| V6.0 | 2026-12-05 | 全站支持 `file://` 双击直接打开：`assets/` 整体迁入 `pages/assets/`，官网首页移入 `pages/index.html`、根 `index.html` 改为自动转发入口，全部页面与资源位于 `pages/` 目录树内（页面统一 `./` 相对引用），Orca 等对 `file://` 跨目录限制较严的浏览器也可全站互跳；部署白名单同步调整（随 `pages/` 整体部署）。官网导航菜单同步为「官方资讯 / 知识联盟 / 联盟排行榜 / 荆楚智研 / 荆楚智审 / 关于」，资讯列表与详情页补齐联盟排行榜入口；「联盟排行榜」改为当前页跳转（不再新开标签）并在菜单项左侧加奖杯图标；子页「关于」回首页并定位到关于内容板块（`#about` 锚点，`scroll-margin-top` 补偿固定顶栏）；「官方资讯」进资讯列表页；排行左栏改为「知识热度排行」（tab「知识文档 / 知识主题」，各取前 7 名，三栏卡片等高）；首页 Hero「社科知识贡献者」由 1,000+ 改为 100+（`data-count` 同步）；README / PROJECT_CONTEXT 更新目录结构、版本表与 `file://` 易踩坑说明 |

当前根目录以 V6.0 为主版本：

- 根 `index.html` 为自动转发入口，跳转到 `pages/index.html`（官网首页）。
- `pages/index.html` 为「湖北社科数据信息联盟」官网首页。
- `pages/knowledge-alliance.html` 为知识联盟（工作台首页）。
- `pages/alliance-leaderboard.html` 为联盟排行榜（官网数据看板子页，file:// 双击可直接打开）。
- `pages/agent-square.html` 为智能体广场（荆楚智研 / 荆楚智审）。
- `pages/research-assistant.html` 为社科智研会话助手。
- `pages/projects.html` 为项目列表，`pages/my-knowledge.html` 为我的知识。
- V3 原始项目保留在 `v3/`，V4 项目保留在 `v4/`，用于对照和回溯。

## 快速预览

```bash
# 方式一：直接打开
index.html

# 方式二：本地起服务（推荐，避免个别浏览器 file:// 限制）
python -m http.server 8080
# 打开 http://localhost:8080/index.html
```

## 页面清单

| 文件 | 页面 | 说明 |
| --- | --- | --- |
| `index.html` | 官网自动转发入口 | 仅含 meta refresh / JS 跳转与兜底链接，访问后自动进入 `pages/index.html`（官网首页） |
| `pages/index.html` | 湖北社科数据信息联盟官网 | 品牌首屏、最新动态（4 张卡片整卡可点，当前页跳转资讯详情）、双智能体入口（荆楚智研 / 荆楚智审）、研究能力、联盟共建、关于与二维码；官网首页实体页，根 `index.html` 自动转发到本页 |
| `pages/news.html` | 官方资讯 | 官网资讯文章列表：27 条分 3 页，底部分页仅页码（无上一页 / 下一页）；顶部导航镜像官网首页，「官方资讯」为选中态；入口为官网首页「最新动态」板块（卡片直达详情、「查看更多」进本列表），点标题新窗口打开文章详情 |
| `pages/news-article.html` | 资讯详情 | 单篇文章：标题、发布时间与发布作者、正文（段落 / 小标题 / 配图与图注）、底部上一篇 / 下一篇导航（带标题；最新一篇的左侧、最后一篇的右侧改放「返回资讯首页」）；宽度与资讯列表页一致（860px）；正文超一屏时右下角出现回到顶部圆钮（短文章不出现）；地址契约 `?id=<1-27>`，无匹配回列表页；正文数据在 `pages/assets/js/news-data.js`，长度刻意不一以演示长短文章与图文 / 纯文字两类排版 |
| `pages/alliance-leaderboard.html` | 联盟排行榜 | 知识共建数据看板：顶部横幅（标题 / 副标题 / 数据更新时间）、概览三卡（联盟知识库 / 知识贡献者 / 知识使用者，数字滚动动画）、三栏排行区（知识热度条形图，右上角「知识文档 / 知识主题」tab 切换（各取前 7 名，与同行卡片等高）；成员单位 Top10，前三名奖牌徽章；积分排行，前三大卡按 2-1-3 排布 + 4-10 名列表）；数据为静态演示口径，样式在 `pages/assets/css/alliance-leaderboard.css`，交互在 `pages/assets/js/alliance-leaderboard.js`；导航镜像官网首页且「联盟排行榜」为选中态；入口为官网首页导航（桌面与移动抽屉）及共建生态按钮行，均新开标签页。页面引用 `./assets/`（`pages/assets/` 为 file:// 兼容副本，源自根 `assets/`），不启动本地服务也能双击直接打开；改动根 `assets/` 中同名文件后需同步副本 |
| `pages/knowledge-alliance.html` | 知识联盟（工作台底座） | 共享文件浏览、文件信息、相关文件与共享审核入口 |
| `pages/agent-square.html` | 智能体广场 | 荆楚智研、荆楚智审双智能体：概述、适用场景、核心能力、使用边界与快速开始（#agent-research / #agent-review 锚点） |
| `pages/projects.html` | 项目列表 | 课题示例、项目详情、对话、创建 / 重命名项目；对话项三点菜单（移出项目 / 归档 / 删除，已归档项为取消归档）、搜索框右侧「状态」筛选（全部 / 未归档 / 已归档，默认全部；已归档项带橙色全圆角标签、排在未归档之后）、项目资料本地上传与删除、格式筛选含「全部」 |
| `pages/research-assistant.html` | 社科智研工作台 | 欢迎页（推荐工具 + 智能体入口）、会话过程与通用设置：每条回复带思考过程（一级摘要 + 二级执行步骤，默认收起）、引用资料与生成文件卡点击新窗口进 `reader.html`、右上角「自动播报」与「更多」菜单（历史提问 / 文件 / 归档对话 / 移动至项目 / 删除）、右侧来源 / 文件 / 浏览页面 / 历史提问面板 |
| `pages/my-knowledge.html` | 我的知识 | 文件上传、重命名、删除与共享审核 |
| `pages/reader.html` | 文件查看 | 知识文件在新页面打开后的查看页：顶部工具条（文件名称、格式类型标签、重命名 / 加入知识库 / 下载图标按钮）+ 下方内容栏；地址契约 `?source=<来源>&file=<文件名>`，`file` 可省 |
| `pages/account-center.html` | 账户中心 | 个人总览、账户信息（个人信息 / 账户安全 / 其他信息）、积分中心、任务中心、消息中心五个菜单；仅登录后可进，未登录回官网首页；`?tab=<overview\|profile\|points\|tasks\|messages>` 可直接深链到指定菜单 |

主访问路径为：

`index.html` → `pages/knowledge-alliance.html` → `pages/research-assistant.html`

智能体广场、项目列表由官网首页与工作台导航进入；页面间通过统一工作台壳（workbench-shell / workbench.js）切换，不互相直接链接。

5 个 `pages/` 页面只保留 `<div class="workbench-shell">` 和自身内容区，侧栏与用户区由 `pages/assets/js/pages/workbench.js` 在运行时注入。

## 目录结构

```text
html-demo/
├─ index.html                  # 官网自动转发入口（跳转 pages/index.html）
├─ pages/
│  ├─ index.html               # 湖北社科数据信息联盟官网首页（品牌首屏 / 最新动态 / 双智能体 / 研究能力 / 联盟共建 / 关于）
│  ├─ news.html                # 官方资讯（官网资讯文章列表，导航镜像官网首页）
│  ├─ news-article.html        # 资讯详情（单篇文章，?id= 定位）
│  ├─ alliance-leaderboard.html # 联盟排行榜（知识共建数据看板，导航镜像官网首页）
│  ├─ knowledge-alliance.html  # 知识联盟（工作台底座）
│  ├─ agent-square.html        # 智能体广场（荆楚智研 / 荆楚智审）
│  ├─ research-assistant.html  # 社科智研工作台
│  ├─ projects.html            # 项目列表
│  ├─ my-knowledge.html        # 我的知识
│  ├─ reader.html              # 文件查看（知识文件新窗口打开后的查看页）
│  ├─ account-center.html      # 账户中心（个人总览 / 账户信息 / 积分中心 / 任务中心 / 消息中心）
│  └─ assets/                  # 站点静态资源（样式 / 脚本 / 图片；随 pages/ 部署，file:// 双击可用）
│     ├─ css/
│     │  ├─ tokens.css            # 设计令牌（仅浅色，全站无深色模式）
│     │  ├─ base.css              # 基础重置与排版
│     │  ├─ components.css        # 通用按钮、表单、弹窗和 Toast
│     │  ├─ auth-modal.css        # 登录 / 退出确认弹窗（从 components.css 拆出，官网首页也加载）
│     │  ├─ portal-home.css       # 官网首页样式
│     │  ├─ app-shell.css         # 工作台侧栏、顶栏和用户区
│     │  ├─ agent-square.css      # 智能体广场样式
│     │  ├─ shared-community.css  # 共享社区样式
│     │  ├─ projects.css          # 项目列表样式
│     │  ├─ research-assistant.css # 工作台与历史会话共享样式
│     │  ├─ my-knowledge.css      # 我的知识样式
│     │  ├─ reader.css            # 文件查看页样式
│     │  ├─ account-center.css    # 账户中心样式
│     │  ├─ news.css              # 官方资讯列表页样式（导航与基础复用 portal-home.css）
│     │  ├─ news-article.css      # 资讯详情页正文排版
│     │  ├─ alliance-leaderboard.css # 联盟排行榜页样式（导航与基础复用 portal-home.css）
│     │  ├─ v4.css                # 旧工作台样式（保留兼容）
│     │  ├─ <page>.css            # 各页面专用样式
│     │  └─ pages/
│     │     └─ workbench-shell.css # 统一工作台外壳样式
│     ├─ js/
│     │  ├─ icons.js              # SVG 图标注入
│     │  ├─ main.js               # 基础交互和 Toast
│     │  ├─ auth.js               # 登录、注册和退出
│     │  ├─ messages.js           # 消息中心数据模块（账户中心与工作台铃铛共用已读状态）
│     │  ├─ my-files.js           # 「我的文件」数据模块（我的知识与知识联盟共享弹窗共用）
│     │  ├─ news-data.js          # 官方资讯数据模块（27 篇含正文，列表页与详情页共用）
│     │  ├─ portal-home.js        # 官网首页交互
│     │  ├─ shared-community.js   # 共享社区逻辑
│     │  ├─ research-assistant.js # 工作台会话交互
│     │  ├─ my-knowledge.js       # 我的知识逻辑
│     │  ├─ reader.js             # 文件查看页：把 URL 参数铺到顶栏与正文标题
│     │  ├─ v4.js                 # 旧工作台逻辑（保留兼容）
│     │  ├─ <page>.js            # 各页面专用逻辑
│     │  └─ pages/
│     │     ├─ projects.js        # 项目列表逻辑
│     │     ├─ news.js            # 官方资讯列表：渲染与分页
│     │     ├─ news-article.js    # 资讯详情：按 ?id= 渲染文章正文
│     │     ├─ account-center.js  # 账户中心逻辑（菜单记忆、积分中心、任务中心、消息中心）
│     │     └─ workbench.js       # 统一工作台外壳：侧栏与用户区单源模板 + 注入逻辑
│     ├─ img/
│     │  ├─ grid-pattern.svg
│     │  └─ subscribe-qr.svg      # 订阅弹窗二维码（离线生成，扫码内容为咨询联系方式）
│     └─ images/social-union/     # 官网二维码和默认头像
   ├─ v3/                         # V3 原始项目归档
│     ├─ index.html
│     ├─ pages/
│     ├─ assets/
│     └─ README.md
   ├─ v4/                         # V4 项目归档
│     ├─ index.html
│     ├─ pages/
│     └─ assets/
   └─ .github/                    # GitHub Actions：push main 用 tcb hosting deploy 自动部署到 CloudBase /skl-2026（环境 ID 走仓库 Secrets，仓库内不含任何明文配置）
```

页面样式按「tokens → base → components → 应用外壳 → 页面样式」顺序引入。页面级文件只保存该页独有规则。

## 已知限制

- 纯前端演示：无后端接口、无真实鉴权和无持久化业务数据；刷新后仅保留浏览器本地状态。
- 仅浅色主题：不提供深色模式与主题切换，`tokens.css` 只有 `:root` 一层令牌，`DESIGN.md` 中作为「推导扩展」的深色主题未实现。
- 文件上传、下载、共享审核、分析报告和精读内容均为模拟流程。
- V5 起 `social-research-home`、`account-center`、`reader`、`shared-community`、`social-review`、`deep-research` 等 V4 独立页面已整合进官网首页、工作台或智能体广场，原文件不再随 V5 站点提供（可在 `v4/` 归档查阅）。
- V3 保留在 `v3/`、V4 保留在 `v4/`，其页面结构和资源引用保持归档状态。

仓库分支为 `main`，远端为：

`https://github.com/journey-roadside/skl-html-demo-2026.git`
