// A screenshot is [asset stem, English caption, Chinese caption].
// Localised screen pairs use -en and -zh. Single-language originals retain their native UI.
const cases = [
  {
    name:'TickerWing', id:'wing', field:['Mobile app','移动应用'],
    line:['Prices, valuations and filings for the stocks you follow','在一处查看自选股的行情、估值和公告'],
    summary:['TickerWing puts prices, valuation ranges and company filings into one watchlist, so you don’t have to check them in separate places. Every price and risk check shows when it was last updated.',
      'TickerWing 把行情、估值区间和公司公告放进一张自选列表，不用在几个地方来回查。每个报价和每次风险检查都标明更新时间。'],
    shots:[['wing-list','Live prices and risk flags','自选股行情与风险提示'],['wing-detail','Price history and valuation range','历史走势和估值区间']],
    more:['Watchlist Scanner checks the same companies after the market opens and before it closes. It sends an email report with the most important changes first.',
      '配套的 Watchlist Scanner 在开盘后和收盘前检查同一组公司，用邮件发出简报，重要的变化排在前面。'],
    report:['scan-table','Closing report from Watchlist Scanner','Watchlist Scanner 收盘简报'],
    note:['Interface shown in English translation.','']
  },
  {
    name:'SEC File Breakdown', id:'filing', field:['AI tooling','AI 工具'],
    line:['Valuation workbooks with a source for each AI assumption','AI 假设都有财报出处的估值工作簿'],
    summary:['This tool shows where a US company’s valuation sits in its own history and builds an Excel workbook with bear, base and bull scenarios. AI suggests the assumptions and cites the filing behind each one. The calculations run in ordinary code, and every scenario can be edited.',
      '这个工具显示美股公司当前估值在自身历史中的位置，并生成包含悲观、基准、乐观三种情景的 Excel 工作簿。AI 只负责提出假设，并为每项假设注明财报出处；数字由程序计算，三种情景都可以修改。'],
    shots:[['scan-pe','Watchlist with historical P/E percentiles and forward estimates','自选股的历史市盈率分位和前瞻预期'],
      ['filing-browser','Select quarterly and annual filings or generate the three-scenario workbook','选择季度和年度报告，或生成三情景估值工作簿']],
    note:['Interface shown in English translation.','']
  },
  {
    name:'AislePing', id:'aisle', field:['Browser extension','浏览器扩展'],
    line:['Compares Coles and Woolworths on the product page','在商品页比较 Coles 和 Woolworths 的价格'],
    summary:['Open a product at Coles and AislePing finds the same barcode at Woolworths, then shows both prices on the page. On Woolworths pages it shows the Coles price you last saw. Multi-buy deals are worked out per item. Shoppers can save a target price and get an alert when it’s reached.',
      '打开 Coles 的商品页，AislePing 会用条形码找到 Woolworths 的同款商品，把两边的价格一起显示出来；在 Woolworths 的商品页，则显示你上次看到的 Coles 价格。多件优惠会折算成每件的价格。也可以设定目标价，到价时收到提醒。'],
    shots:[['cart-panel','Product page overlay showing the price for one item and the multi-buy offer','商品页上的比价浮层，同时展示单买价格和多件优惠'],
      ['cart-list','Saved items with price targets, paused alerts and stale prices','清单里的目标价、已暂停的提醒和过期价格']],
    note:['Captured from the extension with test products. Interface shown in English translation.','截自运行中的浏览器扩展，商品与价格使用测试数据。']
  },
  {
    name:'Tax Workpaper', id:'tax', field:['Workflow automation','工作流自动化'],
    line:['Finds gaps and duplicates in tax documents','找出报税资料里的缺漏和重复'],
    summary:['Tax Workpaper reads supported PDF statements, then flags missing periods and amounts counted twice. It prepares a worksheet and an evidence pack to check against. Files are read in the browser and aren’t uploaded, and users lodge their own returns through myTax.',
      'Tax Workpaper 读取支持的 PDF 账单，标出缺失的账期和重复计算的金额，再生成底稿和凭证包供核对。文件只在浏览器里读取，不会上传；申报由用户自己在 myTax 提交。'],
    shots:[['tax-checks','Reconciliation checks with the documents and amounts that need review','对账页列出需要复核的单据和金额'],
      ['tax-result','Separate income, deductions and estimated tax for each person','按人分别列出收入、抵扣和税额估算']],
    note:['Captured from a product walkthrough using fictional records.','截自产品操作录屏，使用虚构的测试资料。']
  },
  {
    name:'Rate Review', id:'rate', field:['Broker software','经纪人工具'],
    liveUrl:'https://chrisudf.github.io/rate-review/',
    line:['Checks home loans against published lender rates','用各银行的公开利率核对房贷'],
    summary:['Australian mortgage brokers can check one loan, or load a client list to see which loans are worth reviewing. Rates come from the data lenders publish under the Consumer Data Right and are refreshed twice a week. Each comparison includes lender fees and switching costs in the first-year saving.',
      '澳洲房贷经纪人可以核对一笔贷款，也可以导入客户清单，找出值得重新谈的贷款。利率来自各银行按澳洲消费者数据权（CDR）公开的数据，每周更新两次。首年节省金额已计入银行费用和转贷成本。'],
    shots:[['rate-check','Loan details and eligibility filters in the broker view','经纪人视图中的贷款信息与筛选条件'],
      ['rate-results','Published rates, monthly repayments and the time to recover switching costs','各机构公开利率、每月还款额和转贷回本周期']],
    note:['Captured with the product’s default loan. Rates shown are from 18 December 2026.','截图沿用产品默认贷款参数，利率数据取自 2026 年 12 月 18 日。']
  },
  {
    name:'Portfolio 3D', id:'blackwall', field:['Interactive website','交互网站'],
    liveUrl:'https://chrisudf.github.io/',
    line:['A personal portfolio set in a 3D city','放在 3D 城市里的个人作品集'],
    summary:['A personal portfolio built as a 3D city. Visitors move from a street entrance through a floating gallery to a rooftop above the skyline. A grid view goes straight to the projects.',
      '一个做成 3D 城市的个人作品集。访客从街边入口进入，穿过悬浮画廊，最后到达俯瞰城市的天台。想直接看作品，可以切换到网格视图。'],
    shots:[['blackwall','The entrance at street level','从街道望向入口'],['mesh','The same scene in wireframe','同一机位的线框视图']]
  }
]
