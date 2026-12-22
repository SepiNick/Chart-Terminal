export const SKILL_DOCS_B: Record<string, { en: [string, string, string, string]; fa: [string, string, string, string] }> = {
  'kanchi-dividend-sop': {
    en: [
      "A dividend-stock checklist built on Kanchi's method. It needs the app server, so it does not run in local mode.",
      "For each ticker it reads the dividend history (cuts, freezes, specials, variable payouts), compares the yield with the floor of your profile (income-now 4%, balanced 3%, growth-first 1.5%), checks payout safety by sector, applies an event check and returns a verdict plus a buy-target price. The target is the annual dividend divided by (5-year average yield + alpha, default 0.5 points); the signal is TRIGGERED when the price is at or below it, otherwise WAIT.",
      "It turns a vague 'is this dividend stock cheap and safe?' into explicit pass/hold reasons and one price level to watch. Without adjusted EPS or an event scan it stays fail-safe at HOLD-REVIEW or PASS-CAUTION.",
      "Enter KO, PEP, JNJ with profile balanced and adjusted EPS {\"KO\": 2.9}. If KO pays 1.94 a year and its 5-year average yield is 2.8%, the target yield is 3.3% and the buy target is 1.94 / 0.033 = about 58.79; a price of 58 would show TRIGGERED. It is a level to watch, never an order.",
    ],
    fa: [
      "یک چک‌لیست برای سهام‌های سود نقدی بر پایه‌ی روش Kanchi. به سرور برنامه نیاز دارد و در حالت محلی اجرا نمی‌شود.",
      "برای هر نماد تاریخچه‌ی سود نقدی (کاهش، ثابت ماندن، سود ویژه، پرداخت متغیر) را می‌خواند، بازدهی را با کفِ پروفایل شما می‌سنجد (income-now برابر 4٪، balanced برابر 3٪، growth-first برابر 1.5٪)، ایمنی پرداخت را بر اساس صنعت بررسی می‌کند، یک بررسی رویداد انجام می‌دهد و در پایان حکم نهایی و قیمت هدفِ خرید را می‌دهد. هدف یعنی سود سالانه تقسیم بر (میانگین بازدهی ۵ ساله + آلفا، پیش‌فرض 0.5 واحد)؛ اگر قیمت برابر یا پایین‌تر از آن باشد سیگنال TRIGGERED است، وگرنه WAIT.",
      "به‌جای پرسش مبهم «این سهم سود نقدی ارزان و امن است؟» دلیل‌های روشنِ قبولی یا توقف و یک سطح قیمتی برای زیر نظر گرفتن می‌دهد. بدون EPS تعدیل‌شده یا بررسی رویداد، نتیجه عمداً محتاطانه می‌ماند (HOLD-REVIEW یا PASS-CAUTION).",
      "KO, PEP, JNJ را با پروفایل balanced و EPS تعدیل‌شده‌ی {\"KO\": 2.9} وارد کنید. اگر KO سالانه 1.94 سود بدهد و میانگین بازدهی ۵ ساله‌اش 2.8٪ باشد، بازدهی هدف 3.3٪ می‌شود و قیمت هدف تقریباً 1.94 / 0.033 = 58.79 است؛ قیمت 58 سیگنال TRIGGERED می‌دهد. این فقط یک سطح برای پیگیری است و هرگز دستور خرید نیست.",
    ],
  },
  'kanchi-dividend-review-monitor': {
    en: [
      "A monitor that flags dividend holdings that deserve a forced review. It needs the app server and does not run in local mode.",
      "Input is a list of tickers (empty means the paper account positions). For each it tests six triggers: T1 dividend cut or suspension (latest regular payment more than 1% below the prior one), T2 payout coverage above 1.0 of free cash flow, T3 rising net debt with weak interest coverage, T4 8-K item 4.02 non-reliance filings, T5 structural decline (negative revenue CAGR, falling margin, frozen dividend) and T6 policy change (cut, freeze, special, variable payout). Output is OK, WARN or REVIEW per ticker with suggested next actions.",
      "It keeps income holdings under routine surveillance so a deteriorating dividend is noticed early. It never sells anything; REVIEW only means pause adds and read the disclosure yourself.",
      "Type KO, MO, O (or leave empty to use your paper positions). If a name shows 'T2 WARN: coverage ratio exceeds 1.0' the dividend paid is larger than free cash flow, so add it to the next earnings checklist; a 'T1 REVIEW' means the latest regular dividend fell, so open a review ticket and read the filing.",
    ],
    fa: [
      "یک پایشگر که سهام‌های سود نقدیِ نیازمند بازبینی اجباری را نشان می‌دهد. به سرور برنامه نیاز دارد و در حالت محلی اجرا نمی‌شود.",
      "ورودی فهرستی از نمادهاست (خالی یعنی پوزیشن‌های حساب کاغذی). برای هر نماد شش محرک را می‌سنجد: T1 کاهش یا توقف سود نقدی (آخرین پرداخت عادی بیش از 1٪ کمتر از قبلی)، T2 نسبت پوشش پرداخت بالاتر از 1.0 نسبت به جریان نقد آزاد، T3 افزایش خالص بدهی همراه با پوشش بهره‌ی ضعیف، T4 گزارش‌های 8-K بند 4.02 (عدم اتکا به صورت‌های مالی)، T5 افول ساختاری (رشد منفی درآمد، افت حاشیه سود، سود ثابت) و T6 تغییر سیاست (کاهش، ثابت ماندن، سود ویژه، پرداخت متغیر). خروجی برای هر نماد OK، WARN یا REVIEW به‌همراه اقدام‌های پیشنهادی است.",
      "دارایی‌های درآمدزا را به‌صورت دوره‌ای زیر نظر می‌گیرد تا بدتر شدن سود نقدی زود دیده شود. هیچ چیزی را نمی‌فروشد؛ REVIEW فقط یعنی خرید اضافه را متوقف کنید و افشای کامل را خودتان بخوانید.",
      "KO, MO, O را بنویسید (یا خالی بگذارید تا پوزیشن‌های حساب کاغذی بررسی شوند). اگر نمادی «T2 WARN: coverage ratio exceeds 1.0» گرفت یعنی سود پرداختی از جریان نقد آزاد بیشتر است و باید در چک‌لیست گزارش بعدی بیاید؛ «T1 REVIEW» یعنی آخرین سود نقدی عادی کم شده و باید پرونده‌ی بازبینی باز کنید و گزارش را بخوانید.",
    ],
  },
  'kanchi-dividend-us-tax-accounting': {
    en: [
      "A planning sheet that classifies US dividends as likely qualified or likely ordinary. It is a planning aid, not tax advice.",
      "Input is an optional JSON list of holdings with ticker, instrument (stock, reit, bdc, mlp), account and holdDays; without it the paper account positions are used and holding days are counted from the first buy (capped at 121). REITs and BDCs are ordinary-likely, MLPs are out of scope (check the K-1), other stocks are qualified-likely when held at least 61 days in the 121-day window (91 for preferred), and each row gets an account-location hint.",
      "It helps you decide which dividend payers belong in a taxable or a tax-advantaged account and spot holdings sold too soon to qualify. Always confirm with your broker's 1099-DIV and a tax professional.",
      "Paste [{\"ticker\":\"O\",\"instrument\":\"reit\",\"account\":\"taxable\",\"holdDays\":80},{\"ticker\":\"KO\",\"instrument\":\"stock\",\"account\":\"taxable\",\"holdDays\":80}]. O comes out ordinary-likely with a tax-advantaged location hint, while KO is qualified-likely because 80 days is at least 61.",
    ],
    fa: [
      "یک برگه‌ی برنامه‌ریزی که سود نقدی آمریکایی را «احتمالاً واجد شرایط (qualified)» یا «احتمالاً عادی (ordinary)» دسته‌بندی می‌کند. ابزار برنامه‌ریزی است و مشاوره‌ی مالیاتی نیست.",
      "ورودی یک فهرست JSON اختیاری از دارایی‌ها با ticker، instrument (stock، reit، bdc، mlp)، account و holdDays است؛ اگر خالی باشد پوزیشن‌های حساب کاغذی به کار می‌روند و روزهای نگهداری از اولین خرید شمرده می‌شود (حداکثر 121). صندوق‌های REIT و BDC احتمالاً عادی‌اند، MLP خارج از دامنه است (باید K-1 را بررسی کنید)، سهام دیگر اگر دست‌کم 61 روز از پنجره‌ی 121 روزه نگه داشته شده باشد (برای ترجیحی 91) احتمالاً qualified است و هر ردیف یک پیشنهاد برای نوع حساب هم دارد.",
      "کمک می‌کند تصمیم بگیرید کدام سهام‌های سود نقدی در حساب مشمول مالیات و کدام در حساب با مزیت مالیاتی بهتر است و دارایی‌هایی را که زود فروخته شده‌اند و شرایط را از دست داده‌اند ببینید. همیشه با فرم 1099-DIV کارگزار و یک متخصص مالیاتی تطبیق دهید.",
      "این را بچسبانید: [{\"ticker\":\"O\",\"instrument\":\"reit\",\"account\":\"taxable\",\"holdDays\":80},{\"ticker\":\"KO\",\"instrument\":\"stock\",\"account\":\"taxable\",\"holdDays\":80}]. نتیجه: O احتمالاً ordinary با پیشنهاد حساب دارای مزیت مالیاتی است و KO چون 80 روز بیشتر از 61 است احتمالاً qualified است.",
    ],
  },
  'macro-regime-detector': {
    en: [
      "A slow, structural market-regime detector with a 1 to 2 year horizon. It needs the app server and does not run in local mode.",
      "It takes no inputs. It builds monthly series for six cross-asset signals (RSP/SPY concentration, 10Y minus 2Y yield curve, HYG/LQD credit, IWM/SPY size, SPY/TLT equity versus bond with the stock-bond correlation, XLY/XLP sector rotation), detects 6 vs 12 month moving-average crossovers and momentum, scores each 0 to 100 for transition strength and votes the overall regime: Concentration, Broadening, Contraction, Inflationary or Transitional.",
      "It gives the big-picture backdrop (are mega-caps leading, is the market broadening, is credit stressed) so you can match portfolio style to it rather than react to daily noise. It is slow and not a timing tool.",
      "Open it and read the regime plus the six components. If it votes Broadening with a golden cross in IWM/SPY and RSP/SPY, small and mid caps and equal-weight exposure are gaining relative strength; Contraction with falling HYG/LQD signals credit stress and a more defensive stance. Treat it as context only.",
    ],
    fa: [
      "یک تشخیص‌دهنده‌ی کند و ساختاریِ رژیم بازار با افق 1 تا 2 سال. به سرور برنامه نیاز دارد و در حالت محلی اجرا نمی‌شود.",
      "ورودی ندارد. شش سیگنال میان‌دارایی‌ها را به‌صورت ماهانه می‌سازد (تمرکز RSP/SPY، شیب منحنی بازدهی 10 ساله منهای 2 ساله، اعتبار HYG/LQD، اندازه IWM/SPY، سهام در برابر اوراق SPY/TLT همراه با همبستگی سهام و اوراق، و چرخش بخشی XLY/XLP)، تقاطع میانگین متحرک 6 و 12 ماهه و مومنتوم را تشخیص می‌دهد، برای هر کدام قدرت گذار را از 0 تا 100 امتیاز می‌دهد و در نهایت رأی‌گیری می‌کند: Concentration، Broadening، Contraction، Inflationary یا Transitional.",
      "تصویر کلان بازار را می‌دهد (آیا سهام‌های بزرگ پیشروند، بازار گسترده می‌شود، فشار اعتباری هست) تا سبک پرتفوی را با آن هماهنگ کنید و به نوسان روزانه واکنش نشان ندهید. کند است و ابزار زمان‌بندی نیست.",
      "آن را باز کنید و رژیم و شش مؤلفه را بخوانید. اگر رأی Broadening باشد و در IWM/SPY و RSP/SPY تقاطع طلایی دیده شود، سهام کوچک و متوسط و وزن‌برابر در حال قوی‌تر شدن نسبی‌اند؛ Contraction همراه با افت HYG/LQD نشانه‌ی فشار اعتباری و حالت دفاعی‌تر است. فقط به‌عنوان زمینه به آن نگاه کنید.",
    ],
  },
  'options-strategy-advisor': {
    en: [
      "An options strategy simulator that prices multi-leg positions with Black-Scholes. Values are theoretical, not market quotes.",
      "Inputs: underlying symbol, strategy (long call/put, covered call, protective put, bull call spread, bear put spread, straddle, strangle, iron condor, call butterfly), strikes lowest first (empty means around the current price), days to expiry, volatility % (empty means 30-day historical from the chart), risk-free rate and dividend yield. Output: net debit or credit, max profit, max loss, breakevens, the Greeks and a P/L table at expiry; option legs count 100 units per contract.",
      "It is for learning and for comparing the shape of risk and reward of strategies before you look at real option chains. Real premiums include the volatility the market expects, so they will differ.",
      "Choose AAPL, Bull call spread, strikes 190, 200, 30 days, leave volatility empty. The result shows the debit paid, a max loss equal to that debit and a max profit near (200 - 190) x 100 minus the debit, with the breakeven slightly above 190 plus the debit per share. Compare it with the same strikes as a straddle to see how the profile changes.",
    ],
    fa: [
      "یک شبیه‌ساز استراتژی اختیار معامله که موقعیت‌های چندپایه را با مدل Black-Scholes قیمت‌گذاری می‌کند. اعداد نظری‌اند و قیمت واقعی بازار نیستند.",
      "ورودی‌ها: نماد پایه، استراتژی (long call/put، covered call، protective put، bull call spread، bear put spread، straddle، strangle، iron condor، call butterfly)، قیمت‌های اعمال از کم به زیاد (خالی یعنی اطراف قیمت فعلی)، روز تا سررسید، نوسان ٪ (خالی یعنی نوسان تاریخی 30 روزه از نمودار)، نرخ بدون ریسک و بازده سود نقدی. خروجی: بدهکاری یا بستانکاری خالص، حداکثر سود، حداکثر زیان، نقاط سربه‌سر، Greeks و جدول سود و زیان در سررسید؛ هر قرارداد اختیار 100 واحد حساب می‌شود.",
      "برای یادگیری و مقایسه‌ی شکل ریسک و بازده استراتژی‌ها پیش از دیدن زنجیره‌ی واقعی اختیار معامله مفید است. پریمیوم واقعی شامل نوسانی است که بازار انتظار دارد، پس عددها فرق خواهند داشت.",
      "AAPL، استراتژی Bull call spread، قیمت‌های اعمال 190 و 200، 30 روز را انتخاب کنید و نوسان را خالی بگذارید. نتیجه مبلغ پرداختی (debit) را نشان می‌دهد؛ حداکثر زیان برابر همان مبلغ و حداکثر سود حدود (200 - 190) × 100 منهای آن است و نقطه‌ی سربه‌سر کمی بالاتر از 190 به‌علاوه‌ی debit هر سهم است. همان قیمت‌ها را با straddle هم امتحان کنید تا تفاوت شکل سود و زیان را ببینید.",
    ],
  },
  'pair-trade-screener': {
    en: [
      "A screener for market-neutral pair trades based on cointegration. It needs the app server and does not run in local mode.",
      "Pick a sector (largest stocks, up to 60) or type your own symbols, and a minimum correlation (default 0.70). It tests every pair on about 2 years of closes: correlated pairs whose OLS spread A minus beta times B is cointegrated (ADF p below 0.05) are listed with p-value, hedge ratio beta, half-life in days and the 90-day z-score. A z above +2 gives a SHORT signal (short A, long B), below -2 a LONG signal, in between NONE.",
      "It finds statistically linked stocks whose spread has stretched, a basis for studying relative-value ideas that do not depend on market direction. Relationships break, so re-test before relying on one.",
      "Choose Energy with max 30, minimum correlation 0.7. If XOM/CVX appears with beta 0.9 and z = +2.3, the spread is stretched: the plan would be to short $5,000 of XOM and go long 0.9 x $5,000 = $4,500 of CVX and look to exit near z = 0. It is only a candidate list, no order is placed.",
    ],
    fa: [
      "یک غربالگر برای معاملات جفتیِ خنثی نسبت به بازار بر پایه‌ی هم‌انباشتگی (cointegration). به سرور برنامه نیاز دارد و در حالت محلی اجرا نمی‌شود.",
      "یک صنعت (بزرگ‌ترین سهام، تا 60 نماد) را انتخاب کنید یا نمادهای خودتان را بنویسید و حداقل همبستگی را بدهید (پیش‌فرض 0.70). همه‌ی جفت‌ها روی حدود 2 سال قیمت پایانی آزمون می‌شوند: جفت‌های همبسته‌ای که اسپرد OLS آن‌ها یعنی A منهای بتا ضرب در B هم‌انباشته باشد (ADF با p زیر 0.05) همراه با p-value، ضریب پوشش بتا، نیمه‌عمر به روز و z-score ۹۰ روزه فهرست می‌شوند. z بالاتر از +2 سیگنال SHORT (فروش A و خرید B)، پایین‌تر از -2 سیگنال LONG و بین این دو NONE است.",
      "سهام‌هایی را پیدا می‌کند که از نظر آماری به هم وابسته‌اند و اسپردشان کشیده شده است؛ پایه‌ای برای مطالعه‌ی ایده‌های ارزش نسبی که به جهت بازار بستگی ندارند. روابط می‌شکنند، پس پیش از اتکا دوباره آزمون کنید.",
      "صنعت Energy با حداکثر 30 و حداقل همبستگی 0.7 را انتخاب کنید. اگر XOM/CVX با بتای 0.9 و z برابر +2.3 ظاهر شد یعنی اسپرد کشیده است؛ طرح این است که 5,000 دلار XOM فروخته و 0.9 × 5,000 = 4,500 دلار CVX خریده شود و خروج نزدیک z = 0 دنبال شود. این فقط فهرست کاندیدا است و هیچ دستوری ثبت نمی‌شود.",
    ],
  },
  'parabolic-short-trade-planner': {
    en: [
      "A watchlist builder for parabolic exhaustion shorts in the Qullamaggie style. It needs the app server and does not run in local mode.",
      "In safe_largecap mode it keeps stocks at least 25% and 4 ATR above the 20-day MA after a 30%+ 5-day run, then scores 0 to 100 on MA extension (30%), acceleration (25%), volume climax (20%), range expansion (15%) and liquidity (10%) and grades A (85+), B (70+), C (50+) or D. A and B names get conditional plans (opening-range-low break, first red 5-minute candle, VWAP fail) with a stop near HOD + 0.25 ATR, share counts from your risk in bps and max position %, and SSR and borrow warnings.",
      "It shortlists overextended stocks for a manual short-side watchlist and shows where each plan would be invalid. Shorting parabolic stocks is risky and borrow must be located by hand.",
      "Use mode safe_largecap, universe 500, risk 50 bps, max position 10%. On a 100,000 equity that is a 500 risk budget and a 10,000 position cap; an A-grade name with plan stop 12.40 and low 11.20 would size as the smaller of 500 / 1.20 = 416 shares and 10,000 / 11.20 = 892 shares, so 416. Treat it as a conditional plan, never an order.",
    ],
    fa: [
      "یک سازنده‌ی فهرست پیگیری برای شورت‌های «فرسودگی سهمی» (parabolic) به سبک Qullamaggie. به سرور برنامه نیاز دارد و در حالت محلی اجرا نمی‌شود.",
      "در حالت safe_largecap سهام‌هایی را نگه می‌دارد که دست‌کم 25٪ و 4 ATR بالاتر از میانگین 20 روزه‌اند و پیش از آن در 5 روز بیش از 30٪ رشد کرده‌اند، سپس از 0 تا 100 امتیاز می‌دهد: کشیدگی از میانگین (30٪)، شتاب (25٪)، اوج حجم (20٪)، گسترش دامنه (15٪) و نقدشوندگی (10٪) و درجه‌ی A (از 85)، B (از 70)، C (از 50) یا D می‌دهد. برای A و B طرح‌های شرطی ساخته می‌شود (شکست کفِ بازه‌ی ابتدایی، اولین کندل قرمز 5 دقیقه‌ای، شکست VWAP) با حدضرر نزدیک HOD + 0.25 ATR، تعداد سهم بر اساس ریسک به bps و حداکثر اندازه‌ی پوزیشن و هشدارهای SSR و قرض سهام.",
      "سهام‌های بیش از حد کشیده را برای فهرست پیگیریِ شورت دستی کوتاه‌فهرست می‌کند و نشان می‌دهد هر طرح کجا باطل می‌شود. شورت کردن سهام‌های پارابولیک پرخطر است و قرض سهام را باید دستی پیدا کنید.",
      "حالت safe_largecap، جهان 500، ریسک 50 bps و حداکثر پوزیشن 10٪ را بدهید. روی حساب 100,000 یعنی بودجه‌ی ریسک 500 و سقف پوزیشن 10,000؛ سهمی با درجه‌ی A که حدضررش 12.40 و کفش 11.20 است، حجم را کمینه‌ی 500 / 1.20 = 416 و 10,000 / 11.20 = 892 می‌گیرد، یعنی 416 سهم. این فقط طرح شرطی است و دستور نیست.",
    ],
  },
  'pead-screener': {
    en: [
      "A screener for Post-Earnings Announcement Drift setups. It needs the app server and does not run in local mode.",
      "Inputs: reported in the last N days (default 14), minimum earnings gap % (default 3), universe size or your own symbols. Reporters and timing come from SEC 8-Ks. For each gap-up it rebuilds weekly candles, waits for the first red week after the gap, and marks a BREAKOUT when a green week closes above that red week's high. It scores setup quality 30%, breakout strength 25%, liquidity 25% and risk/reward 20% (Strong Setup 85+, Good 70+, Developing 55+) with entry, stop at the red week's low and a 2R target.",
      "It organizes the weeks after an earnings gap into a clear watch-then-trigger routine, instead of chasing the gap day. Stages are MONITORING, SIGNAL_READY, BREAKOUT or EXPIRED after 5 weeks.",
      "Use days 14, minimum gap 3, universe 300. If a stock gapped +8% and its first red week had a low of 90 and a high of 96, a green week closing above 96 with price 100 gives stop 90, risk 10 and a 2R target of 120. A name still in SIGNAL_READY is simply a watch candidate.",
    ],
    fa: [
      "یک غربالگر برای ستاپ‌های رانش پس از اعلام سود (PEAD). به سرور برنامه نیاز دارد و در حالت محلی اجرا نمی‌شود.",
      "ورودی‌ها: گزارش‌شده در N روز گذشته (پیش‌فرض 14)، حداقل گپ سود ٪ (پیش‌فرض 3)، اندازه‌ی جهان یا نمادهای خودتان. شرکت‌های گزارش‌دهنده و زمان گزارش از 8-K های SEC می‌آید. برای هر گپ صعودی کندل‌های هفتگی را از نو می‌سازد، منتظر اولین هفته‌ی قرمز پس از گپ می‌ماند و وقتی یک هفته‌ی سبز بالای سقف آن هفته‌ی قرمز ببندد وضعیت BREAKOUT می‌دهد. امتیاز: کیفیت ستاپ 30٪، قدرت شکست 25٪، نقدشوندگی 25٪ و ریسک به ریوارد 20٪ (Strong Setup از 85، Good از 70، Developing از 55) همراه با ورود، حدضرر در کفِ هفته‌ی قرمز و هدف 2R.",
      "هفته‌های پس از گپ سود را به یک روال روشنِ «نگاه کن، بعد ماشه» تبدیل می‌کند تا دنبال روز گپ ندوید. مرحله‌ها: MONITORING، SIGNAL_READY، BREAKOUT یا EXPIRED پس از 5 هفته.",
      "روز 14، حداقل گپ 3 و جهان 300 را بدهید. اگر سهمی +8٪ گپ زده و اولین هفته‌ی قرمزش کف 90 و سقف 96 داشته، بسته شدن هفته‌ی سبز بالای 96 با قیمت 100 یعنی حدضرر 90، ریسک 10 و هدف 2R برابر 120. سهمی که هنوز SIGNAL_READY است فقط کاندیدای پیگیری است.",
    ],
  },
  'trader-pelosi': {
    en: [
      "A reader of stock trades that members of Congress disclose under the STOCK Act (House Periodic Transaction Reports). It needs the app server and does not run in local mode.",
      "Inputs: member (last name or First Last, default Pelosi, empty means everyone), number of reports to read (default 5, max 30) and year. It lists the House Clerk's filings, reads each report into rows with owner, asset and ticker, purchase or sale, options, trade date, amount range and days to disclose, and flags LATE (over 45 days) and stocks you hold. Scanned PDFs it cannot parse are shown as links.",
      "It makes public disclosures easy to browse and compare with your own holdings. Filings come up to 45 days after the trade and amounts are only ranges, so this is public history, not inside information or a signal.",
      "Leave member as Pelosi, reports 5, year 2026. A row such as 'NVDA, purchase, 2026-01-14, $250,001 - $500,000, 31 days to disclose, you hold it' tells you the trade was filed on time and overlaps with your position; a row with LATE took more than 45 days to file.",
    ],
    fa: [
      "یک خواننده‌ی معاملات سهامی که اعضای کنگره طبق قانون STOCK Act افشا می‌کنند (گزارش‌های دوره‌ای معاملات مجلس نمایندگان). به سرور برنامه نیاز دارد و در حالت محلی اجرا نمی‌شود.",
      "ورودی‌ها: عضو (نام خانوادگی یا «نام نام‌خانوادگی»، پیش‌فرض Pelosi، خالی یعنی همه)، تعداد گزارش‌هایی که خوانده شود (پیش‌فرض 5، حداکثر 30) و سال. فهرست پرونده‌های دفتر مجلس را می‌گیرد، هر گزارش را به ردیف‌هایی با مالک، دارایی و نماد، خرید یا فروش، اختیار معامله، تاریخ معامله، بازه‌ی مبلغ و روزهای تا افشا تبدیل می‌کند و LATE (بیش از 45 روز) و سهام‌هایی را که خودتان دارید علامت می‌زند. PDF های اسکن‌شده‌ای که قابل تجزیه نیستند به‌صورت لینک می‌آیند.",
      "مرور افشاهای عمومی و مقایسه‌ی آن‌ها با دارایی‌های خودتان را آسان می‌کند. گزارش‌ها تا 45 روز پس از معامله می‌رسند و مبلغ‌ها فقط بازه‌اند؛ پس این تاریخچه‌ی عمومی است، نه اطلاعات نهانی و نه سیگنال.",
      "عضو را Pelosi، گزارش‌ها را 5 و سال را 2026 بگذارید. ردیفی مثل «NVDA، خرید، 2026-01-14، 250,001 تا 500,000 دلار، 31 روز تا افشا، you hold it» یعنی معامله به‌موقع گزارش شده و با پوزیشن شما هم‌پوشانی دارد؛ ردیف دارای LATE بیش از 45 روز دیر گزارش شده است.",
    ],
  },
  'stockbee-episodic-pivot-analyzer': {
    en: [
      "An analyzer for Episodic Pivots: a fresh catalyst that re-rates a neglected stock with a gap and a volume shock. It needs the app server and does not run in local mode.",
      "Give catalyst events one per line as SYMBOL [YYYY-MM-DD] [earnings|guidance|fda|m&a|contract|...] [headline], or leave it empty to scan today's gappers of at least 4%. Each gets a 0 to 100 score from catalyst quality (35%), price action (20%), volume shock (20%), neglect/re-rating (10%), liquidity (10%) and risk to the EP-day low (5%), and a Day-1 state: ACTIONABLE_DAY1 (85+ and confirmed), DAY1_WATCH (75+), DELAYED_EP_WATCH, CATALYST_WATCH or REJECT.",
      "It separates real catalyst-driven re-ratings from random gaps and shows how wide the risk to the day's low is (over 10% disqualifies Day 1). Candidates only, never signals.",
      "Enter the line: NVDA 2026-05-22 guidance raise record data center demand. A guidance raise starts from a high catalyst base; if it gapped +9% on 6x volume, closed in the top 20% of its range and risk to the low is 4%, it can reach ACTIONABLE_DAY1. A weak close below 40% of the range instead sends it to DELAYED_EP_WATCH.",
    ],
    fa: [
      "تحلیل‌گر Episodic Pivot: یک کاتالیزور تازه که با گپ و شوک حجمی، سهمی مغفول را بازارزش‌گذاری می‌کند. به سرور برنامه نیاز دارد و در حالت محلی اجرا نمی‌شود.",
      "رویدادهای کاتالیزور را هر یک در یک خط به شکل SYMBOL [YYYY-MM-DD] [earnings|guidance|fda|m&a|contract|...] [تیتر] بدهید یا خالی بگذارید تا گپ‌دارهای امروز با حداقل 4٪ اسکن شوند. هر مورد از 0 تا 100 امتیاز می‌گیرد: کیفیت کاتالیزور (35٪)، رفتار قیمت (20٪)، شوک حجم (20٪)، مغفول بودن و بازارزش‌گذاری (10٪)، نقدشوندگی (10٪) و ریسک تا کف روز EP (5٪)، و یک وضعیت روز اول: ACTIONABLE_DAY1 (از 85 و تأییدشده)، DAY1_WATCH (از 75)، DELAYED_EP_WATCH، CATALYST_WATCH یا REJECT.",
      "بازارزش‌گذاری‌های واقعی ناشی از کاتالیزور را از گپ‌های تصادفی جدا می‌کند و نشان می‌دهد ریسک تا کف روز چقدر است (بیش از 10٪ روز اول را رد می‌کند). فقط کاندیدا می‌دهد، نه سیگنال.",
      "این خط را وارد کنید: NVDA 2026-05-22 guidance raise record data center demand. افزایش پیش‌بینی (guidance) پایه‌ی کاتالیزور بالایی دارد؛ اگر +9٪ گپ زده، حجم 6 برابر بوده، در 20٪ بالای دامنه بسته و ریسک تا کف 4٪ باشد می‌تواند به ACTIONABLE_DAY1 برسد. بسته شدن ضعیف زیر 40٪ دامنه آن را به DELAYED_EP_WATCH می‌برد.",
    ],
  },
  'trader-budget': {
    en: [
      "A budget splitter that turns a sum of money and target weights into proposed buy amounts. It runs locally and places nothing.",
      "Inputs: budget, target weights as JSON (for example {\"BTCUSDT\": 50, \"ETHUSDT\": 30, \"SOLUSDT\": 20}) and the rules: cash buffer % (default 10), max position % (25), max order, min order, fractional units, blocked symbols. It keeps the buffer, pins any slice over the cap at the cap and shares the excess among the others, drops slices under the minimum order (or too small for one whole unit) and rounds so the total is used.",
      "It saves manual math when you start or add to a portfolio and keeps every position within your own limits. Buys still go through the order ticket and the account guard.",
      "Budget 5000, weights BTCUSDT 40, ETHUSDT 30, SOLUSDT 20, XRPUSDT 10, buffer 10%, cap 25%. Investable is 4,500 and the cap is 1,250 per symbol; BTC, ETH and SOL are each pinned at 1,250 and XRP gets the remaining 750, so 4,500 is invested and 500 stays as cash buffer.",
    ],
    fa: [
      "یک تقسیم‌کننده‌ی بودجه که مبلغ و وزن‌های هدف را به مبلغ‌های پیشنهادیِ خرید تبدیل می‌کند. محلی اجرا می‌شود و هیچ دستوری ثبت نمی‌کند.",
      "ورودی‌ها: بودجه، وزن‌های هدف به‌صورت JSON (مثلاً {\"BTCUSDT\": 50, \"ETHUSDT\": 30, \"SOLUSDT\": 20}) و قواعد: بافر نقد ٪ (پیش‌فرض 10)، حداکثر پوزیشن ٪ (25)، حداکثر سفارش، حداقل سفارش، واحد کسری و نمادهای مسدود. بافر نقد را کنار می‌گذارد، هر سهمی را که از سقف بیشتر شود روی سقف نگه می‌دارد و مازاد را بین بقیه پخش می‌کند، سهم‌های کمتر از حداقل سفارش (یا کوچک‌تر از یک واحد کامل) را حذف می‌کند و گرد می‌کند تا کل مبلغ مصرف شود.",
      "هنگام شروع یا افزودن به پرتفوی از محاسبه‌ی دستی بی‌نیازتان می‌کند و هر پوزیشن را در حدود خودتان نگه می‌دارد. خرید همچنان از طریق فرم سفارش و محافظ حساب انجام می‌شود.",
      "بودجه 5000، وزن‌ها BTCUSDT برابر 40، ETHUSDT برابر 30، SOLUSDT برابر 20، XRPUSDT برابر 10، بافر 10٪ و سقف 25٪. مبلغ قابل سرمایه‌گذاری 4,500 و سقف هر نماد 1,250 است؛ BTC و ETH و SOL هر کدام روی 1,250 می‌مانند و XRP باقی‌مانده یعنی 750 را می‌گیرد؛ در نتیجه 4,500 سرمایه‌گذاری و 500 به‌عنوان بافر نقد نگه داشته می‌شود.",
    ],
  },
  'trader-rebalance': {
    en: [
      "A rebalancer that compares your paper account with target weights and proposes the trades to realign it. It places nothing.",
      "Inputs: target weights (JSON), drift band in percentage points (default 5) and the same rules as the budget skill (cash buffer, max position, max/min order, fractional, blocked). It values each position, computes current versus target percent, trades only symbols whose drift exceeds the band, lists sells first and then buys, and scales the buys down to the cash available above the buffer. Symbols not in your weights are left alone.",
      "It keeps a portfolio near its plan without constant tinkering: small drifts are ignored and only meaningful ones create trades.",
      "Account 10,000 = BTC 6,000, ETH 2,000, cash 2,000; weights BTC 50, ETH 30; band 5, buffer 10%, max position 60%. Targets are 56.25% and 33.75% of the account: BTC drifts +3.75 (inside the band, hold) while ETH drifts -13.75, so a buy of about 1,375 is wanted, but only 1,000 is free above the 1,000 buffer, so the buy is scaled to about 73%.",
    ],
    fa: [
      "یک بازتعادل‌کننده که حساب کاغذی شما را با وزن‌های هدف مقایسه می‌کند و معاملاتِ لازم برای بازگرداندن تعادل را پیشنهاد می‌دهد. چیزی ثبت نمی‌کند.",
      "ورودی‌ها: وزن‌های هدف (JSON)، باند انحراف به واحد درصد (پیش‌فرض 5) و همان قواعد ابزار بودجه (بافر نقد، حداکثر پوزیشن، حداکثر و حداقل سفارش، واحد کسری، مسدودها). ارزش هر پوزیشن را حساب می‌کند، درصد فعلی را با هدف مقایسه می‌کند، فقط برای نمادهایی که انحرافشان از باند بیشتر است معامله پیشنهاد می‌دهد، اول فروش‌ها و بعد خریدها را فهرست می‌کند و خریدها را به نقدِ بالاتر از بافر کاهش می‌دهد. نمادهایی که در وزن‌ها نیستند دست‌نخورده می‌مانند.",
      "پرتفوی را بدون دست‌کاری دائمی نزدیک برنامه نگه می‌دارد: انحراف‌های کوچک نادیده گرفته می‌شود و فقط انحراف‌های معنادار معامله می‌سازند.",
      "حساب 10,000 شامل BTC برابر 6,000، ETH برابر 2,000 و نقد 2,000؛ وزن‌ها BTC برابر 50 و ETH برابر 30؛ باند 5، بافر 10٪ و سقف پوزیشن 60٪. هدف‌ها 56.25٪ و 33.75٪ حساب‌اند: انحراف BTC برابر +3.75 است (داخل باند، بدون معامله) ولی ETH انحراف -13.75 دارد و خریدی حدود 1,375 می‌خواهد؛ اما فقط 1,000 بالاتر از بافر 1,000 آزاد است، پس خرید حدود 73٪ کوچک می‌شود.",
    ],
  },
  'trader-risk': {
    en: [
      "A pre-trade check that tests proposed orders against your own limits before you place them. It runs locally.",
      "Input is a JSON list of orders (sym, side, and exactly one of qty or notional, optionally type and price), max orders per day, whether short sales are allowed and the rules (cash buffer %, max position %, max and min order, blocked symbols). Each order gets PASS or BLOCK with reasons: bad format, blocked symbol, size under minimum or over maximum, not enough cash or buffer breached, position over the cap after the fill, short sale, duplicate, daily limit. Passing orders are applied in sequence to the account.",
      "It is a seatbelt that catches fat-finger and limit breaches in a basket of orders before they reach the order ticket.",
      "With a 10,000 cash account, buffer 10%, cap 25% and max order 2,000, paste [{\"sym\":\"BTCUSDT\",\"side\":\"buy\",\"notional\":1500},{\"sym\":\"ETHUSDT\",\"side\":\"buy\",\"notional\":3000}]. The first passes (15% of the account, cash stays above the buffer); the second is BLOCK for exceeding the 2,000 max order and for making ETH 30% of the account, over the 25% cap.",
    ],
    fa: [
      "یک بررسی پیش از معامله که سفارش‌های پیشنهادی را پیش از ثبت با محدودیت‌های خودتان می‌سنجد. محلی اجرا می‌شود.",
      "ورودی یک فهرست JSON از سفارش‌هاست (sym، side و دقیقاً یکی از qty یا notional، به‌علاوه‌ی اختیاری type و price)، حداکثر سفارش در روز، مجاز بودن فروش استقراضی و قواعد (بافر نقد ٪، حداکثر پوزیشن ٪، حداکثر و حداقل سفارش، نمادهای مسدود). هر سفارش PASS یا BLOCK می‌گیرد همراه دلیل: قالب نادرست، نماد مسدود، اندازه کمتر از حداقل یا بیشتر از حداکثر، کمبود نقد یا نقض بافر، بیش از سقف پوزیشن پس از اجرا، فروش استقراضی، تکراری، سقف روزانه. سفارش‌های ردشده به ترتیب روی حساب اعمال می‌شوند.",
      "یک کمربند ایمنی است که اشتباه تایپی و نقض محدودیت‌ها را در یک دسته سفارش پیش از رسیدن به فرم سفارش می‌گیرد.",
      "با حساب 10,000 نقد، بافر 10٪، سقف 25٪ و حداکثر سفارش 2,000 این را بچسبانید: [{\"sym\":\"BTCUSDT\",\"side\":\"buy\",\"notional\":1500},{\"sym\":\"ETHUSDT\",\"side\":\"buy\",\"notional\":3000}]. اولی PASS است (15٪ حساب و نقد بالاتر از بافر می‌ماند)؛ دومی BLOCK است چون از حداکثر سفارش 2,000 بیشتر است و ETH را 30٪ حساب می‌کند که از سقف 25٪ بالاتر است.",
    ],
  },
  'crypto-regime-analyzer': {
    en: [
      "A 0 to 100 crypto market regime score (risk-on, neutral or risk-off) from free public data. It needs the app server and does not run in local mode.",
      "Input: universe size, the top N coins by market cap (default 20). It scores six weighted components: BTC trend structure vs 50/200-day MA (25%), alt breadth above the 200-day MA (20%), BTC dominance regime (15%), perpetual funding (15%), drawdown and volatility (15%) and 30-day momentum thrust (10%). Components without data are dropped and the rest reweighted; with fewer than 4 components the result is UNKNOWN. Score 80+ is RISK_ON, 40 to 79 NEUTRAL, below 40 RISK_OFF.",
      "It summarizes in one number whether the broad crypto market backdrop is healthy or stressed, useful for deciding how much risk to run, and shows which component drives it.",
      "Run it with the top 20 coins. A result of 71 NEUTRAL where BTC trend scores 90 (price above 50-day above 200-day) but funding scores 30 (CROWDED, average above 0.03% per 8h) tells you trend is strong while leverage is stretched. It informs sizing decisions; it does not tell you what to buy.",
    ],
    fa: [
      "یک امتیاز 0 تا 100 برای رژیم بازار کریپتو (ریسک‌پذیر، خنثی یا ریسک‌گریز) از داده‌های عمومی رایگان. به سرور برنامه نیاز دارد و در حالت محلی اجرا نمی‌شود.",
      "ورودی: اندازه‌ی جهان یعنی N ارز برتر بر اساس ارزش بازار (پیش‌فرض 20). شش مؤلفه‌ی وزن‌دار را امتیاز می‌دهد: ساختار روند BTC نسبت به میانگین 50 و 200 روزه (25٪)، پهنای آلت‌کوین‌ها بالای میانگین 200 روزه (20٪)، رژیم دامیننس BTC (15٪)، نرخ فاندینگ قراردادهای دائمی (15٪)، افت از سقف و نوسان (15٪) و شتاب مومنتوم 30 روزه (10٪). مؤلفه‌های بدون داده حذف و وزن بقیه بازتنظیم می‌شود؛ با کمتر از 4 مؤلفه نتیجه UNKNOWN است. امتیاز 80 به بالا RISK_ON، 40 تا 79 NEUTRAL و زیر 40 RISK_OFF است.",
      "در یک عدد نشان می‌دهد فضای کلی بازار کریپتو سالم است یا تحت فشار؛ برای تصمیم درباره‌ی میزان ریسک مفید است و مشخص می‌کند کدام مؤلفه آن را می‌چرخاند.",
      "آن را با 20 ارز برتر اجرا کنید. نتیجه‌ی 71 NEUTRAL که در آن روند BTC امتیاز 90 دارد (قیمت بالای میانگین 50 روزه و آن بالای 200 روزه) ولی فاندینگ امتیاز 30 دارد (CROWDED، میانگین بالای 0.03٪ در هر 8 ساعت) یعنی روند قوی است اما اهرم‌ها کشیده‌اند. این فقط برای تنظیم اندازه‌ی ریسک است و نمی‌گوید چه بخرید.",
    ],
  },
  'residual-edge-analyzer': {
    en: [
      "A statistical check on whether a strategy's returns are genuine edge or just exposure to a baseline such as BTC or ETH. It runs locally.",
      "Inputs: strategy returns (from your journal as daily closed P&L divided by account, or pasted as date,return lines in decimals), account size, baseline symbols (default BTCUSDT), periods per year (365) and rolling window (63 days). It runs an OLS regression of strategy returns on baseline returns with Newey-West (HAC) errors and reports annualized alpha, its t-stat, betas, R squared, residual edge ratio and rolling alpha stability, then a status: RESIDUAL_EDGE, BASELINE_EXPLAINED, RESIDUAL_FRAGILE or INSUFFICIENT_EVIDENCE.",
      "It tells you whether a good-looking track record would have come anyway from being long the market, so you can judge the real skill component. It describes the past sample only and promises nothing.",
      "Choose Journal daily P&L, account 10000, baselines BTCUSDT, ETHUSDT, periods 365, window 63. If the result is BASELINE_EXPLAINED with beta 0.8 on BTC, R squared 0.7 and a small alpha t-stat, most of your gains were just market exposure; RESIDUAL_EDGE needs a significant alpha and positive rolling alpha in most windows. Check Days first: short samples give INSUFFICIENT_EVIDENCE.",
    ],
    fa: [
      "یک آزمون آماری که نشان می‌دهد بازدهی یک استراتژی لبه‌ی واقعی است یا فقط اثر قرار داشتن در معرض یک مبنا مثل BTC یا ETH. محلی اجرا می‌شود.",
      "ورودی‌ها: بازدهی استراتژی (از ژورنال به‌صورت سود و زیان روزانه‌ی بسته‌شده تقسیم بر حساب، یا چسباندن خط‌های تاریخ،بازده به‌صورت اعشاری)، اندازه‌ی حساب، نمادهای مبنا (پیش‌فرض BTCUSDT)، دوره‌ها در سال (365) و پنجره‌ی غلتان (63 روز). رگرسیون OLS بازدهی استراتژی روی بازدهی مبناها را با خطاهای Newey-West (HAC) انجام می‌دهد و آلفای سالانه، آماره‌ی t آن، بتاها، R مربع، نسبت لبه‌ی باقیمانده و پایداری آلفای غلتان را گزارش می‌کند و وضعیت می‌دهد: RESIDUAL_EDGE، BASELINE_EXPLAINED، RESIDUAL_FRAGILE یا INSUFFICIENT_EVIDENCE.",
      "نشان می‌دهد آیا سابقه‌ی درخشان شما بدون هنر خاصی و فقط با خرید بازار هم به دست می‌آمد، تا سهم واقعی مهارت را بسنجید. فقط نمونه‌ی گذشته را توصیف می‌کند و هیچ وعده‌ای نمی‌دهد.",
      "Journal daily P&L، حساب 10000، مبناها BTCUSDT و ETHUSDT، دوره 365 و پنجره 63 را بدهید. اگر نتیجه BASELINE_EXPLAINED با بتای 0.8 روی BTC، R مربع 0.7 و t کوچک برای آلفا بود، بیشتر سود شما فقط اثر بازار بوده است؛ RESIDUAL_EDGE آلفای معنادار و آلفای غلتان مثبت در بیشتر پنجره‌ها می‌خواهد. ابتدا Days را ببینید: نمونه‌ی کوتاه INSUFFICIENT_EVIDENCE می‌دهد.",
    ],
  },
  'position-sizer': {
    en: [
      "A position-size calculator for long trades with three methods: fixed-fractional risk to a stop, an ATR stop, or half-Kelly from your win statistics. It runs locally.",
      "Inputs: account size, entry price, stop (or ATR and multiplier, default 2), risk per trade % (default 1), optional Kelly win rate %, average win and average loss, max position % of account (default 20) and optional max sector % with current sector exposure, and whether fractions are allowed. It computes units = risk budget / (entry - stop), then takes the smallest of that and the position and sector caps, reports the binding limit, position value and dollars at risk.",
      "It makes sure one trade can only lose a fixed share of the account and stops oversized positions. Quantities are floored, never rounded up past the risk budget.",
      "Account 10,000, entry 100, stop 95, risk 1%: the budget is 100 and risk per unit is 5, so 20 units (value 2,000, exactly the 20% cap). With a stop of 98 the risk math allows 50 units, but the 20% cap limits it to 20 and says the binding limit is Max position.",
    ],
    fa: [
      "ماشین‌حساب اندازه‌ی پوزیشن برای معاملات خرید با سه روش: ریسک ثابت کسری تا حدضرر، حدضرر بر پایه‌ی ATR یا نیم‌کلی (half-Kelly) از آمار برد شما. محلی اجرا می‌شود.",
      "ورودی‌ها: اندازه‌ی حساب، قیمت ورود، حدضرر (یا ATR و ضریب، پیش‌فرض 2)، ریسک هر معامله ٪ (پیش‌فرض 1)، اختیاری: نرخ برد ٪، میانگین سود و میانگین زیان برای Kelly، حداکثر پوزیشن ٪ از حساب (پیش‌فرض 20) و حداکثر صنعت ٪ همراه با سهم فعلی آن صنعت، و مجاز بودن واحد کسری. تعداد واحد برابر بودجه‌ی ریسک تقسیم بر (ورود - حدضرر) است، سپس کمترینِ آن با سقف پوزیشن و سقف صنعت انتخاب می‌شود و محدودیت اثرگذار، ارزش پوزیشن و مبلغ در معرض ریسک گزارش می‌شود.",
      "مطمئن می‌شود هر معامله فقط سهم ثابتی از حساب را می‌تواند از دست بدهد و پوزیشن‌های بزرگ‌تر از حد را مهار می‌کند. تعداد همیشه به پایین گرد می‌شود و هرگز از بودجه‌ی ریسک بالاتر نمی‌رود.",
      "حساب 10,000، ورود 100، حدضرر 95 و ریسک 1٪: بودجه 100 و ریسک هر واحد 5 است پس 20 واحد (ارزش 2,000 که دقیقاً سقف 20٪ است). با حدضرر 98 محاسبه‌ی ریسک 50 واحد می‌دهد ولی سقف 20٪ آن را به 20 می‌رساند و محدودیت اثرگذار را Max position نشان می‌دهد.",
    ],
  },
  'futures-position-sizer': {
    en: [
      "A contract-count calculator for futures trades using each contract's multiplier and tick size. It runs locally.",
      "Inputs: contract (ES, NQ, YM, QR, VX, ZT, ZF, ZN, ZB, DX, E6, J6, B6, A6, D6, S6, GC, SI, HG, PL, CL, NG, BT), direction, entry, stop, account in USD, risk % and optional max contracts. It checks the stop is on the right side and entry and stop sit on the tick grid, computes stop distance in points and ticks, risk per contract = ticks x tick x multiplier, and contracts = floor(risk budget / risk per contract). It never rounds up past the budget and says No trade if even one contract is too risky.",
      "It gives the exact number of contracts that fits your risk budget so a stop-out costs what you planned. Exchange margin is not computed.",
      "ES long, entry 5000, stop 4980, account 250,000, risk 1%: 20 points is 80 ticks, each contract risks 20 x 50 = 1,000, the budget is 2,500, so 2 contracts with a total risk of 2,000 (0.8%). On a 50,000 account the budget of 500 is below 1,000, so the answer is No trade.",
    ],
    fa: [
      "ماشین‌حساب تعداد قرارداد برای معاملات آتی بر پایه‌ی ضریب و اندازه‌ی تیک هر قرارداد. محلی اجرا می‌شود.",
      "ورودی‌ها: قرارداد (ES، NQ، YM، QR، VX، ZT، ZF، ZN، ZB، DX، E6، J6، B6، A6، D6، S6، GC، SI، HG، PL، CL، NG، BT)، جهت، ورود، حدضرر، حساب به دلار، ریسک ٪ و اختیاری حداکثر قرارداد. بررسی می‌کند حدضرر سمت درست باشد و ورود و حدضرر روی شبکه‌ی تیک بنشینند، فاصله‌ی حدضرر را به پوینت و تیک می‌گیرد، ریسک هر قرارداد را برابر تعداد تیک × اندازه‌ی تیک × ضریب می‌داند و تعداد قرارداد را کفِ (بودجه‌ی ریسک / ریسک هر قرارداد) می‌گیرد. هرگز از بودجه بالاتر گرد نمی‌کند و اگر حتی یک قرارداد هم بیش از حد ریسکی باشد «No trade» می‌دهد.",
      "تعداد دقیق قراردادی را می‌دهد که در بودجه‌ی ریسک شما می‌گنجد تا خوردن حدضرر همان‌قدر هزینه داشته باشد که برنامه‌ریزی کرده‌اید. وجه تضمین بورس محاسبه نمی‌شود.",
      "ES خرید، ورود 5000، حدضرر 4980، حساب 250,000 و ریسک 1٪: 20 پوینت یعنی 80 تیک، ریسک هر قرارداد 20 × 50 = 1,000 و بودجه 2,500 است، پس 2 قرارداد با ریسک کل 2,000 (0.8٪). روی حساب 50,000 بودجه‌ی 500 از 1,000 کمتر است و جواب No trade می‌شود.",
    ],
  },
  'stockbee-20pct-study': {
    en: [
      "A research study of stocks that moved 20% in 5 sessions, in the Stockbee style. It is a model book for research, not a signal service.",
      "Inputs: universe size (largest US stocks, default 500), backfill sessions (default 120, 0 means today only) and whether to include -20% movers. For today's movers it classifies chart pattern, close quality and extension risk and scores continuation and reversal risk; the backfill follows past movers for 1, 3, 5, 10 and 20 days and groups them into cohorts, with rule candidates for review. Backfill uses today's universe, so survivorship bias is flagged.",
      "It builds your own evidence on what happens after big 5-day moves (for example whether strong closes continue more than weak ones) so you can refine a rule before trusting it.",
      "Run it with universe 500 and backfill 120. If the cohort 'close in top 20% of the day, not extended' shows more positive 5-day follow-through than the 'extended, weak close' cohort, that suggests a rule candidate worth testing separately; the survivorship flag reminds you to treat the numbers as optimistic.",
    ],
    fa: [
      "یک مطالعه‌ی پژوهشی روی سهام‌هایی که در 5 جلسه 20٪ حرکت کرده‌اند، به سبک Stockbee. یک «کتاب الگو» برای پژوهش است و سرویس سیگنال نیست.",
      "ورودی‌ها: اندازه‌ی جهان (بزرگ‌ترین سهام آمریکا، پیش‌فرض 500)، جلسه‌های بازپرکردن (پیش‌فرض 120، صفر یعنی فقط امروز) و شامل شدن حرکت‌های منفی 20٪. برای حرکت‌های امروز الگوی نمودار، کیفیت بسته شدن و ریسک کشیدگی را دسته‌بندی می‌کند و ریسک ادامه و برگشت را امتیاز می‌دهد؛ بازپرکردن سهام‌های گذشته را 1، 3، 5، 10 و 20 روز دنبال می‌کند و آن‌ها را در گروه‌های هم‌خانواده (cohort) می‌گذارد و کاندیداهای قاعده را برای بازبینی پیشنهاد می‌دهد. بازپرکردن از جهان امروز استفاده می‌کند، پس سوگیری بقا علامت‌گذاری می‌شود.",
      "شواهد خودتان را درباره‌ی اتفاق پس از حرکت‌های بزرگ 5 روزه می‌سازد (مثلاً آیا بسته شدن قوی بیشتر از ضعیف ادامه می‌یابد) تا پیش از اعتماد، قاعده‌ای را پالایش کنید.",
      "با جهان 500 و بازپرکردن 120 اجرا کنید. اگر گروه «بسته شدن در 20٪ بالای دامنه و بدون کشیدگی» ادامه‌ی مثبتِ 5 روزه‌ی بیشتری از گروه «کشیده با بسته شدن ضعیف» نشان دهد، این یک کاندیدای قاعده است که باید جداگانه آزموده شود؛ علامت سوگیری بقا یادآوری می‌کند که عددها خوشبینانه‌اند.",
    ],
  },
  'trader-tax': {
    en: [
      "A US tax-lot helper for your paper account: cost-basis lots, sale simulation, wash-sale check and tax-loss harvesting candidates. It runs locally and is not tax advice.",
      "Mode 1 'Lots and gains' lists lots rebuilt from your fills with cost, value, gain, short or long term and the date a lot turns long-term. Mode 2 'Simulate a sale' takes symbol, units, price (empty means current) and method (fifo, hifo or specific lot ids) and shows proceeds, basis, short and long-term gain, plus any buy within 30 days before or after that makes a loss a wash sale. Mode 3 'Harvest candidates' lists losing lots above your minimum loss with the date you can rebuy.",
      "It lets you see what a sale would realize and how choosing lots changes it, before you place it. Rules are US federal (one-year holding, 30-day wash sale); check with a tax professional.",
      "Suppose you hold 100 units bought at 50 over a year ago and 100 bought at 70 recently. Simulate selling 100 at 60: FIFO uses the old lot for a 1,000 long-term gain, while HIFO uses the 70 lot for a 1,000 short-term loss, and if you bought the same asset within 30 days the loss is flagged as disallowed.",
    ],
    fa: [
      "یک کمک‌ابزار برای لات‌های مالیاتی آمریکا روی حساب کاغذی شما: لات‌های بهای تمام‌شده، شبیه‌سازی فروش، بررسی wash sale و کاندیدهای برداشت زیان مالیاتی. محلی اجرا می‌شود و مشاوره‌ی مالیاتی نیست.",
      "حالت اول «Lots and gains» لات‌های بازسازی‌شده از معاملات شما را با بها، ارزش، سود، کوتاه‌مدت یا بلندمدت بودن و تاریخ بلندمدت شدن نشان می‌دهد. حالت دوم «Simulate a sale» نماد، تعداد، قیمت (خالی یعنی قیمت فعلی) و روش (fifo، hifo یا شناسه‌ی لات مشخص) را می‌گیرد و عایدی، مبنا، سود کوتاه‌مدت و بلندمدت و هر خریدِ 30 روز قبل یا بعد را که زیان را wash sale می‌کند نشان می‌دهد. حالت سوم «Harvest candidates» لات‌های زیان‌دهِ بالاتر از حداقل زیان شما را با تاریخ مجاز برای خرید دوباره فهرست می‌کند.",
      "پیش از ثبت فروش می‌بینید چه چیزی تحقق می‌یابد و انتخاب لات چقدر آن را تغییر می‌دهد. قواعد فدرال آمریکا است (نگهداری یک‌ساله، wash sale 30 روزه)؛ با متخصص مالیاتی چک کنید.",
      "فرض کنید 100 واحد با قیمت 50 بیش از یک سال پیش و 100 واحد با قیمت 70 اخیراً خریده‌اید. فروش 100 واحد به قیمت 60 را شبیه‌سازی کنید: با FIFO لات قدیمی مصرف می‌شود و 1,000 سود بلندمدت می‌دهد، با HIFO لات 70 مصرف می‌شود و 1,000 زیان کوتاه‌مدت می‌دهد؛ اگر همان دارایی را در 30 روز اخیر خریده باشید زیان به‌عنوان رد‌شده (disallowed) علامت می‌خورد.",
    ],
  },
  'market-top-detector': {
    en: [
      "A heuristic 0 to 100 score of the risk of a 10 to 20% correction in the next 2 to 8 weeks. It needs the app server and does not run in local mode. It is a risk score, not a probability.",
      "It combines six components: O'Neil distribution days on S&P 500 and NASDAQ (25 sessions, down at least 0.2% on higher volume), leading-stock health, defensive rotation, breadth divergence, index technicals and sentiment, with a correlation discount. Optional inputs: CBOE equity put/call (0.30 to 1.50, last 3 sessions), margin debt YoY % and the leading basket (dynamic or static). Output is the score, a zone (Green 0-20 at 100% exposure, Yellow 20-40 at 80-90%, Orange 40-60 at 60-75%, Red 60-80 at 40-55%, Critical above 80 at 20-35%) and guidance.",
      "It condenses many topping warnings into one dashboard number with a suggested risk budget per zone, helping you decide whether to tighten stops and slow new entries.",
      "Enter put/call 0.62 and margin debt YoY +18, basket dynamic. A result of 47 Orange (Elevated Risk) with a risk budget of 60-75% and the guidance 'no new momentum entries, raise cash' means several components flash caution together; Green says normal sizing. Read the component table to see what drives it.",
    ],
    fa: [
      "یک امتیاز ابتکاری 0 تا 100 برای ریسک اصلاح 10 تا 20 درصدی در 2 تا 8 هفته‌ی آینده. به سرور برنامه نیاز دارد و در حالت محلی اجرا نمی‌شود. امتیاز ریسک است، نه احتمال.",
      "شش مؤلفه را ترکیب می‌کند: روزهای توزیع O'Neil روی S&P 500 و NASDAQ (25 جلسه، افت دست‌کم 0.2٪ با حجم بیشتر)، سلامت سهام‌های پیشرو، چرخش دفاعی، واگرایی پهنای بازار، تکنیکال شاخص‌ها و احساسات بازار، با تخفیف همبستگی. ورودی‌های اختیاری: put/call سهام CBOE (0.30 تا 1.50، سه جلسه‌ی اخیر)، رشد سالانه‌ی بدهی مارجین ٪ و سبد پیشرو (dynamic یا static). خروجی امتیاز، یک ناحیه (سبز 0 تا 20 با نمایش 100٪، زرد 20 تا 40 با 80 تا 90٪، نارنجی 40 تا 60 با 60 تا 75٪، قرمز 60 تا 80 با 40 تا 55٪، بحرانی بالای 80 با 20 تا 35٪) و راهنمایی است.",
      "نشانه‌های هشدار سقف بازار را در یک عدد روی داشبورد جمع می‌کند و برای هر ناحیه بودجه‌ی ریسک پیشنهاد می‌دهد تا تصمیم بگیرید حدضررها را تنگ‌تر کنید و ورودهای تازه را کند کنید.",
      "put/call برابر 0.62، رشد سالانه‌ی مارجین +18 و سبد dynamic را بدهید. نتیجه‌ی 47 در ناحیه‌ی نارنجی (ریسک بالا) با بودجه‌ی ریسک 60 تا 75٪ و راهنمای «ورود مومنتوم تازه نه، نقدینگی را بالا ببر» یعنی چند مؤلفه با هم احتیاط نشان می‌دهند؛ سبز یعنی اندازه‌گذاری عادی. جدول مؤلفه‌ها را بخوانید تا ببینید چه چیزی آن را می‌چرخاند.",
    ],
  },
  'uptrend-analyzer': {
    en: [
      "A 0 to 100 US market health score based on the share of about 2,800 stocks in an uptrend. It uses the public Uptrend Ratio Dashboard and needs the app server, so it does not run in local mode.",
      "It takes no inputs. It scores five parts: breadth (30%), sector participation (25%), cyclical-versus-defensive rotation (15%), momentum from the slope and its acceleration (20%) and historical percentile (10%), then subtracts warning penalties (late cycle -5, high spread -3, divergence -3). The zone is Strong Bull 80+, Bull 60+, Neutral 40+, Cautious 20+ or Bear, each with an equity exposure band (100%, 80-100%, 60-80%, 30-60%, 0-30%).",
      "It shows how many stocks are actually participating, so you can tell a broad advance from a narrow, fragile one and size your overall exposure accordingly.",
      "Open it and read the zone and exposure band. A result like 'Bull, 66, exposure 80-100%' with a warning penalty of -3 says breadth is healthy but a divergence inside the cyclical or defensive group is flagged; a falling score with fewer sectors above their ratio thresholds is a reason to be more selective.",
    ],
    fa: [
      "یک امتیاز 0 تا 100 برای سلامت بازار آمریکا بر پایه‌ی سهم حدود 2,800 سهمی که در روند صعودی‌اند. از داشبورد عمومی Uptrend Ratio استفاده می‌کند و به سرور برنامه نیاز دارد، پس در حالت محلی اجرا نمی‌شود.",
      "ورودی ندارد. پنج بخش را امتیاز می‌دهد: پهنای بازار (30٪)، مشارکت صنعت‌ها (25٪)، چرخش چرخه‌ای در برابر دفاعی (15٪)، مومنتوم از شیب و شتاب آن (20٪) و صدک تاریخی (10٪)، سپس جریمه‌های هشدار را کم می‌کند (اواخر چرخه 5-، اسپرد بالا 3- و واگرایی 3-). ناحیه Strong Bull از 80، Bull از 60، Neutral از 40، Cautious از 20 یا Bear است و هر کدام یک باند نمایش در سهام دارد (100٪، 80 تا 100٪، 60 تا 80٪، 30 تا 60٪، 0 تا 30٪).",
      "نشان می‌دهد واقعاً چند سهم در حرکت مشارکت دارند تا صعودِ گسترده را از صعودِ باریک و شکننده تشخیص دهید و میزان کل نمایش خود را مطابق آن تنظیم کنید.",
      "آن را باز کنید و ناحیه و باند نمایش را بخوانید. نتیجه‌ای مثل «Bull، 66، نمایش 80 تا 100٪» با جریمه‌ی 3- یعنی پهنای بازار سالم است اما واگرایی در گروه چرخه‌ای یا دفاعی علامت خورده؛ امتیاز در حال کاهش با صنعت‌های کمتری بالای آستانه دلیلی برای گزینش‌گرتر بودن است.",
    ],
  },
  'sector-analyst': {
    en: [
      "A US sector-rotation view that ranks the 11 sectors by the share of their stocks in an uptrend. It uses the public Uptrend Ratio Dashboard and needs the app server, so it does not run in local mode.",
      "It takes no inputs. It sorts the sectors by uptrend ratio, flags overbought (above 37%) and oversold (below 9.7%) ones, scores cyclical versus defensive leadership from 0 to 100 (90+ strong risk-on, 70+ risk-on, 45+ balanced, 20+ defensive tilt, below that strong risk-off), warns about late-cycle commodity leadership and divergence inside a group, and estimates which economic-cycle phase the leadership resembles with a confidence level.",
      "It shows where participation is concentrated and whether the market leans toward risk appetite or defense, a useful backdrop for sector tilts. The cycle phase is only an estimate.",
      "Open it and read the table. If Technology and Consumer Discretionary lead at 40% and 35% (Technology flagged overbought) while Utilities sits near 9% (oversold), the risk-on score is high and the early-to-mid cycle phase fits best; a late-cycle warning appears when commodity sectors lead both groups.",
    ],
    fa: [
      "نمای چرخش صنعت‌های آمریکا که 11 صنعت را بر اساس سهم سهام‌های در روند صعودی رتبه‌بندی می‌کند. از داشبورد عمومی Uptrend Ratio استفاده می‌کند و به سرور برنامه نیاز دارد، پس در حالت محلی اجرا نمی‌شود.",
      "ورودی ندارد. صنعت‌ها را بر اساس نسبت روند صعودی مرتب می‌کند، صنعت‌های بیش‌خرید (بالای 37٪) و بیش‌فروش (زیر 9.7٪) را علامت می‌زند، رهبری چرخه‌ای در برابر دفاعی را از 0 تا 100 امتیاز می‌دهد (از 90 ریسک‌پذیری شدید، از 70 ریسک‌پذیر، از 45 متعادل، از 20 تمایل دفاعی و کمتر ریسک‌گریزی شدید)، درباره‌ی رهبری کالاها در اواخر چرخه و واگرایی درون یک گروه هشدار می‌دهد و تخمین می‌زند رهبری فعلی به کدام فاز چرخه‌ی اقتصادی شبیه است، همراه با سطح اطمینان.",
      "نشان می‌دهد مشارکت کجا متمرکز است و بازار به سمت ریسک‌پذیری متمایل است یا دفاع، زمینه‌ای مفید برای تمایل به صنعت‌ها. فاز چرخه فقط یک تخمین است.",
      "آن را باز کنید و جدول را بخوانید. اگر Technology و Consumer Discretionary با 40٪ و 35٪ پیشرو باشند (Technology بیش‌خرید علامت می‌خورد) و Utilities نزدیک 9٪ باشد (بیش‌فروش)، امتیاز ریسک‌پذیری بالاست و فاز ابتدا تا میانه‌ی چرخه بیشترین تناسب را دارد؛ اگر صنعت‌های کالایی هر دو گروه را رهبری کنند هشدار اواخر چرخه می‌آید.",
    ],
  },
  'value-dividend-screener': {
    en: [
      "A screener for value dividend stocks that combines dividend history, valuation and financial quality. It needs the app server and does not run in local mode.",
      "Inputs: universe size (largest US stocks, default 200) or your own symbols, and how many to show (default 20). Filters: yield at least 3%, P/E at most 20, P/B at most 2, dividends growing at least 4% a year, and revenue and EPS in an uptrend. Survivors are scored on dividend growth and stability, revenue/EPS growth, payout sustainability, balance sheet and quality; oversold names (RSI at or below 40) are listed first. Dividends come from Yahoo, statements from SEC 10-K filings.",
      "It narrows a large universe to cheap, growing income payers and puts the temporarily weak ones on top, so you know which to research first. It is a starting list, not a buy list.",
      "Use universe 200 and top 20, or type KO, PEP, VZ, XOM to check specific names. A stock with yield 4.1%, P/E 14, P/B 1.6, dividend growth 6% a year and RSI 36 passes every filter and appears near the top as oversold; one whose payout exceeds free cash flow scores lower on payout sustainability.",
    ],
    fa: [
      "یک غربالگر برای سهام‌های ارزشی با سود نقدی که تاریخچه‌ی سود، ارزش‌گذاری و کیفیت مالی را ترکیب می‌کند. به سرور برنامه نیاز دارد و در حالت محلی اجرا نمی‌شود.",
      "ورودی‌ها: اندازه‌ی جهان (بزرگ‌ترین سهام آمریکا، پیش‌فرض 200) یا نمادهای خودتان و تعداد نمایش (پیش‌فرض 20). فیلترها: بازده دست‌کم 3٪، P/E حداکثر 20، P/B حداکثر 2، رشد سالانه‌ی سود نقدی دست‌کم 4٪ و روند صعودی درآمد و EPS. سهام‌های باقی‌مانده بر اساس رشد و پایداری سود نقدی، رشد درآمد و EPS، پایداری پرداخت، ترازنامه و کیفیت امتیاز می‌گیرند؛ سهام‌های بیش‌فروش (RSI برابر یا کمتر از 40) اول می‌آیند. سود نقدی از Yahoo و صورت‌های مالی از گزارش‌های 10-K در SEC می‌آید.",
      "جهانی بزرگ را به سهام‌های ارزان، رو به رشد و درآمدزا محدود می‌کند و آن‌هایی را که موقتاً ضعیف‌اند بالا می‌گذارد تا بدانید کدام را اول بررسی کنید. فهرست شروع پژوهش است، نه فهرست خرید.",
      "جهان 200 و نمایش 20 را بدهید یا برای بررسی نمادهای مشخص KO, PEP, VZ, XOM را بنویسید. سهمی با بازده 4.1٪، P/E برابر 14، P/B برابر 1.6، رشد سود نقدی 6٪ در سال و RSI برابر 36 از همه‌ی فیلترها می‌گذرد و به‌عنوان بیش‌فروش نزدیک بالای فهرست می‌آید؛ سهمی که سود پرداختی‌اش از جریان نقد آزاد بیشتر است در پایداری پرداخت امتیاز کمتری می‌گیرد.",
    ],
  },
  'vcp-screener': {
    en: [
      "A screener for Minervini Volatility Contraction Patterns (VCP) in the largest US stocks. It needs the app server and does not run in local mode.",
      "Inputs: universe size (default 300, S&P 500 is about 500) or your own symbols, and a view of all results or entry-ready only. It applies the 7-point Stage-2 trend template, relative strength against the S&P 500, ATR-based contractions that tighten (first at least 10% deep, each at most 0.70 of the previous), volume dry-up and distance to the pivot. The rating runs Textbook, Strong, Good, Developing, Weak, No VCP and is capped by the execution state; entry-ready means a valid VCP within -8% to +3% of the pivot with risk of at most 15%.",
      "It finds stocks that are coiling tightly in an uptrend, so you can place them on a watchlist and wait for the pivot breakout with a defined stop.",
      "Run universe 300 with entry-ready only. A stock listed as Strong VCP with three contractions (18%, 11%, 6%), volume dry-up and price 1.5% below its pivot of 52.40, with a stop 8% below, qualifies; one 12% below the pivot or already extended past +3% is not entry-ready. The result is a watchlist, never an order.",
    ],
    fa: [
      "یک غربالگر برای الگوی انقباض نوسان Minervini (VCP) در بزرگ‌ترین سهام آمریکا. به سرور برنامه نیاز دارد و در حالت محلی اجرا نمی‌شود.",
      "ورودی‌ها: اندازه‌ی جهان (پیش‌فرض 300، S&P 500 حدود 500 است) یا نمادهای خودتان و نمای همه‌ی نتایج یا فقط آماده‌ی ورود. قالب روند مرحله‌ی 2 با 7 معیار، قدرت نسبی در برابر S&P 500، انقباض‌های مبتنی بر ATR که باید تنگ‌تر شوند (اولی دست‌کم 10٪ عمق و هر کدام حداکثر 0.70 قبلی)، خشک شدن حجم و فاصله تا نقطه‌ی پیوت را به کار می‌برد. رتبه از Textbook، Strong، Good، Developing، Weak تا No VCP است و با وضعیت اجرا سقف می‌خورد؛ آماده‌ی ورود یعنی VCP معتبر در فاصله‌ی -8٪ تا +3٪ از پیوت با ریسک حداکثر 15٪.",
      "سهام‌هایی را پیدا می‌کند که در روند صعودی فشرده می‌شوند تا آن‌ها را در فهرست پیگیری بگذارید و با حدضرر مشخص منتظر شکست پیوت بمانید.",
      "جهان 300 را با «فقط آماده‌ی ورود» اجرا کنید. سهمی با رتبه‌ی Strong VCP و سه انقباض (18٪، 11٪ و 6٪)، خشک شدن حجم و قیمت 1.5٪ زیر پیوت 52.40 با حدضرر 8٪ پایین‌تر واجد شرایط است؛ سهمی که 12٪ زیر پیوت است یا از +3٪ فراتر رفته آماده‌ی ورود نیست. خروجی فهرست پیگیری است و دستور نیست.",
    ],
  },
};
