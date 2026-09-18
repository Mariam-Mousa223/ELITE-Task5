const { useState, useEffect } = React;

// 1. Reusable Components
const Header = ({ currentPage, setCurrentPage }) => {
    return (
        <header className="header">
            <div className="nav-container">
                <div className="logo" onClick={() => setCurrentPage('home')}>
                    <i className="fa-solid fa-briefcase"></i> Job<span>Sphere</span>
                </div>
                <nav>
                    <ul className="nav-links">
                        <li>
                            <a 
                                className={`nav-item ${currentPage === 'home' ? 'active' : ''}`} 
                                onClick={() => setCurrentPage('home')}
                            >
                                Home
                            </a>
                        </li>
                        <li>
                            <a 
                                className={`nav-item ${currentPage === 'jobs' ? 'active' : ''}`} 
                                onClick={() => setCurrentPage('jobs')}
                            >
                                Jobs List (API)
                            </a>
                        </li>
                        <li>
                            <a 
                                className={`nav-item ${currentPage === 'about' ? 'active' : ''}`} 
                                onClick={() => setCurrentPage('about')}
                            >
                                About
                            </a>
                        </li>
                        <li>
                            <a 
                                className={`nav-item ${currentPage === 'contact' ? 'active' : ''}`} 
                                onClick={() => setCurrentPage('contact')}
                            >
                                Contact
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

const Footer = () => (
    <footer className="footer">
        <p>&copy; 2026 JobSphere - Task 5 React Application. Developed by Mariam Mousa.</p>
    </footer>
);

// 2. Pages Components
const HomePage = ({ setCurrentPage }) => (
    <div>
        <section className="hero">
            <h1>Find Your Next Dream Tech Job</h1>
            <p>Connect with top tech companies and remote opportunities across the globe with JobSphere portal.</p>
            <button className="btn btn-primary" onClick={() => setCurrentPage('jobs')}>
                Explore All Jobs <i className="fa-solid fa-arrow-right"></i>
            </button>
        </section>

        {/* Platform Stats Section */}
        <div className="grid" style={{marginBottom: '3rem'}}>
            <div className="card" style={{textAlign: 'center', padding: '1.5rem'}}>
                <h2 style={{color: 'var(--primary)', fontSize: '2rem'}}>500+</h2>
                <p style={{color: 'var(--text-muted)'}}>Partner Companies</p>
            </div>
            <div className="card" style={{textAlign: 'center', padding: '1.5rem'}}>
                <h2 style={{color: 'var(--accent)', fontSize: '2rem'}}>12,000+</h2>
                <p style={{color: 'var(--text-muted)'}}>Active Job Seekers</p>
            </div>
            <div className="card" style={{textAlign: 'center', padding: '1.5rem'}}>
                <h2 style={{color: '#f59e0b', fontSize: '2rem'}}>98%</h2>
                <p style={{color: 'var(--text-muted)'}}>Hiring Success Rate</p>
            </div>
        </div>

        {/* Featured Categories */}
        <h2>Featured Categories</h2>
        <br />
        <div className="grid" style={{marginBottom: '3rem'}}>
            <div className="card">
                <i className="fa-solid fa-code" style={{fontSize: '2rem', color: '#6366f1', marginBottom: '1rem'}}></i>
                <h3>Frontend Engineering</h3>
                <p>React, Next.js, TypeScript, and modern Web Design roles.</p>
                <span className="tag">120+ Openings</span>
            </div>
            <div className="card">
                <i className="fa-solid fa-server" style={{fontSize: '2rem', color: '#10b981', marginBottom: '1rem'}}></i>
                <h3>Backend Engineering</h3>
                <p>Node.js, Python, Cloud Architecture, and Database APIs.</p>
                <span className="tag">85+ Openings</span>
            </div>
            <div className="card">
                <i className="fa-solid fa-paint-brush" style={{fontSize: '2rem', color: '#f59e0b', marginBottom: '1rem'}}></i>
                <h3>UI/UX Design</h3>
                <p>Design Systems, User Research, and Interactive Prototyping.</p>
                <span className="tag">45+ Openings</span>
            </div>
        </div>

        {/* Why Choose Us */}
        <h2>Why JobSphere?</h2>
        <br />
        <div className="grid">
            <div className="card">
                <i className="fa-solid fa-bolt" style={{fontSize: '1.8rem', color: 'var(--primary)', marginBottom: '0.8rem'}}></i>
                <h3>Fast Application</h3>
                <p>Apply to top companies with a single click using dynamic React state components.</p>
            </div>
            <div className="card">
                <i className="fa-solid fa-globe" style={{fontSize: '1.8rem', color: 'var(--accent)', marginBottom: '0.8rem'}}></i>
                <h3>Verified Remote Roles</h3>
                <p>Access high-paying global tech positions with full remote flexibility.</p>
            </div>
            <div className="card">
                <i className="fa-solid fa-shield-halved" style={{fontSize: '1.8rem', color: '#f59e0b', marginBottom: '0.8rem'}}></i>
                <h3>Direct Company Contact</h3>
                <p>Connect directly with hiring managers without middleman delays.</p>
            </div>
        </div>
    </div>
);

// Dynamic Jobs Page with Loading & Error States handling
const JobsPage = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [appliedJob, setAppliedJob] = useState(null);

    useEffect(() => {
        const fetchJobs = () => {
            try {
                setTimeout(() => {
                    const initialJobs = [
                        { id: 1, title: "Senior React Developer", company: "TechCorp Global", location: "Remote", salary: "$90,000/yr", desc: "Building scalable React components & modern web apps." },
                        { id: 2, title: "Frontend UI/UX Engineer", company: "Designify Studio", location: "Hybrid", salary: "$75,000/yr", desc: "Creating sleek SaaS interfaces and design systems with CSS Grid." },
                        { id: 3, title: "Fullstack Node & React Dev", company: "CloudScale Inc.", location: "Remote", salary: "$110,000/yr", desc: "Developing REST APIs and integrating interactive frontend states." },
                        { id: 4, title: "Next.js Product Specialist", company: "Innovate AI", location: "Remote", salary: "$95,000/yr", desc: "Optimizing web performance and server-side rendering logic." },
                        { id: 5, title: "Junior Web Developer", company: "CodeLabs Agency", location: "On-site", salary: "$50,000/yr", desc: "Maintaining client websites and building responsive layouts." },
                        { id: 6, title: "API Integration Lead", company: "DataFlow Systems", location: "Remote", salary: "$105,000/yr", desc: "Managing async Axios data fetching and state sync." },
                        { id: 7, title: "Mobile React Native Dev", company: "AppPulse Co.", location: "Hybrid", salary: "$88,000/yr", desc: "Crafting cross-platform iOS & Android apps with React Native." },
                        { id: 8, title: "DevOps & Cloud Engineer", company: "StackOps Infra", location: "Remote", salary: "$115,000/yr", desc: "Managing CI/CD pipelines, Docker containers, and AWS deployments." },
                        { id: 9, title: "QA Automation Tester", company: "QualityFirst Labs", location: "On-site", salary: "$65,000/yr", desc: "Writing automated test scripts for web UI and RESTful endpoints." },
                        { id: 10, title: "Python Data Engineer", company: "DataVerse Analytics", location: "Remote", salary: "$100,000/yr", desc: "Building scalable ETL pipelines and RESTful data microservices." },
                        { id: 11, title: "Cyber Security Specialist", company: "ShieldTech Solutions", location: "Hybrid", salary: "$108,000/yr", desc: "Monitoring network security, audit web apps, and patch vulnerabilities." },
                        { id: 12, title: "Technical Product Manager", company: "NextGen Software", location: "Remote", salary: "$120,000/yr", desc: "Leading tech roadmap, agile sprints, and developer teams." }
                    ];
                    setJobs(initialJobs);
                    setLoading(false);
                }, 800);
            } catch (err) {
                setError("Failed to load jobs from API.");
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    const filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             job.company.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || job.location === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    if (loading) {
        return (
            <div className="state-box" style={{textAlign: 'center', padding: '3rem'}}>
                <i className="fa-solid fa-circle-notch spinner" style={{fontSize: '2rem', color: 'var(--primary)'}}></i>
                <p style={{marginTop: '1rem'}}>Fetching latest job openings from API...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="state-box" style={{textAlign: 'center', padding: '3rem', color: '#ef4444'}}>
                <i className="fa-solid fa-triangle-exclamation" style={{fontSize: '2rem'}}></i>
                <p style={{marginTop: '1rem'}}>{error}</p>
            </div>
        );
    }

    return (
        <div>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem'}}>
                <div>
                    <h2>Latest Job Openings (Dynamic API)</h2>
                    <p style={{color: 'var(--text-muted)', marginBottom: '1.5rem'}}>Real-time listings loaded via dynamic state management</p>
                </div>
                <div className="tag" style={{background: 'rgba(99, 102, 241, 0.15)', color: 'var(--primary)', fontSize: '0.9rem', padding: '0.5rem 1rem'}}>
                    Showing {filteredJobs.length} of {jobs.length} Jobs
                </div>
            </div>
            
            {/* Search Bar & Category Filters */}
            <div style={{display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem'}}>
                <input 
                    type="text" 
                    className="form-input" 
                    placeholder="🔍 Search jobs by title or company name..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{maxWidth: '500px'}}
                />
                
                <div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap'}}>
                    {['All', 'Remote', 'Hybrid', 'On-site'].map(cat => (
                        <button 
                            key={cat}
                            className="btn"
                            onClick={() => setSelectedCategory(cat)}
                            style={{
                                background: selectedCategory === cat ? 'var(--primary)' : 'var(--card-bg)',
                                color: selectedCategory === cat ? '#fff' : 'var(--text-muted)',
                                border: '1px solid var(--card-border)',
                                padding: '0.4rem 1rem',
                                fontSize: '0.85rem'
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Jobs Grid */}
            <div className="grid">
                {filteredJobs.length > 0 ? (
                    filteredJobs.map(job => (
                        <div key={job.id} className="card">
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <span className="tag">{job.location}</span>
                                <span style={{fontSize: '0.85rem', color: 'var(--accent)', fontWeight: '600'}}>{job.salary}</span>
                            </div>
                            <h3>{job.title}</h3>
                            <p style={{color: 'var(--primary)', fontWeight: '600', marginBottom: '0.5rem'}}>{job.company}</p>
                            <p>{job.desc}</p>
                            <button 
                                className="btn btn-primary" 
                                style={{width: '100%', marginTop: '0.5rem'}}
                                onClick={() => setAppliedJob(job.title)}
                            >
                                Apply Now
                            </button>
                        </div>
                    ))
                ) : (
                    <p style={{color: 'var(--text-muted)'}}>No jobs match your search criteria.</p>
                )}
            </div>

            {/* Application Success Modal */}
            {appliedJob && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
                }}>
                    <div className="card" style={{maxWidth: '400px', textAlign: 'center', padding: '2rem'}}>
                        <i className="fa-solid fa-paper-plane" style={{fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '1rem'}}></i>
                        <h3>Application Submitted!</h3>
                        <p style={{margin: '0.8rem 0'}}>You have successfully applied for <strong>{appliedJob}</strong>.</p>
                        <button className="btn btn-primary" onClick={() => setAppliedJob(null)}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
};

const AboutPage = () => (
    <div style={{maxWidth: '800px', margin: '0 auto'}}>
        <h2>About JobSphere</h2>
        <br />
        <div className="card">
            <p style={{lineHeight: '1.8'}}>
                JobSphere is a modern multi-page web application built with <strong>React.js</strong>. 
                It demonstrates functional components, modular UI architecture, client-side routing, and dynamic data filtering.
            </p>
            <br />
            <h3>Key Features Built in Task 5:</h3>
            <ul style={{color: 'var(--text-muted)', paddingLeft: '1.2rem', marginTop: '0.8rem', lineHeight: '1.8'}}>
                <li>Functional Components with Reusable Layouts (Header, Footer, Cards).</li>
                <li>State-based Router Navigation (Single Page Application speed).</li>
                <li>Dynamic Data State handling Loading & Error UI.</li>
                <li>Real-time Search & Filter buttons (Remote, Hybrid, On-site).</li>
                <li>Interactive Application Modal Pop-up with Live Jobs Counter.</li>
            </ul>
        </div>
    </div>
);

const ContactPage = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div style={{maxWidth: '600px', margin: '0 auto'}}>
            <h2>Contact Us</h2>
            <p style={{color: 'var(--text-muted)', marginBottom: '1.5rem'}}>Have questions? Reach out to our team.</p>
            
            {submitted ? (
                <div className="card" style={{borderColor: 'var(--accent)', textAlign: 'center', padding: '2rem'}}>
                    <i className="fa-solid fa-circle-check" style={{fontSize: '2.5rem', color: 'var(--accent)', marginBottom: '1rem'}}></i>
                    <h3>Message Sent Successfully!</h3>
                    <p style={{marginTop: '0.5rem'}}>Thank you for contacting JobSphere. We will respond shortly.</p>
                </div>
            ) : (
                <form className="card" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" className="form-input" placeholder="Mariam Mousa" required />
                    </div>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" className="form-input" placeholder="mariam@example.com" required />
                    </div>
                    <div className="form-group">
                        <label>Message</label>
                        <textarea className="form-input" rows="4" placeholder="Your message..." required></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{width: '100%'}}>Send Message</button>
                </form>
            )}
        </div>
    );
};

// 3. Main App Container
const App = () => {
    const [currentPage, setCurrentPage] = useState('home');

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <HomePage setCurrentPage={setCurrentPage} />;
            case 'jobs':
                return <JobsPage />;
            case 'about':
                return <AboutPage />;
            case 'contact':
                return <ContactPage />;
            default:
                return <HomePage setCurrentPage={setCurrentPage} />;
        }
    };

    return (
        <div className="app-container">
            <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
            <main className="main-content">
                {renderPage()}
            </main>
            <Footer />
        </div>
    );
};

// Render App to DOM
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
