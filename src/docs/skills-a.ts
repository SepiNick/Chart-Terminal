export const SKILL_DOCS_A: Record<string, { en: [string, string, string, string]; fa: [string, string, string, string] }> = {
  'trader-analyst': {
    en: [
      'A quarterly earnings reader built on what a company actually filed with the SEC. It needs a server (SEC data), so local mode cannot run it.',
      'You give a ticker and a number of quarters (1 to 12, default 6). It returns revenue, gross, operating and net margins, net income and diluted EPS per quarter, each compared with the same quarter a year earlier, plus trailing-twelve-month totals, notes on what changed, and links to the latest 10-Q/10-K and earnings 8-K.',
      'Useful for checking whether growth and margins are really improving before or after an earnings report, using filed numbers instead of headlines.',
      'Example: enter AAPL with 6 quarters and read the Revenue YoY and Net margin KPIs first, then scan the table for a margin that is shrinking while revenue grows. If the note says SEC facts lag a newer filing, open the linked 10-Q directly.',
    ],
    fa: [
      'یک خواننده‌ی نتایج فصلی که فقط به اعداد واقعاً ثبت‌شده‌ی شرکت در SEC تکیه می‌کند. به سرور نیاز دارد (داده‌ی SEC)، پس در حالت محلی اجرا نمی‌شود.',
      'نماد و تعداد فصل‌ها (۱ تا ۱۲، پیش‌فرض ۶) را می‌دهید. خروجی شامل درآمد، حاشیه‌ی سود ناخالص، عملیاتی و خالص، سود خالص و EPS رقیق‌شده در هر فصل و مقایسه‌ی آن با همان فصل سال قبل است، به‌اضافه‌ی مجموع ۱۲ ماه اخیر (TTM)، یادداشت تغییرات مهم و لینک آخرین 10-Q/10-K و 8-K سود.',
      'برای این به کار می‌آید که پیش از گزارش یا بعد از آن ببینید رشد و حاشیه‌ی سود واقعاً بهتر شده یا نه، آن هم با اعداد ثبت‌شده و نه تیتر خبرها.',
      'مثال: AAPL را با ۶ فصل وارد کنید، اول شاخص‌های Revenue YoY و Net margin را بخوانید و بعد جدول را برای فصلی بگردید که درآمد رشد کرده ولی حاشیه کم شده. اگر یادداشت گفت داده‌ی SEC از گزارش جدیدتر عقب است، لینک 10-Q را مستقیم باز کنید.',
    ],
  },
  'market-breadth-analyzer': {
    en: [
      'A 0 to 100 gauge of how many S&P 500 stocks take part in the trend. It needs a server (public breadth CSV), so local mode cannot run it.',
      'It takes no inputs. It reads the daily breadth index (share of S&P 500 members above their 200-day MA) and scores six weighted components: level and trend, crossover, cycle, bearish signals, percentile and divergence, then shows the zone, the score and an equity-exposure band.',
      'Useful as a market-health background check: a rising index with high breadth means broad participation, while a narrow rally with weak breadth is a warning.',
      'Example: press Run. A result such as Strong zone with score 72 (tone green at 60 or more) and the 8MA above the 200MA suggests a broad uptrend; a score under 40 suggests a defensive stance. Compare it with the exposure coach before sizing anything.',
    ],
    fa: [
      'یک سنجه‌ی ۰ تا ۱۰۰ که نشان می‌دهد چند سهم S&P 500 در روند صعودی مشارکت دارند. به سرور نیاز دارد (فایل CSV عمومی)، پس در حالت محلی اجرا نمی‌شود.',
      'ورودی ندارد. شاخص روزانه‌ی breadth (سهم اعضای S&P 500 بالای میانگین ۲۰۰ روزه) را می‌خواند و شش مؤلفه‌ی وزن‌دار را امتیاز می‌دهد: سطح و روند، تقاطع، چرخه، سیگنال‌های نزولی، صدک و واگرایی؛ بعد منطقه، امتیاز و بازه‌ی پیشنهادی نوسان‌پذیری سهام را نشان می‌دهد.',
      'برای سنجش سلامت کلی بازار مفید است: شاخص صعودی با breadth بالا یعنی مشارکت گسترده، و رشد باریک با breadth ضعیف یک هشدار است.',
      'مثال: فقط Run بزنید. نتیجه‌ای مثل منطقه‌ی قوی با امتیاز 72 (سبز از ۶۰ به بالا) و 8MA بالای 200MA یعنی روند صعودی گسترده؛ امتیاز زیر ۴۰ یعنی حالت دفاعی. قبل از هر تصمیمی آن را کنار exposure coach بگذارید.',
    ],
  },
  'breakout-trade-planner': {
    en: [
      'A planner that turns a Minervini-style VCP breakout setup into entry, stop, target and size numbers. It runs locally.',
      'You enter the pivot (last contraction high), the last contraction low, setup score 0 to 100, account size, base risk % and caps. It computes a buy-stop just above the pivot, a worst acceptable entry (max chase), a stop under the contraction low, an R target, a position size scaled by rating (90+ textbook x1.75, 80+ strong x1, 70+ good x0.75, below 70 no size), and a state: ACTIONABLE, REVALIDATE, REJECTED or CONSTRAINED by portfolio heat.',
      'Useful for deciding the numbers before the breakout instead of improvising during it, and for seeing which cap (position, sector or heat) limits the size.',
      'Example: pivot 100, low 94, score 85, account 50000, risk 0.5%, target 2R, defaults for the rest. Entry is 100.10, worst entry 102.00, stop 93.06, target 114.18, and size is about 27.9 shares (risk 250 dollars). Verify the plan yourself; nothing is ordered.',
    ],
    fa: [
      'یک برنامه‌ریز که الگوی شکست VCP به سبک Minervini را به اعداد ورود، حد ضرر، هدف و حجم تبدیل می‌کند. محلی اجرا می‌شود.',
      'پیوت (سقف آخرین انقباض)، کف آخرین انقباض، امتیاز الگو از ۰ تا ۱۰۰، اندازه‌ی حساب، درصد ریسک پایه و سقف‌ها را وارد می‌کنید. خروجی: خرید-استاپ کمی بالای پیوت، بدترین ورود قابل‌قبول (حداکثر تعقیب)، حد ضرر زیر کف انقباض، هدف بر پایه‌ی R، حجم متناسب با امتیاز (۹۰ به بالا ضریب 1.75، ۸۰ به بالا ضریب ۱، ۷۰ به بالا ضریب 0.75، زیر ۷۰ بدون حجم) و وضعیت ACTIONABLE، REVALIDATE، REJECTED یا CONSTRAINED به‌خاطر portfolio heat.',
      'برای این است که اعداد را قبل از شکست تعیین کنید، نه وسط هیجان بازار، و ببینید کدام سقف (موقعیت، بخش یا heat) حجم را محدود کرده.',
      'مثال: پیوت 100، کف 94، امتیاز 85، حساب 50000، ریسک 0.5٪، هدف 2R و بقیه پیش‌فرض. ورود 100.10، بدترین ورود 102.00، حد ضرر 93.06، هدف 114.18 و حجم حدود 27.9 سهم (ریسک 250 دلار). خودتان بررسی کنید؛ هیچ سفارشی ثبت نمی‌شود.',
    ],
  },
  'stockbee-momentum-burst-screener': {
    en: [
      'A Stockbee-style scanner for momentum bursts meant for 3 to 5 day swings. It needs a server, so local mode cannot run it.',
      'You choose a universe size (largest US stocks, default 300) or your own symbols, and a market gate (neutral, allowed, restrictive, taken from the exposure coach). It finds 4% breakouts on rising volume, 0.90 dollar breakouts and range expansions from tight bases, and scores each on volume, base length, close location, risk to the day low and failure filters, with state, rating, entry, stop (the burst day low) and risk %.',
      'Useful for building a short daily watch list of fresh momentum candidates with a built-in stop reference; these are candidates, not signals.',
      'Example: run it with universe 300 and gate allowed after the close. Open the top row, check that volume is well above average and the risk to the stop is a few percent, and plan to review it within 3 to 5 days. With a restrictive gate expect fewer actionable names.',
    ],
    fa: [
      'یک اسکنر به سبک Stockbee برای انفجارهای مومنتوم که برای نوسان‌گیری ۳ تا ۵ روزه است. به سرور نیاز دارد، پس در حالت محلی اجرا نمی‌شود.',
      'اندازه‌ی جهان سهام (بزرگ‌ترین سهام آمریکا، پیش‌فرض 300) یا نمادهای خودتان و یک gate بازار (neutral، allowed یا restrictive، از exposure coach) را می‌دهید. شکست‌های ۴٪ با حجم رو به رشد، شکست 0.90 دلاری و گسترش دامنه از پایه‌های فشرده را پیدا می‌کند و هر کدام را بر پایه‌ی حجم، طول پایه، جای بسته‌شدن، ریسک تا کف روز و فیلترهای شکست امتیاز می‌دهد، همراه با وضعیت، رتبه، ورود، حد ضرر (کف روز انفجار) و درصد ریسک.',
      'برای ساختن فهرست کوتاه روزانه از کاندیدهای تازه‌ی مومنتوم با مرجع حد ضرر آماده مفید است؛ اینها کاندیدا هستند، نه سیگنال.',
      'مثال: بعد از بسته‌شدن بازار با universe 300 و gate برابر allowed اجرا کنید. ردیف اول را باز کنید، ببینید حجم خیلی بالاتر از میانگین است و ریسک تا حد ضرر چند درصد است، و برنامه بگذارید ظرف ۳ تا ۵ روز دوباره بررسی‌اش کنید. با gate محدودکننده، کاندیدای کمتری می‌بینید.',
    ],
  },
  'canslim-screener': {
    en: [
      'A screener implementing William O Neil CANSLIM on the largest US stocks. It needs a server (SEC filings), so local mode cannot run it.',
      'You set the universe size (default 40, one SEC request per stock) or list symbols, and optionally institutional ownership as JSON. It scores C, A, N, S, L, I and M (current and annual earnings, nearness to the 52-week high, accumulation volume, relative strength, sponsorship, market direction) with weights 15/20/15/15/20/10/5 and labels each stock buy, watchlist or avoid: avoid if the market score is 0 or L is under 40, buy if nothing failed, watchlist if one factor failed.',
      'Useful for narrowing a big list to growth names with strong earnings and price action, and for seeing exactly which letter failed.',
      'Example: symbols NVDA, MSFT, AAPL with instOwn {"NVDA": 68}. Read the Market line first; if the market is in a downtrend everything tends to avoid, otherwise open each row and see which letter pulled the label to watchlist.',
    ],
    fa: [
      'یک اسکرینر که روش CANSLIM ویلیام اونیل را روی بزرگ‌ترین سهام آمریکا اجرا می‌کند. به سرور نیاز دارد (گزارش‌های SEC)، پس در حالت محلی اجرا نمی‌شود.',
      'اندازه‌ی جهان سهام (پیش‌فرض 40، هر سهم یک درخواست SEC) یا فهرست نمادها و در صورت تمایل مالکیت نهادی به‌صورت JSON را می‌دهید. حروف C، A، N، S، L، I و M (سود فصلی و سالانه، نزدیکی به سقف ۵۲ هفته، حجم انباشت، قدرت نسبی، حمایت نهادی، جهت بازار) با وزن‌های 15/20/15/15/20/10/5 امتیاز می‌گیرند و هر سهم برچسب buy، watchlist یا avoid می‌خورد: اگر امتیاز بازار صفر یا L زیر ۴۰ باشد avoid، اگر هیچ عاملی رد نشده باشد buy، و با یک عامل ردشده watchlist.',
      'برای کوچک‌کردن فهرست بلند به سهام رشدی با سود و قیمت قوی مفید است و دقیقاً نشان می‌دهد کدام حرف رد شده.',
      'مثال: نمادهای NVDA, MSFT, AAPL و instOwn برابر {"NVDA": 68}. اول خط Market را بخوانید؛ اگر بازار در روند نزولی باشد تقریباً همه avoid می‌شوند، وگرنه هر ردیف را باز کنید و ببینید کدام حرف برچسب را به watchlist رسانده.',
    ],
  },
  'contrarian-setup-gate': {
    en: [
      'A pure checklist engine that merges Jason Shapiro three contrarian steps into one status. It runs locally with no data.',
      'You pick step 1 COT positioning (CROWDED_LONG, CROWDED_SHORT, NEUTRAL, INVALID), step 2 news reaction failure and step 3 weekly price action (PENDING, CONFIRMED, NOT_CONFIRMED, INSUFFICIENT, INVALID), plus an invalidation level. It is fail-closed: neutral crowding or a failed step gives REJECTED, bad data gives INSUFFICIENT_EVIDENCE, and only a crowded market with both later steps confirmed and a positive invalidation level gives READY_FOR_PLAN, with the direction set against the crowd.',
      'Useful for keeping a contrarian idea honest: it stops you from acting on crowding alone before the news and price steps agree.',
      'Example: crowd CROWDED_LONG, news CONFIRMED, price CONFIRMED, invalidation level 4850 gives READY_FOR_PLAN with direction SHORT. Leave price at PENDING and it stays WATCHING_PRICE. Then size it separately; the gate never creates an order.',
    ],
    fa: [
      'یک موتور چک‌لیست خالص که سه گام معکوس‌خوانی جیسون شاپیرو را در یک وضعیت واحد ترکیب می‌کند. محلی و بدون داده اجرا می‌شود.',
      'گام ۱ موقعیت COT (CROWDED_LONG، CROWDED_SHORT، NEUTRAL، INVALID)، گام ۲ شکست واکنش به خبر و گام ۳ قیمت هفتگی (PENDING، CONFIRMED، NOT_CONFIRMED، INSUFFICIENT، INVALID) و یک سطح ابطال را انتخاب می‌کنید. منطق fail-closed است: ازدحام خنثی یا گام ردشده یعنی REJECTED، داده‌ی بد یعنی INSUFFICIENT_EVIDENCE، و فقط وقتی بازار شلوغ باشد، هر دو گام بعدی تأیید شوند و سطح ابطال مثبت باشد READY_FOR_PLAN می‌شود، با جهتی خلاف جمعیت.',
      'برای صادق‌ماندن در ایده‌ی معکوس‌خوان مفید است و نمی‌گذارد فقط به ازدحام اکتفا کنید تا خبر و قیمت هم هم‌نظر شوند.',
      'مثال: crowd برابر CROWDED_LONG، news و price هر دو CONFIRMED و سطح ابطال 4850 نتیجه‌اش READY_FOR_PLAN با جهت SHORT است. اگر price روی PENDING بماند، وضعیت WATCHING_PRICE می‌ماند. حجم را جداگانه حساب کنید؛ این ابزار هرگز سفارش نمی‌سازد.',
    ],
  },
  'trader-copycat': {
    en: [
      'A viewer for a famous investor portfolio taken from the fund latest 13F-HR on SEC EDGAR. It needs a server, so local mode cannot run it. A 13F is a snapshot about 45 days old and shows US long positions only.',
      'You enter an investor, fund or CIK (default buffett), how many top positions to copy (default 10) and whether to combine share classes. It lists every position and weight, what was new, added, trimmed or sold versus the previous quarter, and copy weights for the top N stocks.',
      'Useful for seeing what a respected manager owned and how conviction changed, as research input and not as a live signal, because the data is delayed.',
      'Example: who buffett, top 5, combine on. Read the Changes table first for NEW and big adds, then compare the copy weights with your own watchlist. Remember short positions, cash and non-US holdings are not in a 13F.',
    ],
    fa: [
      'یک نمایشگر پرتفوی سرمایه‌گذاران مشهور که از آخرین 13F-HR صندوق در SEC EDGAR ساخته می‌شود. به سرور نیاز دارد، پس در حالت محلی اجرا نمی‌شود. 13F تصویری حدود ۴۵ روز قدیمی است و فقط پوزیشن‌های خرید آمریکا را نشان می‌دهد.',
      'سرمایه‌گذار، صندوق یا CIK (پیش‌فرض buffett)، تعداد برترین پوزیشن‌ها برای کپی (پیش‌فرض 10) و ادغام کلاس‌های سهام را می‌دهید. خروجی هر پوزیشن و وزنش، موارد جدید، افزوده، کم‌شده یا فروخته‌شده نسبت به فصل قبل، و وزن‌های کپی برای N سهم اول است.',
      'برای دیدن این که یک مدیر معتبر چه چیزی داشته و اطمینانش چطور عوض شده مفید است، به‌عنوان ورودی پژوهش و نه سیگنال زنده، چون داده تأخیر دارد.',
      'مثال: who برابر buffett، top برابر 5 و combine روشن. اول جدول Changes را برای موارد NEW و افزایش‌های بزرگ بخوانید و بعد وزن‌های کپی را با فهرست خودتان مقایسه کنید. یادتان باشد پوزیشن فروش، نقدینگی و دارایی‌های خارج از آمریکا در 13F نیست.',
    ],
  },
  'ibd-distribution-day-monitor': {
    en: [
      'A monitor for institutional selling on QQQ and SPY using IBD-style distribution days. It runs locally on the price data.',
      'You choose the exposure policy for TQQQ or QQQ and a base trailing stop % (default 10). A distribution day is a close down at least 0.2% on higher volume; it counts for 25 sessions unless price rises 5% above it. The d5, d15 and d25 counts classify risk as NORMAL, CAUTION, HIGH or SEVERE (for example d25 of 5 or more is HIGH, 6 or more is SEVERE), then it gives an action, a target exposure and a capped stop.',
      'Useful as an after-close check on whether sellers are piling up, so exposure is trimmed by rule instead of by feeling.',
      'Example: TQQQ with base stop 10. If QQQ shows d25 = 5 the risk is HIGH, so the table suggests Reduce exposure, target 50% and a trailing stop of 5% (the lower of 10 and the cap). Recommendation only; no order is placed.',
    ],
    fa: [
      'یک پایشگر فروش نهادی روی QQQ و SPY با روش روزهای توزیع (distribution day) به سبک IBD. روی داده‌ی قیمت و به‌صورت محلی اجرا می‌شود.',
      'سیاست مواجهه را برای TQQQ یا QQQ و درصد حد ضرر شناور پایه (پیش‌فرض 10) انتخاب می‌کنید. روز توزیع یعنی بسته‌شدن دست‌کم 0.2٪ پایین‌تر با حجم بیشتر؛ تا ۲۵ جلسه فعال می‌ماند مگر قیمت ۵٪ بالاتر از آن برود. شمارش‌های d5، d15 و d25 ریسک را NORMAL، CAUTION، HIGH یا SEVERE می‌کند (مثلاً d25 برابر ۵ یا بیشتر یعنی HIGH و ۶ یا بیشتر یعنی SEVERE) و بعد اقدام، سطح مواجهه‌ی هدف و حد ضرر محدودشده را می‌دهد.',
      'برای بررسی بعد از بسته‌شدن بازار مفید است که ببینید فروشنده‌ها جمع می‌شوند یا نه، تا کاهش مواجهه بر پایه‌ی قاعده باشد نه احساس.',
      'مثال: TQQQ با حد ضرر پایه 10. اگر QQQ مقدار d25 برابر 5 داشته باشد ریسک HIGH است و جدول Reduce exposure، هدف 50٪ و حد ضرر شناور 5٪ (کمتر از 10 و سقف) را پیشنهاد می‌کند. فقط پیشنهاد است؛ سفارشی ثبت نمی‌شود.',
    ],
  },
  'dividend-growth-pullback-screener': {
    en: [
      'A screener for dividend growth stocks that are temporarily oversold. It needs a server (dividends and SEC filings), so local mode cannot run it.',
      'Inputs are minimum yield % (default 1.5), minimum 3-year dividend CAGR % (default 12), maximum RSI (default 40) and a universe size (default 150, above 2 billion market cap) or your own symbols. A stock must pass all three, then it is checked for growing revenue and EPS, a sound balance sheet and a payout covered by earnings and free cash flow.',
      'Useful for finding quality payers in a short-term dip, with the dividend growth and safety checks already done.',
      'Example: defaults with symbols JNJ, PG, MSFT, ABBV. Only names with yield 1.5% or more, CAGR 12% or more and RSI 40 or less appear; an empty result simply means no one is oversold now. Lower rsiMax or minGrowth to widen, and confirm the payout rows before researching further.',
    ],
    fa: [
      'یک اسکرینر برای سهام با رشد سود تقسیمی که موقتاً اشباع فروش شده‌اند. به سرور نیاز دارد (سود تقسیمی و گزارش‌های SEC)، پس در حالت محلی اجرا نمی‌شود.',
      'ورودی‌ها: حداقل بازده ٪ (پیش‌فرض 1.5)، حداقل رشد مرکب ۳ ساله‌ی سود تقسیمی ٪ (پیش‌فرض 12)، حداکثر RSI (پیش‌فرض 40) و اندازه‌ی جهان سهام (پیش‌فرض 150، ارزش بازار بالای ۲ میلیارد) یا نمادهای خودتان. سهم باید هر سه شرط را داشته باشد، بعد رشد درآمد و EPS، سلامت ترازنامه و پوشش سود تقسیمی با سود و جریان نقد آزاد بررسی می‌شود.',
      'برای پیداکردن شرکت‌های باکیفیتِ سودده در یک افت کوتاه‌مدت مفید است، با بررسی رشد و ایمنی سود تقسیمی که از قبل انجام شده.',
      'مثال: پیش‌فرض‌ها با نمادهای JNJ, PG, MSFT, ABBV. فقط سهامی با بازده 1.5٪ یا بیشتر، رشد 12٪ یا بیشتر و RSI حداکثر 40 می‌آیند؛ نتیجه‌ی خالی یعنی الان کسی اشباع فروش نیست. برای گسترش، rsiMax یا minGrowth را شل کنید و ردیف‌های payout را پیش از پژوهش بیشتر ببینید.',
    ],
  },
  'downtrend-duration-analyzer': {
    en: [
      'A statistics tool showing how long corrections usually last. It needs a server, so local mode cannot run it.',
      'You pick a sector (or All), how many of the largest stocks to use (default 40, up to 150), the peak/trough window in days (default 20) and the minimum depth % (default 5). It finds peak-to-trough downtrends in their price history and reports the median and percentile durations by sector and market-cap tier, plus a histogram of lengths.',
      'Useful for planning holding periods and timeouts: knowing a typical dip in a sector lasts about a few weeks helps you judge whether a drawdown is normal.',
      'Example: sector Technology, 40 stocks, window 20, depth 5. If the median is around 25 days, a dip that is 10 days old is early; if you are far beyond the 75th percentile, the pullback is unusually long. History is not a forecast.',
    ],
    fa: [
      'یک ابزار آماری که نشان می‌دهد اصلاح‌ها معمولاً چقدر طول می‌کشند. به سرور نیاز دارد، پس در حالت محلی اجرا نمی‌شود.',
      'بخش (یا All)، تعداد بزرگ‌ترین سهم‌ها (پیش‌فرض 40 تا حداکثر 150)، پنجره‌ی قله و دره به روز (پیش‌فرض 20) و حداقل عمق ٪ (پیش‌فرض 5) را می‌دهید. روندهای نزولی قله تا دره را در تاریخچه‌ی قیمت پیدا می‌کند و میانه و صدک‌های مدت را به تفکیک بخش و رده‌ی ارزش بازار، همراه با هیستوگرام طول‌ها گزارش می‌دهد.',
      'برای برنامه‌ریزی مدت نگهداری و زمان‌سنج مفید است: وقتی بدانید افت معمول یک بخش چند هفته است، راحت‌تر می‌فهمید افت فعلی عادی است یا نه.',
      'مثال: بخش Technology، 40 سهم، پنجره 20 و عمق 5. اگر میانه حدود 25 روز باشد، افتی که 10 روز از آن گذشته هنوز اول راه است؛ اگر خیلی از صدک 75 هم جلوتر رفته، افت غیرعادی طولانی است. تاریخچه پیش‌بینی نیست.',
    ],
  },
  'stanley-druckenmiller-investment': {
    en: [
      'A Druckenmiller-style synthesis that blends several market signals into one conviction score. It reads market data itself; check whether your mode needs a server for the macro inputs.',
      'The only input is an optional CBOE equity put/call ratio for top risk. It combines market structure and breadth, distribution risk, follow-through-day bottom confirmation, the macro regime and how well they agree into a 0 to 100 conviction, names the best-matching pattern, and gives a target mix of equity, bonds, alternatives and cash plus max single position, max positions and daily volatility target.',
      'Useful as a top-down sanity check: it shows whether the environment supports pressing risk or protecting capital, and which component drags the score.',
      'Example: enter put/call 0.85 and run. A result like 64 in a supportive zone with an equity share around 60% and max position near 10% says conditions are decent; below 40 would shift weight to cash. It is a guide, never an order.',
    ],
    fa: [
      'یک ترکیب‌گر به سبک دراکنمیلر که چند سیگنال بازار را به یک امتیاز اطمینان واحد تبدیل می‌کند. داده‌ی بازار را خودش می‌خواند؛ برای ورودی‌های کلان بررسی کنید حالت شما به سرور نیاز دارد یا نه.',
      'تنها ورودی، نسبت اختیاری put/call سهام CBOE برای ریسک سقف است. ساختار و breadth بازار، ریسک توزیع، تأیید کف با follow-through day، رژیم کلان و میزان هم‌نظری آنها را به یک اطمینان ۰ تا ۱۰۰ تبدیل می‌کند، الگوی نزدیک‌تر را نام می‌برد و ترکیب هدف سهام، اوراق، دارایی‌های جایگزین و نقد را همراه با سقف هر پوزیشن، حداکثر تعداد پوزیشن و هدف نوسان روزانه می‌دهد.',
      'برای یک بررسی سلامت از بالا به پایین مفید است: نشان می‌دهد محیط برای پذیرش ریسک مناسب است یا حفظ سرمایه، و کدام مؤلفه امتیاز را پایین کشیده.',
      'مثال: put/call را 0.85 بگذارید و اجرا کنید. نتیجه‌ای مثل 64 در منطقه‌ی مثبت، با سهم سهام حدود ۶۰٪ و سقف پوزیشن نزدیک ۱۰٪ یعنی شرایط نسبتاً خوب است؛ زیر ۴۰ وزن به نقد می‌رود. راهنماست و هرگز سفارش نیست.',
    ],
  },
  'earnings-calendar': {
    en: [
      'An estimated calendar of upcoming earnings reports for the largest US companies. It needs a server (SEC data), so local mode cannot run it.',
      'You enter the next N days (default 7, max 60) and the universe size (default 300 companies above 2 billion market cap). Each date is estimated from the company past earnings 8-K filings: last report plus its usual gap, with before-open or after-close timing. The table is sorted by date, timing and market cap.',
      'Useful for knowing which holdings or watch-list names might report this week, so you can plan around the event risk.',
      'Example: days 7, universe 300. Find your tickers in the table and treat the date as a hint: confirm it with the company before relying on it, since dates move and EPS or revenue estimates are not included.',
    ],
    fa: [
      'یک تقویم تخمینی گزارش‌های سود پیش‌رو برای بزرگ‌ترین شرکت‌های آمریکا. به سرور نیاز دارد (داده‌ی SEC)، پس در حالت محلی اجرا نمی‌شود.',
      'تعداد روزهای پیش‌رو (پیش‌فرض 7، حداکثر 60) و اندازه‌ی جهان سهام (پیش‌فرض 300 شرکت بالای ۲ میلیارد دلار) را می‌دهید. هر تاریخ از 8-K های گزارش سود گذشته‌ی شرکت تخمین زده می‌شود: آخرین گزارش به‌اضافه‌ی فاصله‌ی معمول، همراه با زمان قبل از بازار یا بعد از بسته‌شدن. جدول بر پایه‌ی تاریخ، زمان و ارزش بازار مرتب است.',
      'برای این مفید است که بدانید کدام سهام شما یا فهرست پیگیری ممکن است این هفته گزارش بدهد و ریسک رویداد را برنامه‌ریزی کنید.',
      'مثال: days برابر 7 و universe برابر 300. نمادهایتان را در جدول پیدا کنید و تاریخ را فقط یک نشانه بدانید: پیش از اتکا از خود شرکت تأیید بگیرید، چون تاریخ‌ها جابه‌جا می‌شوند و برآورد EPS یا درآمد در آن نیست.',
    ],
  },
  'earnings-trade-analyzer': {
    en: [
      'A grader for recent earnings reactions, scored 0 to 100 and graded A to D. It needs a server (SEC 8-K data), so local mode cannot run it.',
      'You set how many days back to look (default 5), the universe size (default 300) or your own symbols, and an optional entry filter. Each reporter is scored on gap size, the 20-day run-up into the report, volume trend and position versus the 50-day and 200-day averages: A is 85 or more, B 70 or more, C 55 or more, otherwise D. The filter drops prices under 30 and gaps of 10% or more that already score 85 or more.',
      'Useful for ranking who reacted best to earnings and spotting names to watch for follow-through, with a short guidance line for each grade.',
      'Example: days 5 with symbols NVDA, CRM, ADBE. A grade A row with a modest gap and price above both averages is a name to put on a watch list for a pullback; D rows are usually skipped. Turn on the filter to remove extended gaps. No order is placed.',
    ],
    fa: [
      'یک نمره‌دهنده به واکنش‌های اخیر به گزارش سود، با امتیاز ۰ تا ۱۰۰ و درجه‌ی A تا D. به سرور نیاز دارد (8-K های SEC)، پس در حالت محلی اجرا نمی‌شود.',
      'تعداد روزهای گذشته (پیش‌فرض 5)، اندازه‌ی جهان سهام (پیش‌فرض 300) یا نمادهای خودتان و یک فیلتر ورود اختیاری را می‌دهید. هر گزارش‌دهنده بر پایه‌ی اندازه‌ی گپ، صعود ۲۰ روز پیش از گزارش، روند حجم و جایگاه نسبت به میانگین‌های ۵۰ و ۲۰۰ روزه امتیاز می‌گیرد: ۸۵ به بالا A، ۷۰ به بالا B، ۵۵ به بالا C و بقیه D. فیلتر قیمت زیر 30 و گپ‌های ۱۰٪ یا بیشتر با امتیاز ۸۵ یا بیشتر را حذف می‌کند.',
      'برای رتبه‌بندی بهترین واکنش‌ها به گزارش سود و پیداکردن سهامی که ادامه‌ی حرکتشان را باید دید مفید است، با یک جمله‌ی راهنما برای هر درجه.',
      'مثال: days برابر 5 با نمادهای NVDA, CRM, ADBE. ردیف درجه‌ی A با گپ متوسط و قیمت بالای هر دو میانگین کاندیدای فهرست پیگیری برای پولبک است؛ ردیف‌های D معمولاً کنار گذاشته می‌شوند. فیلتر را برای حذف گپ‌های کشیده روشن کنید. سفارشی ثبت نمی‌شود.',
    ],
  },
  'exposure-coach': {
    en: [
      'A one-page market posture summary that says how much capital the environment seems to support in equities. It needs a server, so local mode cannot run it.',
      'The only input is an optional CBOE equity put/call ratio. It blends breadth, the uptrend ratio, the macro regime, top risk, the follow-through day and sector leadership into a composite, then gives an exposure ceiling, a recommendation (NEW ENTRY ALLOWED, REDUCE ONLY or CASH PRIORITY), growth-versus-value bias, participation and confidence. Below 30 composite means CASH PRIORITY, below 50 means REDUCE ONLY.',
      'Useful as a gate before any screener or planner: it keeps your risk budget in line with the market, and its gate value feeds the Stockbee screeners.',
      'Example: run with put/call 0.9. A result such as NEW ENTRY ALLOWED with ceiling 65% says new entries fit up to roughly that share invested; REDUCE ONLY means no new risk and trimming. Missing critical inputs lower the score, so check the Dimensions table.',
    ],
    fa: [
      'یک خلاصه‌ی یک‌صفحه‌ای از وضعیت بازار که می‌گوید محیط تا چه اندازه سرمایه‌گذاری در سهام را پشتیبانی می‌کند. به سرور نیاز دارد، پس در حالت محلی اجرا نمی‌شود.',
      'تنها ورودی نسبت اختیاری put/call سهام CBOE است. breadth، نسبت روند صعودی، رژیم کلان، ریسک سقف، follow-through day و رهبری بخش‌ها را در یک امتیاز ترکیبی می‌آورد و سقف مواجهه، توصیه (NEW ENTRY ALLOWED، REDUCE ONLY یا CASH PRIORITY)، گرایش رشد در برابر ارزش، مشارکت و اطمینان را می‌دهد. امتیاز ترکیبی زیر ۳۰ یعنی CASH PRIORITY و زیر ۵۰ یعنی REDUCE ONLY.',
      'به‌عنوان دروازه پیش از هر اسکرینر یا برنامه‌ریز مفید است: بودجه‌ی ریسک شما را با بازار هماهنگ نگه می‌دارد و مقدار gate آن به اسکرینرهای Stockbee داده می‌شود.',
      'مثال: با put/call برابر 0.9 اجرا کنید. نتیجه‌ای مثل NEW ENTRY ALLOWED با سقف 65٪ یعنی ورودی جدید تا حدود همان سهم سرمایه‌گذاری‌شده می‌خواند؛ REDUCE ONLY یعنی ریسک جدید نه و کاهش بله. ورودی‌های حیاتی گم‌شده امتیاز را پایین می‌برند، پس جدول Dimensions را ببینید.',
    ],
  },
  'finviz-screener': {
    en: [
      'A link builder that turns a plain request or FinViz filter codes into a ready FinViz screener URL. It runs locally; FinViz itself opens in your browser.',
      'You type a request such as small cap technology oversold (Persian terms also work), optionally extra filter codes like fa_div_o3,fa_pe_u20,ta_rsi_os30, themes, a view, a sort order and the Elite switch. It maps keywords to filter codes, validates them, warns about unknown ones and outputs the URL. If nothing is recognised it asks for codes.',
      'Useful for jumping straight to a FinViz screen without clicking through dozens of filters, and for saving the same screen as a link.',
      'Example: text oversold large caps technology, codes fa_div_o3, view overview, order -marketcap. Run, check the recognised filters in the table, then open the link. Anything you want beyond the keywords, add as an exact code.',
    ],
    fa: [
      'یک سازنده‌ی لینک که یک درخواست ساده یا کدهای فیلتر FinViz را به نشانی آماده‌ی اسکرینر FinViz تبدیل می‌کند. محلی اجرا می‌شود؛ خود FinViz در مرورگر شما باز می‌شود.',
      'یک درخواست مثل small cap technology oversold (اصطلاحات رایج فارسی هم کار می‌کنند)، در صورت تمایل کدهای فیلتر اضافه مثل fa_div_o3,fa_pe_u20,ta_rsi_os30، تم‌ها، نمای نمایش، ترتیب مرتب‌سازی و کلید Elite را می‌دهید. کلیدواژه‌ها را به کد فیلتر تبدیل، اعتبارسنجی و کدهای ناشناخته را اعلام می‌کند و نشانی را می‌سازد. اگر چیزی شناخته نشود، کد می‌خواهد.',
      'برای رفتن مستقیم به یک غربال FinViz بدون کلیک روی ده‌ها فیلتر و ذخیره‌ی همان غربال به شکل لینک مفید است.',
      'مثال: text برابر oversold large caps technology، codes برابر fa_div_o3، view برابر overview و order برابر -marketcap. اجرا کنید، فیلترهای شناخته‌شده را در جدول ببینید و لینک را باز کنید. هر چیز فراتر از کلیدواژه‌ها را با کد دقیق اضافه کنید.',
    ],
  },
  'stockbee-setup-fluency-trainer': {
    en: [
      'A model book for Stockbee momentum bursts: it replays the burst screen over past sessions to see which setups actually worked. It runs on price data; no server list entry, but it can be slow on large universes.',
      'You set the universe size (default 150) or symbols, the number of sessions to replay (default 60) and how to group results (tags, rating or trigger). Entry is the burst day close and stop its low; each setup is followed 3 and 5 days for return, best and worst excursion and stop hit. Groups get promote (5 or more cases, 60% or more wins, average 5-day return 2% or more) or downgrade (50% or more failures) review flags.',
      'Useful as a learning loop: it shows which ratings or triggers deserve more attention and which have been noise, using your own data window.',
      'Example: universe 150, sessions 60, group by rating. If the top rating shows win 65% and average 5-day return 2.4% on 12 cases, it is a promote candidate; a group with 55% failures is a downgrade candidate. Read the example rows first. These are lessons, not trade signals.',
    ],
    fa: [
      'یک «کتاب مدل» برای انفجارهای مومنتوم Stockbee: غربال انفجار را روی جلسه‌های گذشته بازپخش می‌کند تا ببیند کدام الگوها واقعاً جواب داده‌اند. روی داده‌ی قیمت اجرا می‌شود؛ در فهرست نیازمند سرور نیست، ولی روی جهان‌های بزرگ کند است.',
      'اندازه‌ی جهان سهام (پیش‌فرض 150) یا نمادها، تعداد جلسه‌های بازپخش (پیش‌فرض 60) و نحوه‌ی گروه‌بندی (tags، rating یا trigger) را می‌دهید. ورود قیمت بسته‌شدن روز انفجار و حد ضرر کف همان روز است؛ هر الگو ۳ و ۵ روز دنبال می‌شود (بازده، بهترین و بدترین نوسان، برخورد به حد ضرر). گروه‌ها پرچم promote (حداقل ۵ مورد، ۶۰٪ برد یا بیشتر، میانگین بازده ۵ روزه ۲٪ یا بیشتر) یا downgrade (۵۰٪ شکست یا بیشتر) می‌گیرند.',
      'به‌عنوان حلقه‌ی یادگیری مفید است: نشان می‌دهد کدام رتبه‌ها یا ماشه‌ها توجه بیشتری می‌خواهند و کدام نویز بوده‌اند، با داده‌ی همان بازه‌ی شما.',
      'مثال: universe برابر 150، sessions برابر 60 و group برابر rating. اگر بالاترین رتبه با ۱۲ مورد برد ۶۵٪ و میانگین بازده ۵ روزه 2.4٪ داشته باشد، کاندیدای promote است؛ گروهی با ۵۵٪ شکست کاندیدای downgrade. اول نمونه‌ها را بخوانید. اینها درس هستند، نه سیگنال معامله.',
    ],
  },
  'ftd-detector': {
    en: [
      'A detector of O Neil follow-through days, the classic market-bottom confirmation, on the S&P 500 and Nasdaq. It runs locally on the price data.',
      'Inputs are the S&P 500 symbol (default FX:US500) and the Nasdaq symbol (default FX:QQQ). It tracks correction, rally attempt, a follow-through day on day 4 to 10 of the rally (a gain of 1.25% or more on higher volume), later invalidation and post-FTD distribution, and gives a state, a 0 to 100 quality score, an exposure band and the power-trend count.',
      'Useful after a correction to know whether a bounce has been confirmed by an institutional-quality day or is still just an attempt.',
      'Example: leave the defaults and Run. WINDOW or RALLY ATTEMPT means keep waiting; FTD CONFIRMED with quality 70 and both indexes agreeing is a stronger sign, while FTD INVALIDATED means a close below the rally low cancelled it. Combine with the exposure coach; nothing is ordered.',
    ],
    fa: [
      'یک آشکارساز follow-through day اونیل، یعنی تأیید کلاسیک کف بازار، روی S&P 500 و Nasdaq. روی داده‌ی قیمت و محلی اجرا می‌شود.',
      'ورودی‌ها نماد S&P 500 (پیش‌فرض FX:US500) و نماد Nasdaq (پیش‌فرض FX:QQQ) هستند. اصلاح، تلاش برای بازگشت، روز follow-through در روز ۴ تا ۱۰ بازگشت (رشد ۱.۲۵٪ یا بیشتر با حجم بالاتر)، ابطال بعدی و توزیع پس از FTD را دنبال می‌کند و وضعیت، امتیاز کیفیت ۰ تا ۱۰۰، بازه‌ی مواجهه و شمار power trend را می‌دهد.',
      'بعد از یک اصلاح مفید است تا بدانید بازگشت با یک روز در کیفیت نهادی تأیید شده یا هنوز فقط یک تلاش است.',
      'مثال: پیش‌فرض‌ها را نگه دارید و Run بزنید. FTD WINDOW یا RALLY ATTEMPT یعنی صبر کنید؛ FTD CONFIRMED با کیفیت 70 و هم‌نظری هر دو شاخص نشانه‌ی قوی‌تری است، و FTD INVALIDATED یعنی بسته‌شدن زیر کف بازگشت آن را باطل کرده. با exposure coach ترکیب کنید؛ سفارشی ثبت نمی‌شود.',
    ],
  },
  'stockbee-exhaustion-hammer-screener': {
    en: [
      'A Stockbee-style scanner for selling-exhaustion hammers in liquid former leaders. It runs on price data; no server list entry.',
      'You set the universe size (default 300) or symbols, the market gate (neutral, allowed or restrictive) and whether to require an undercut and reclaim of the 5-day low. It looks for a 6% to 35% pullback from a high 3 to 30 days old, then a long lower wick, small body and strong close, restricted to caps of 2 billion and price of 20 or more, with entry near the close and a stop just under the hammer low.',
      'Useful for a short list of washed-out leaders that may bounce, run near the close so the daily bar is nearly final.',
      'Example: universe 300, gate allowed, undercut on, run in the last half hour of the session. Open the top row, check wick and close location, and review the next 3 to 5 days for follow-through. Candidates only; no order is placed.',
    ],
    fa: [
      'یک اسکنر به سبک Stockbee برای چکش‌های (hammer) خستگی فروش در رهبران قبلیِ نقدشونده. روی داده‌ی قیمت اجرا می‌شود و در فهرست نیازمند سرور نیست.',
      'اندازه‌ی جهان سهام (پیش‌فرض 300) یا نمادها، gate بازار (neutral، allowed یا restrictive) و این که کف ۵ روزه شکسته و پس گرفته شده باشد یا نه را می‌دهید. دنبال افت ۶٪ تا ۳۵٪ از سقفی با عمر ۳ تا ۳۰ روز می‌گردد و بعد سایه‌ی پایینی بلند، بدنه‌ی کوچک و بسته‌شدن قوی، فقط برای ارزش بازار بالای ۲ میلیارد و قیمت ۲۰ یا بیشتر، با ورود نزدیک بسته‌شدن و حد ضرر کمی زیر کف چکش.',
      'برای فهرست کوتاه رهبران خسته‌شده که شاید بالا بیایند مفید است؛ نزدیک بسته‌شدن اجرا کنید تا کندل روزانه تقریباً نهایی باشد.',
      'مثال: universe برابر 300، gate برابر allowed، undercut روشن و اجرا در نیم‌ساعت پایانی جلسه. ردیف اول را باز کنید، سایه و جای بسته‌شدن را ببینید و ۳ تا ۵ روز بعد را برای ادامه بررسی کنید. فقط کاندیدا است؛ سفارشی ثبت نمی‌شود.',
    ],
  },
  'institutional-flow-tracker': {
    en: [
      'A tracker of where a panel of well-known funds moved money last quarter, from 13F filings. It needs a server, so local mode cannot run it. It is a delayed snapshot of a small panel, not all institutions.',
      'Inputs are optional extra fund CIKs, one stock to look at, minimum panel holders (default 2), minimum share change % (default 10) and the sort (ownership change or institution count change). It compares each fund two latest 13F-HRs and reports holders, buyers, sellers, new and closed positions and the share change per stock, ranked.',
      'Useful for seeing which stocks several respected funds are accumulating or dumping at the same time, as a research starting point.',
      'Example: minHolders 3, minChange 15, sort ownership_change. A stock held by 4 panel funds with 3 buyers and a large share increase stands out; type its ticker in the one-stock box to see each fund. Remember the data is about 45 days old.',
    ],
    fa: [
      'یک ردیاب که نشان می‌دهد پنلی از صندوق‌های مشهور فصل گذشته پول را کجا جابه‌جا کرده‌اند، بر پایه‌ی 13F. به سرور نیاز دارد، پس در حالت محلی اجرا نمی‌شود. تصویری تأخیردار از یک پنل کوچک است، نه همه‌ی نهادها.',
      'ورودی‌ها: CIK صندوق‌های اضافه (اختیاری)، یک سهم برای بررسی، حداقل تعداد دارندگان پنل (پیش‌فرض 2)، حداقل تغییر سهم ٪ (پیش‌فرض 10) و ترتیب (تغییر مالکیت یا تغییر تعداد نهادها). دو 13F-HR آخر هر صندوق را مقایسه می‌کند و دارندگان، خریداران، فروشندگان، پوزیشن‌های جدید و بسته‌شده و تغییر سهم هر سهام را رتبه‌بندی‌شده گزارش می‌دهد.',
      'برای دیدن سهامی که چند صندوق معتبر هم‌زمان در حال انباشت یا فروش آنها هستند مفید است، به‌عنوان نقطه‌ی شروع پژوهش.',
      'مثال: minHolders برابر 3، minChange برابر 15 و sort برابر ownership_change. سهمی با ۴ دارنده و ۳ خریدار و افزایش بزرگ سهم برجسته می‌شود؛ نمادش را در کادر یک سهم بنویسید تا هر صندوق را ببینید. یادتان باشد داده حدود ۴۵ روز قدیمی است.',
    ],
  },
  'iran-bond-yield': {
    en: [
      'A calculator for the yield to maturity of an Iranian bond, sukuk or treasury paper from its market price. It runs locally with no server.',
      'You enter price, face value (usually 1,000,000 Rial), annual coupon % (0 for treasury papers), coupons per year, maturity date, buy date (empty = today) and buying fee %. Dates can be Gregorian (2027-03-20) or Jalali (1405/12/29). It returns the effective annual yield, a simple yield for zero-coupon papers, duration and the cash-flow schedule.',
      'Useful for comparing papers with different prices and maturities on one yield scale, and against bank deposit rates.',
      'Example: price 850000, face 1000000, coupon 0, maturity one year away, fee 0. The simple yield is about 17.6% (150000 divided by 850000) and the effective annual yield is the same for a one-year paper; a longer maturity lowers the annualised number. Use the cash-flow table to check dates.',
    ],
    fa: [
      'یک ماشین‌حساب بازده تا سررسید برای اوراق بدهی، صکوک و اسناد خزانه‌ی ایران بر پایه‌ی قیمت بازار. محلی و بدون سرور اجرا می‌شود.',
      'قیمت، ارزش اسمی (معمولاً ۱٬۰۰۰٬۰۰۰ ریال)، کوپن سالانه ٪ (برای اسناد خزانه صفر)، تعداد کوپن در سال، تاریخ سررسید، تاریخ خرید (خالی یعنی امروز) و کارمزد خرید ٪ را می‌دهید. تاریخ‌ها هم میلادی (2027-03-20) و هم شمسی (1405/12/29) پذیرفته می‌شوند. خروجی بازده مؤثر سالانه، بازده ساده برای اوراق بدون کوپن، دیرش (duration) و جدول جریان نقدی است.',
      'برای مقایسه‌ی اوراقی با قیمت و سررسید متفاوت روی یک مقیاس بازده و مقایسه با نرخ سپرده‌ی بانکی مفید است.',
      'مثال: قیمت 850000، ارزش اسمی 1000000، کوپن 0، سررسید یک سال بعد و کارمزد 0. بازده ساده حدود ۱۷٫۶٪ است (۱۵۰٬۰۰۰ تقسیم بر ۸۵۰٬۰۰۰) و برای ورقه‌ی یک‌ساله بازده مؤثر هم همان است؛ سررسید طولانی‌تر عدد سالانه را کمتر می‌کند. تاریخ‌ها را با جدول جریان نقدی بررسی کنید.',
    ],
  },
  'drawdown-circuit-breaker': {
    en: [
      'A rule check on your own journal that tells you whether taking new risk today fits your loss limits. It runs locally on closed journal trades.',
      'Inputs are account size (empty = paper equity), max daily loss % (default 2), losing streak N (2), cooldown hours (24), weekly drawdown % (5), monthly drawdown % (8) and the day-boundary time zone. It sums realized P&L today, this week and this month, counts the current losing streak, and returns TRADING ALLOWED, COOLDOWN (streak rule) or HALTED (a loss limit reached).',
      'Useful for stopping a bad day from becoming a bad month by making the stop-trading rule explicit and automatic.',
      'Example: account 10000, daily limit 2% (200 dollars). If today closed trades net minus 250, the daily rule is active and the result is HALTED until the next day starts; two losses in a row would give COOLDOWN for 24 hours. It is a recommendation; the broker guard stays the hard limit.',
    ],
    fa: [
      'یک بررسی قاعده‌محور روی ژورنال خودتان که می‌گوید گرفتن ریسک جدید امروز با حدود زیان شما می‌خواند یا نه. روی معامله‌های بسته‌شده‌ی ژورنال و محلی اجرا می‌شود.',
      'ورودی‌ها: اندازه‌ی حساب (خالی یعنی سرمایه‌ی حساب مجازی)، حداکثر زیان روزانه ٪ (پیش‌فرض 2)، تعداد زیان پیاپی (2)، ساعت‌های استراحت (24)، افت هفتگی ٪ (5)، افت ماهانه ٪ (8) و منطقه‌ی زمانی مرز روز. سود و زیان تحقق‌یافته‌ی امروز، این هفته و این ماه را جمع می‌کند، زیان‌های پیاپی فعلی را می‌شمارد و TRADING ALLOWED، COOLDOWN (قاعده‌ی زیان پیاپی) یا HALTED (رسیدن به یک حد زیان) را برمی‌گرداند.',
      'برای این مفید است که یک روز بد به ماه بد تبدیل نشود، چون قاعده‌ی توقف معامله صریح و خودکار می‌شود.',
      'مثال: حساب 10000 و حد روزانه 2٪ (200 دلار). اگر معامله‌های بسته‌ی امروز منفی 250 شده باشند، قاعده‌ی روزانه فعال است و نتیجه HALTED تا شروع روز بعد؛ دو زیان پیاپی هم ۲۴ ساعت COOLDOWN می‌دهد. این فقط پیشنهاد است؛ حد اصلی همچنان نگهبان کارگزار است.',
    ],
  },
  'pre-trade-discipline-gate': {
    en: [
      'A checklist you fill in before placing a manual order, which blocks planless or risky entries. It runs locally and reads your journal for the breaker and revenge checks.',
      'You tick whether the entry is in your written plan, the stop is predefined and the size is within the plan, enter planned and actual risk in dollars and the revenge window in hours (default 24), and set the circuit-breaker limits. The result is GO, REVIEW REQUIRED (a number is missing) or NO GO (an unticked check, actual risk above planned, breaker not clear, or a losing exit inside the revenge window).',
      'Useful for catching impulsive trades at the one moment you can still change your mind, and for leaving a clear reason when it says no.',
      'Example: all three boxes ticked, planned risk 100, actual risk 140, no recent loss. Result NO GO because actual risk 140 exceeds planned 100; resize to 100 and run again to get GO. It only advises; it never places or blocks an order itself.',
    ],
    fa: [
      'یک چک‌لیست که پیش از ثبت سفارش دستی پر می‌کنید و ورودی‌های بی‌برنامه یا پرخطر را متوقف می‌کند. محلی اجرا می‌شود و برای قاعده‌ی توقف و انتقام‌گیری ژورنال را می‌خواند.',
      'تیک می‌زنید که ورود در برنامه‌ی نوشته‌شده هست، حد ضرر از قبل مشخص است و حجم داخل برنامه است؛ ریسک برنامه‌ای و واقعی را به دلار و پنجره‌ی انتقام‌گیری را به ساعت (پیش‌فرض 24) می‌دهید و حدود circuit breaker را تنظیم می‌کنید. نتیجه GO، REVIEW REQUIRED (یک عدد کم است) یا NO GO است (تیک‌نخورده، ریسک واقعی بیشتر از برنامه، breaker باز نیست یا خروج زیان‌ده در پنجره‌ی انتقام‌گیری).',
      'برای گرفتن معامله‌های هیجانی در همان لحظه‌ای که هنوز می‌توانید نظرتان را عوض کنید مفید است و وقتی «نه» می‌گوید دلیلش را روشن می‌نویسد.',
      'مثال: هر سه تیک خورده، ریسک برنامه‌ای 100، ریسک واقعی 140 و زیان اخیر ندارید. نتیجه NO GO است چون ریسک واقعی 140 از 100 بیشتر است؛ حجم را برای 100 کم کنید و دوباره اجرا کنید تا GO بگیرید. فقط راهنمایی می‌کند و خودش سفارشی ثبت یا مسدود نمی‌کند.',
    ],
  },
  'weekly-performance-digest': {
    en: [
      'A one-week report of your closed journal trades: results, R and attribution. It runs locally on your journal and is descriptive only.',
      'You choose the week (0 = this week, 1 = last week and so on) and the time zone for week boundaries (UTC, America/New_York or Asia/Tehran). It outputs net result, win rate, wins and losses, average R, best and worst trade, and tables by setup, symbol, direction and tagged mistakes.',
      'Useful for a weekly review habit: it shows where the money came from and which setup or mistake repeats, so you can decide what to practise next.',
      'Example: weeksAgo 1 with Asia/Tehran. If the net is negative but the breakout setup shows 60% win and positive net while the mistake table shows late entries 4 times, the fix is entry discipline, not the setup. It describes the week; it does not tell you what to trade.',
    ],
    fa: [
      'گزارش یک هفته از معامله‌های بسته‌شده‌ی ژورنال شما: نتیجه، R و تفکیک. روی ژورنال شما و محلی اجرا می‌شود و فقط توصیفی است.',
      'هفته را (0 یعنی این هفته، 1 یعنی هفته‌ی قبل و همین‌طور) و منطقه‌ی زمانی مرز هفته (UTC، America/New_York یا Asia/Tehran) انتخاب می‌کنید. خروجی: نتیجه‌ی خالص، نرخ برد، برد و باخت، میانگین R، بهترین و بدترین معامله و جدول‌هایی به تفکیک الگو، نماد، جهت و اشتباه‌های برچسب‌خورده.',
      'برای عادت مرور هفتگی مفید است: نشان می‌دهد پول از کجا آمده و کدام الگو یا اشتباه تکرار می‌شود تا بدانید بعداً روی چه چیزی تمرین کنید.',
      'مثال: weeksAgo برابر 1 با Asia/Tehran. اگر نتیجه‌ی کل منفی باشد ولی الگوی شکست ۶۰٪ برد و سود خالص مثبت داشته باشد و جدول اشتباه‌ها ۴ بار ورود دیرهنگام را نشان دهد، مشکل نظم ورود است نه الگو. هفته را توصیف می‌کند و نمی‌گوید چه معامله‌ای بکنید.',
    ],
  },
  'trade-performance-coach': {
    en: [
      'A process review of your last 50 closed journal trades that flags habits, not outcomes. It runs locally on your journal.',
      'Inputs are the revenge window in hours (default 24), the max loss per trade in R (default 1.2) and the losing streak N (default 3). It looks for missing stops, losses beyond the planned R, revenge-trading patterns, losing streaks and repeated mistakes, lists each finding with a level, and gives an overall verdict from OK to WARN to COOL DOWN.',
      'Useful for catching behaviour that quietly costs money, like skipping stops or re-entering right after a loss, before it becomes a drawdown.',
      'Example: defaults. If three trades lost 1.8R, 2.0R and 1.5R against a 1.2R limit and two were opened within 24 hours of a loss, expect findings for oversized losses and revenge pattern and a WARN or COOL DOWN verdict. It is process feedback, not buy or sell advice.',
    ],
    fa: [
      'یک مرور فرایندی روی ۵۰ معامله‌ی بسته‌شده‌ی اخیر ژورنال که عادت‌ها را نشانه می‌گیرد، نه نتیجه‌ها را. محلی و روی ژورنال شما اجرا می‌شود.',
      'ورودی‌ها: پنجره‌ی انتقام‌گیری به ساعت (پیش‌فرض 24)، حداکثر زیان هر معامله به R (پیش‌فرض 1.2) و تعداد زیان پیاپی (پیش‌فرض 3). حد ضرر ازدست‌رفته، زیان‌های بیشتر از R برنامه‌ای، الگوی انتقام‌گیری، زیان‌های پیاپی و اشتباه‌های تکراری را می‌یابد، هر یافته را با یک سطح فهرست می‌کند و حکم کلی از OK تا WARN و COOL DOWN می‌دهد.',
      'برای گرفتن رفتارهایی که بی‌صدا پول می‌خورند، مثل نگذاشتن حد ضرر یا ورود دوباره بلافاصله بعد از زیان، پیش از تبدیل‌شدن به افت سرمایه مفید است.',
      'مثال: پیش‌فرض‌ها. اگر سه معامله با 1.8R، 2.0R و 1.5R زیان داده باشند در حالی که سقف 1.2R بوده و دو معامله ظرف ۲۴ ساعت بعد از یک زیان باز شده باشند، یافته‌های زیان بزرگ و الگوی انتقام‌گیری و حکم WARN یا COOL DOWN می‌گیرید. بازخورد فرایندی است، نه توصیه‌ی خرید یا فروش.',
    ],
  },
};
