// A screenshot is [asset stem, English caption, Chinese caption].
// Localised screen pairs use -en and -zh. Products with an English-only interface set ui:'en' and use the -en file for both languages.
const cases = [
  {
    name:'TickerWing', id:'wing', field:['Mobile app','移动应用'],
    line:['Stock prices, valuation ranges and risk alerts.','自选股行情、估值区间与风险提醒。'],
    summary:['Check the price and valuation range for each stock, then open the latest filing if something looks off. Each quote and risk check has its own timestamp.',
      '自选股的现价、估值区间和风险提示放在一起，报价和风险检查分别标明更新时间。看到异常，可以直接点开公司公告核实。'],
    shots:[['wing-list','Live prices and risk flags','自选股行情与风险提示'],['wing-detail','Price history and valuation range','历史走势和估值区间']],
    more:['Watchlist Scanner emails you after the market opens and again before it closes. The most important changes appear at the top.',
      '开盘后和收盘前，Watchlist Scanner 各发一封邮件，把自选股里值得留意的变化排在最前面。'],
    report:['scan-table','Closing report from Watchlist Scanner','Watchlist Scanner 收盘简报'],
    note:['Translated from Chinese for this portfolio.','']
  },
  {
    name:'SEC File Breakdown', id:'filing', field:['AI tools','AI 工具'],
    line:['SEC filing analysis and Excel valuation models.','SEC 财报分析与 Excel 估值模型。'],
    summary:['Compare a company’s P/E with previous years, then open three valuation scenarios in Excel. Each assumption suggested by AI cites a filing, so you can check the source and see what changes when you adjust an input.',
      '先看市盈率和往年比是高是低，再打开 Excel，比较悲观、基准和乐观三种估值。AI 提出的每项假设都标了财报出处，核对后可以自己改参数，看结果差多少。'],
    shots:[['scan-pe','Watchlist with historical P/E percentiles and forward estimates','自选股的历史市盈率分位和预期市盈率'],
      ['filing-browser','Select quarterly and annual filings or generate the three-scenario workbook','下载季报、年报，或生成三套估值方案']],
    note:['Translated from Chinese for this portfolio.','']
  },
  {
    name:'AI Product Copilot', id:'copilot', ui:'en', field:['Shopify app','Shopify 应用'],
    line:['Bulk drafts for Shopify listings and Meta ads.','批量生成 Shopify 商品描述与 Meta 广告草稿。'],
    summary:['Select products in Shopify to draft descriptions, search listings and Meta ads in one go. You can check the drafts against the product details before applying them and restore the original descriptions later.',
      '在 Shopify 选好商品，商品介绍、搜索标题和摘要、Meta 广告文案就都有了初稿。你可以对照商品资料逐条修改，确认后才更新店铺。原来的描述也能恢复。'],
    shots:[['copilot-draft','Product copy and ad drafts alongside the source details','左侧是商品文案和广告草稿，右侧是原始商品资料'],
      ['copilot-bulk','A batch of product drafts ready for review','同一批商品的待审草稿']],
    note:['Captured in a Shopify test store with sample products.','截自 Shopify 测试店铺，商品为示例数据。产品界面为英文。']
  },
  {
    name:'IBKR Tax Report', id:'cgt', ui:'en', field:['Tax reporting','税务报表工具'],
    liveUrl:'https://cgt.nomad403.cc/',
    line:['Capital gains reports in Australian dollars.','根据盈透证券交易记录生成澳元资本利得报表。'],
    summary:['Import your Interactive Brokers statements to match sales to purchases and convert the figures to AUD at daily Reserve Bank rates. The report flags differences from the broker’s figures. Export a PDF and CSV for your registered tax agent to review before lodgement.',
      '导入盈透证券的 CSV 账单，逐笔匹配买卖记录，按澳洲央行每日汇率换算成澳元。与券商数据有出入的地方会单独标明，报税前可以导出 PDF 和 CSV 给注册税务代理复核。'],
    shots:[['cgt-summary','Net capital gain, its components and downloadable working papers','净资本利得和各项构成，可下载完整文件'],
      ['cgt-recon','Reconciliation totals and a list of closed parcels','与券商对账的结果和已平仓交易明细']],
    note:['Captured with the built-in sample account, which is fictional.','使用产品自带的虚构示例账户截图。产品界面为英文。']
  },
  {
    name:'AislePing', id:'aisle', field:['Browser extension','浏览器扩展'],
    line:['Price comparisons and alerts for Coles and Woolworths.','Coles 与 Woolworths 同款比价及到价提醒。'],
    summary:['AislePing uses the barcode to find the same item at Woolworths while you shop at Coles. It shows how much each item costs in a multi-buy deal. On Woolworths, you see the last Coles price you checked. Set a target price for an alert.',
      '逛 Coles 网店时，可以按条形码查到 Woolworths 的同款价格。遇到多件优惠，会写清楚要买几件、每件合多少钱。在 Woolworths 页面能看到你上次查到的 Coles 价格，也可以设到价提醒。'],
    shots:[['cart-panel','Product page overlay showing the price for one item and the multi-buy offer','单买和多件优惠的价格对比'],
      ['cart-list','Saved items with price targets, paused alerts and stale prices','已收藏的商品、目标价和提醒状态']],
    note:['Captured from the extension with test products. Translated from Chinese for this portfolio.','截自运行中的浏览器扩展，商品与价格使用测试数据。']
  },
  {
    name:'Tax Workpaper', id:'tax', field:['Workflow automation','工作流自动化'],
    line:['Statement checks for missing months and duplicate amounts.','检查账单是否缺月、金额是否重复计算。'],
    summary:['Check supported PDF statements for missing months and amounts that may have been counted twice. Your files stay in your browser. You get a worksheet and supporting documents to review before you lodge through myTax.',
      '在浏览器里打开支持的 PDF 账单，就能检查缺了哪几个月、哪些金额可能算了两遍。文件不用上传。核对好底稿和凭证后，你再自行通过 myTax 申报。'],
    shots:[['tax-checks','Reconciliation checks with the documents and amounts that need review','对账页列出需要复核的单据和金额'],
      ['tax-result','Separate income, deductions and estimated tax for each person','按人分别列出收入、抵扣和税额估算']],
    note:['Captured from a product walkthrough using fictional records.','截自产品操作录屏，使用虚构的测试资料。']
  },
  {
    name:'Rate Review', id:'rate', field:['Mortgage software','房贷经纪人工具'],
    liveUrl:'https://chrisudf.github.io/rate-review/',
    line:['Home loan comparisons and refinancing cost estimates.','房贷利率比较、转贷成本与节省金额估算。'],
    summary:['Check one home loan or a full client list against Australian lenders’ published rates. See the monthly repayment, estimated first-year savings after fees and how long it could take to recover switching costs. Rates update twice a week.',
      '房贷经纪人可以查一笔贷款，也可以导入整份客户清单。每个方案都列出月供、扣除费用后的首年预计节省额，以及多久能抵掉转贷成本。银行公开利率每周更新两次。'],
    shots:[['rate-check','Loan details and eligibility filters in the broker view','经纪人视图中的贷款信息与筛选条件'],
      ['rate-results','Published rates, monthly repayments and the time to recover switching costs','各机构公开利率、每月还款额和转贷回本周期']],
    note:['Captured with the product’s default loan. Rates shown are from 18 December 2026.','截图沿用产品默认贷款参数，利率数据取自 2026 年 12 月 18 日。']
  },
  {
    name:'Portfolio 3D', id:'blackwall', field:['Interactive website','交互网站'],
    liveUrl:'https://chrisudf.github.io/',
    line:['An interactive 3D gallery with a project index.','交互式 3D 展厅与作品索引。'],
    summary:['Visitors can fly from the street to a gallery above the city. Anyone looking for a particular project can switch to the grid and go straight to it.',
      '访客可以从街边飞上悬浮画廊，逛完再到天台看夜景。想找某件作品，切到网格视图就能直接打开。'],
    shots:[['blackwall','The entrance at street level','从街道望向入口'],['mesh','The same scene in wireframe','同一机位的线框视图']]
  }
]
