
'use client';

import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Bot,
  Boxes,
  ChartNoAxesCombined,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Command,
  Crown,
  Gauge,
  Globe2,
  PackageSearch,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  WandSparkles,
  Send,
  MessageSquare,
  Trash2
} from 'lucide-react';

const agents = [
  ['Product Hunter', 'Find product opportunities and score demand', 'LIVE WORKSPACE', PackageSearch],
  ['Supplier Analyst', 'Compare supplier cost, quality and delivery', 'CONNECTED LATER', Truck],
  ['Profit Intelligence', 'Calculate landed cost, fees and margin', 'READY', CircleDollarSign],
  ['Listing Studio', 'Create conversion-focused product pages', 'READY', WandSparkles],
  ['Store Operator', 'Manage Shopify products and status', 'SHOPIFY SETUP', ShoppingBag],
  ['Marketing Strategist', 'Plan campaigns and creative angles', 'READY', Sparkles],
  ['Customer Concierge', 'Prepare replies and support workflows', 'READY', Bot],
  ['Business Analyst', 'Track store health and performance', 'READY', ChartNoAxesCombined]
] as const;

const nav = [
  ['Overview', Gauge],
  ['Product Research', PackageSearch],
  ['Listing Studio', WandSparkles],
  ['AI Agents', Bot],
  ['Store Operations', ShoppingBag],
  ['Analytics', ChartNoAxesCombined],
  ['Integrations', Settings2]
] as const;

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

export default function Home() {
  const [active, setActive] = useState('Overview');

  const [cost, setCost] = useState('8.50');
  const [ship, setShip] = useState('2.00');
  const [price, setPrice] = useState('29.99');
  const [fees, setFees] = useState('4.50');
  const [marketing, setMarketing] = useState('3.00');

  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState(
    'Workspace ready. Connect supplier and AI credentials to enable live research.'
  );

  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState('');

  const profit = useMemo(
    () =>
      Number(price || 0) -
      Number(cost || 0) -
      Number(ship || 0) -
      Number(fees || 0) -
      Number(marketing || 0),
    [price, cost, ship, fees, marketing]
  );

  const money = (n: number) =>
    n.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD'
    });

  async function sendMessage() {
    const message = chatMessage.trim();

    if (!message || chatLoading) return;

    const previousHistory = [...chatHistory];

    setChatMessage('');
    setChatLoading(true);
    setChatError('');

    setChatHistory([
      ...previousHistory,
      { role: 'user', content: message }
    ]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message,
          history: previousHistory
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'AI request failed');
      }

      if (!data.reply) {
        throw new Error('AI returned an empty response.');
      }

      setChatHistory([
        ...previousHistory,
        { role: 'user', content: message },
        { role: 'assistant', content: data.reply }
      ]);
    } catch (error) {
      setChatError(
        error instanceof Error
          ? error.message
          : 'Unable to connect to ZUNORET AI.'
      );
    } finally {
      setChatLoading(false);
    }
  }

  function clearChat() {
    setChatHistory([]);
    setChatError('');
  }

  return (
    <main className="shell">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brandmark">Z</div>
          <div>
            <b>ZUNORET</b>
            <small>AI COMMERCE OS</small>
          </div>
        </div>

        <div className="workspace">
          <span className="dot" />
          PRIVATE WORKSPACE
          <span className="chev">⌄</span>
        </div>

        <div className="navlabel">COMMAND</div>

        {nav.map(([label, Icon]) => (
          <button
            key={label}
            onClick={() => setActive(label)}
            className={
              'navitem ' +
              (active === label ? 'selected' : '')
            }
          >
            <Icon size={17} />
            {label}
            {active === label && <span className="navline" />}
          </button>
        ))}

        <div className="sidebottom">

          <div className="plan">
            <Crown size={17} />
            <div>
              <b>Operator workspace</b>
              <small>Build · Connect · Scale</small>
            </div>
          </div>

          <div className="profile">
            <div className="avatar">Z</div>
            <div>
              <b>Store owner</b>
              <small>zunoret.myshopify.com</small>
            </div>
            <span className="green-dot" />
          </div>

        </div>
      </aside>

      {/* MAIN DASHBOARD */}

      <section className="main">

        <header>
          <div>
            <div className="eyebrow">
              ZUNORET / COMMAND CENTER
            </div>
            <h1>{active}</h1>
            <p>
              One intelligence layer for your entire dropshipping operation.
            </p>
          </div>

          <div className="headright">
            <span className="status">
              <i /> SYSTEM ONLINE
            </span>
            <button className="iconbtn">
              <Search size={17} />
            </button>
            <button className="iconbtn">
              <Command size={17} />
            </button>
          </div>
        </header>

        {/* WELCOME */}

        <div className="welcome">

          <div>
            <div className="goldtag">
              <Sparkles size={13} /> AI OPERATIONS
            </div>

            <h2>
              Your business.
              <br />
              <em>Intelligently operated.</em>
            </h2>

            <p>
              Research opportunities, validate suppliers and build
              profitable listings from one command center.
            </p>

            <button
              className="goldbtn"
              onClick={() => setActive('Product Research')}
            >
              Explore product research
              <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="orb">
            <div className="orbinner">
              <Bot size={47} />
              <span>ZN</span>
            </div>
            <div className="orbit o1" />
            <div className="orbit o2" />
            <div className="orbit o3" />
            <div className="orbcaption">
              COMMERCE INTELLIGENCE <b>v1.0</b>
            </div>
          </div>

        </div>

        {/* BUSINESS OVERVIEW */}

        <div className="sectionhead">
          <div>
            <h3>Business overview</h3>
            <p>
              Live metrics will appear after Shopify is connected.
            </p>
          </div>
          <span className="muted">INITIAL SETUP</span>
        </div>

        <div className="metrics">

          <div className="metric">
            <span>STORE CONNECTION</span>
            <b className="metricvalue">Pending</b>
            <small>
              <span className="amber">●</span> OAuth setup required
            </small>
          </div>

          <div className="metric">
            <span>ACTIVE PRODUCTS</span>
            <b className="metricvalue">—</b>
            <small>Awaiting store sync</small>
          </div>

          <div className="metric">
            <span>ORDERS TRACKED</span>
            <b className="metricvalue">—</b>
            <small>Awaiting store sync</small>
          </div>

          <div className="metric">
            <span>NET PROFIT</span>
            <b className="metricvalue">—</b>
            <small>Awaiting cost data</small>
          </div>

        </div>

        {/* AGENTS AND PROFIT */}

        <div className="grid2">

          <div className="panel">

            <div className="panelhead">
              <div>
                <h3>AI agent fleet</h3>
                <p>Eight specialist roles in your operating system.</p>
              </div>
              <span className="count">08 AGENTS</span>
            </div>

            <div className="agents">

              {agents.map(([name, desc, status, Icon]) => (
                <div className="agent" key={name}>

                  <div className="agenticon">
                    <Icon size={18} />
                  </div>

                  <div className="agenttext">
                    <b>{name}</b>
                    <small>{desc}</small>
                  </div>

                  <span
                    className={
                      'agentstatus ' +
                      (status === 'READY' ? 'ready' : '')
                    }
                  >
                    {status}
                  </span>

                  <ChevronRight size={15} className="arrow" />

                </div>
              ))}

            </div>
          </div>

          {/* PROFIT CALCULATOR */}

          <div className="panel">

            <div className="panelhead">
              <div>
                <h3>Profit intelligence</h3>
                <p>Illustrative unit economics calculator.</p>
              </div>
              <CircleDollarSign size={19} className="gold" />
            </div>

            <div className="calcfields">

              {[
                ['Supplier cost', cost, setCost],
                ['Shipping', ship, setShip],
                ['Selling price', price, setPrice],
                ['Est. platform fees', fees, setFees],
                ['Marketing allowance', marketing, setMarketing]
              ].map(([label, val, set]: any) => (
                <label key={label}>
                  {label}
                  <input
                    value={val}
                    onChange={e => set(e.target.value)}
                    inputMode="decimal"
                  />
                </label>
              ))}

            </div>

            <div className="profitresult">
              <span>ESTIMATED PROFIT / UNIT</span>
              <b className={profit >= 0 ? 'positive' : 'negative'}>
                {money(profit)}
              </b>
              <small>
                Before taxes, refunds and other overhead.
              </small>
            </div>

          </div>
        </div>

        {/* PRODUCT DISCOVERY */}

        <div className="panel research">

          <div className="panelhead">
            <div>
              <h3>Product discovery</h3>
              <p>
                Start a research brief. Live supplier discovery activates
                after a provider is connected.
              </p>
            </div>
            <span className="count">
              <Globe2 size={13} /> GLOBAL MARKET
            </span>
          </div>

          <div className="searchrow">

            <div className="searchbox">
              <Search size={17} />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Describe a product category or opportunity..."
              />
            </div>

            <button
              className="goldbtn"
              onClick={() =>
                setNotice(
                  query.trim()
                    ? `Research brief saved locally: "${query.trim()}". Connect a verified supplier data source to fetch live candidates.`
                    : 'Enter a product category first.'
                )
              }
            >
              <Sparkles size={15} />
              Build research brief
            </button>

          </div>

          <div className="notice">
            <ShieldCheck size={17} />
            {notice}
          </div>

        </div>

        {/* REAL GEMINI AI CHAT */}

        <div className="panel research">

          <div className="panelhead">

            <div>
              <h3>
                <Bot size={19} />
                ZUNORET AI Assistant
              </h3>
              <p>
                Your AI business assistant powered by Google Gemini.
              </p>
            </div>

            <span className="count">
              <span className="green-dot" /> AI CHAT
            </span>

          </div>

          <div
            style={{
              minHeight: 180,
              maxHeight: 400,
              overflowY: 'auto',
              padding: 12,
              background: '#0b0b0b',
              borderRadius: 12,
              marginBottom: 15
            }}
          >

            {chatHistory.length === 0 && (
              <div style={{ padding: 20, textAlign: 'center' }}>
                <Bot size={35} color="#d4af37" />
                <h3>Welcome to ZUNORET AI</h3>
                <p style={{ color: '#999' }}>
                  Ask me about product research, profit,
                  marketing and your business.
                </p>
              </div>
            )}

            {chatHistory.map((item, index) => (
              <div
                key={index}
                style={{
                  padding: 13,
                  marginBottom: 10,
                  borderRadius: 10,
                  background:
                    item.role === 'user' ? '#211b0e' : '#191919',
                  border: '1px solid #332b1b'
                }}
              >
                <b style={{ color: '#d4af37' }}>
                  {item.role === 'user' ? 'YOU' : 'ZUNORET AI'}
                </b>

                <p
                  style={{
                    whiteSpace: 'pre-wrap',
                    lineHeight: 1.6,
                    marginBottom: 0
                  }}
                >
                  {item.content}
                </p>
              </div>
            ))}

            {chatLoading && (
              <p style={{ color: '#d4af37', padding: 10 }}>
                ZUNORET AI is thinking...
              </p>
            )}

            {chatError && (
              <div
                style={{
                  padding: 12,
                  color: '#ff8585',
                  background: '#291414',
                  borderRadius: 8
                }}
              >
                {chatError}
              </div>
            )}

          </div>

          <div className="searchrow">

            <div className="searchbox">
              <MessageSquare size={17} />

              <input
                value={chatMessage}
                onChange={e => setChatMessage(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask ZUNORET AI anything..."
                disabled={chatLoading}
              />
            </div>

            <button
              className="goldbtn"
              onClick={sendMessage}
              disabled={chatLoading || !chatMessage.trim()}
            >
              <Send size={15} />
              {chatLoading ? 'Thinking...' : 'Send'}
            </button>

            <button
              className="iconbtn"
              onClick={clearChat}
              title="Clear conversation"
              disabled={chatLoading}
            >
              <Trash2 size={17} />
            </button>

          </div>

          <div className="notice">
            <ShieldCheck size={17} />
            AI chat is connected through your secure server API.
            Shopify actions still require integration.
          </div>

        </div>

        {/* FOOTER */}

        <footer>
          <span>© 2026 ZUNORET AI</span>
          <span>
            PRIVATE COMMERCE INTELLIGENCE <b>●</b>
          </span>
        </footer>

      </section>
    </main>
  );
}
