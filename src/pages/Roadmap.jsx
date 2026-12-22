import React, { useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PenCircle from '../components/PenCircle';
import { DISCORD_URL } from '../data/links';
import { stages as traderStages } from '../data/roadmap/trader/index.js';
import TraderStage from '../components/roadmap/TraderStage';
import { useTrackProgress } from '../components/roadmap/progress';

const paths = [
    {
        id: 'developer',
        title: 'Quant Developer',
        summary: 'Building the fast, reliable software behind trading and research.',
        stages: [
            {
                title: 'How quant development splits',
                type: 'Orientation',
                description: 'There\'s no single quant developer job. Some teams want low-latency C++ people, some want people building research tools, and some want people keeping the data flowing. Most roles mix all three. Use the three lanes below to make sense of job postings (they aren\'t official titles). Read a few postings from firms you\'d actually want to work at, see which lane keeps showing up, and spend your early time there.',
                lanes: [
                    { name: 'Low-latency & systems', text: 'The software where speed matters most: order execution, exchange connections, pricing libraries. Mostly C++, and a lot of time spent on concurrency, memory, and networking.' },
                    { name: 'Research platforms & tooling', text: 'The tools researchers use every day: backtesters, simulators, research environments, and ways to get at data. Usually Python, sometimes with C++ underneath.' },
                    { name: 'Data & infrastructure', text: 'Pipelines, storage, market data, distributed compute, and keeping it all running. The language changes from team to team. The hard part is scale and getting the numbers right.' },
                ],
                learn: ['Read 5 to 10 quant developer postings and write down the languages and duties that keep coming up', 'Compare how different firms title and scope the same kind of work', 'Pick a lane to start with. You\'ll still borrow skills from the other two'],
                outcome: 'You can look at a posting and tell which lane it leans toward, and you know which lane you want to start with and why.',
                alongside: 'Recruiting starts earlier than most people expect. Summer internship applications often open many months ahead, sometimes the fall before. Look at the careers pages of a few firms you like now, and plan to apply every year, including your first. An early rejection still tells you what to work on.',
                resources: [
                    { label: 'What quant finance covers', href: '/resources?guide=getting-started-with-quant', kind: 'DevilQuant guide' },
                    { label: 'Landing a quant internship', href: '/resources?guide=landing-a-quant-internship', kind: 'DevilQuant guide' },
                ],
            },
            {
                title: 'Language depth',
                type: 'Foundation',
                description: 'Python and C++ are the safe bets. Between them they cover most quant dev postings: C++ for the fast, low-level systems, and Python for research and data work. They aren\'t the only languages in the industry, though. Jane Street writes almost everything in OCaml, and you\'ll see others, like Java or Rust, in some postings. You don\'t need to learn a firm\'s language before you apply. Jane Street, for one, says most of its engineers joined with little or no OCaml experience. What firms care about is that you know one language really well. So don\'t try to learn Python and C++ at the same time. Pick the one that fits your lane and get really good at it, past the syntax and into how it actually works. If you already know another language deeply, like Java, that depth carries over. You\'ll pick up a second language later. Most experienced quant devs end up using more than one.',
                learn: [
                    'Python: the data model, iterators and generators, typing, packaging, profiling, and NumPy/pandas fundamentals',
                    'C++: modern C++ (17/20), ownership and RAII, move semantics, templates, the STL and its complexity guarantees, CMake builds, and debugging with sanitizers',
                    'What things cost in C++: virtual calls, heap allocations, copies, and cache misses, and how to keep them off a hot path. This matters most for the low-latency lane',
                    'Data structures and algorithms in your language, to the point where LeetCode mediums feel comfortable. This is what most coding interviews are built on',
                ],
                outcome: 'You can build, test, and ship a small program with a few files in your language, and explain how it uses memory and where it\'s slow.',
                alongside: 'Start algorithm practice now, a few problems a week. It adds up, and it beats cramming the month before interviews.',
                courses: [
                    { code: 'CSE 110', name: 'Principles of Programming', note: 'Programming basics. Start here for either language.' },
                    { code: 'CSE 310', name: 'Data Structures and Algorithms', note: 'Algorithms and complexity. Most coding interviews build on this.' },
                    { code: 'CSE 340', name: 'Principles of Programming Languages', note: 'How programming languages are designed and built.' },
                ],
                resources: [
                    { label: 'Fluent Python', href: 'https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/', kind: 'Python book' },
                    { label: 'NumPy user guide', href: 'https://numpy.org/doc/stable/user/index.html', kind: 'Python docs' },
                    { label: 'Python for Finance, 2nd Edition', href: 'https://www.oreilly.com/library/view/python-for-finance/9781492024323/', kind: 'Python book, on a Citadel Securities reading list' },
                    { label: 'learncpp.com', href: 'https://www.learncpp.com/', kind: 'C++ tutorial' },
                    { label: 'A Tour of C++', href: 'https://www.stroustrup.com/tour2.html', kind: 'C++ book' },
                    { label: 'Jane Street: Preparing for a Software Engineering interview', href: 'https://janestreet.com/preparing-for-a-software-engineering-interview', kind: 'Firm guide. One of its tips is "know your language"' },
                    { label: 'Effective C++', href: 'https://www.oreilly.com/library/view/effective-c-3rd/0321334876/', kind: 'C++ book. Some of it predates modern C++, but the core ideas still hold up' },
                ],
            },
            {
                title: 'Markets for engineers',
                type: 'Core',
                description: 'You don\'t need to price exotic derivatives to get a quant dev offer, but you do need to understand what your code is touching. This stage is the market knowledge that keeps showing up in quant dev postings and interviews: how an order book works, what market data looks like, and what happens to an order between sending it and getting filled. Designing or building an order book is a common interview topic, and plenty of postings ask for experience with market data or exchange connections. Keep this stage short. It\'s here so the rest of the path makes sense, not so you can trade.',
                learn: [
                    'How a limit order book works: bids, asks, the spread, and how orders match by price and then by time',
                    'Order types (limit, market, cancel, modify) and the life of an order from send to fill to position',
                    'What market data looks like: top of book versus full depth, and the kinds of messages an exchange feed sends (new order, execution, cancel)',
                    'Enough vocabulary to follow the desk: stocks, futures, and what a call and a put are. Pricing theory is optional',
                    'Basic probability and expected value, at the level of interview brain teasers',
                ],
                outcome: 'You can explain how an order book matches a trade, sketch the classes for one, and explain what a market data feed is telling you.',
                alongside: 'Start a small project now, even a toy order book in your language. You\'ll grow it into a real project in the Build projects stage.',
                resources: [
                    { label: 'CME Group: Introduction to Futures', href: 'https://www.cmegroup.com/education/courses/introduction-to-futures', kind: 'Free course' },
                    { label: 'The Little Green Book (in our Getting Started guide)', href: '/resources?guide=getting-started-with-quant', kind: 'Interview book, for the probability side' },
                    { label: 'Trading and Exchanges', href: 'https://academic.oup.com/book/52292', kind: 'Book, paid. Optional, the classic on how markets work' },
                ],
            },
            {
                title: 'Systems foundations: OS, architecture & networking',
                type: 'Core',
                description: 'This is the layer under everything you\'ll write. Read Operating Systems: Three Easy Pieces through Part 1 (Virtualization) and Part 2 (Concurrency). Then read Computer Systems: A Programmer\'s Perspective to see what the hardware actually does with your code. Finish with Computer Networking: A Top-Down Approach, chapters 1 to 5, and spend extra time on the transport layer and sockets. How deep to go depends on your lane. Low-latency people should read all of it closely. For research tooling or data work, the concurrency part of OSTEP and the memory hierarchy chapter of CS:APP matter most, and you can skim the rest.',
                learn: [
                    'Processes, scheduling, and virtual memory',
                    'Threads, locks, and the basics of memory ordering',
                    'Caches and the memory hierarchy, and why data layout changes speed',
                    'Sockets, TCP versus UDP, and how reliable communication is built',
                ],
                outcome: 'You can explain what happens, all the way down through the OS and hardware, when two threads fight over a lock or a packet shows up on a socket.',
                tools: [
                    { name: 'gdb', text: 'Step through a crash and look at memory while the program is stopped.' },
                    { name: 'perf', text: 'Find out where your program actually spends its time, instead of guessing.' },
                    { name: 'strace', text: 'See which system calls a program makes, and which ones are slow.' },
                    { name: 'Valgrind and the sanitizers (ASan, TSan)', text: 'Catch memory bugs and data races before they turn into weird crashes.' },
                ],
                courses: [
                    { code: 'CSE 230', name: 'Computer Organization and Assembly Language Programming', note: 'Assembly and how programs map onto the machine.' },
                    { code: 'CSE 330', name: 'Operating Systems', note: 'Processes, scheduling, memory, and concurrency.' },
                    { code: 'CSE 420', name: 'Computer Architecture I', note: 'Pipelining and the memory hierarchy. Core to Computer Systems Engineering; check eligibility for your major.' },
                    { code: 'CSE 434', name: 'Computer Networks', note: 'Protocols, routing, and reliable communication. CS majors choose one of CSE 412, 434, or 445.' },
                ],
                resources: [
                    { label: 'OSTEP: Parts 1 & 2', href: 'https://pages.cs.wisc.edu/~remzi/OSTEP/', kind: 'Book' },
                    { label: 'Computer Systems: A Programmer\'s Perspective', href: 'https://csapp.cs.cmu.edu/', kind: 'Book' },
                    { label: 'Computer Networking: Chapters 1-5', href: 'https://gaia.cs.umass.edu/kurose_ross/online_lectures.htm', kind: 'Lectures' },
                    { label: 'Beej\'s Guide to Network Programming', href: 'https://beej.us/guide/bgnet/', kind: 'Guide' },
                    { label: 'Brendan Gregg: Linux Performance', href: 'https://www.brendangregg.com/linuxperf.html', kind: 'Guide to perf and other Linux tools' },
                ],
            },
            {
                title: 'Data & system design',
                type: 'Core',
                description: 'Learn how to design systems that move, store, and process a lot of data. Then use it on problems quant teams actually have: pulling in market data, storing time series, running an event-driven backtester, and tracking an order from start to finish. Start with Designing Data-Intensive Applications (2nd edition), and sketch the quant versions on paper as you read. This stage matters most for the data and research tooling lanes. If you\'re going low-latency, a lighter read is fine.',
                learn: [
                    'Data models, storage engines, and indexing',
                    'Replication, partitioning, and consistency',
                    'Batch and stream processing',
                    'Sketch a market data pipeline and an event-driven backtester, and be ready to explain your tradeoffs',
                ],
                outcome: 'You can design a market data pipeline or a backtester and explain the tradeoffs you made.',
                courses: [
                    { code: 'CSE 412', name: 'Database Management', note: 'Storage, queries, and transactions. CS majors choose one of CSE 412, 434, or 445.' },
                    { code: 'CSE 445', name: 'Distributed Software Development', note: 'Building software across services and machines.' },
                ],
                resources: [
                    { label: 'Designing Data-Intensive Applications, 2nd Edition', href: 'https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/', kind: 'Book' },
                    { label: 'A pipeline from raw text to a signal', href: '/resources?guide=sentiment-trading-signal', kind: 'DevilQuant guide' },
                ],
            },
            {
                title: 'Build projects & find your specialty',
                type: 'Applied',
                description: 'If you followed the earlier stages, you already have a small project going. Now finish it and make it something you\'d show an interviewer. Projects are also how you figure out what you want to go deep on. Build complete systems from start to finish, contribute to code someone else wrote, and show you can work in a real codebase, not just a blank folder. Over time, go really deep on one or two areas and keep a broad base around them. Let your projects show what your specialty is.',
                learn: [
                    'Pick projects that make you use what you learned in stages 2 to 5',
                    'Finish a full system with tests, docs, and a README',
                    'Read, review, and improve an existing codebase',
                    'Work the way teams do: issues, tests, pull requests, and code review',
                ],
                ideas: [
                    { lane: 'Low-latency & systems', items: ['A limit order book and matching engine, with benchmarks', 'A lock-free queue and a write-up of its memory ordering', 'A market data feed handler that parses and replays captured data'] },
                    { lane: 'Research platforms & tooling', items: ['An event-driven backtester with realistic fills and costs', 'A reproducible research environment with a clean data access layer'] },
                    { lane: 'Data & infrastructure', items: ['A market data ingestion pipeline with storage and replay', 'A scheduled scraper feeding a queryable store with monitoring'] },
                ],
                showTShape: true,
                outcome: 'You\'ve finished at least one documented project and contributed to someone else\'s codebase, and you can say what your specialty is and why.',
                courses: [
                    { code: 'CSE 360', name: 'Introduction to Software Engineering', note: 'Teams, testing, and process on a shared codebase.' },
                ],
                resources: [
                    { label: 'Explore DevilQuant projects', href: '/projects', kind: 'DevilQuant' },
                    { label: 'Find a project partner', href: '/discord', kind: 'DevilQuant' },
                    { label: 'Getting started with projects', href: '/resources?guide=getting-started-with-projects', kind: 'DevilQuant guide' },
                    { label: 'Options pricing engine', href: '/resources?guide=options-pricing-engine', kind: 'DevilQuant guide' },
                    { label: 'How to contribute to open source', href: 'https://opensource.guide/how-to-contribute/', kind: 'Guide' },
                ],
            },
            {
                title: 'Interviews & entry strategy',
                type: 'Career preparation',
                description: 'Now turn your skills into something an interviewer can see. The first round is often a timed online coding test. After that, interviews usually mix standard algorithm problems with topics from your lane: C++ and low-level questions, concurrency and memory, operating systems and networking, or data and system design. Some firms add a few probability or brain teaser questions even for developers, but not at trader depth. And if the direct route into quant is crowded, a strong engineering job next to it is a perfectly good next step.',
                learn: [
                    'Algorithm patterns through LeetCode and Codeforces',
                    'Online assessments: timed coding tests, often the first filter. Practice with a timer running',
                    'C++ and low-level questions: memory layout, move semantics, virtual dispatch, and why one version of the code is faster than another',
                    'Lane-specific topics: concurrency, OS and networking, or data and system design',
                    'Trading system design: order books, market data handlers, and order gateways (practice prompts below)',
                    'A handful of probability and brain teaser questions, in case your firm asks them',
                    'Explain your thinking out loud and ask good clarifying questions',
                    'Walk through a project end to end: what you decided, the tradeoffs, and what went wrong',
                    'A GitHub profile and resume bullets that show real, finished work',
                ],
                outcome: 'You can talk through any project on your resume for 20 minutes, and solve a medium algorithm problem while explaining your thinking out loud.',
                designPrompts: {
                    intro: 'Trading firms mostly skip the usual big-tech questions like "design a URL shortener." Their design questions tend to be about trading systems, where latency, getting the order of events right, and recovering from failures matter more than serving millions of users. Expect less of this as an intern or new grad: design rounds count most for experienced hires, and for students they often show up as "build this" inside a coding round, like implementing an order book. Practice the first two prompts no matter what. They come up the most.',
                    note: 'We wrote these practice prompts based on the kinds of questions candidates report from quant firms. They aren\'t real questions from any firm. Try each one out loud for 20 to 30 minutes before you open the hints.',
                    items: [
                        {
                            title: 'An order book for one stock',
                            prompt: 'Design an in-memory order book that supports adding, canceling, and modifying orders, matches incoming orders, and always knows the best bid and best ask.',
                            points: ['Price-time priority: best price first, then whoever got there first', 'A sorted structure of price levels, with a first-in-first-out queue of orders at each level', 'A lookup from order ID to order, so a cancel doesn\'t have to search the book', 'What each operation costs, and which ones have to be fastest', 'Why most real matching engines run on a single thread'],
                        },
                        {
                            title: 'A market data feed handler',
                            prompt: 'An exchange sends market data over UDP multicast. Design the component that reads it, builds the order book, and passes updates to the trading strategies.',
                            points: ['Sequence numbers, and how you notice a missed message', 'Recovering from a gap: what the exchange offers (a snapshot or a resend), and what you do while you wait', 'What the strategies should see during a gap: stale data, a halt, or a warning', 'Keeping memory allocation and locks off the hot path', 'Making sure one slow strategy can\'t slow down everyone else'],
                        },
                        {
                            title: 'One feed from many exchanges',
                            prompt: 'You get market data from several exchanges, each in its own format. Design a service that turns it all into one internal format the rest of the firm can use.',
                            points: ['Mapping each exchange\'s symbols and fields onto one internal format', 'Whose timestamps you trust, and how clocks are kept in sync', 'What "in order" means when events come from different places', 'Adding a new exchange without touching the rest of the system'],
                        },
                        {
                            title: 'An order gateway with risk checks',
                            prompt: 'Strategies send orders through a gateway to the exchange. Design the gateway, including checks that stop a bad order from going out.',
                            points: ['Pre-trade checks like position limits, order size, and price sanity, and what they cost in latency', 'An order that times out: did it reach the exchange or not? Using a client order ID so a resend doesn\'t become a second order', 'A kill switch that stops everything quickly', 'Logging every order so you can rebuild what happened later'],
                        },
                        {
                            title: 'Storing and replaying market data',
                            prompt: 'Researchers want every market data update from a trading day stored, and want to replay any day exactly as it happened. Design it.',
                            points: ['Append-only storage, and how big a day of data gets', 'Formats that compress well and are fast to scan', 'Replaying in exactly the same order every time, so backtests are repeatable', 'How researchers ask for "this stock, this hour" without reading the whole day'],
                        },
                        {
                            title: 'Finding a latency problem',
                            prompt: 'After a release, the slowest 1% of orders got much slower, while the average barely moved. How do you find out why?',
                            points: ['Measure before guessing, and look at percentiles, not averages', 'What changed in the release, and how you\'d test whether it\'s the cause', 'Usual suspects: memory allocation, lock contention, cache misses, context switches, logging, the network', 'Which tools you\'d use (perf, for example), and in what order'],
                        },
                    ],
                },
                courses: [
                    { code: 'CSE 310', name: 'Data Structures and Algorithms', note: 'The foundation for coding interviews.' },
                    { code: 'CSE 494', name: 'Competitive Programming and Problem Solving', note: 'Prepares you for ICPC.' },
                ],
                resources: [
                    { label: 'LeetCode problem set', href: 'https://leetcode.com/problemset/', kind: 'Practice' },
                    { label: 'Codeforces', href: 'https://codeforces.com/', kind: 'Practice' },
                    { label: 'MyntBit: Quant Developer track', href: 'https://myntbit.com/tracks/developer', kind: 'Interview practice, free tier' },
                    { label: 'Daily C++ Interview', href: 'https://www.amazon.com/Daily-Interview-yourself-interview-question-ebook/dp/B0C31ZD7XP/', kind: 'C++ interview book' },
                    { label: 'The Little Green Book (in our Getting Started guide)', href: '/resources?guide=getting-started-with-quant', kind: 'Interview book, for probability and brain teasers' },
                    { label: 'System Design Interview, Volume 1', href: 'https://www.amazon.com/dp/B08B3FWYBX', kind: 'Book. Big-tech examples, good for the basics but not trading systems' },
                    { label: 'System Design Interview, Volume 2', href: 'https://www.amazon.com/dp/B0CR977BQH', kind: 'Book. Big-tech examples, good for the basics but not trading systems' },
                    { label: 'Citadel Securities: Engineering interview process', href: 'https://www.citadelsecurities.com/careers/career-perspectives/our-engineering-interview-process/', kind: 'Firm page. How one firm runs its design and coding stages' },
                    { label: 'Landing a quant internship', href: '/resources?guide=landing-a-quant-internship', kind: 'DevilQuant guide' },
                    { label: 'Publishing your code and walking through projects', href: '/resources?guide=getting-started-with-projects', kind: 'DevilQuant guide' },
                ],
            },
        ],
    },
    {
        id: 'trader',
        comingSoon: true,
        title: 'Quant Trader',
        summary: 'Making decisions under uncertainty.',
        stages: traderStages.map((item) => ({
            title: item.title,
            type: item.type,
            description: item.description,
            trader: item,
        })),
    },
    {
        id: 'researcher',
        comingSoon: true,
        title: 'Quant Researcher',
        summary: 'Turning data into evidence-backed models.',
        stages: [
            {
                title: 'Statistics foundations',
                type: 'Foundation',
                description: 'Learn how to describe data honestly before asking it to support a conclusion.',
                learn: ['Descriptive statistics', 'Sampling and estimation', 'Confidence intervals', 'Correlation and causation'],
                resources: ['Analyze a public dataset', 'Write down your assumptions'],
            },
            {
                title: 'Linear algebra & calculus',
                type: 'Foundation',
                description: 'Build the mathematical language behind optimization, modeling, and dimensionality reduction.',
                learn: ['Vectors and matrices', 'Derivatives and gradients', 'Optimization', 'Eigenvalues and decomposition'],
                resources: ['Implement a regression model', 'Visualize an optimization path'],
            },
            {
                title: 'Research methods',
                type: 'Core',
                description: 'Form hypotheses that can be tested, measured, and challenged by someone else.',
                learn: ['Feature design', 'Train and test splits', 'Data leakage', 'Reproducible experiments'],
                resources: ['Keep a research notebook', 'Reproduce a published result'],
            },
            {
                title: 'Trading-system fundamentals',
                type: 'Core',
                description: 'Turn a promising result into a strategy that survives realistic data and implementation constraints.',
                learn: ['Backtesting', 'Transaction costs', 'Robustness checks', 'Model risk'],
                resources: ['Build a walk-forward test', 'Challenge a backtest'],
            },
            {
                title: 'Choose your specialization',
                type: 'Applied',
                description: 'Choose the models and questions that make you most curious, then pursue depth.',
                learn: ['Time-series models', 'Machine learning', 'Alternative data', 'Portfolio construction'],
                resources: ['Browse research projects', 'Find an open question'],
            },
            {
                title: 'Interviews & portfolio',
                type: 'Career preparation',
                description: 'Make your research legible: communicate the question, method, result, and limitations.',
                learn: ['Statistics interviews', 'Research presentation', 'Model critique', 'Behavioral preparation'],
                resources: ['Publish a research note', 'Present your findings'],
            },
        ],
    },
];

const resourceLinks = {
    'Work through probability exercises': 'https://seeing-theory.brown.edu/basic-probability/index.html',
    'Simulate a simple strategy': '/resources?guide=monte-carlo-simulator',
    'Observe a live order book': '/resources?guide=getting-started-with-quant',
    'Create a risk dashboard': '/resources?guide=portfolio-optimizer',
    'Stress test a portfolio': '/resources?guide=portfolio-optimizer',
    'Paper trade a hypothesis': '/resources?guide=sentiment-trading-signal',
    'Review your assumptions': '/resources?guide=getting-started-with-quant',
    'Compare two markets': '/projects',
    'Present a trade thesis': '/resources?guide=landing-a-quant-internship',
    'Write a trade memo': '/resources?guide=landing-a-quant-internship',
    'Practice market questions': '/resources?guide=landing-a-quant-internship',
    'Analyze a public dataset': 'https://datasetsearch.research.google.com/',
    'Write down your assumptions': '/resources?guide=getting-started-with-quant',
    'Implement a regression model': '/resources?guide=portfolio-optimizer',
    'Visualize an optimization path': '/resources?guide=portfolio-optimizer',
    'Keep a research notebook': '/resources?guide=getting-started-with-projects',
    'Reproduce a published result': '/resources?guide=getting-started-with-projects',
    'Build a walk-forward test': '/resources?guide=monte-carlo-simulator',
    'Challenge a backtest': '/resources?guide=monte-carlo-simulator',
    'Browse research projects': '/projects',
    'Find an open question': '/discord',
    'Publish a research note': '/resources?guide=getting-started-with-projects',
    'Present your findings': '/resources?guide=landing-a-quant-internship',
};

const isExternalLink = (href) => href.startsWith('http');

// A resource is either { label, href, kind } or, for tracks not yet reworked, a plain label looked up in resourceLinks.
const toResource = (resource) =>
    typeof resource === 'string' ? { label: resource, href: resourceLinks[resource] || '/resources' } : resource;

const resourceKey = (resource) => toResource(resource).label;

const sectionHeading = 'text-[32px] leading-[48px] font-bold tracking-[-0.03em] text-chalk';
const subHeading = 'text-[20px] leading-[24px] font-bold tracking-[-0.02em] text-chalk';
const outlinedTag = 'text-[13px] leading-[24px] px-[12px] text-chalk shadow-[inset_0_0_0_1px_var(--color-rule-major)] bg-pad';

// The hand-drawn red-pen tick used for list markers on the About page.
const Tick = () => (
    <svg className="mt-[6px] w-[20px] h-[12px] shrink-0 text-redpen" viewBox="0 0 20 12" fill="none" aria-hidden="true">
        <path d="M1 7C4 6 7 10 9 10C12 10 15 3 19 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

const TickList = ({ items, className = '' }) => (
    <ul className={`grid gap-x-[48px] gap-y-[12px] sm:grid-cols-2 ${className}`}>
        {items.map((item) => (
            <li key={item} className="flex gap-[12px] text-[16px] leading-[24px] text-chalk">
                <Tick />
                <span>{item}</span>
            </li>
        ))}
    </ul>
);

const ResourceLink = ({ resource }) => {
    const { label, href, kind } = toResource(resource);
    const external = isExternalLink(href);
    const linkClass = 'ink-link text-[16px] leading-[24px] font-medium text-chalk underline decoration-[1.5px] decoration-chalk/60 underline-offset-[6px]';
    return (
        <li className="border-t border-rule py-[12px]">
            {external ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {label}
                    <span className="sr-only"> (opens in a new tab)</span>
                </a>
            ) : (
                <Link to={href} className={linkClass}>{label}</Link>
            )}
            {kind && <p className="mt-[4px] text-[14px] leading-[24px] text-pencil">{kind}</p>}
        </li>
    );
};

// Practice design prompts, each with hints hidden until the reader opens them.
const DesignPrompts = ({ prompts }) => (
    <section className="mt-[48px] border-t border-rule-major pt-[24px]">
        <h3 className={subHeading}>Practice: trading system design</h3>
        <p className="mt-[8px] max-w-[60ch] text-[16px] leading-[26px] text-chalk">{prompts.intro}</p>
        <p className="mt-[8px] max-w-[60ch] text-[14px] leading-[24px] text-pencil">{prompts.note}</p>
        <ol className="mt-[24px] grid gap-[24px]">
            {prompts.items.map((item, index) => (
                <li key={item.title} className="bg-pad p-[24px] shadow-[inset_0_0_0_1px_var(--color-rule-major)]">
                    <p className="text-[16px] leading-[24px] font-medium text-chalk">{index + 1}. {item.title}</p>
                    <p className="mt-[8px] text-[16px] leading-[26px] text-chalk">{item.prompt}</p>
                    <details className="mt-[12px]">
                        <summary className="cursor-pointer text-[15px] leading-[24px] font-medium text-chalk">Things a strong answer brings up</summary>
                        <ul className="mt-[8px] grid gap-[8px]">
                            {item.points.map((point) => (
                                <li key={point} className="flex gap-[12px] text-[15px] leading-[24px] text-chalk">
                                    <Tick />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </details>
                </li>
            ))}
        </ol>
    </section>
);

// A callout: something to start now and keep doing while working through the stage.
const Alongside = ({ text }) => (
    <div className="mt-[24px] max-w-[60ch] border-[1.5px] border-chalk/60 bg-chalk/[0.06] p-[24px]">
        <p className="font-hand text-[20px] leading-[24px] text-redpen">alongside this stage</p>
        <p className="mt-[4px] text-[16px] leading-[26px] text-chalk">{text}</p>
    </div>
);

// Practical tools that are nice to have, not required.
const Tools = ({ tools }) => (
    <section className="mt-[48px] border-t border-rule-major pt-[24px]">
        <h3 className={subHeading}>Tools worth picking up</h3>
        <p className="mt-[8px] max-w-[60ch] text-[15px] leading-[24px] text-pencil">Nice to have, not required for an offer. Using one of these to find a real bug or slowdown in your own project makes a good interview story.</p>
        <ul className="mt-[12px] grid gap-[12px] sm:grid-cols-2">
            {tools.map((tool) => (
                <li key={tool.name} className="text-[16px] leading-[24px] text-chalk">
                    <span className="font-medium">{tool.name}.</span> {tool.text}
                </li>
            ))}
        </ul>
    </section>
);

// A callout: what "done" looks like for this stage.
const Outcome = ({ text }) => (
    <div className="mt-[24px] max-w-[60ch] border-[1.5px] border-chalk/60 bg-chalk/[0.06] p-[24px]">
        <p className="font-hand text-[20px] leading-[24px] text-redpen">you're done when</p>
        <p className="mt-[4px] text-[16px] leading-[26px] text-chalk">{text}</p>
    </div>
);

const Lanes = ({ lanes }) => (
    <ul className="mt-[48px] grid gap-[24px] min-[1224px]:grid-cols-3 min-[1224px]:gap-[48px]">
        {lanes.map((lane) => (
            <li key={lane.name} className="border-t border-rule-major pt-[24px]">
                <h3 className={subHeading}>{lane.name}</h3>
                <p className="mt-[12px] text-[15px] leading-[24px] text-chalk">{lane.text}</p>
            </li>
        ))}
    </ul>
);

const ProjectIdeas = ({ ideas }) => (
    <div className="mt-[48px]">
        <h3 className={subHeading}>Project ideas by lane</h3>
        <div className="mt-[24px] grid gap-[24px] min-[1224px]:grid-cols-3 min-[1224px]:gap-[48px]">
            {ideas.map((group) => (
                <div key={group.lane} className="border-t border-rule-major pt-[12px]">
                    <p className="text-[16px] leading-[24px] font-semibold text-chalk">{group.lane}</p>
                    <ul className="mt-[12px] space-y-[12px]">
                        {group.items.map((item) => (
                            <li key={item} className="flex gap-[12px] text-[15px] leading-[24px] text-chalk">
                                <Tick />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    </div>
);

const Courses = ({ courses }) => (
    <section className="mt-[48px] border-t border-rule-major pt-[24px]">
        <h3 className={subHeading}>Where this shows up at ASU</h3>
        <ul className="mt-[12px]">
            {courses.map((course) => (
                <li key={course.code} className="border-t border-rule py-[12px]">
                    <p className="text-[16px] leading-[24px] text-chalk">
                        <span className="font-semibold">{course.code}</span> {course.name}
                    </p>
                    <p className="text-[14px] leading-[24px] text-pencil">{course.note}</p>
                </li>
            ))}
        </ul>
        <p className="mt-[12px] text-[14px] leading-[24px] text-pencil">
            Course numbers come from the ASU catalog. Which courses are required depends on your major, so check your degree map.
        </p>
    </section>
);

// Illustrative only: bar heights are a teaching device, not data.
const specializationTopics = [
    { name: 'Databases', level: 52 },
    { name: 'Networking', level: 48 },
    { name: 'HPC', level: 100, specialty: true },
    { name: 'Numerical methods', level: 55 },
    { name: 'ML Ops', level: 50 },
];

const TShapeGraph = () => (
    <div className="mt-[48px] border-t border-rule pt-[24px]">
        <h3 className="text-[24px] leading-[36px] font-bold tracking-[-0.03em] text-chalk">
            Broad enough to help anywhere. Deep enough to stand out.
        </h3>
        <p className="mt-[12px] max-w-[60ch] text-[16px] leading-[26px] text-chalk">
            Aim for a T-shaped skill set: decent at a lot of things, really good at one or two. Pick one or two topics to go deep on, and build working knowledge across the rest of the stack.
        </p>

        <div className="mt-[24px] max-w-[60ch] border-[1.5px] border-pencil/50 bg-pencil/[0.08] p-[24px]">
            <p className="font-hand text-[20px] leading-[24px] text-redpen">just an example</p>
            <p className="mt-[4px] text-[16px] leading-[26px] text-chalk">
                Not everyone needs these skills. The graph just shows the shape: one deep area with working knowledge around it. Your deep area and the skills around it depend on your lane and what you’re into.
            </p>
        </div>

        <div className="mt-[24px] overflow-x-auto pb-[12px]">
            <div
                role="img"
                aria-label="Example bar chart, not a requirement: one deep specialty, high-performance computing, at expert level, and working proficiency in databases, networking, numerical methods, and ML Ops."
                className="relative min-w-[32rem] pt-[36px]"
            >
                <span className="absolute left-[12px] top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap font-hand text-[18px] leading-[24px] text-pencil">
                    Depth of knowledge
                </span>
                <div className="relative ml-[48px] h-[288px] border-b-[1.5px] border-l-[1.5px] border-pencil">
                    <div className="pointer-events-none absolute inset-x-0 bottom-[85%] border-t border-dashed border-pencil/70">
                        <span className="absolute -top-[28px] right-0 font-hand text-[18px] leading-[24px] text-chalk">Expert</span>
                    </div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-[45%] border-t border-dashed border-pencil/70">
                        <span className="absolute -top-[28px] right-0 font-hand text-[18px] leading-[24px] text-chalk">Proficient</span>
                    </div>
                    <div className="absolute inset-0 grid grid-cols-5 items-end gap-[12px] px-[12px] sm:gap-[24px]">
                        {specializationTopics.map((topic) => (
                            <div
                                key={topic.name}
                                className={`mx-auto w-full max-w-[96px] bg-pad ${topic.specialty ? 'shadow-[inset_0_0_0_1.5px_var(--color-chalk)]' : 'shadow-[inset_0_0_0_1.5px_var(--color-pencil)]'}`}
                                style={{ height: `${topic.level}%` }}
                            />
                        ))}
                    </div>
                </div>
                <div className="ml-[48px] mt-[12px] grid grid-cols-5 gap-[12px] px-[12px] sm:gap-[24px]">
                    {specializationTopics.map((topic) => (
                        <span key={topic.name} className={`text-center text-[13px] leading-[16px] ${topic.specialty ? 'font-semibold text-chalk' : 'text-pencil'}`}>
                            {topic.name}
                        </span>
                    ))}
                </div>
            </div>
        </div>
        <p className="text-[14px] leading-[24px] text-pencil">Example only. The bar heights are made up to show the shape. Your deep area could be HPC, numerical methods, databases, networking, or ML Ops.</p>

        <div className="mt-[24px] border-t border-rule pt-[24px]">
            <h4 className={subHeading}>Make your skills fit together.</h4>
            <p className="mt-[12px] text-[16px] leading-[26px] text-chalk">Each skill should make the others more useful.</p>
            <div className="mt-[24px] max-w-[60ch] border-l-[1.5px] border-redpen pl-[24px]">
                <p className="font-hand text-[20px] leading-[24px] text-redpen">for example</p>
                <p className="mt-[4px] text-[16px] leading-[26px] text-chalk">
                    Expert at <span className="font-semibold">high-performance computing</span>. Proficient with <span className="font-semibold">numerical optimization</span> and <span className="font-semibold">data pipelines</span>.
                </p>
                <p className="mt-[12px] text-[16px] leading-[26px] text-chalk">
                    A team trying to grow its derivatives pricing engine would be very interested in someone like this.
                </p>
            </div>
            <p className="mt-[24px] text-[16px] leading-[24px] font-semibold text-chalk">Why does this mix work? It shows you can:</p>
            <TickList
                className="mt-[12px]"
                items={[
                    'Take a project from start to finish',
                    'Build a pipeline that delivers clean market data at scale',
                    'Write pricing code that runs across many machines',
                    'Turn the output into useful analytics',
                ]}
            />
        </div>

        <div className="mt-[24px] border-t border-rule pt-[24px]">
            <h4 className={subHeading}>Other possible topics</h4>
            <ul className="mt-[12px] flex flex-wrap gap-[12px]">
                {['Parallel/GPU programming', 'Data science', 'Low-level systems'].map((topic) => (
                    <li key={topic} className={outlinedTag}>{topic}</li>
                ))}
            </ul>
        </div>
    </div>
);

const StageSelect = ({ stages, value, onChange }) => (
    <label className="relative mt-[12px] inline-flex w-full items-center lg:hidden">
        <span className="sr-only">Stage</span>
        <select
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="appearance-none w-full bg-pad text-chalk text-[15px] font-medium min-h-[48px] pl-[16px] pr-[40px] shadow-[inset_0_0_0_1.5px_var(--color-chalk)] cursor-pointer"
        >
            {stages.map((item, index) => (
                <option key={item.title} value={index}>{index + 1}. {item.title}</option>
            ))}
        </select>
        <svg className="pointer-events-none absolute right-[14px] w-[12px] h-[12px] text-chalk" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
        </svg>
    </label>
);

const Roadmap = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const articleRef = useRef(null);
    const traderProgress = useTrackProgress('trader');

    // The path and stage live in the URL (?path=developer&stage=3) so a stage can be shared.
    // Paths marked comingSoon are shown in the picker but can't be opened yet.
    const openPaths = paths.filter((path) => !path.comingSoon);
    const activePath = openPaths.find((path) => path.id === searchParams.get('path')) || openPaths[0];
    const stageNumber = Number.parseInt(searchParams.get('stage'), 10);
    const activeStage = stageNumber >= 1 && stageNumber <= activePath.stages.length ? stageNumber - 1 : 0;
    const stage = activePath.stages[activeStage];
    const lastStage = activePath.stages.length - 1;

    const go = (pathId, stageIndex, scroll = false) => {
        setSearchParams(stageIndex > 0 ? { path: pathId, stage: String(stageIndex + 1) } : { path: pathId });
        if (scroll) articleRef.current?.scrollIntoView({ behavior: 'auto' });
    };

    return (
        <div className="sheet py-[72px]">
            <header>
                <h1 className="text-[clamp(48px,10vw,96px)] leading-[1] font-extrabold tracking-[-0.04em] text-chalk">
                    Roadmap
                </h1>
                <p className="mt-[24px] max-w-[60ch] text-[17px] leading-[28px] text-pencil">
                    {openPaths.length > 1
                        ? 'Pick a path and work through it one stage at a time, from foundations to interviews.'
                        : `Start with the ${activePath.title} path and work through it one stage at a time, from foundations to interviews. More paths are on the way.`}
                </p>
            </header>

            <section className="mt-[72px] border-t border-rule-major pt-[48px]" aria-label="Choose a path">
                <ul className="grid gap-[24px] lg:grid-cols-3">
                    {paths.map((path) => {
                        const isActive = path.id === activePath.id;
                        if (path.comingSoon) {
                            return (
                                <li key={path.id}>
                                    <div aria-disabled="true" className="block h-full w-full bg-pad p-[24px] text-left shadow-[inset_0_0_0_1.5px_var(--color-rule)]">
                                        <span className="flex flex-wrap items-baseline gap-x-[12px]">
                                            <span className="text-[24px] leading-[32px] font-bold tracking-[-0.03em] text-pencil">{path.title}</span>
                                            <span className="font-hand text-[18px] leading-[24px] text-redpen">coming soon</span>
                                        </span>
                                        <span className="mt-[12px] block text-[16px] leading-[26px] text-pencil">{path.summary}</span>
                                    </div>
                                </li>
                            );
                        }
                        return (
                            <li key={path.id}>
                                <button
                                    type="button"
                                    onClick={() => go(path.id, 0)}
                                    aria-pressed={isActive}
                                    className={`group block h-full w-full cursor-pointer bg-pad p-[24px] text-left ${isActive ? 'shadow-[inset_0_0_0_1.5px_var(--color-chalk)]' : 'shadow-[inset_0_0_0_1.5px_var(--color-rule-major)] hover:shadow-[inset_0_0_0_1.5px_var(--color-pencil)]'}`}
                                >
                                    <span className={`relative inline-block text-[24px] leading-[32px] font-bold tracking-[-0.03em] ${isActive ? 'text-chalk' : 'text-pencil group-hover:text-chalk'}`}>
                                        {path.title}
                                        {isActive && <PenCircle />}
                                    </span>
                                    <span className="mt-[12px] block text-[16px] leading-[26px] text-chalk">{path.summary}</span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </section>

            <section className="mt-[72px] grid gap-[48px] border-t border-rule-major pt-[48px] lg:grid-cols-[288px_1fr]">
                <aside className="lg:sticky lg:top-[96px] lg:self-start lg:bg-pad lg:p-[24px] lg:shadow-[inset_0_0_0_1.5px_var(--color-rule-major)]">
                    <p className="font-hand text-[20px] leading-[24px] text-chalk">{activePath.title}</p>
                    <StageSelect stages={activePath.stages} value={activeStage} onChange={(index) => go(activePath.id, index, true)} />
                    <nav className="mt-[12px] hidden lg:block" aria-label={`${activePath.title} stages`}>
                        <ol className="border-l-[1.5px] border-rule-major pl-[12px]">
                            {activePath.stages.map((item, index) => {
                                const isCurrent = index === activeStage;
                                return (
                                    <li key={item.title}>
                                        <button
                                            type="button"
                                            onClick={() => go(activePath.id, index, true)}
                                            aria-current={isCurrent ? 'step' : undefined}
                                            className={`group w-full cursor-pointer py-[12px] text-left text-[15px] leading-[24px] font-medium ${isCurrent ? 'text-chalk' : 'text-pencil hover:text-chalk'}`}
                                        >
                                            <span className={`relative inline-block ${isCurrent ? '' : 'ink-link'}`}>
                                                {index + 1}. {item.title}
                                                {isCurrent && <PenCircle />}
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ol>
                    </nav>
                </aside>

                <article ref={articleRef} className="min-w-0 scroll-mt-[96px] bg-pad p-[24px] shadow-[inset_0_0_0_1.5px_var(--color-chalk)] md:p-[48px]">
                    <p className="text-[15px] leading-[24px] text-pencil">Stage {activeStage + 1} of {activePath.stages.length}</p>
                    <h2 className={`mt-[4px] ${sectionHeading}`}>{stage.title}</h2>
                    <p className="font-hand text-[18px] leading-[24px] text-redpen">{stage.type}</p>
                    <p className="mt-[24px] max-w-[60ch] text-[16px] leading-[26px] text-chalk">{stage.description}</p>
                    {stage.trader ? (
                        <TraderStage stage={stage.trader} progress={traderProgress} desk={traderProgress.get('trader.desk')} />
                    ) : (
                        <>
                        {stage.outcome && <Outcome text={stage.outcome} />}
                        {stage.alongside && <Alongside text={stage.alongside} />}
                        {stage.lanes && <Lanes lanes={stage.lanes} />}

                        <section className="mt-[48px] border-t border-rule-major pt-[24px]">
                            <h3 className={subHeading}>What you&apos;ll learn</h3>
                            <TickList className="mt-[24px]" items={stage.learn} />
                            {stage.ideas && <ProjectIdeas ideas={stage.ideas} />}
                            {stage.showTShape && <TShapeGraph />}
                        </section>

                        {stage.designPrompts && <DesignPrompts prompts={stage.designPrompts} />}
                        {stage.tools && <Tools tools={stage.tools} />}
                        {stage.courses && <Courses courses={stage.courses} />}

                        <section className="mt-[48px] border-t border-rule-major pt-[24px]">
                            <h3 className={subHeading}>Start with these resources</h3>
                            <ul className="mt-[12px] grid gap-x-[48px] sm:grid-cols-2">
                                {stage.resources.map((resource) => (
                                    <ResourceLink key={resourceKey(resource)} resource={resource} />
                                ))}
                            </ul>
                        </section>
                        </>
                    )}

                    <div className="mt-[48px] flex flex-wrap items-center justify-between gap-[24px] border-t border-rule-major pt-[24px]">
                        {activeStage > 0 ? (
                            <button type="button" onClick={() => go(activePath.id, activeStage - 1, true)} className="btn-pen cursor-pointer py-[12px] text-left text-[16px]">
                                Previous: {activePath.stages[activeStage - 1].title}
                            </button>
                        ) : <span />}
                        {activeStage < lastStage && (
                            <button type="button" onClick={() => go(activePath.id, activeStage + 1, true)} className="btn-pen cursor-pointer py-[12px] text-left text-[16px]">
                                Next: {activePath.stages[activeStage + 1].title}
                            </button>
                        )}
                    </div>
                </article>
            </section>

            <section className="mt-[96px] border-t border-rule-major pt-[48px]">
                <h2 className="text-[clamp(40px,8vw,72px)] leading-[1] font-extrabold tracking-[-0.04em] text-chalk">
                    Build it together.
                </h2>
                <p className="mt-[24px] max-w-[52ch] text-[17px] leading-[28px] text-pencil">
                    Join the Discord to find people to build with.
                </p>
                <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn-highlight mt-[24px] text-[17px]">
                    Join the Discord
                </a>
            </section>
        </div>
    );
};

export default Roadmap;
