import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Import assets
import aboutHeroBg from '../assets/herosection/hero-3.png';
import weldingImg from '../assets/welding_close_up.png';
import polishingImg from '../assets/polishing_close_up.png';
import inspectionImg from '../assets/inspection_close_up.png';
import dispatchImg from '../assets/dispatch_loading.png';
import blueprintImg from '../assets/vessel_blueprint.png';

// Original Jay Ambe Product & Facility Images
import milkCan40LRealImg from '../assets/stainless-steel-milk-can-40-litre-jay-ambe.png';
import bulkMilkCoolerRealImg from '../assets/bulk-cooler.png';
import steamCookingVesselRealImg from '../assets/steam-cooking-vessel-jay-ambe.png';
import liquidStorageTankRealImg from '../assets/stainless-steel-liquid-storage-tank-17000-litre-jay-ambe.png';
import brewingKettleRealImg from '../assets/SS-Brewing-Kettle-jay-ambe.png';
import batchPasteurizerRealImg from '../assets/batch-milk-pasteurizer-dairy-jay-ambe.png';
import khoyaMachineRealImg from '../assets/Khoya-Making-Machine-200-Ltr-jay-ambe.png';
import milkProcessingPlantRealImg from '../assets/milk-processing-plant-jay-ambe.png';
import teamFounderImg from '../assets/team_founder_director.jpg';
import venusJoshiImg from '../assets/teammembers/Venus_Bhadreshh_Joshi_portrait.png';
import nishaPatelImg from '../assets/teammembers/Nisha_Patel_portrait.png';
import vijayParmarImg from '../assets/teammembers/Vijay_Parmar_portrait.png';
import rajbaSolankiImg from '../assets/teammembers/Rajba_Solanki_portrait.png';
import rahulJadavImg from '../assets/teammembers/Rahul_Jadav_portrait.png';
import meghaImg from '../assets/teammembers/Megha_portrait.png';
import dankeshImg from '../assets/teammembers/Dankesh_portrait.png';
import bhailalImg from '../assets/teammembers/Bhailal_portrait.png';
import abhishekImg from '../assets/teammembers/Abhishek_portrait.png';
import kiranJoshiImg from '../assets/teammembers/Kiran_Joshi_portrait.png';
import factoryViewImg from '../assets/factory_view.png';

gsap.registerPlugin(ScrollTrigger);

function AboutPage() {
  const navigate = useNavigate();
  const [teamViewTab, setTeamViewTab] = useState('leadership');
  const [deptFilter, setDeptFilter] = useState('all');
  const [expandedPillarNum, setExpandedPillarNum] = useState(null);
  const [expandedDeptMemberId, setExpandedDeptMemberId] = useState(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const milestones = [
    {
      year: '2006',
      title: 'Manufacturing Operations Began',
      subtitle: 'Foundation & SS Milk Cans',
      desc: 'Inaugurated manufacturing operations in Gujarat dedicated to sanitary stainless-steel milk collection cans, milking buckets, and transport vessels.',
      image: milkCan40LRealImg,
      imgPosition: 'center 20%',
      stat: '1st Production Unit',
      tag: 'FOUNDATION ERA'
    },
    {
      year: '2012',
      title: 'Dairy Machinery Expansion',
      subtitle: 'BMCs & Pasteurizers',
      desc: 'Expanded production line to direct expansion bulk milk cooling systems (DX models), automated pasteurizers, paneer presses, and motorized butter churners.',
      image: bulkMilkCoolerRealImg,
      imgPosition: 'center center',
      stat: '1,000L+ BMC Range',
      tag: 'PROCESSING ERA'
    },
    {
      year: '2016',
      title: 'Institutional Kitchen Range',
      subtitle: 'Steam Cauldrons & Mass Cooking',
      desc: 'Engineered high-capacity steam-jacketed tilting rice cauldrons, dal cookers, and insulated distribution vessels for institutional mega kitchens.',
      image: steamCookingVesselRealImg,
      imgPosition: 'center 20%',
      stat: '500L Steam Cauldrons',
      tag: 'INSTITUTIONAL ERA'
    },
    {
      year: '2019',
      title: 'Export Division & OEM Contracts',
      subtitle: 'Containerized Sea Freight',
      desc: 'Formed dedicated Export Division. Initiated containerized sea-freight shipments and drawing-based OEM private label contract manufacturing for international buyers.',
      image: dispatchImg,
      imgPosition: 'center center',
      stat: '15+ Nations Reached',
      tag: 'GLOBAL EXPORT ERA'
    },
    {
      year: 'PRESENT',
      title: 'Full Scale & Automation',
      subtitle: '8,400 Sq. Mtr GIDC Complex',
      desc: 'Operating from an 8,400 sq. metre modern manufacturing facility with CAD drafting automation, argon TIG welding bays, and Ra < 0.4 µm mirror finishing.',
      image: milkProcessingPlantRealImg,
      imgPosition: 'center center',
      stat: '8,400 Sq. Mtr Base',
      tag: 'MODERN POWERHOUSE'
    }
  ];

  const founder = {
    name: 'Venus Bhadreshh Joshi',
    role: 'Chief Operating Officer',
    badge: 'CHIEF OPERATING OFFICER',
    tenure: 'Executive Leadership • Operations & Export Development',
    image: venusJoshiImg,
    imgPosition: 'center 15%',
    quote: "Leads AMBE’s operations, business growth and export development.",
    bio: "Venus Bhadreshh Joshi leads day-to-day operations at Jay AMBE Industries and develops its business in India and overseas. With a background in commerce, he works where customer requirements, commercial decisions and manufacturing meet. He brings sales and production into the same discussion early so that product specifications, quantities and delivery commitments are clear before an order moves to the shop floor. He also leads AMBE’s export development, working with overseas buyers and distribution partners on product selection, technical requirements, quotations and shipment planning."
  };

  const leadershipPillars = [
    {
      num: '01',
      role: 'Founder & Chairman',
      name: 'Bhadreshh S. Joshi',
      image: teamFounderImg,
      desc: 'Founder of Jay AMBE Industries and mentor to its leadership team.',
      fullBio: 'Bhadreshh S. Joshi laid the foundation for Jay AMBE Industries in Kalol, Gujarat. He helped shape the company’s approach to manufacturing around three priorities that continue to guide its work today: making equipment suited to the customer’s application, keeping commitments and building relationships that last. These priorities have carried through as AMBE’s range has grown to include milk collection and handling equipment, dairy processing equipment and vessels for institutional food service. As Chairman, he guides the company’s long-term direction and mentors its leadership team. He brings the founder’s perspective to decisions about manufacturing capacity, customer relationships and the opportunities AMBE chooses to pursue.',
      tags: ['Founder & Chairman', 'Strategic Mentorship', 'Kalol Campus']
    },
    {
      num: '02',
      role: 'Senior Manager',
      name: 'Nisha Patel',
      image: nishaPatelImg,
      desc: 'Coordinates work across departments and keeps priorities moving.',
      fullBio: 'Nisha Patel helps translate AMBE’s operating priorities into work that teams can act on. She coordinates across sales, accounts, production and dispatch, keeping track of commitments that depend on several people and following up where a decision, update or action is pending. An order can be confirmed by sales while a specification, payment update or dispatch date is still being resolved. Nisha’s role is to bring those pieces together so each department knows what it can proceed with and what needs attention. By keeping actions and responsibilities clear, she helps the team spot delays early and give customers a more reliable account of where their orders stand.',
      tags: ['Operations Coordination', 'Order Delivery', 'Cross-Department Alignment']
    }
  ];

  const teamDepartmentMembers = [
    {
      id: 'vijay-parmar',
      dept: 'sales',
      deptLabel: 'Sales & BD',
      role: 'Business Development Executive',
      name: 'Vijay Parmar',
      image: vijayParmarImg,
      desc: 'Builds new customer relationships and develops sales opportunities.',
      fullBio: 'Vijay Parmar works with prospective customers to understand what they need and where AMBE’s equipment can fit into their operations. The conversation starts with the application, whether the customer is equipping a milk collection centre, adding dairy processing capacity or sourcing stainless-steel vessels for an institutional kitchen. He introduces customers to the relevant product range, follows up on opportunities and brings in AMBE’s sales or technical colleagues when a requirement needs closer discussion. His role is to develop the initial relationship and gather enough information for AMBE to respond with a proposal grounded in the customer’s actual requirements.',
      tags: ['Customer Relations', 'Dairy Proposals', 'Sales Development']
    },
    {
      id: 'rajba-solanki',
      dept: 'sales',
      deptLabel: 'Sales & BD',
      role: 'Sales Coordinator',
      name: 'Rajba Solanki',
      image: rajbaSolankiImg,
      desc: 'Coordinates enquiries, quotations and customer updates.',
      fullBio: 'Rajba Solanki helps customers move from an initial enquiry to a clear quotation and a well-defined order. She gathers the details the AMBE team needs to respond, including the intended use, product capacity, quantity, configuration and expected delivery schedule. Where an enquiry needs technical clarification, she coordinates with the relevant colleagues before the quotation is finalised. Once an order is confirmed, Rajba carries the agreed details forward to the people handling production and dispatch. She also follows up on quotations, answers routine order queries and communicates updates to customers. Her work helps preserve the details that can easily get lost between an initial conversation and the day an order is dispatched.',
      tags: ['Quotations & Enquiries', 'Client Follow-ups', 'Order Details']
    },
    {
      id: 'rahul-jadav',
      dept: 'accounts',
      deptLabel: 'Accounts & Dispatch',
      role: 'Accounts',
      name: 'Rahul Jadav',
      image: rahulJadavImg,
      desc: 'Handles accounting records, reconciliations and payment follow-ups.',
      fullBio: 'Rahul Jadav supports AMBE’s day-to-day accounting, with a focus on transaction records, reconciliations and payment follow-ups. He helps the team establish what has been invoiced, what has been received and which entries or balances need clarification. His role often involves working with colleagues outside accounts. A receipt may need to be matched to an invoice, or the commercial team may need to confirm the payment position on an order. Rahul helps trace those questions back to the relevant records so the team can resolve them with a clear account of the transaction.',
      tags: ['Accounting Records', 'Reconciliations', 'Payment Tracking']
    },
    {
      id: 'megha',
      dept: 'accounts',
      deptLabel: 'Accounts & Dispatch',
      role: 'Accounts',
      name: 'Megha',
      image: meghaImg,
      desc: 'Maintains accounts documentation and supports daily record-keeping.',
      fullBio: 'Megha supports AMBE’s accounts team by keeping invoices, entries and supporting documents organised. Her work makes it easier to retrieve the relevant records when the team needs to verify a transaction, review an entry or respond to a query. A single account query can involve several documents created at different stages of an order. Megha’s attention to how those records are filed and maintained helps colleagues follow the full transaction and identify any information still needed. Her work supports routine accounts checks and gives the team an accessible record to refer back to.',
      tags: ['Accounts Records', 'Invoice Filing', 'Audit Documentation']
    },
    {
      id: 'dankesh',
      dept: 'manufacturing',
      deptLabel: 'Manufacturing',
      role: 'Plant Operations',
      name: 'Dankesh',
      image: dankeshImg,
      desc: 'Works with the shop-floor team on stainless-steel equipment production.',
      fullBio: 'Dankesh contributes to the shop-floor work behind AMBE’s equipment. The plant handles products ranging from milk cans and handling vessels to larger dairy and food-handling equipment, with different production requirements depending on the configuration and quantity ordered. He works alongside the manufacturing team as orders progress through the facility. His contribution is part of the coordinated effort needed to handle different product runs and complete the work planned for each order.',
      tags: ['Shop-Floor Fabrication', 'Dairy Vessels', 'Equipment Assembly']
    },
    {
      id: 'bhailal',
      dept: 'manufacturing',
      deptLabel: 'Manufacturing',
      role: 'Plant Operations',
      name: 'Bhailal',
      image: bhailalImg,
      desc: 'Supports daily production at AMBE’s Kalol facility.',
      fullBio: 'Bhailal works with the plant team that manufactures AMBE’s stainless-steel dairy and food-handling equipment. He contributes to the daily production work scheduled at Kalol, where the team may be handling orders for different products, capacities and quantities at the same time. His work helps the team carry out the day’s production plan alongside the other people involved in each order. That coordination matters when products are at different stages of manufacture and one stage needs to be completed before the next can begin.',
      tags: ['Daily Production', 'Kalol Plant Operations', 'Production Runs']
    },
    {
      id: 'abhishek-kanojiya',
      dept: 'manufacturing',
      deptLabel: 'Manufacturing & Dispatch',
      role: 'Dispatch & Reporting',
      name: 'Abhishek Kanojiya',
      image: abhishekImg,
      desc: 'Coordinates dispatches and reports on order and shipment status.',
      fullBio: 'Abhishek Kanojiya coordinates the transition from finished production to dispatch. He follows up on order readiness, helps align dispatch schedules with delivery commitments and communicates shipment updates to colleagues handling the order. When readiness or scheduling changes, he helps make sure the people coordinating the delivery have the latest information. He also prepares reports that show which orders are ready, which have been dispatched and which require further action. Those reports help production, sales and management work from the same order status and support timely updates to customers.',
      tags: ['Dispatch Coordination', 'Shipment Tracking', 'Readiness Reporting']
    },
    {
      id: 'kiran-joshi',
      dept: 'manufacturing',
      deptLabel: 'Manufacturing & Stores',
      role: 'Stores',
      name: 'Kiran Joshi',
      image: kiranJoshiImg,
      desc: 'Supports material receiving, stock coordination and day-to-day production requirements.',
      fullBio: 'Kiran Joshi is part of the Stores team at Jay AMBE Industries’ manufacturing facility in Kalol, Gujarat. His work connects incoming materials with the needs of the shop floor. He supports the receipt and organisation of materials and helps make stock available to the production team as it manufactures AMBE’s dairy and food-handling equipment. His role also helps the team keep track of what is in stock and what needs replenishment. When several orders are in production at once, clear stock information helps colleagues plan upcoming work and flag shortages early. Through his work in Stores, Kiran helps keep day-to-day manufacturing moving.',
      tags: ['Stores & Materials', 'Stock Coordination', 'Inventory Flow']
    }
  ];

  const filteredDeptMembers = deptFilter === 'all'
    ? teamDepartmentMembers
    : teamDepartmentMembers.filter((m) => m.dept === deptFilter);

  const workforceDivisions = [
    {
      id: 'engineering',
      image: factoryViewImg,
      badge: 'PLANT PROCESS ENGINEERING',
      title: 'Process Piping & Automation Team',
      desc: 'Specialized in sanitary CIP manifold systems, automated milk cooling circuits, and turnkey dairy plant commissioning.',
      headcount: '12 Plant Engineers'
    },
    {
      id: 'welding',
      image: weldingImg,
      badge: 'ASME SANITARY FABRICATION',
      title: 'Argon TIG Purging Specialists',
      desc: 'Executing full-penetration, crevice-free root weld seams and pressure-tested fusion for sanitary process vessels.',
      headcount: '18 Certified Welders'
    },
    {
      id: 'polishing',
      image: polishingImg,
      badge: 'SURFACE CRAFTSMANSHIP',
      title: 'Mirror Finishing & Buffing Bay',
      desc: 'Hand-buffing and mechanized rotary polishing ensuring mirror surface finishes down to Ra < 0.4 µm.',
      headcount: '24 Finishing Artisans'
    },
    {
      id: 'inspection',
      image: inspectionImg,
      badge: 'METALLURGY & ZERO-DEFECT QA',
      title: 'QA Inspection Bureau',
      desc: 'Conducting positive material identification (PMI spectro audits), digital profilometer checks, and hydrostatic pressure testing.',
      headcount: '8 QA Inspectors'
    },
    {
      id: 'dispatch',
      image: dispatchImg,
      badge: 'INTERNATIONAL LOGISTICS',
      title: 'Export Packaging & Lashing Crew',
      desc: 'Managing fumigated seaworthy wooden crating, desiccated moisture-barrier wrapping, and 20ft/40ft container dispatch.',
      headcount: '16 Logistics Specialists'
    },
    {
      id: 'machining',
      image: aboutHeroBg,
      badge: 'HEAVY DISH-END FORMING',
      title: 'Sheet Rolling & CNC Machinists',
      desc: 'Operating heavy hydraulic plate-bending rolls, automatic dish-end flanging machines, and CNC fiber laser cutting.',
      headcount: '32 Machinists & Fitters'
    }
  ];

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    gsap.fromTo('.about-hero-title', 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );
    gsap.fromTo('.about-hero-desc', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 0.9, duration: 0.8, delay: 0.2, ease: 'power3.out' }
    );

    // ─── Scroll-synced vertical timeline ───
    // Uses a direct scroll listener (GSAP ticker) instead of ScrollTrigger
    // so the red line grows in real pixels from dot 1 to each subsequent dot
    // exactly when each dot reaches the viewport center.
    const lineFill = document.querySelector('.v-line-fill');
    const allDots = document.querySelectorAll('.v-node-inner-dot');
    const allBlocks = document.querySelectorAll('.v-milestone-block');
    const lineTrack = document.querySelector('.v-line-track');

    // Set the fill line to use height instead of scaleY
    if (lineFill) {
      lineFill.style.height = '0px';
      lineFill.style.transform = 'none';
    }

    const onScrollTick = () => {
      if (!lineTrack || !lineFill || allDots.length === 0) return;

      const viewportCenter = window.innerHeight * 0.5;
      const trackRect = lineTrack.getBoundingClientRect();
      const trackTopInViewport = trackRect.top;

      // How far into the track is the viewport center?
      // (viewport center position relative to the track's top edge)
      const centerInTrack = viewportCenter - trackTopInViewport;

      // Clamp: line can't be negative or taller than the track
      const clampedHeight = Math.max(0, Math.min(centerInTrack, trackRect.height));

      // Apply with a smooth tween
      gsap.to(lineFill, {
        height: clampedHeight + 'px',
        duration: 0.15,
        ease: 'none',
        overwrite: 'auto'
      });

      // Light up each dot whose center is above the viewport center
      allDots.forEach((dot, idx) => {
        const dotRect = dot.getBoundingClientRect();
        const dotCenterY = dotRect.top + dotRect.height / 2;

        if (dotCenterY <= viewportCenter) {
          dot.classList.add('v-dot-active');
          if (allBlocks[idx]) allBlocks[idx].classList.add('v-block-revealed');
        } else {
          dot.classList.remove('v-dot-active');
          if (allBlocks[idx]) allBlocks[idx].classList.remove('v-block-revealed');
        }
      });
    };

    // Attach to GSAP's ticker (fires every frame, ~60fps) for buttery smooth sync
    gsap.ticker.add(onScrollTick);

    // Animate each vertical milestone block on scroll — staggered reveal
    const items = gsap.utils.toArray('.v-milestone-block');
    items.forEach((item) => {
      gsap.fromTo(item,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 82%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    const sections = gsap.utils.toArray('.about-reveal-section:not(.vertical-journey-section)');
    sections.forEach((section) => {
      gsap.fromTo(section,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    return () => {
      gsap.ticker.remove(onScrollTick);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const handleQuoteClick = (e) => {
    if (e) e.preventDefault();
    navigate('/#inquiry');
  };

  const handleManufacturingClick = (e) => {
    if (e) e.preventDefault();
    const el = document.getElementById('capability-section') || document.querySelector('.capability-section');
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else {
      navigate('/manufacturing');
    }
  };

  const handleMeetTeamClick = (e) => {
    if (e) e.preventDefault();
    const el = document.getElementById('team') || document.getElementById('team-section') || document.querySelector('.about-team-minimal-section');
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };



  return (
    <div className="about-page-wrapper" style={{ backgroundColor: '#ffffff', color: '#111111' }}>
      <Navbar />

      {/* 1. About Page Hero */}
      <header className="about-hero-section" style={{ minHeight: '520px', backgroundColor: '#0a0a0a', display: 'flex', alignItems: 'center' }}>
        <div className="about-hero-bg">
          <img src={aboutHeroBg} alt="Jay Ambe Manufacturing Plant" className="about-hero-bg-img" style={{ opacity: 0.45 }} />
          <div className="about-hero-overlay"></div>
        </div>
        
        <div className="container-centered about-hero-content" style={{ zIndex: 10, paddingTop: '100px', paddingBottom: '40px' }}>
          <div className="about-breadcrumbs" style={{ marginBottom: '16px' }}>
            <Link to="/" className="breadcrumb-link" style={{ color: '#aaaaaa', textDecoration: 'none' }}>Home</Link>
            <span className="breadcrumb-sep" style={{ color: '#666666', margin: '0 8px' }}>/</span>
            <span className="breadcrumb-active" style={{ color: '#ffffff', fontWeight: 600 }}>About Jay AMBE Industries</span>
          </div>
          
          <h1 className="about-hero-title" style={{ fontFamily: 'var(--font-headline)', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 800, color: '#ffffff', lineHeight: 1.15, maxWidth: '850px' }}>
            Engineering Stainless Steel Solutions Since 2006
          </h1>
          
          <p className="about-hero-desc" style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: '#dddddd', lineHeight: 1.6, maxWidth: '720px', marginTop: '18px' }}>
            Jay AMBE Industries manufactures food-grade stainless-steel equipment for dairy, food-processing, institutional kitchen and hygienic process applications.
          </p>

          <div className="hero-cta-group" style={{ display: 'flex', gap: '16px', marginTop: '32px', flexWrap: 'wrap' }}>
            <button 
              type="button"
              onClick={handleManufacturingClick} 
              className="vort-btn-primary" 
              style={{ cursor: 'pointer' }}
            >
              Explore Our Manufacturing &rarr;
            </button>
            <button 
              type="button"
              onClick={handleMeetTeamClick} 
              className="vort-btn-secondary" 
              style={{ border: '1px solid rgba(255,255,255,0.3)', color: '#ffffff', background: 'rgba(255,255,255,0.05)', cursor: 'pointer' }}
            >
              Meet Our Team &darr;
            </button>
            <button 
              type="button"
              onClick={() => setProfileModalOpen(true)}
              className="vort-btn-secondary" 
              style={{ border: '1px solid rgba(255,255,255,0.3)', color: '#ffffff', background: 'rgba(255,255,255,0.05)', cursor: 'pointer' }}
            >
              Download Company Profile &darr;
            </button>
          </div>
        </div>
      </header>

      {/* 2. Company Introduction */}
      <section className="about-reveal-section intro-section" style={{ padding: '100px 0', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
        <div className="container-centered grid-2col" style={{ alignItems: 'center', gap: '60px' }}>
          <div className="intro-left-img-wrapper" style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 12px 36px rgba(0,0,0,0.06)' }}>
            <img src={milkProcessingPlantRealImg} alt="Jay AMBE Manufacturing Floor" style={{ width: '100%', height: '440px', objectFit: 'cover', display: 'block' }} />
          </div>

          <div className="intro-right-content">
            <span className="text-label-caps accent-red" style={{ fontSize: '11px', letterSpacing: '0.12em', fontWeight: 700 }}>COMPANY OVERVIEW</span>
            <h2 className="section-headline-lg" style={{ fontFamily: 'var(--font-headline)', fontSize: '34px', fontWeight: 700, margin: '12px 0 20px 0', color: '#111111' }}>
              A Manufacturing Company Built Around Practical Engineering
            </h2>

            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: 1.7, color: '#444444', marginBottom: '16px' }}>
              Established in 2006 in Gujarat, India, Jay AMBE Industries is a dedicated B2B manufacturer specializing in sanitary stainless-steel process equipment. We operate a full-scale 8,400 sq. metre manufacturing plant equipped with heavy sheet-forming rollers, argon TIG welding stations, and sanitary surface finishing bays.
            </p>
            
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: 1.7, color: '#444444', marginBottom: '28px' }}>
              From standard milk collection cans to automated commercial pasteurizers and high-capacity institutional cooking cauldrons, our engineering team serves both domestic buyers and international export clients with custom dimensions, material grades (SS304 / SS316), and thermal heating/cooling integration.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', borderTop: '1px solid rgba(0,0,0,0.08)', paddingTop: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: 'var(--color-red)', fontWeight: 800 }}>✓</span>
                <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#222222' }}>Established in 2006</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: 'var(--color-red)', fontWeight: 800 }}>✓</span>
                <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#222222' }}>Food-grade SS304 & SS316</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: 'var(--color-red)', fontWeight: 800 }}>✓</span>
                <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#222222' }}>Standard & Custom Fabrication</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: 'var(--color-red)', fontWeight: 800 }}>✓</span>
                <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#222222' }}>Dairy, Food & Institutional</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', gridColumn: 'span 2' }}>
                <span style={{ color: 'var(--color-red)', fontWeight: 800 }}>✓</span>
                <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#222222' }}>Domestic & International Export Supply</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Vertical History & Evolution Section */}
      <section className="about-reveal-section vertical-journey-section" id="history-evolution-section" style={{ padding: '120px 0', background: '#090909', color: '#ffffff', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="container-centered">
          
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <span className="text-label-caps accent-red" style={{ fontSize: '11px', letterSpacing: '0.12em', fontWeight: 700 }}>OUR HISTORY & EVOLUTION</span>
            <h2 style={{ fontFamily: 'var(--font-headline)', fontSize: '38px', fontWeight: 800, color: '#ffffff', margin: '12px 0 16px 0', lineHeight: 1.2 }}>
              Two Decades of Manufacturing Growth
            </h2>
            <p style={{ fontSize: '15px', color: '#aaaaaa', maxWidth: '640px', margin: '0 auto', lineHeight: 1.6 }}>
              Follow our vertical evolution from a specialized workshop in 2006 into a global export powerhouse.
            </p>
          </div>

          {/* Continuous Vertical Timeline Container */}
          <div className="v-timeline-wrapper">
            {/* Background Base Line & Animated Filling Line */}
            <div className="v-line-track">
              <div className="v-line-fill"></div>
            </div>

            {/* Vertical Milestone Blocks */}
            <div className="v-milestones-list">
              {milestones.map((m, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className={`v-milestone-block ${isEven ? 'left-block' : 'right-block'}`}>
                    
                    {/* Center Node Circle */}
                    <div className="v-node-dot">
                      <div className="v-node-inner-dot"></div>
                    </div>

                    {/* Content Card */}
                    <div className="v-card-container">
                      <div className="v-card-inner">
                        <div className="v-card-badge-row">
                          <span className="v-year-badge">{m.year}</span>
                          <span className="v-tag-pill">{m.tag}</span>
                        </div>

                        <h3 className="v-card-title">{m.title}</h3>
                        <p className="v-card-desc">{m.desc}</p>
                      </div>

                      <div className="v-card-img-box">
                        <img 
                          src={m.image} 
                          alt={m.title} 
                          className="v-card-img" 
                          style={m.imgPosition ? { objectPosition: m.imgPosition } : {}}
                        />
                        <div className="v-card-stat">
                          <span className="v-stat-label">MILESTONE HIGHLIGHT</span>
                          <span className="v-stat-val">{m.stat}</span>
                        </div>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* 4. What We Manufacture */}
      <section className="about-reveal-section manufacture-section" style={{ padding: '100px 0', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
        <div className="container-centered">
          <div style={{ marginBottom: '50px' }}>
            <span className="text-label-caps accent-red" style={{ fontSize: '11px', letterSpacing: '0.12em', fontWeight: 700 }}>BUSINESS CAPABILITIES</span>
            <h2 className="section-headline-lg" style={{ fontFamily: 'var(--font-headline)', fontSize: '34px', fontWeight: 700, marginTop: '8px' }}>
              One Manufacturing Partner. Multiple Processing Solutions.
            </h2>
            <p style={{ fontSize: '15px', color: '#666666', marginTop: '10px', maxWidth: '680px' }}>
              We present 6 specialized manufacturing divisions serving agricultural dairy, industrial food processing, and commercial mega kitchens.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            <div style={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '16px', overflow: 'hidden', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <img src={milkCan40LRealImg} alt="Milk Collection & Handling" style={{ width: '100%', height: '180px', objectFit: 'contain', marginBottom: '16px' }} />
                <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: '19px', fontWeight: 700, color: '#111111', marginBottom: '8px' }}>Milk Collection & Handling</h3>
                <p style={{ fontSize: '13px', lineHeight: 1.6, color: '#555555', marginBottom: '16px' }}>
                  Flagship food-grade SS milk cans, insulated transport cans, milking buckets, receiver tanks, and teat shells.
                </p>
              </div>
              <a href="/#products" onClick={(e) => { e.preventDefault(); navigate('/#products'); }} style={{ color: 'var(--color-red)', fontWeight: 700, fontSize: '13px', textDecoration: 'none' }}>
                Explore Solutions &rarr;
              </a>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '16px', overflow: 'hidden', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <img src={bulkMilkCoolerRealImg} alt="Dairy Processing Equipment" style={{ width: '100%', height: '180px', objectFit: 'contain', marginBottom: '16px' }} />
                <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: '19px', fontWeight: 700, color: '#111111', marginBottom: '8px' }}>Dairy Processing Equipment</h3>
                <p style={{ fontSize: '13px', lineHeight: 1.6, color: '#555555', marginBottom: '16px' }}>
                  Direct expansion bulk milk coolers (BMCs), batch pasteurizers, butter churners, paneer press, and khoya machines.
                </p>
              </div>
              <a href="/#products" onClick={(e) => { e.preventDefault(); navigate('/#products'); }} style={{ color: 'var(--color-red)', fontWeight: 700, fontSize: '13px', textDecoration: 'none' }}>
                Explore Solutions &rarr;
              </a>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '16px', overflow: 'hidden', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <img src={brewingKettleRealImg} alt="Process Equipment" style={{ width: '100%', height: '180px', objectFit: 'contain', marginBottom: '16px' }} />
                <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: '19px', fontWeight: 700, color: '#111111', marginBottom: '8px' }}>Process Equipment</h3>
                <p style={{ fontSize: '13px', lineHeight: 1.6, color: '#555555', marginBottom: '16px' }}>
                  Steam-jacketed ghee boilers, thermal heat exchange tanks, motorized blending kettles, and sweet-making machinery.
                </p>
              </div>
              <a href="/#products" onClick={(e) => { e.preventDefault(); navigate('/#products'); }} style={{ color: 'var(--color-red)', fontWeight: 700, fontSize: '13px', textDecoration: 'none' }}>
                Explore Solutions &rarr;
              </a>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '16px', overflow: 'hidden', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <img src={steamCookingVesselRealImg} alt="Institutional Kitchen Equipment" style={{ width: '100%', height: '180px', objectFit: 'contain', marginBottom: '16px' }} />
                <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: '19px', fontWeight: 700, color: '#111111', marginBottom: '8px' }}>Institutional Kitchen Equipment</h3>
                <p style={{ fontSize: '13px', lineHeight: 1.6, color: '#555555', marginBottom: '16px' }}>
                  Steam cauldrons, rice cookers, dal boilers, rice chutes, and insulated food-distribution vessels for commercial kitchens.
                </p>
              </div>
              <a href="/#products" onClick={(e) => { e.preventDefault(); navigate('/#products'); }} style={{ color: 'var(--color-red)', fontWeight: 700, fontSize: '13px', textDecoration: 'none' }}>
                Explore Solutions &rarr;
              </a>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '16px', overflow: 'hidden', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <img src={liquidStorageTankRealImg} alt="Storage & Hygienic Vessels" style={{ width: '100%', height: '180px', objectFit: 'contain', marginBottom: '16px' }} />
                <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: '19px', fontWeight: 700, color: '#111111', marginBottom: '8px' }}>Storage & Hygienic Vessels</h3>
                <p style={{ fontSize: '13px', lineHeight: 1.6, color: '#555555', marginBottom: '16px' }}>
                  SS storage tanks, drums, barrels, topes, vertical insulated silos, and chemically resistant process vessels.
                </p>
              </div>
              <a href="/#products" onClick={(e) => { e.preventDefault(); navigate('/#products'); }} style={{ color: 'var(--color-red)', fontWeight: 700, fontSize: '13px', textDecoration: 'none' }}>
                Explore Solutions &rarr;
              </a>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '16px', overflow: 'hidden', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <img src={khoyaMachineRealImg} alt="Custom Stainless-Steel Fabrication" style={{ width: '100%', height: '180px', objectFit: 'contain', marginBottom: '16px' }} />
                <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: '19px', fontWeight: 700, color: '#111111', marginBottom: '8px' }}>Custom Stainless-Steel Fabrication</h3>
                <p style={{ fontSize: '13px', lineHeight: 1.6, color: '#555555', marginBottom: '16px' }}>
                  Drawing-based contract manufacturing, custom capacities (50L–15,000L), SS304/SS316, agitators, and OEM private labeling.
                </p>
              </div>
              <a href="/#products" onClick={(e) => { e.preventDefault(); navigate('/#products'); }} style={{ color: 'var(--color-red)', fontWeight: 700, fontSize: '13px', textDecoration: 'none' }}>
                Explore Solutions &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Engineering and Manufacturing Capability */}
      <section className="about-reveal-section capability-section" id="capability-section">
        <div className="container-centered">
          <div className="capability-header-block">
            <span className="text-label-caps accent-red">FABRICATION WORKFLOW</span>
            <h2 className="section-headline-lg capability-main-title">
              From Raw Stainless Steel to Finished Equipment
            </h2>
            <p className="capability-sub-desc">
              Our in-house 7-stage manufacturing process guarantees dimensional tolerance and sanitary integrity.
            </p>
          </div>

          <div className="capability-steps-track">
            {[
              'Requirement Analysis',
              'Engineering CAD',
              'Material Selection',
              'Cutting & Forming',
              'TIG Welding',
              'Sanitary Finishing',
              'QA Inspection & Dispatch'
            ].map((step, idx) => (
              <div key={idx} className="capability-step-card">
                <span className="capability-step-num">0{idx + 1}</span>
                <span className="capability-step-title">{step}</span>
              </div>
            ))}
          </div>

          <div className="capability-body-grid">
            <div className="capability-tech-col">
              <h3 className="capability-tech-title">In-House Technical Capabilities</h3>
              <div className="capability-tech-cards-grid">
                <div className="capability-tech-card">
                  <h4>SS Vessel Fabrication</h4>
                  <p>Pressurized & non-pressurized tanks</p>
                </div>
                <div className="capability-tech-card">
                  <h4>Food-Grade Welding</h4>
                  <p>Argon-shielded TIG joint smoothness</p>
                </div>
                <div className="capability-tech-card">
                  <h4>Custom Dimensions</h4>
                  <p>50L to 15,000L volumetric modeling</p>
                </div>
                <div className="capability-tech-card">
                  <h4>Jacketing & Insulation</h4>
                  <p>Steam, dimple & water jackets</p>
                </div>
                <div className="capability-tech-card">
                  <h4>Agitator Integration</h4>
                  <p>Anchor, paddle & scraper blades</p>
                </div>
                <div className="capability-tech-card">
                  <h4>Export Packaging</h4>
                  <p>Seaworthy wooden crate protection</p>
                </div>
              </div>
            </div>

            <div className="capability-blueprint-frame">
              <img src={blueprintImg} alt="Vessel Technical Blueprint" className="capability-blueprint-image" />
              <div className="capability-blueprint-tag">CAD & Engineering Drafts</div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Infrastructure and Facility */}
      <section className="about-reveal-section infra-section" style={{ padding: '100px 0', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
        <div className="container-centered">
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <span className="text-label-caps accent-red" style={{ fontSize: '11px', letterSpacing: '0.12em', fontWeight: 700 }}>FACILITY OVERVIEW</span>
            <h2 className="section-headline-lg" style={{ fontFamily: 'var(--font-headline)', fontSize: '34px', fontWeight: 700, marginTop: '8px' }}>
              Infrastructure Designed for Reliable Manufacturing
            </h2>
            <p style={{ fontSize: '15px', color: '#666666', marginTop: '10px' }}>
              Real manufacturing premise at Plot No 27 , GIDC Estate, Kalol - 389330, Panchmahal, Gujarat equipped for heavy fabrication.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px' }}>
            <div style={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '16px', overflow: 'hidden' }}>
              <img src={weldingImg} alt="Argon TIG Welding Bay" style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
              <div style={{ padding: '24px' }}>
                <h4 style={{ fontFamily: 'var(--font-headline)', fontSize: '18px', fontWeight: 700, color: '#111111', marginBottom: '6px' }}>Argon TIG Welding Bays</h4>
                <p style={{ fontSize: '13px', lineHeight: 1.6, color: '#555555' }}>
                  Dedicated clean welding stations equipped with argon purge systems to eliminate oxidization on interior vessel seams.
                </p>
              </div>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '16px', overflow: 'hidden' }}>
              <img src={polishingImg} alt="Rotary Polishing Floor" style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
              <div style={{ padding: '24px' }}>
                <h4 style={{ fontFamily: 'var(--font-headline)', fontSize: '18px', fontWeight: 700, color: '#111111', marginBottom: '6px' }}>Rotary Mirror Polishing Bays</h4>
                <p style={{ fontSize: '13px', lineHeight: 1.6, color: '#555555' }}>
                  Automated and manual polishing setups achieving sanitary surface roughness (Ra &lt; 0.4 µm) for clean-in-place compliance.
                </p>
              </div>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '16px', overflow: 'hidden' }}>
              <img src={milkProcessingPlantRealImg} alt="8,400 Sq. Mtr Assembly Premises" style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
              <div style={{ padding: '24px' }}>
                <h4 style={{ fontFamily: 'var(--font-headline)', fontSize: '18px', fontWeight: 700, color: '#111111', marginBottom: '6px' }}>8,400 Sq. Mtr Heavy Floor</h4>
                <p style={{ fontSize: '13px', lineHeight: 1.6, color: '#555555' }}>
                  Equipped with overhead cranes, plate-bending rollers, and hydrostatic testing stations for large vertical tanks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Quality Philosophy */}
      <section className="about-reveal-section quality-section" style={{ padding: '100px 0', background: '#fbfaf7', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
        <div className="container-centered">
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <span className="text-label-caps accent-red" style={{ fontSize: '11px', letterSpacing: '0.12em', fontWeight: 700 }}>ZERO DEFECT POLICY</span>
            <h2 className="section-headline-lg" style={{ fontFamily: 'var(--font-headline)', fontSize: '34px', fontWeight: 700, marginTop: '8px' }}>
              Quality Built Into Every Stage
            </h2>
            <p style={{ fontSize: '15px', color: '#666666', marginTop: '10px' }}>
              8-step quality audit ensuring raw material compliance, weld integrity, and crevice-free finishing.
            </p>
          </div>

          <div className="grid-2col" style={{ alignItems: 'center', gap: '50px' }}>
            <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 12px 32px rgba(0,0,0,0.06)', position: 'relative' }}>
              <img src={inspectionImg} alt="Quality Inspection Desk" style={{ width: '100%', height: '420px', objectFit: 'cover', display: 'block' }} />
              <div style={{ position: 'absolute', top: '20px', right: '20px', background: '#0e0e0e', color: '#ffffff', padding: '12px 18px', borderRadius: '10px', border: '1px solid var(--color-red)' }}>
                <span style={{ fontFamily: 'var(--font-tech)', fontSize: '14px', fontWeight: 700, color: 'var(--color-red)', display: 'block' }}>100% QA/QC</span>
                <span style={{ fontSize: '10px', opacity: 0.8, textTransform: 'uppercase' }}>SPECTRO & HYDRO TESTED</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              {[
                { step: '01', title: 'Material Selection', desc: 'Certified SS304/SS316 prime sheets' },
                { step: '02', title: 'Grade Verification', desc: 'Spectro chemical composition audit' },
                { step: '03', title: 'Dimensional Checks', desc: 'Laser digital caliper alignment' },
                { step: '04', title: 'Welding Inspection', desc: 'Dye penetrant joint flaw testing' },
                { step: '05', title: 'Surface Finishing', desc: 'Profilometer audit (Ra < 0.4 µm)' },
                { step: '06', title: 'Hydrostatic Test', desc: 'Pressure testing of jacketed tanks' },
                { step: '07', title: 'Product Assembly', desc: 'Motor & agitator performance test' },
                { step: '08', title: 'Packing Audit', desc: 'Seaworthy crate protection check' }
              ].map((q, i) => (
                <div key={i} style={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '10px', padding: '16px' }}>
                  <span style={{ fontFamily: 'var(--font-tech)', fontSize: '12px', fontWeight: 700, color: 'var(--color-red)' }}>STAGE {q.step}</span>
                  <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#111111', margin: '4px 0' }}>{q.title}</h4>
                  <p style={{ fontSize: '12px', color: '#666666', margin: 0 }}>{q.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Custom Engineering and OEM Manufacturing */}
      <section className="about-reveal-section custom-oem-section" style={{ padding: '100px 0', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
        <div className="container-centered grid-2col" style={{ alignItems: 'center', gap: '60px' }}>
          <div>
            <span className="text-label-caps accent-red" style={{ fontSize: '11px', letterSpacing: '0.12em', fontWeight: 700 }}>OEM CONTRACT MANUFACTURING</span>
            <h2 className="section-headline-lg" style={{ fontFamily: 'var(--font-headline)', fontSize: '34px', fontWeight: 700, margin: '12px 0 18px 0' }}>
              Engineered Around Your Process
            </h2>

            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: 1.7, color: '#444444', marginBottom: '24px' }}>
              Whether the requirement begins with a drawing, technical specification or application problem, AMBE develops equipment around the required process, capacity and operating environment.
            </p>

            <h4 style={{ fontFamily: 'var(--font-headline)', fontSize: '16px', fontWeight: 700, marginBottom: '12px' }}>Customization Scope Includes:</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '32px' }}>
              <span style={{ fontSize: '13px', color: '#333333' }}>• Capacity (50L to 15,000L)</span>
              <span style={{ fontSize: '13px', color: '#333333' }}>• SS Grade (SS304 / SS316 / 316L)</span>
              <span style={{ fontSize: '13px', color: '#333333' }}>• Steam / Hot-Water Jacketing</span>
              <span style={{ fontSize: '13px', color: '#333333' }}>• Agitators & Scraper Blades</span>
              <span style={{ fontSize: '13px', color: '#333333' }}>• Motorized Tilting Mechanisms</span>
              <span style={{ fontSize: '13px', color: '#333333' }}>• OEM Private-Label Branding</span>
            </div>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href="/#inquiry" onClick={handleQuoteClick} className="vort-btn-primary" style={{ textDecoration: 'none' }}>
                Discuss Custom Manufacturing &rarr;
              </a>
              <a href="/#inquiry" onClick={handleQuoteClick} className="vort-btn-secondary" style={{ textDecoration: 'none', border: '1px solid #111111', color: '#111111' }}>
                Upload Your Drawing ↓
              </a>
            </div>
          </div>

          <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 12px 32px rgba(0,0,0,0.06)' }}>
            <img src={blueprintImg} alt="Custom OEM Engineering CAD Blueprint" style={{ width: '100%', height: '400px', objectFit: 'cover', display: 'block' }} />
          </div>
        </div>
      </section>

      {/* 9. Export Capability and Global Reach */}
      <section className="about-reveal-section export-global-section" style={{ padding: '100px 0', background: '#0e0e0e', color: '#ffffff' }}>
        <div className="container-centered">
          <div className="grid-2col" style={{ alignItems: 'center', gap: '60px', marginBottom: '50px' }}>
            <div>
              <span className="text-label-caps accent-red" style={{ fontSize: '11px', letterSpacing: '0.12em', fontWeight: 700 }}>INTERNATIONAL TRADE</span>
              <h2 className="section-headline-lg" style={{ fontFamily: 'var(--font-headline)', fontSize: '34px', fontWeight: 700, marginTop: '8px', color: '#ffffff' }}>
                Manufactured in India. Supplied Across Markets.
              </h2>
              <p style={{ fontSize: '15px', lineHeight: 1.65, opacity: 0.8, marginTop: '16px' }}>
                We maintain full international trade compliance, exporting heavy stainless-steel machinery to global distributors and dairy processors across South Asia, Middle East, Africa, and Europe.
              </p>

              <div style={{ marginTop: '32px' }}>
                <a href="/#inquiry" onClick={handleQuoteClick} className="vort-btn-primary" style={{ display: 'inline-block', textDecoration: 'none' }}>
                  Contact Export Team &rarr;
                </a>
              </div>
            </div>

            <div style={{ background: '#181818', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', padding: '36px', textAlign: 'center' }}>
              <div style={{ fontSize: '54px', marginBottom: '14px' }}>🌐</div>
              <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: '22px', color: '#ffffff', marginBottom: '10px' }}>Global Port Dispatches</h3>
              <p style={{ fontSize: '13.5px', opacity: 0.75, lineHeight: 1.6 }}>
                Active export shipments to Bangladesh, Sri Lanka, Nepal, UAE, Saudi Arabia, Oman, Kenya, Tanzania, and European import partners.
              </p>
            </div>
          </div>

          <div className="grid-2col" style={{ gap: '28px' }}>
            <div style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', overflow: 'hidden' }}>
              <img src={dispatchImg} alt="Seaworthy Crate Packaging & Loading" style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
              <div style={{ padding: '20px' }}>
                <h4 style={{ color: '#ffffff', fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>Seaworthy Crate Packaging</h4>
                <p style={{ fontSize: '12.5px', opacity: 0.7, margin: 0 }}>
                  Fumigated wooden boxes with interior moisture desiccants and protective film wrapping.
                </p>
              </div>
            </div>

            <div style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', overflow: 'hidden' }}>
              <img src={dispatchImg} alt="Container Load Lashings" style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
              <div style={{ padding: '20px' }}>
                <h4 style={{ color: '#ffffff', fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>Container Load & Lashings</h4>
                <p style={{ fontSize: '12.5px', opacity: 0.7, margin: 0 }}>
                  Heavy structural steel lashings stabilizing tanks and equipment inside 20ft/40ft containers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Minimal Leadership & Engineering Minds Section */}
      <section className="about-reveal-section about-team-minimal-section" id="team" data-section="team-section">
        <div id="team-section" style={{ position: 'relative', top: '-80px', visibility: 'hidden' }}></div>
        <div className="container-centered">
          
          {/* Header */}
          <div className="team-minimal-header">
            <span className="text-label-caps accent-red">LEADERSHIP & CRAFTSMANSHIP</span>
            <h2 className="section-headline-lg team-minimal-title">
              Meet the AMBE Team
            </h2>
            <p className="team-minimal-desc">
              At Jay AMBE Industries, every order brings together people who understand the customer’s requirements, plan the work, manufacture the equipment and see it through to dispatch. Meet the team behind our stainless-steel dairy and food-handling equipment, manufactured in Kalol, Gujarat.
            </p>
            {/* Minimal Tab Switcher */}
            <div className="team-minimal-tab-bar" role="tablist" aria-label="Team Views">
              <button 
                type="button"
                role="tab"
                aria-selected={teamViewTab === 'leadership'}
                className={`team-minimal-tab-btn ${teamViewTab === 'leadership' ? 'active' : ''}`}
                onClick={() => setTeamViewTab('leadership')}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                <span>Core Leadership</span>
              </button>
              <button 
                type="button"
                role="tab"
                aria-selected={teamViewTab === 'workforce'}
                className={`team-minimal-tab-btn ${teamViewTab === 'workforce' ? 'active' : ''}`}
                onClick={() => setTeamViewTab('workforce')}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
                <span>Whole Team &amp; Plant Photos</span>
                <span className="team-minimal-tab-badge">120+ In Action</span>
              </button>
            </div>
          </div>

          {teamViewTab === 'leadership' ? (
            /* Minimal 2-Column Showcase */
            <div className="team-minimal-grid">
              
              {/* Left: Founder Spotlight */}
              <div className="team-minimal-founder-card">
                <div className="team-minimal-founder-img-box">
                  <img 
                    src={founder.image} 
                    alt={founder.name} 
                    className="team-minimal-founder-img" 
                    style={{ objectPosition: founder.imgPosition || 'center 15%' }}
                  />
                  <div className="team-minimal-founder-badge">{founder.badge || 'CHIEF OPERATING OFFICER'}</div>
                </div>
                <div className="team-minimal-founder-details">
                  <h3 className="team-minimal-founder-name">{founder.name}</h3>
                  <div className="team-minimal-founder-tenure">{founder.tenure}</div>
                  <blockquote className="team-minimal-founder-quote">
                    "{founder.quote}"
                  </blockquote>
                  <p className="team-minimal-founder-bio">
                    {founder.bio}
                  </p>
                </div>
              </div>

              {/* Right: Key Engineering Leadership Pillars */}
              <div className="team-minimal-pillars-col">
                {leadershipPillars.map((pillar) => (
                  <div key={pillar.num} className="team-minimal-pillar-card">
                    <div className="team-minimal-pillar-left">
                      <div className="team-minimal-pillar-num">{pillar.num}</div>
                      {pillar.image && (
                        <img 
                          src={pillar.image} 
                          alt={pillar.name} 
                          className="team-minimal-pillar-avatar" 
                        />
                      )}
                    </div>
                    <div className="team-minimal-pillar-content">
                      <span className="team-minimal-pillar-role">{pillar.role}</span>
                      <h4 className="team-minimal-pillar-name">{pillar.name}</h4>
                      <p className="team-minimal-pillar-desc">
                        {expandedPillarNum === pillar.num ? pillar.fullBio : pillar.desc}
                      </p>
                      <div className="team-minimal-pillar-tags">
                        {pillar.tags.map((tag, idx) => (
                          <span key={idx} className="team-minimal-tag">{tag}</span>
                        ))}
                        <button 
                          type="button"
                          className="team-minimal-bio-toggle"
                          onClick={() => setExpandedPillarNum(expandedPillarNum === pillar.num ? null : pillar.num)}
                        >
                          {expandedPillarNum === pillar.num ? 'Show Less ↑' : 'Full Bio ↓'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ) : (
            /* Whole Team & Plant Workforce Grid */
            <div className="team-workforce-container">
              {/* Department Teams Section */}
              <div className="team-dept-section">
                <div className="team-dept-header">
                  <div className="team-dept-header-text">
                    <span className="team-dept-tag">OUR TEAMS ACROSS DEPARTMENTS</span>
                    <h3 className="team-dept-title">Sales, Accounts, Manufacturing &amp; Stores</h3>
                    <p className="team-dept-subtitle">
                      Every order is driven by professionals coordinating client requirements, accounting precision, shop-floor fabrication, and dispatch schedules.
                    </p>
                  </div>

                  {/* Filter Pills */}
                  <div className="team-dept-filter-bar" role="tablist">
                    <button 
                      type="button" 
                      className={`team-dept-filter-btn ${deptFilter === 'all' ? 'active' : ''}`}
                      onClick={() => setDeptFilter('all')}
                    >
                      All Members ({teamDepartmentMembers.length})
                    </button>
                    <button 
                      type="button" 
                      className={`team-dept-filter-btn ${deptFilter === 'sales' ? 'active' : ''}`}
                      onClick={() => setDeptFilter('sales')}
                    >
                      Sales &amp; BD (2)
                    </button>
                    <button 
                      type="button" 
                      className={`team-dept-filter-btn ${deptFilter === 'accounts' ? 'active' : ''}`}
                      onClick={() => setDeptFilter('accounts')}
                    >
                      Accounts &amp; Dispatch (2)
                    </button>
                    <button 
                      type="button" 
                      className={`team-dept-filter-btn ${deptFilter === 'manufacturing' ? 'active' : ''}`}
                      onClick={() => setDeptFilter('manufacturing')}
                    >
                      Manufacturing &amp; Stores (4)
                    </button>
                  </div>
                </div>

                {/* Department Member Cards Grid */}
                <div className="team-dept-grid">
                  {filteredDeptMembers.map((member) => (
                    <div key={member.id} className="team-dept-card">
                      <div className="team-dept-img-wrap">
                        <img 
                          src={member.image} 
                          alt={member.name} 
                          className="team-dept-img" 
                        />
                        <div className="team-dept-img-overlay"></div>
                        <span className="team-dept-badge">{member.deptLabel}</span>
                      </div>
                      <div className="team-dept-body">
                        <span className="team-dept-role">{member.role}</span>
                        <h4 className="team-dept-name">{member.name}</h4>
                        <p className="team-dept-desc">
                          {expandedDeptMemberId === member.id ? member.fullBio : member.desc}
                        </p>
                        <div className="team-dept-footer">
                          <div className="team-dept-tags">
                            {member.tags.slice(0, 2).map((tag, idx) => (
                              <span key={idx} className="team-minimal-tag">{tag}</span>
                            ))}
                          </div>
                          <button 
                            type="button"
                            className="team-minimal-bio-toggle"
                            onClick={() => setExpandedDeptMemberId(expandedDeptMemberId === member.id ? null : member.id)}
                          >
                            {expandedDeptMemberId === member.id ? 'Show Less ↑' : 'Full Bio ↓'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Plant Floor & Team Overview Banner */}
              <div className="team-workforce-panorama-card">
                <div className="team-workforce-panorama-img-wrap">
                  <img src={aboutHeroBg} alt="Jay AMBE 120+ Plant Workforce" className="team-workforce-panorama-img" />
                  <div className="team-workforce-panorama-gradient"></div>
                  <div className="team-workforce-panorama-content">
                    <span className="team-workforce-panorama-tag">SHOP FLOOR BROTHERHOOD &amp; CRAFTSMANSHIP</span>
                    <h3 className="team-workforce-panorama-title">120+ Fabricators, Fitters &amp; Quality Auditors in Kalol</h3>
                    <p className="team-workforce-panorama-desc">
                      Every single dairy tank, pasteurizer, and milk can leaving our factory is shaped by the dedicated hands of our on-site team. We maintain 100% full-time, ASME-trained personnel with zero casual subcontracting.
                    </p>
                  </div>
                </div>
              </div>

              <div className="team-workforce-grid">
                {workforceDivisions.map((div) => (
                  <div key={div.id} className="team-workforce-card">
                    <div className="team-workforce-img-wrap">
                      <img src={div.image} alt={div.title} className="team-workforce-img" />
                      <div className="team-workforce-img-overlay"></div>
                      <span className="team-workforce-headcount">{div.headcount}</span>
                    </div>
                    <div className="team-workforce-content">
                      <span className="team-workforce-badge">{div.badge}</span>
                      <h4 className="team-workforce-title">{div.title}</h4>
                      <p className="team-workforce-desc">{div.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Whole Team Summary Strip */}
              <div className="team-workforce-summary-strip">
                <div className="team-workforce-stat-item">
                  <div className="team-workforce-stat-num">120+</div>
                  <div className="team-workforce-stat-label">Full-Time Workforce</div>
                  <div className="team-workforce-stat-sub">Fitters, machinists & fabricators</div>
                </div>
                <div className="team-workforce-stat-item">
                  <div className="team-workforce-stat-num">18</div>
                  <div className="team-workforce-stat-label">ASME Sec IX Welders</div>
                  <div className="team-workforce-stat-sub">Argon TIG purging certified</div>
                </div>
                <div className="team-workforce-stat-item">
                  <div className="team-workforce-stat-num">8,400 m²</div>
                  <div className="team-workforce-stat-label">Shop Floor Operations</div>
                  <div className="team-workforce-stat-sub">GIDC Kalol, Gujarat Campus</div>
                </div>
                <div className="team-workforce-stat-item">
                  <div className="team-workforce-stat-num">100%</div>
                  <div className="team-workforce-stat-label">In-House Manufacturing</div>
                  <div className="team-workforce-stat-sub">From raw coil to dispatch</div>
                </div>
              </div>
            </div>
          )}

          {/* Minimal Bottom Trust Note */}
          <div className="team-minimal-footer-strip">
            <span className="team-minimal-footer-text">
              120+ Workforce • 18 Certified ASME TIG Welders • 8,400 m² GIDC Kalol Campus
            </span>
            <a href="/#inquiry" onClick={handleQuoteClick} className="team-minimal-footer-cta">
              Connect with Engineering Desk &rarr;
            </a>
          </div>

        </div>
      </section>

      {/* 11. Leadership, Values and Final Trust CTA */}
      <section className="about-reveal-section leadership-section" style={{ padding: '100px 0', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
        <div className="container-centered">
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <span className="text-label-caps accent-red" style={{ fontSize: '11px', letterSpacing: '0.12em', fontWeight: 700 }}>LEADERSHIP & VALUES</span>
            <h2 className="section-headline-lg" style={{ fontFamily: 'var(--font-headline)', fontSize: '34px', fontWeight: 700, marginTop: '8px' }}>
              Built on Engineering, Trust and Long-Term Relationships
            </h2>
          </div>

          <div className="grid-2col" style={{ alignItems: 'center', gap: '60px', marginBottom: '60px' }}>
            <div style={{ background: '#fbfaf7', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '16px', padding: '36px' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-red)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>DIRECTOR'S STATEMENT</span>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: 1.7, color: '#333333', fontStyle: 'italic', marginTop: '14px', marginBottom: '16px' }}>
                "We view every stainless-steel vessel we build as a long-term commitment to our client's operating success. Reliability is not just a marketing claim — it is engineered into the thickness of our steel, the smoothness of our welds, and our delivery promises."
              </p>
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#111111', display: 'block' }}>Jay AMBE Leadership Desk</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ borderLeft: '3px solid var(--color-red)', paddingLeft: '16px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#111111' }}>Engineering Responsibility</h4>
                <p style={{ fontSize: '13px', color: '#666666', marginTop: '4px', margin: 0 }}>Never compromising on material thickness or sanitary safety.</p>
              </div>

              <div style={{ borderLeft: '3px solid var(--color-red)', paddingLeft: '16px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#111111' }}>Manufacturing Integrity</h4>
                <p style={{ fontSize: '13px', color: '#666666', marginTop: '4px', margin: 0 }}>100% spectro testing and hydrostatic pressure verification.</p>
              </div>

              <div style={{ borderLeft: '3px solid var(--color-red)', paddingLeft: '16px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#111111' }}>Customer Commitment</h4>
                <p style={{ fontSize: '13px', color: '#666666', marginTop: '4px', margin: 0 }}>Fast engineering proposals and dedicated export support.</p>
              </div>

              <div style={{ borderLeft: '3px solid var(--color-red)', paddingLeft: '16px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#111111' }}>Continuous Improvement</h4>
                <p style={{ fontSize: '13px', color: '#666666', marginTop: '4px', margin: 0 }}>Adopting automated laser cutting & mirror finishing bays.</p>
              </div>
            </div>
          </div>

          <div style={{ background: '#0e0e0e', color: '#ffffff', borderRadius: '20px', padding: '50px', textAlign: 'center', maxWidth: '850px', margin: '0 auto' }}>
            <span className="text-label-caps accent-red" style={{ fontSize: '11px', letterSpacing: '0.12em', fontWeight: 700 }}>GET STARTED</span>
            <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: '28px', color: '#ffffff', margin: '12px 0' }}>
              Looking for a Reliable Stainless-Steel Equipment Manufacturing Partner?
            </h3>
            <p style={{ opacity: 0.85, fontSize: '15px', lineHeight: 1.6, marginBottom: '32px', maxWidth: '640px', margin: '0 auto 32px auto' }}>
              Share your application, capacity and technical requirements with our team.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <a href="/#inquiry" onClick={handleQuoteClick} className="vort-btn-primary" style={{ textDecoration: 'none' }}>
                Discuss Your Project &rarr;
              </a>
              <a href="/#inquiry" onClick={handleQuoteClick} className="vort-btn-secondary" style={{ textDecoration: 'none', background: '#ffffff', color: '#111111' }}>
                Request a Quote
              </a>
              <button 
                type="button"
                onClick={() => setProfileModalOpen(true)}
                className="vort-btn-secondary" 
                style={{ border: '1px solid rgba(255,255,255,0.3)', color: '#ffffff', background: 'transparent', cursor: 'pointer' }}
              >
                Download Company Profile &darr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY PROFILE MODAL */}
      {profileModalOpen && (
        <div className="catalogue-modal-overlay" onClick={() => setProfileModalOpen(false)}>
          <div className="catalogue-modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '580px', background: '#141414', border: '1px solid rgba(255,255,255,0.14)', color: '#ffffff', borderRadius: '18px', padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '18px' }}>
              <div>
                <span className="text-label-caps accent-red" style={{ fontSize: '11px', letterSpacing: '0.12em', fontWeight: 700 }}>CORPORATE OVERVIEW</span>
                <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: '22px', fontWeight: 700, color: '#ffffff', margin: '4px 0 0 0' }}>
                  Jay AMBE Industries Company Profile
                </h3>
              </div>
              <button 
                type="button" 
                onClick={() => setProfileModalOpen(false)}
                style={{ background: 'none', border: 'none', color: '#aaaaaa', fontSize: '22px', cursor: 'pointer', padding: '0 4px', lineHeight: 1 }}
              >
                ✕
              </button>
            </div>

            <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#cccccc', margin: '0 0 20px 0' }}>
              Official technical capability brief covering our 8,400 m² Kalol manufacturing infrastructure, ASME Section IX welding procedures, certified metallurgy (SS304 / SS316L), and global export portfolio.
            </p>

            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '16px', marginBottom: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', fontSize: '12.5px' }}>
                <div><span style={{ color: '#888888' }}>Facility Size:</span> <strong style={{ color: '#ffffff' }}>8,400 m² Complex</strong></div>
                <div><span style={{ color: '#888888' }}>Welding:</span> <strong style={{ color: '#ffffff' }}>ASME Sec IX Certified</strong></div>
                <div><span style={{ color: '#888888' }}>Materials:</span> <strong style={{ color: '#ffffff' }}>SS304 / SS316L Food-Grade</strong></div>
                <div><span style={{ color: '#888888' }}>Finishing:</span> <strong style={{ color: '#ffffff' }}>Ra &lt; 0.4 µm Mirror Buff</strong></div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button 
                type="button"
                onClick={() => {
                  window.print();
                }}
                className="vort-btn-primary" 
                style={{ flex: '1 1 180px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              >
                <span>Print / Save Dossier (PDF)</span>
                <span>&darr;</span>
              </button>
              <button 
                type="button"
                onClick={() => {
                  setProfileModalOpen(false);
                  navigate('/contact', {
                    state: {
                      enquiryType: 'Company Profile Request',
                      message: 'Requesting the comprehensive Jay AMBE Industries Corporate Dossier, equipment specification catalog, and client reference list.'
                    }
                  });
                }}
                className="vort-btn-secondary" 
                style={{ flex: '1 1 180px', border: '1px solid rgba(255,255,255,0.2)', color: '#ffffff', background: 'rgba(255,255,255,0.06)' }}
              >
                Request Full Dossier by Email &rarr;
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default AboutPage;
