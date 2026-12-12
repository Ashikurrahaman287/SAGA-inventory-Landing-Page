import { useEffect, useState } from 'react'
import BackToTop from './components/BackToTop'
import CountUp from './components/CountUp'
import useSectionProgress from './hooks/useSectionProgress'

type DemoView = 'Dashboard' | 'Products' | 'Customers' | 'Sales' | 'Deliveries'

const screenshots = [
  { name: 'Dashboard', file: 'SAGA_dashboard_3200x2000.png', description: 'Get a consolidated view of sales activity, inventory status, and business performance.' },
  { name: 'Products & Inventory', file: 'SAGA_products_3200x2000.png', description: 'Organize product records, categories, stock quantities, and inventory adjustments.' },
  { name: 'Customers & Suppliers', file: 'SAGA_customers_3200x2000.png', description: 'Keep customer, supplier, and seller information organized.' },
  { name: 'Sales & Receipts', file: 'SAGA_sales_3200x2000.png', description: 'Review sales transactions, receipts, collected payments, and outstanding balances.' },
  { name: 'Packaging Management', file: 'SAGA_packaging_3200x2000.png', description: 'Organize order preparation and packaging progress.' },
  { name: 'Delivery Management', file: 'SAGA_deliveries_3200x2000.png', description: 'Manage delivery assignments, rider information, and delivery progress.' },
  { name: 'Reports & Analytics', file: 'SAGA_reports_3200x2000.png', description: 'Review sales, payment, inventory, and operational summaries.' },
  { name: 'Settings & Configuration', file: 'SAGA_settings_3200x2000.png', description: 'Manage workspace preferences and system configuration.' },
  { name: 'User Management & Roles', file: 'saga-user-management.png', description: 'Manage team members and their access permissions.' },
  { name: 'Product Returns', file: 'saga-returns.png', description: 'Review returned products and their processing status.' },
  { name: 'Expenses & Operational Costs', file: 'saga-expenses.png', description: 'Organize operational expenses and review expense summaries.' },
  { name: 'Low Stock & Inventory Alerts', file: 'saga-inventory-alerts.png', description: 'Identify products that require stock attention.' },
]

const products = [
  { name: 'Premium Rice', category: 'Food', sku: 'PR-1001', stock: 18, price: '$42.00', status: 'In stock' },
  { name: 'Office Paper', category: 'Supplies', sku: 'OP-2042', stock: 7, price: '$9.50', status: 'Low stock' },
  { name: 'LED Desk Lamp', category: 'Equipment', sku: 'LD-3108', stock: 0, price: '$28.00', status: 'Out of stock' },
  { name: 'Coffee Beans', category: 'Food', sku: 'CB-1184', stock: 42, price: '$16.25', status: 'In stock' },
]

const customers = [
  { name: 'Northstar Retail', contact: 'orders@example.test', orders: 18, balance: '$420', status: 'Active' },
  { name: 'Harbor Market', contact: 'team@example.test', orders: 9, balance: '$135', status: 'Active' },
  { name: 'Cedar Office', contact: 'admin@example.test', orders: 6, balance: '$0', status: 'Settled' },
]

const sales = [
  { invoice: 'INV-1048', customer: 'Northstar Retail', date: '2026-12-08', total: '$640', status: 'Partially paid' },
  { invoice: 'INV-1047', customer: 'Harbor Market', date: '2026-12-07', total: '$285', status: 'Paid' },
  { invoice: 'INV-1046', customer: 'Cedar Office', date: '2026-12-06', total: '$520', status: 'Unpaid' },
]

const deliveries = [
  { order: 'DEL-2081', customer: 'Northstar Retail', rider: 'Sam R.', status: 'Out for delivery' },
  { order: 'DEL-2080', customer: 'Harbor Market', rider: 'Alex T.', status: 'Delivered' },
  { order: 'DEL-2079', customer: 'Cedar Office', rider: 'Sam R.', status: 'Scheduled' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [selectedShot, setSelectedShot] = useState(0)
  const [shotDirection, setShotDirection] = useState<'next' | 'prev' | 'none'>('none')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxClosing, setLightboxClosing] = useState(false)
  const [demoView, setDemoView] = useState<DemoView>('Dashboard')
  const [demoQuery, setDemoQuery] = useState('')
  const [saleFilter, setSaleFilter] = useState('All')
  const [deliveryFilter, setDeliveryFilter] = useState('All')
  const [demoTouched, setDemoTouched] = useState(false)

  useSectionProgress('.workflow', '--workflow-progress')

  const openLightbox = () => {
    setLightboxClosing(false)
    setLightboxOpen(true)
  }

  const closeLightbox = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLightboxOpen(false)
      return
    }
    setLightboxClosing(true)
  }

  useEffect(() => {
    document.body.style.overflow = lightboxOpen ? 'hidden' : ''
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setLightboxOpen(false)
      } else {
        setLightboxClosing(true)
      }
    }
    window.addEventListener('keydown', close)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', close)
    }
  }, [lightboxOpen])

  useEffect(() => {
    if (!lightboxClosing) return
    const timeout = window.setTimeout(() => {
      setLightboxOpen(false)
      setLightboxClosing(false)
    }, 260)
    return () => window.clearTimeout(timeout)
  }, [lightboxClosing])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!targets.length) return
    // Hide not-yet-revealed elements only once JS is running, so content never stays hidden without it.
    document.documentElement.classList.add('motion-ready')

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -48px 0px' })

    targets.forEach((target) => observer.observe(target))
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('motion-ready')
    }
  }, [])

  // Scroll progress bar + header shadow (rAF-throttled, no React re-renders)
  useEffect(() => {
    const root = document.documentElement
    const header = document.querySelector<HTMLElement>('.site-header')
    let frame = 0
    const update = () => {
      frame = 0
      const max = root.scrollHeight - window.innerHeight
      root.style.setProperty('--scroll-progress', max > 0 ? String(Math.min(window.scrollY / max, 1)) : '0')
      header?.classList.toggle('is-scrolled', window.scrollY > 8)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  // Highlight the workflow step nearest the middle of the viewport
  useEffect(() => {
    const steps = document.querySelectorAll<HTMLElement>('.workflow > article')
    if (!steps.length || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('is-active', entry.isIntersecting))
    }, { rootMargin: '-42% 0px -42% 0px' })
    steps.forEach((step) => observer.observe(step))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const sections = ['overview', 'features', 'screenshots', 'how-it-works', 'user-roles']
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    if (!sections.length || !('IntersectionObserver' in window)) return

    const activeBandTop = Math.round(window.innerHeight * 0.2)
    const activeBandBottom = Math.round(window.innerHeight * 0.7)
    const observer = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
      if (current?.target instanceof HTMLElement) setActiveSection(current.target.id)
    }, { rootMargin: `-${activeBandTop}px 0px -${activeBandBottom}px 0px` })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const openShot = (index: number, direction: 'next' | 'prev' = index >= selectedShot ? 'next' : 'prev') => {
    setShotDirection(direction)
    setSelectedShot((index + screenshots.length) % screenshots.length)
  }

  const renderDemoTable = () => {
    if (demoView === 'Dashboard') {
      return <div className="demo-dashboard">
        <div className="demo-metrics">
          <article><span>Total Products</span><strong><CountUp value={248} /></strong></article>
          <article><span>Total Customers</span><strong><CountUp value={86} /></strong></article>
          <article><span>Sales Summary</span><strong><CountUp value={18.4} prefix="$" suffix="k" decimals={1} /></strong></article>
          <article><span>Outstanding</span><strong><CountUp value={2.1} prefix="$" suffix="k" decimals={1} /></strong></article>
        </div>
        <div className="demo-grid">
          <article className="demo-panel"><div className="panel-title"><b>Low Stock Overview</b><span>DEMO DATA</span></div><div className="stock-list"><p><span>Office Paper</span><b>7 left</b></p><p><span>Desk Lamp</span><b>0 left</b></p><p><span>Storage Box</span><b>11 left</b></p></div></article>
          <article className="demo-panel"><div className="panel-title"><b>Recent Sales</b><span>DEMO DATA</span></div><div className="stock-list"><p><span>INV-1048</span><b>$640</b></p><p><span>INV-1047</span><b>$285</b></p><p><span>INV-1046</span><b>$520</b></p></div></article>
        </div>
      </div>
    }

    if (demoView === 'Products') {
      const filtered = products.filter((item) => item.name.toLowerCase().includes(demoQuery.toLowerCase()) || item.category.toLowerCase().includes(demoQuery.toLowerCase()))
      return <div className="demo-panel"><div className="demo-toolbar"><label><span>Search products</span><input value={demoQuery} onChange={(event) => setDemoQuery(event.target.value)} placeholder="Search name or category" /></label></div><div className="table-scroll"><table><thead><tr><th>Product</th><th>Category</th><th>SKU</th><th>Stock</th><th>Unit Price</th><th>Status</th></tr></thead><tbody>{filtered.map((item) => <tr key={item.sku}><td>{item.name}</td><td>{item.category}</td><td>{item.sku}</td><td>{item.stock}</td><td>{item.price}</td><td><span className={`status ${item.status === 'In stock' ? 'success' : 'warning'}`}>{item.status}</span></td></tr>)}</tbody></table></div></div>
    }

    if (demoView === 'Customers') {
      const filtered = customers.filter((item) => item.name.toLowerCase().includes(demoQuery.toLowerCase()))
      return <div className="demo-panel"><div className="demo-toolbar"><label><span>Search customers</span><input value={demoQuery} onChange={(event) => setDemoQuery(event.target.value)} placeholder="Search customer" /></label></div><div className="table-scroll"><table><thead><tr><th>Customer Name</th><th>Contact</th><th>Total Orders</th><th>Outstanding Balance</th><th>Status</th></tr></thead><tbody>{filtered.map((item) => <tr key={item.name}><td>{item.name}</td><td>{item.contact}</td><td>{item.orders}</td><td>{item.balance}</td><td><span className="status success">{item.status}</span></td></tr>)}</tbody></table></div></div>
    }

    if (demoView === 'Sales') {
      const filtered = sales.filter((item) => (saleFilter === 'All' || item.status === saleFilter) && (item.invoice.toLowerCase().includes(demoQuery.toLowerCase()) || item.customer.toLowerCase().includes(demoQuery.toLowerCase())))
      return <div className="demo-panel"><div className="demo-toolbar"><label><span>Search sales</span><input value={demoQuery} onChange={(event) => setDemoQuery(event.target.value)} placeholder="Invoice or customer" /></label><label><span>Payment status</span><select value={saleFilter} onChange={(event) => setSaleFilter(event.target.value)}><option>All</option><option>Paid</option><option>Partially paid</option><option>Unpaid</option></select></label></div><div className="table-scroll"><table><thead><tr><th>Invoice</th><th>Customer</th><th>Date</th><th>Total</th><th>Payment Status</th></tr></thead><tbody>{filtered.map((item) => <tr key={item.invoice}><td>{item.invoice}</td><td>{item.customer}</td><td>{item.date}</td><td>{item.total}</td><td><span className="status success">{item.status}</span></td></tr>)}</tbody></table></div></div>
    }

    const filtered = deliveries.filter((item) => (deliveryFilter === 'All' || item.status === deliveryFilter) && (item.order.toLowerCase().includes(demoQuery.toLowerCase()) || item.customer.toLowerCase().includes(demoQuery.toLowerCase())))
    return <div className="demo-panel"><div className="demo-toolbar"><label><span>Search deliveries</span><input value={demoQuery} onChange={(event) => setDemoQuery(event.target.value)} placeholder="Order or customer" /></label><label><span>Delivery status</span><select value={deliveryFilter} onChange={(event) => setDeliveryFilter(event.target.value)}><option>All</option><option>Scheduled</option><option>Out for delivery</option><option>Delivered</option></select></label></div><div className="table-scroll"><table><thead><tr><th>Order Reference</th><th>Customer</th><th>Assigned Rider</th><th>Delivery Status</th></tr></thead><tbody>{filtered.map((item) => <tr key={item.order}><td>{item.order}</td><td>{item.customer}</td><td>{item.rider}</td><td><span className="status success">{item.status}</span></td></tr>)}</tbody></table></div></div>
  }

  const touchDemo = () => setDemoTouched(true)

  const resetDemo = () => {
    touchDemo()
    setDemoView('Dashboard')
    setDemoQuery('')
    setSaleFilter('All')
    setDeliveryFilter('All')
  }

  return (
    <>
      <header className="site-header">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="SAGA Inventory home"><img className="brand-logo" src="/saga-logo.png" alt="" width="36" height="36" /><span>SAGA <b>Inventory</b></span></a>
          <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="main-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
          <div id="main-menu" className={`nav-menu ${menuOpen ? 'open' : ''}`}>
            <a href="#overview" aria-current={activeSection === 'overview' ? 'location' : undefined} onClick={() => setMenuOpen(false)}>Overview</a><a href="#features" aria-current={activeSection === 'features' ? 'location' : undefined} onClick={() => setMenuOpen(false)}>Features</a><a href="#screenshots" aria-current={activeSection === 'screenshots' ? 'location' : undefined} onClick={() => setMenuOpen(false)}>Screenshots</a><a href="#how-it-works" aria-current={activeSection === 'how-it-works' ? 'location' : undefined} onClick={() => setMenuOpen(false)}>How It Works</a><a href="#user-roles" aria-current={activeSection === 'user-roles' ? 'location' : undefined} onClick={() => setMenuOpen(false)}>User Roles</a>
            <a className="button button-primary nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Contact Our Team</a>
          </div>
        </nav>
      </header>

      <main id="top" tabIndex={-1}>
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">SAGA INVENTORY · BUSINESS MANAGEMENT SOFTWARE</p>
              <h1>Take Control of Your Inventory. <span className="hl">Run Your Business Smarter.</span></h1>
              <p className="hero-lede">Manage products, stock levels, sales, customers, suppliers, packaging, deliveries, and operational expenses — all from one organized platform.</p>
              <div className="hero-actions"><a className="button button-primary" href="#contact">Contact Our Team</a><a className="button button-secondary" href="#features">Explore Features</a></div>
              <p className="hero-trust">One platform. Clearer operations. Better visibility.</p>
            </div>
            <div className="hero-visual hero-enter"><div className="browser-frame"><div className="browser-bar"><i></i><i></i><i></i><span>Business workspace</span></div><img src="/screenshots/SAGA_dashboard_3200x2000.png" alt="SAGA Inventory dashboard showing business operation summaries" width="3200" height="2000" /></div></div>
          </div>
        </section>

        <section id="overview" className="section">
          <div className="container">
            <div className="section-heading" data-reveal><p className="eyebrow">PRODUCT OVERVIEW</p><h2>One Platform to Manage Your Business Operations</h2><p>SAGA Inventory brings your essential inventory and daily business operations together in one organized workspace — helping your team manage stock, sales, customers, suppliers, and deliveries with greater clarity.</p></div>
            <div className="overview-editorial">
              <div className="overview-context" data-reveal><p className="kicker">Built for Everyday Business Operations</p><h3>Keep essential work connected.</h3></div>
              <div className="overview-propositions" data-reveal-stagger>
                <article className="overview-proposition" data-reveal><span>01</span><h3>Organized Inventory</h3><p>Keep product information, categories, and stock levels organized.</p></article>
                <article className="overview-proposition" data-reveal><span>02</span><h3>Connected Operations</h3><p>Manage sales, customer records, packaging, deliveries, and returns in a connected workflow.</p></article>
                <article className="overview-proposition" data-reveal><span>03</span><h3>Operational Visibility</h3><p>Review business activity, outstanding payments, inventory status, and operational reports.</p></article>
              </div>
            </div>
            <div className="section-cta"><div><b>See How SAGA Works</b><p>Explore how SAGA Inventory helps organize everyday business operations.</p></div><a className="button button-secondary" href="#how-it-works">Explore How It Works</a></div>
          </div>
        </section>

        <section id="features" className="section section-tint">
          <div className="container"><div className="section-heading" data-reveal><p className="eyebrow">FEATURES & MODULES</p><h2>Everything Your Business Needs to Stay Organized</h2><p>From inventory management to sales, deliveries, and reporting, SAGA brings essential business operations together in one organized platform.</p></div>
            <article className="feature-lead" data-reveal><div className="feature-copy"><span className="feature-number">01</span><h3>Dashboard & Business Overview</h3><p>Get a consolidated view of business activity, sales performance, inventory status, and important operational information.</p><ul><li>Business activity overview</li><li>Sales and revenue summaries</li><li>Inventory status</li></ul></div><img src="/screenshots/SAGA_dashboard_3200x2000.png" alt="SAGA Inventory dashboard and business overview" loading="lazy" width="3200" height="2000" /></article>
            <div className="feature-grid" data-reveal-stagger>
              {[['02','Products & Inventory','Organize your product catalog and maintain visibility into available stock.','SAGA_products_3200x2000.png','Product catalog, categories, adjustments, low stock','products-inventory'],['03','Customers & Suppliers','Keep customer and supplier information organized and accessible.','SAGA_customers_3200x2000.png','Customers, suppliers, sellers, balances','customers-suppliers'],['04','Sales & Receipts','Manage sales transactions and review payment information.','SAGA_sales_3200x2000.png','Sales records, receipts, payment visibility','sales-management'],['05','Packaging Management','Organize order preparation and packaging activities.','SAGA_packaging_3200x2000.png','Packaging status and staff assignment','packaging-management']].map(([number,title,description,file,caption,id]) => <article data-reveal id={id} className="feature-card" key={title}><span className="feature-number">{number}</span><h3>{title}</h3><p>{description}</p><img src={`/screenshots/${file}`} alt={`${title} in SAGA Inventory`} loading="lazy" width="3200" height="2000" /><small>{caption}</small></article>)}</div>
            <div className="feature-grid feature-grid-wide" data-reveal-stagger><article data-reveal id="delivery-operations" className="feature-card"><span className="feature-number">06</span><h3>Delivery Management</h3><p>Organize delivery assignments and monitor delivery progress.</p><img src="/screenshots/SAGA_deliveries_3200x2000.png" alt="SAGA Inventory delivery management" loading="lazy" width="3200" height="2000" /><small>Rider assignment, rescheduling, cancellation</small></article><article data-reveal id="returns-expenses" className="feature-card"><span className="feature-number">07</span><h3>Returns & Expenses</h3><p>Keep returned products and operational expenses organized in the same environment.</p><div className="split-images"><img src="/screenshots/saga-returns.png" alt="SAGA Inventory product returns" loading="lazy" width="3200" height="2000" /><img src="/screenshots/saga-expenses.png" alt="SAGA Inventory operational expenses" loading="lazy" width="3200" height="2000" /></div></article><article data-reveal id="business-reporting" className="feature-card"><span className="feature-number">08</span><h3>Reports & Analytics</h3><p>Review important business information through organized reports and dashboard summaries.</p><img src="/screenshots/SAGA_reports_3200x2000.png" alt="SAGA Inventory reports and analytics" loading="lazy" width="3200" height="2000" /><small>Sales, payments, inventory, operational costs</small></article></div>
          </div>
        </section>

        <section id="screenshots" className="section gallery-section"><div className="container"><div className="section-heading" data-reveal><p className="eyebrow">APPLICATION GALLERY</p><h2>Explore the SAGA Inventory Interface</h2><p>See how SAGA organizes inventory, sales, customers, deliveries, and everyday operations.</p></div>
          <div className="gallery" data-reveal onKeyDown={(event) => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault()
              openShot(selectedShot + (event.key === 'ArrowRight' ? 1 : -1), event.key === 'ArrowRight' ? 'next' : 'prev')
            }
          }}><div className="gallery-main" data-direction={shotDirection}><button type="button" className="image-button" onClick={openLightbox} aria-label={`Open ${screenshots[selectedShot].name} screenshot in full screen`}><img key={screenshots[selectedShot].file} src={`/screenshots/${screenshots[selectedShot].file}`} alt={`${screenshots[selectedShot].name} in SAGA Inventory`} width="3200" height="2000" /></button><div className="gallery-caption"><div aria-live="polite" aria-atomic="true"><span key={`n-${selectedShot}`}>{String(selectedShot + 1).padStart(2,'0')} / {screenshots.length}</span><h3 key={`h-${selectedShot}`}>{screenshots[selectedShot].name}</h3><p key={`p-${selectedShot}`}>{screenshots[selectedShot].description}</p></div><div className="gallery-controls"><button type="button" onClick={() => openShot(selectedShot - 1, 'prev')} aria-label="Previous screenshot">←</button><button type="button" onClick={() => openShot(selectedShot + 1, 'next')} aria-label="Next screenshot">→</button></div></div></div><div className="thumbnail-grid" data-reveal>{screenshots.map((shot, index) => <button type="button" key={shot.name} className={index === selectedShot ? 'thumbnail active' : 'thumbnail'} onClick={() => openShot(index, index > selectedShot ? 'next' : 'prev')} aria-label={`Show ${shot.name} screenshot`} aria-pressed={index === selectedShot}><img src={`/screenshots/${shot.file}`} alt="" loading="lazy" /><span>{shot.name}</span></button>)}</div></div>
        </div></section>

        <section id="demo" className="section section-dark"><div className="container"><div className="section-heading light" data-reveal><p className="eyebrow">INTERACTIVE PRODUCT PREVIEW</p><h2>Experience SAGA Inventory in Action</h2><p>Explore how SAGA Inventory organizes everyday business operations through a guided, interactive product experience.</p><div className="demo-disclosure">This demonstration uses sample data and does not connect to a live SAGA Inventory account.</div></div>
          <div className="demo-app" data-reveal><aside className="demo-sidebar"><div className="demo-brand"><img src="/saga-logo.png" alt="" width="32" height="32" /><b>SAGA</b></div><button className={demoView === 'Dashboard' ? 'active' : ''} onClick={() => {touchDemo(); setDemoView('Dashboard'); setDemoQuery('')}}>Dashboard</button><button className={demoView === 'Products' ? 'active' : ''} onClick={() => {touchDemo(); setDemoView('Products'); setDemoQuery('')}}>Products{!demoTouched && <span className="demo-pulse" aria-hidden="true" />}</button><button className={demoView === 'Customers' ? 'active' : ''} onClick={() => {touchDemo(); setDemoView('Customers'); setDemoQuery('')}}>Customers</button><button className={demoView === 'Sales' ? 'active' : ''} onClick={() => {touchDemo(); setDemoView('Sales'); setDemoQuery('')}}>Sales</button><button className={demoView === 'Deliveries' ? 'active' : ''} onClick={() => {touchDemo(); setDemoView('Deliveries'); setDemoQuery('')}}>Deliveries</button><button className="reset" onClick={resetDemo}>Reset demo</button></aside><div className="demo-workspace"><header><b>{demoView}</b><span>Sample workspace</span></header><div key={demoView} className="demo-view-content">{renderDemoTable()}</div></div></div>
        </div></section>

        <section id="how-it-works" className="section"><div className="container"><div className="section-heading" data-reveal><p className="eyebrow">A SIMPLER WAY TO MANAGE YOUR BUSINESS</p><h2>From Inventory to Delivery. Everything in One Organized Workflow.</h2><p>SAGA Inventory brings essential business operations together, helping your team organize products, manage sales, coordinate deliveries, and maintain better visibility across daily activities.</p></div>
          <div className="workflow" data-reveal data-reveal-stagger><article data-reveal><span>01</span><div><h3>Build Your Product Catalog</h3><p>Add products, organize categories, maintain product information, and monitor stock levels from one central place.</p></div><img src="/screenshots/SAGA_products_3200x2000.png" alt="Product catalog and inventory workflow" loading="lazy" /></article><article data-reveal><span>02</span><div><h3>Keep Business Relationships Organized</h3><p>Maintain customer and supplier information, review account details, and keep track of outstanding balances.</p></div><img src="/screenshots/SAGA_customers_3200x2000.png" alt="Customer and supplier records workflow" loading="lazy" /></article><article data-reveal><span>03</span><div><h3>Manage Sales with Clear Records</h3><p>Record sales, generate receipts, review payment information, and monitor outstanding customer balances.</p></div><img src="/screenshots/SAGA_sales_3200x2000.png" alt="Sales and receipt workflow" loading="lazy" /></article><article data-reveal><span>04</span><div><h3>Organize Packaging and Deliveries</h3><p>Move orders through packaging and delivery workflows, assign delivery responsibilities, and monitor order statuses.</p></div><img src="/screenshots/SAGA_packaging_3200x2000.png" alt="Packaging and delivery workflow" loading="lazy" /></article><article data-reveal><span>05</span><div><h3>Understand Your Business Operations</h3><p>Use dashboards and reports to review sales activity, payment information, inventory levels, and operational costs.</p></div><img src="/screenshots/SAGA_reports_3200x2000.png" alt="Business dashboard and reporting workflow" loading="lazy" /></article></div><div className="closing-cta" data-reveal><div><h3>Bring Your Daily Operations Together.</h3><p>Discover how SAGA Inventory can help your team manage essential business activities through one organized platform.</p></div><div><a className="button button-primary" href="#demo">Explore the Interactive Demo</a><a className="button button-text" href="#contact">Contact Our Team</a></div></div>
        </div></section>

        <section id="user-roles" className="section section-tint"><div className="container"><div className="section-heading" data-reveal><p className="eyebrow">BUILT FOR YOUR TEAM</p><h2>The Right Access for Every Role.</h2><p>Give your team the tools they need to manage their responsibilities while keeping administrative controls organized.</p></div>
          <div className="role-grid" data-reveal-stagger><article data-reveal className="role-card primary"><div className="role-head"><span>ADMIN</span><b>Complete Business Control</b></div><p>Admins have access to all major modules and administrative controls.</p><ul><li>Dashboard and analytics</li><li>Products and inventory</li><li>Sales and receipts</li><li>User management and settings</li></ul><img src="/screenshots/saga-user-management.png" alt="SAGA Inventory user management screenshot" loading="lazy" /></article><article data-reveal className="role-card"><div className="role-head"><span>MODERATOR</span><b>Manage Everyday Operations</b></div><p>Moderators manage key operational activities without administrative analytics or sensitive settings.</p><ul><li>Products and customers</li><li>Sales and packaging</li><li>Delivery workflows</li><li>Restricted admin access</li></ul><img src="/screenshots/SAGA_sales_3200x2000.png" alt="SAGA Inventory sales operations" loading="lazy" /></article><article data-reveal className="role-card"><div className="role-head"><span>RIDER</span><b>Focus on Assigned Deliveries</b></div><p>Riders review assigned delivery information and update progress for their responsibilities.</p><ul><li>Assigned delivery details</li><li>Delivery status updates</li><li>No unrestricted inventory access</li><li>No business settings access</li></ul><img src="/screenshots/SAGA_deliveries_3200x2000.png" alt="SAGA Inventory assigned deliveries" loading="lazy" /></article></div>
          <div className="table-scroll role-table" data-reveal><table><thead><tr><th>Capability</th><th>Admin</th><th>Moderator</th><th>Rider</th></tr></thead><tbody><tr><td>Dashboard and analytics</td><td>Full access</td><td>Restricted</td><td>Restricted</td></tr><tr><td>Products and inventory</td><td>Full access</td><td>Operational access</td><td>No unrestricted access</td></tr><tr><td>Sales and receipts</td><td>Full access</td><td>Operational access</td><td>No unrestricted access</td></tr><tr><td>Packaging</td><td>Full access</td><td>Operational access</td><td>No unrestricted access</td></tr><tr><td>Delivery management</td><td>Full access</td><td>Operational access</td><td>Assigned deliveries</td></tr><tr><td>User management</td><td>Full access</td><td>Restricted</td><td>Restricted</td></tr></tbody></table></div><div className="role-close" data-reveal><div><h3>One Platform. A More Organized Team.</h3><p>Keep administrative oversight, daily operations, and delivery responsibilities organized within one business management platform.</p></div><a className="button button-primary" href="#contact">Contact Our Team</a></div>
        </div></section>

        <section id="contact" className="section contact-section"><div className="container"><div className="contact-team-content" data-reveal><p className="eyebrow">CONTACT OUR TEAM</p><h2>Let's Talk About Your Business.</h2><p>Have questions about SAGA Inventory or want to explore how it can support your business operations? Get in touch with our team. We'll be happy to discuss your requirements and help you understand the platform.</p><div className="contact-team-actions"><a className="button button-primary contact-team-button" href="mailto:ceo@spudblocks.com?subject=SAGA%20Inventory%20-%20Business%20Inquiry">Contact Our Team</a><p>Email <a href="mailto:ceo@spudblocks.com">ceo@spudblocks.com</a></p></div></div></div></section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-intro">
              <a className="brand footer-brand" href="#top" aria-label="SAGA Inventory home"><img className="brand-logo" src="/saga-logo.png" alt="" width="36" height="36" /><span>SAGA <b>Inventory</b></span></a>
              <p className="footer-positioning">BUSINESS MANAGEMENT SOFTWARE</p>
              <h2>Run Your Business With Greater Clarity.</h2>
              <p className="footer-description">Manage inventory, sales, customers, suppliers, packaging, deliveries, and everyday business operations through one organized platform.</p>
              <div className="footer-actions">
                <a className="button button-primary" href="#contact">Contact Our Team</a>
                <a className="footer-secondary-link" href="#overview">Explore the Platform</a>
              </div>
            </div>
            <nav className="footer-nav" aria-labelledby="footer-product-heading">
              <h2 id="footer-product-heading">Product</h2>
              <a href="#overview">Overview</a>
              <a href="#features">Features</a>
              <a href="#screenshots">Screenshots</a>
              <a href="#demo">Interactive Demo</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#user-roles">User Roles</a>
            </nav>
            <nav className="footer-nav" aria-labelledby="footer-solutions-heading">
              <h2 id="footer-solutions-heading">Solutions</h2>
              <a href="#products-inventory">Inventory Management</a>
              <a href="#products-inventory">Product &amp; Stock Management</a>
              <a href="#sales-management">Sales Management</a>
              <a href="#customers-suppliers">Customer &amp; Supplier Management</a>
              <a href="#packaging-management">Packaging Management</a>
              <a href="#delivery-operations">Delivery Operations</a>
              <a href="#returns-expenses">Returns &amp; Expenses</a>
              <a href="#business-reporting">Business Reporting</a>
            </nav>
            <nav className="footer-nav" aria-labelledby="footer-company-heading">
              <h2 id="footer-company-heading">Company</h2>
              <a href="#contact">Contact Our Team</a>
              <a href="https://www.facebook.com/spudblocks/" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href="https://www.instagram.com/spudblocks_com/" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://x.com/superblocks" target="_blank" rel="noopener noreferrer">X</a>
              <a href="https://www.linkedin.com/company/spudblocks" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://www.crunchbase.com/organization/spudblocks" target="_blank" rel="noopener noreferrer">Crunchbase</a>
              <a href="https://spudblocks.medium.com/" target="_blank" rel="noopener noreferrer">Medium</a>
              <a href="https://brandfetch.com/spudblocks.com/" target="_blank" rel="noopener noreferrer">Brandfetch</a>
            </nav>
          </div>
          <div className="footer-bottom">
            <p className="copyright">© {new Date().getFullYear()} SAGA Inventory. All rights reserved.</p>
            <p className="footer-attribution">Built &amp; Developed by <a href="https://spudblocks.com/" target="_blank" rel="noopener noreferrer">Spudblocks</a></p>
          </div>
        </div>
      </footer>

      {lightboxOpen && <div className={`lightbox ${lightboxClosing ? 'closing' : ''}`} onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && lightboxClosing) {
          setLightboxOpen(false)
          setLightboxClosing(false)
        }
      }} role="dialog" aria-modal="true" aria-label={`${screenshots[selectedShot].name} screenshot preview`}><button type="button" className="lightbox-close" onClick={closeLightbox} aria-label="Close screenshot preview">×</button><img key={screenshots[selectedShot].file} src={`/screenshots/${screenshots[selectedShot].file}`} alt={`${screenshots[selectedShot].name} full-size preview`} /><div className="lightbox-controls"><button type="button" onClick={() => openShot(selectedShot - 1)} aria-label="Previous screenshot">←</button><button type="button" onClick={() => openShot(selectedShot + 1)} aria-label="Next screenshot">→</button></div></div>}
      <BackToTop lightboxOpen={lightboxOpen} />
    </>
  )
}

export default App
