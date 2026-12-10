import React, { useMemo, useState } from 'react';
import { Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { BookOpen, Menu, X, Search, Mail, Phone, MapPin, LogOut, User, ArrowRight, BookMarked } from 'lucide-react';
import { books } from './books.js';

function getUser() {
  try { return JSON.parse(localStorage.getItem('openshelf_current_user')); }
  catch { return null; }
}

function Header() {
  const [user, setUser] = useState(getUser());
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  function logout() {
    localStorage.removeItem('openshelf_current_user');
    setUser(null);
    setOpen(false);
    navigate('/');
  }
  return <header className="header">
    <div className="nav-wrap">
      <Link className="brand" to="/"><span className="brand-icon"><BookOpen size={21}/></span>OpenShelf</Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'nav-links show' : 'nav-links'} onClick={() => setOpen(false)}>
        <NavLink to="/">Home</NavLink><NavLink to="/books">Books</NavLink><NavLink to="/novels">Novels</NavLink>
        <NavLink to="/about">About</NavLink><NavLink to="/contact">Contact</NavLink>
        {user ? <><span className="nav-user"><User size={15}/> {user.name}</span><button className="nav-login" onClick={logout}><LogOut size={15}/> Logout</button></>
          : <><Link className="nav-login" to="/login">Login</Link><Link className="nav-register" to="/register">Register</Link></>}
      </nav>
    </div>
  </header>;
}

function Footer() {
  return <footer className="footer"><div className="footer-inner">
    <div><Link className="brand footer-brand" to="/"><span className="brand-icon"><BookOpen size={20}/></span>OpenShelf</Link><p>A simple place to discover stories and learn something new.</p></div>
    <div className="footer-links"><Link to="/books">Browse books</Link><Link to="/about">About us</Link><Link to="/contact">Contact us</Link></div>
    <small>© 2026 OpenShelf. Academic demonstration project. V2</small>
  </div></footer>;
}

function BookCard({ book }) {
  return <article className="book-card">
    <div className={`book-cover ${book.color}`}><BookOpen size={38}/><span>OPENSHELF COLLECTION</span><strong>{book.title}</strong><small>{book.author}</small></div>
    <div className="book-info"><span className="tag">{book.category}</span><h3>{book.title}</h3><p>By {book.author}</p><Link className="read-link" to={`/read/${book.id}`}>Read book <ArrowRight size={15}/></Link></div>
  </article>;
}

function Home() {
  return <>
    <section className="hero"><div className="hero-inner"><div className="hero-copy">
      <span className="eyebrow">WELCOME TO OPENSHELF</span><h1>Discover a world<br/>of <em>great stories.</em></h1>
      <p>Explore books, enjoy interesting stories and make reading part of your everyday life. Your next favourite book is waiting.</p>
      <div className="hero-actions"><Link className="btn primary" to="/books">Explore books <ArrowRight size={17}/></Link><Link className="btn outline" to="/about">Learn more</Link></div>
      <div className="hero-note"><BookOpen size={17}/> Read. Learn. Grow.</div>
    </div><div className="hero-art"><div className="art-circle"></div><div className="art-book book-one"><span>THE ART OF</span><b>READING</b><small>Knowledge for life</small></div><div className="art-book book-two"><span>OPEN YOUR</span><b>IMAGINATION</b><small>Stories that inspire</small></div><div className="art-book book-three"><span>LEARN</span><b>SOMETHING<br/>NEW</b><small>Every day</small></div><div className="art-label">A library for everyone ✦</div></div></div></section>
    <section className="section"><div className="section-heading"><div><span className="eyebrow">YOUR NEXT READ</span><h2>Featured books</h2><p>A few good places to start your reading journey.</p></div><Link className="text-link" to="/books">View all books <ArrowRight size={16}/></Link></div>
      <div className="book-grid">{books.slice(0,3).map(book => <BookCard key={book.id} book={book}/>)}</div>
    </section>
    <section className="quote-band"><BookOpen size={30}/><p>“A reader lives a thousand lives before he dies.”</p><span>— A thought for every reader</span></section>
  </>;
}

function BooksPage({ novelsOnly = false }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const source = novelsOnly ? books.filter(b => ['Novel','Romance','Adventure','Fiction'].includes(b.category)) : books;
  const categories = ['All', ...new Set(source.map(b => b.category))];
  const filtered = useMemo(() => source.filter(b => (category === 'All' || b.category === category) && `${b.title} ${b.author}`.toLowerCase().includes(search.toLowerCase())), [search, category, novelsOnly]);
  return <main className="page section"><div className="page-heading"><span className="eyebrow">{novelsOnly ? 'FICTION & STORIES' : 'THE COLLECTION'}</span><h1>{novelsOnly ? 'Explore our novels' : 'Browse the library'}</h1><p>{novelsOnly ? 'Find an interesting story and settle in for a good read.' : 'Discover learning materials, stories and books for curious minds.'}</p></div>
    <div className="filter-row"><div className="search-box"><Search size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by title or author..."/></div><select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by category">{categories.map(c => <option key={c}>{c}</option>)}</select></div>
    {filtered.length ? <div className="book-grid">{filtered.map(book => <BookCard key={book.id} book={book}/>)}</div> : <div className="empty-state">No books found. Try another search.</div>}
  </main>;
}

function ReadBook() {
  const { id } = useParams();
  const book = books.find(b => b.id === Number(id));
  if (!book) return <main className="section empty-state"><h2>Book not found</h2><Link to="/books" className="text-link">Return to books</Link></main>;
  return <main className="reader-wrap"><Link to="/books" className="back-link">← Back to books</Link><article className="reader">
    <span className="tag">{book.category} · {book.year}</span><h1>{book.title}</h1><p className="reader-author">By {book.author}</p><div className="reader-rule"></div><p className="reader-description">{book.description}</p><div className="reader-content">{book.content.split('\n\n').map((p,i) => <p key={i}>{p}</p>)}</div>
    <div className="reader-end">— End of sample reading —</div><Link className="btn primary" to="/books">Explore more books</Link>
  </article></main>;
}

function About() {
  return <main className="section page"><div className="page-heading"><span className="eyebrow">OUR STORY</span><h1>About OpenShelf</h1><p>Making reading simple, welcoming and accessible.</p></div><div className="about-layout"><div className="about-icon"><BookMarked size={72}/><span>READ MORE. KNOW MORE.</span></div><div className="about-copy"><h2>A small library with a big idea.</h2><p>OpenShelf is an academic online library project designed to give readers a simple place to discover books and read sample content online.</p><p>Our goal is to encourage reading, support learning and make useful reading materials easy to explore through a clear and friendly website.</p><h3>Our mission</h3><p>To make knowledge and enjoyable reading experiences more accessible to everyone.</p><h3>Our vision</h3><p>A community where curiosity and lifelong learning are encouraged.</p></div></div></main>;
}

function Contact() {
  const [form, setForm] = useState({name:'', email:'', message:''});
  const [sent, setSent] = useState(false);
  function submit(e) {
    e.preventDefault();
    const messages = JSON.parse(localStorage.getItem('openshelf_messages') || '[]');
    messages.push({...form, date: new Date().toISOString()});
    localStorage.setItem('openshelf_messages', JSON.stringify(messages));
    setSent(true); setForm({name:'',email:'',message:''});
  }
  return <main className="section page"><div className="page-heading"><span className="eyebrow">GET IN TOUCH</span><h1>Contact us</h1><p>Have a question or suggestion? We would love to hear from you.</p></div><div className="contact-layout"><div className="contact-details"><h2>Let's talk about books.</h2><p>Send us a message using the form. This academic demo stores your message in this browser only.</p><div className="contact-item"><Mail/><span><b>Email</b><small>gislmusabyemariya@gmail.com</small></span></div><div className="contact-item"><Phone/><span><b>Phone</b><small>+250791 977 126</small></span></div><div className="contact-item"><MapPin/><span><b>Location</b><small>Rwanda</small></span></div></div><form className="form-card" onSubmit={submit}>{sent && <div className="success-msg">Thank you! Your message has been saved in this browser.</div>}<label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label><label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label><label>Your message<textarea required rows="5" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Write your message..."/></label><button className="btn primary" type="submit">Send message <ArrowRight size={16}/></button></form></div></main>;
}

function AuthPage({ register = false, onAuth }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({name:'',email:'',password:''});
  const [error,setError] = useState('');
  function submit(e) {
    e.preventDefault(); setError('');
    const users = JSON.parse(localStorage.getItem('openshelf_users') || '[]');
    if (register) {
      if (users.some(u => u.email.toLowerCase() === form.email.toLowerCase())) { setError('An account with this email already exists.'); return; }
      users.push(form); localStorage.setItem('openshelf_users', JSON.stringify(users));
    } else {
      const found = users.find(u => u.email.toLowerCase() === form.email.toLowerCase() && u.password === form.password);
      if (!found) { setError('Incorrect email or password. Please register first.'); return; }
      form.name = found.name;
    }
    const user = {name: form.name, email: form.email};
    localStorage.setItem('openshelf_current_user', JSON.stringify(user));
    onAuth(user); navigate('/');
  }
  return <main className="auth-wrap"><div className="auth-card"><div className="auth-icon"><BookOpen size={28}/></div><span className="eyebrow">{register ? 'JOIN OUR COMMUNITY' : 'WELCOME BACK'}</span><h1>{register ? 'Create an account' : 'Sign in'}</h1><p>{register ? 'Register to become part of the OpenShelf reading community.' : 'Enter your details to access your account.'}</p>{error && <div className="error-msg">{error}</div>}<form onSubmit={submit}>{register && <label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your full name"/></label>}<label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label><label>Password<input required minLength="4" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="At least 4 characters"/></label><button className="btn primary full" type="submit">{register ? 'Create account' : 'Login'} <ArrowRight size={16}/></button></form><div className="auth-switch">{register ? 'Already have an account?' : "Don't have an account?"} <Link to={register ? '/login' : '/register'}>{register ? 'Login' : 'Register'}</Link></div><small className="demo-note">Academic demo only: account details are stored in this browser, not on a secure server.</small></div></main>;
}

export default function App() {
  const [user,setUser] = useState(getUser());
  return <><Header/><Routes>
    <Route path="/" element={<Home/>}/><Route path="/books" element={<BooksPage/>}/><Route path="/novels" element={<BooksPage novelsOnly/>}/>
    <Route path="/read/:id" element={<ReadBook/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/>
    <Route path="/login" element={<AuthPage onAuth={setUser}/>}/><Route path="/register" element={<AuthPage register onAuth={setUser}/>}/>
    <Route path="*" element={<main className="section empty-state"><h1>Page not found</h1><Link to="/">Go home</Link></main>}/>
  </Routes><Footer/></>;
}