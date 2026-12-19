两个站点各自运行同一个 GitHub Actions 工作流。[CHINA KOMAL 工作流](https://github.com/komalkenny-create/chinakomal-website/actions/workflows/weekly-industry-blog.yml) · [KINGVAN 工作流](https://github.com/komalkenny-create/kingvanlaser-website/actions/workflows/weekly-industry-blog.yml)

每站每周发布一篇英文博客。北京时间周六 09:23 首次尝试，周六 11:47、15:17、21:37 和周日至周五每天 10:47 补查。所有时间均为计划触发时间，实际运行可能延迟。一次运行按 GitHub 创建时间确定最近已到的周六 09:23，沿用这个周六的日期作为当期文件名，包括跨天补发和重新运行。

补查会先核对默认分支上的文章、列表卡片和站点地图。三者都缺失时才写稿并核验（`write`）。三者齐全时检查公网正文、列表、配图和站点地图，已上线就跳过（`skip`），尚未上线就只部署当前分支（`deploy`）。三者不一致或有重复条目时停止，需核查对应文件。GitHub 读取失败会停止本次尝试。每站任务串行，文章、列表和站点地图在同一提交写入，分支有新提交时拒绝覆盖。

每篇用 5–6 节、1,000–1,300 词回答一个采购问题，开头先给简短答案，配一个假设示例，最后列出可向供应商核实的事项。DeepSeek 使用 V4.1 Flash（`deepseek-flash`），推理级别为 `max`。[DeepSeek 官方模型更新记录](https://api-docs.deepseek.com/updates/)

`automation/blog/keywords.mjs` 按站点检索 Google 英文搜索建议和 OpenAlex 文献标题，结合历史标题与最近用词，从可用产品主题中选择主关键词。搜索结果只参与选题。查询无匹配或服务不可用时使用该站预先核对的产品词。日志中记录关键词与匹配来源，这些信号不能衡量月搜索量。标题自然使用一次主词，摘要直接回答问题，正文限制重复，输出含对应产品链接及 BlogPosting 结构化数据。

每篇新文章按产品选用一张本站图片，正文、博客列表和分享预览共用。图片路径与英文替代文字在 `automation/blog/sources.mjs` 的 `covers` 中维护。多张适用时优先避开最近使用的图片。文件缺失或损坏时依次尝试同类图和本站备用图。周六发布后，任务会核对线上正文、卡片和配图。

以下值在各自仓库的 GitHub Actions 设置中维护。

| 类型 | 名称 | 用途 |
| --- | --- | --- |
| Secret | `BLOG_WRITER_API_KEY` | 生成文章和复核内容 |
| Variable | `BLOG_PUBLISH_WEEKLY` | 设置为 `true` 启用定时发布与补查 |

在 Actions 的 **Run workflow** 中，选默认分支和 **publish-missing** 可立即补查本期，选 **deploy-current** 可仅部署已有文件。**preview** 仅生成测试稿，HTML 在本次运行的 `article-preview` 下载项。工作流使用 GitHub 为当前任务签发的令牌提交文章、博客列表和站点地图。两站以 GitHub Actions 为 Pages 发布源。普通站点分支提交也会触发部署。

运行 `node --test automation/blog/weekly.test.mjs` 可离线测试日期边界、漏发、重复启动、部分文件缺失和仅重试部署。运行 `node automation/blog/run.mjs plan --site chinakomal` 可只读检查当前一期，也可将站点名改为 `kingvanlaser`。

`automation/blog/sources.mjs` 按产品维护关键词、采购问题、产品页和可引用的来源。正文逐段带引用，每篇至少使用两个独立出处，写作完成后另做一次事实复核。失效链接会被剔除，证据不足、内容重复或核验失败的稿件会停止发布。增补来源时应对照原文和适用范围。

本地使用 Node.js 22 或更新版本。将 `BLOG_WRITER_API_KEY` 注入当前进程，设置 `BLOG_API_ENDPOINT=https://api.deepseek.com/chat/completions`、`BLOG_MODEL=deepseek-flash` 和 `BLOG_REASONING_OPTIONS={"thinking":{"type":"enabled"},"reasoning_effort":"max"}` 后，执行 `node automation/blog/run.mjs draft --site chinakomal`。
