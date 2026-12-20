// A screenshot is [asset stem, English caption, Chinese caption].
// Localised screen pairs use -en and -zh. Single-language originals retain their native UI.
const cases = [
  {
    name:'TickerWing', id:'wing', field:['Mobile app','移动应用'],
    summary:['TickerWing puts live quotes, valuation ranges and company filings in one watchlist. Separate timestamps show when each price changed and when the last risk check ran.',
      'TickerWing 把实时行情、估值区间和公司公告放进一张自选列表。报价和风险检查各自标明更新时间，方便判断每条信息的时效。'],
    shots:[['wing-list','Live prices and risk flags','自选股行情与风险提示'],['wing-detail','Price history and valuation range','历史走势和估值区间']],
    more:['Watchlist Scanner checks the same companies after the market opens and before it closes. Its email report puts the most important changes first.',
      '配套的 Watchlist Scanner 在开盘后和收盘前扫描同一组公司，按优先级把异动整理成邮件简报。'],
    report:['scan-table','Closing report from Watchlist Scanner','Watchlist Scanner 收盘简报'],
    note:['Screens translated from Chinese for this portfolio.','']
  },
  {
    name:'SEC File Breakdown', id:'filing', field:['AI tooling','AI 工具'],
    liveUrl:'https://sec.nomad403.cc/watchlist.html', requiresLogin:true,
    summary:['Compare a company’s current valuation with its own history, then review the filings behind the numbers. The reporting tool links AI-generated assumptions to their sources and builds an Excel workbook with three editable scenarios.',
      '先看公司当前估值在历史上的位置，再回到财报核对依据。报告工具会为 AI 提出的假设标注财报出处，并生成包含三种可调整情景的 Excel 工作簿。'],
    shots:[['scan-pe','Watchlist with historical P/E percentiles and forward estimates','自选股的历史市盈率分位和前瞻预期'],
      ['filing-browser','Select quarterly and annual filings or generate the three-scenario workbook','选择季度和年度报告，或生成三情景估值工作簿']],
    note:['Screens translated from Chinese for this portfolio.','']
  },
  {
    name:'AislePing', id:'aisle', field:['Browser extension','浏览器扩展'],
    summary:['AislePing matches groceries by barcode at Coles and Woolworths. Shoppers can compare unit prices on the product page, check how many items a deal requires and set an alert for a target price.',
      'AislePing 用条形码匹配 Coles 和 Woolworths 的同款商品。在商品页就能比较单价、看清优惠需要买几件，还可以设置到价提醒。'],
    shots:[['cart-panel','Product page overlay showing the price for one item and the multi-buy offer','商品页上的比价浮层，同时展示单买价格和多件优惠'],
      ['cart-list','Saved items with price targets, paused alerts and stale prices','清单里的目标价、已暂停的提醒和过期价格']],
    note:['Captured from the extension with test products. The interface was translated from Chinese.','截自运行中的浏览器扩展，商品与价格使用测试数据。']
  },
  {
    name:'Tax Workpaper', id:'tax', field:['Workflow automation','工作流自动化'],
    summary:['Tax Workpaper reads supported PDFs in the browser, flags gaps and duplicate statements, then prepares a worksheet and evidence pack for review. Users file their own returns through myTax.',
      'Tax Workpaper 在浏览器内读取支持的 PDF，找出缺失或重复的账单，生成便于核对的底稿和凭证包。用户核对后自行通过 myTax 提交申报。'],
    shots:[['tax-checks','Reconciliation checks with the documents and amounts that need review','对账页列出需要复核的单据和金额'],
      ['tax-result','Separate income, deductions and estimated tax for each person','按人分别列出收入、抵扣和税额估算']],
    note:['Captured from a product walkthrough using fictional records.','截自产品操作录屏，使用虚构的测试资料。']
  },
  {
    name:'Rate Review', id:'rate', field:['Business software','企业软件'],
    liveUrl:'https://chrisudf.github.io/rate-review/',
    summary:['Australian mortgage brokers can check one loan against published rates or review a whole client list. A side-by-side comparison shows how lender fees and switching costs affect the first year’s savings.',
      '澳洲房贷经纪人可以核对一笔贷款，也能批量检查客户清单。产品对比表把还款额、银行费用和转贷成本放在一起，方便查看首年预计能节省多少。'],
    shots:[['rate-check','Loan details and eligibility filters in the broker view','经纪人视图中的贷款信息与筛选条件'],
      ['rate-results','Published rates, monthly repayments and the time to recover switching costs','各机构公开利率、每月还款额和转贷回本周期']],
    note:['Captured with the product’s default loan. Rates shown are from 18 December 2026.','截图沿用产品默认贷款参数，利率数据取自 2026 年 12 月 18 日。']
  },
  {
    name:'Blackwall', id:'blackwall', field:['Interactive website','交互网站'],
    liveUrl:'https://chrisudf.github.io/',
    summary:['A portfolio you can fly through. Travel from a rain-soaked entrance through a floating gallery to a rooftop overlooking the city. A grid view offers a shortcut straight to the work.',
      '一个可以穿行的个人作品集。穿过雨中的闸门，逛完悬浮画廊，再到天台俯瞰整座城市。访客也可以跳过飞行，直接在网格里浏览作品。'],
    shots:[['blackwall','The entrance at street level','从街道望向入口'],['mesh','The same scene in wireframe','同一机位的线框视图']]
  }
]
