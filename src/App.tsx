import { useState, useEffect } from 'react';
import { useSpring, animated } from '@react-spring/web';
import './App.css';
import { auth, db } from './firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut as firebaseSignOut } from 'firebase/auth';
import { collection, query, orderBy, getDocs, addDoc, deleteDoc, doc, getDoc, setDoc } from 'firebase/firestore';
import img1 from './assets/img/img1.jpg';
import img2 from './assets/img/img2.jpg';
// @ts-ignore - Utilisé dans SearchResultsPage
import searchData from './data.json';

// Import branch images
import f1Img from './assets/img/f1.png';
import f2Img from './assets/img/f2.jpg';
import f3Img from './assets/img/f3.jpg';
import f4Img from './assets/img/f4.jpg';
import f5Img from './assets/img/f5.jpg';
import f6Img from './assets/img/f6.jpg';
import miseImg from './assets/img/mise.jpg';
import cmaImg from './assets/img/cma.jpg';
import mehbImg from './assets/img/mehb.jpg';
import ihImg from './assets/img/ih.jpg';
import eImg from './assets/img/e.jpg';
import memImg from './assets/img/mem.jpg';

// Import gallery images
import gal1 from './assets/img/1771659934487.jpg';
import gal2 from './assets/img/1771659956599.jpg';
import gal3 from './assets/img/1771659968638.jpg';
import gal4 from './assets/img/1771659980370.jpg';
import gal5 from './assets/img/1771660028344.jpg';
import gal6 from './assets/img/1771660035743.jpg';
import gal7 from './assets/img/1771660040546.jpg';
import gal8 from './assets/img/1771660046540.jpg';
import gal9 from './assets/img/1771660051956.jpg';
import gal10 from './assets/img/1771660055174.jpg';
import gal11 from './assets/img/1771660064878.jpg';
import gal12 from './assets/img/1771660190484.jpg';
import gal13 from './assets/img/1771660202541.jpg';
import gal14 from './assets/img/1771660208937.jpg';
import gal15 from './assets/img/1771660213971.jpg';
import gal16 from './assets/img/1771660222843.jpg';
import logoImg from './assets/img/logo.jpg';


// SVG Icons
const IconSearch = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>;
const IconMenu = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>;
const IconMail = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>;
const IconPhone = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
const IconMap = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>;
const IconChevronRight = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>;
const IconClose = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>;
const IconUser = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>;
const IconLogout = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>;

const industryFilieres = [
  { code: 'F1', title: 'Construction Mécanique', image: f1Img, desc: 'Techniciens spécialisés dans la conception, la modélisation et la production de pièces mécaniques (F1-Fabrication).' },
  { code: 'F2', title: 'Électronique', image: f2Img, desc: 'Génie électronique : étude des composants, circuits et systèmes pour le traitement de signaux.' },
  { code: 'F3', title: 'Électrotechnique', image: f3Img, desc: 'Installation, raccordement et maintenance d’équipements électriques (bâtiments et usines).' },
  { code: 'F4', title: 'Génie Civil', image: f4Img, desc: 'Techniciens spécialisés dans la construction, le bâtiment et les travaux publics (F4-BA/BE/TP).' },
  { code: 'F5', title: 'Froid et Climatisation', image: f5Img, desc: 'spécialistes de la conception, de l’installation et de la maintenance des systèmes frigorifiques.' },
  { code: 'F6', title: 'Génie Chimique', image: f6Img, desc: 'Chimie industrielle, cosmétique et pétrolière (F6-BIPE/COPH/MIPE).' },
  { code: 'MISE', title: 'MISE', image: miseImg, desc: 'Maintenance et Installation des Systèmes Electronique de sécurité (vidéosurveillance, alarmes).' },
  { code: 'CMA', title: 'Construction Automobile', image: cmaImg, desc: 'Maintenance et réparation de véhicules de tourisme (MVT).' },
  { code: 'MEHB', title: 'MEHB', image: mehbImg, desc: 'Maintenance des Équipements Hospitaliers et Biomédicaux.' },
  { code: 'IH', title: 'Industrie d’Habillement', image: ihImg, desc: 'Professionnels qualifiés pour la fabrication de vêtements et le prêt-à-porter (Stylisme/Modélisme).' },
  { code: 'E', title: 'Série E', image: eImg, desc: 'Mathématiques et Techniques orientées construction mécanique et électronique d’excellence.' },
  { code: 'MEM', title: 'Maintenance Électro-Mécanique', image: memImg, desc: 'Entretien, diagnostic et réparation d’équipements combinant systèmes électriques et mécaniques.' },
];

const commercialFilieres = [
  { code: 'STT', title: 'STT', image: img1, desc: 'Sciences et Technologies du Tertiaire : gestion, commerce et secrétariat spécialisé.' },
  { code: 'CG', title: 'Comptabilité', image: img2, desc: 'Comptabilité et Gestion des entreprises du secteur tertiaire.' },
];

// --- Sub-components moved outside to stabilize HMR ---

const Counter = ({ target, suffix = "" }: { target: number, suffix?: string }) => {
  const { number } = useSpring({
    from: { number: 0 },
    to: { number: target },
    config: { mass: 1, tension: 20, friction: 10 },
    delay: 500,
  });

  return (
    <animated.span>
      {number.to((n) => `${Math.floor(n).toLocaleString()}${suffix}`)}
    </animated.span>
  );
};

const AuthModal = ({ showAuth, setShowAuth, loginData, setLoginData, registerData, setRegisterData, handleLogin, handleRegister, isLoading }: any) => {
  if (!showAuth) return null;
  return (
    <div className="auth-overlay" onClick={() => setShowAuth(null)}>
      <div className="auth-card glass fade-in-up" onClick={e => e.stopPropagation()}>
        <button className="auth-close" onClick={() => setShowAuth(null)}><IconClose /></button>

        {showAuth === 'login' ? (
          <div className="auth-form-container">
            <h2>Bon retour parmis nous</h2>
            <p>Connectez-vous pour accéder à votre espace.</p>
            <form className="auth-form" onSubmit={handleLogin}>
              <div className="input-group">
                <label>Email</label>
                <input type="email" placeholder="votre@email.com" required value={loginData.email} onChange={e => setLoginData({ ...loginData, email: e.target.value })} />
              </div>
              <div className="input-group">
                <label>Mot de passe</label>
                <input type="password" placeholder="••••••••" required value={loginData.password} onChange={e => setLoginData({ ...loginData, password: e.target.value })} />
              </div>
              <button type="submit" className="btn-primary-glow" disabled={isLoading}>
                {isLoading ? <span className="btn-loader"></span> : "Se connecter"}
              </button>
            </form>
            <p className="auth-switch">Pas encore de compte ? <span onClick={() => setShowAuth('register')}>S'inscrire</span></p>
          </div>
        ) : (
          <div className="auth-form-container">
            <h2>Rejoindre le LTB</h2>
            <p>Créez votre compte en quelques secondes.</p>
            <form className="auth-form" onSubmit={handleRegister}>
              <div className="input-group">
                <label>Email</label>
                <input type="email" placeholder="votre@email.com" required value={registerData.email} onChange={e => setRegisterData({ ...registerData, email: e.target.value })} />
              </div>
              <div className="input-row">
                <div className="input-group">
                  <label>Téléphone</label>
                  <input type="tel" placeholder="+237 ..." required value={registerData.phone} onChange={e => setRegisterData({ ...registerData, phone: e.target.value })} />
                </div>
                <div className="input-group">
                  <label>Status</label>
                  <select value={registerData.status} onChange={e => setRegisterData({ ...registerData, status: e.target.value })}>
                    <option value="eleve">Élève</option>
                    <option value="parent">Parent</option>
                    <option value="enseignant">Enseignant</option>
                    <option value="surveillant">Surveillant</option>
                  </select>
                </div>
              </div>
              <div className="input-group">
                <label>Mot de passe</label>
                <input type="password" placeholder="••••••••" required value={registerData.password} onChange={e => setRegisterData({ ...registerData, password: e.target.value })} />
              </div>
              <button type="submit" className="btn-primary-glow" disabled={isLoading}>
                {isLoading ? <span className="btn-loader"></span> : "S'inscrire"}
              </button>
            </form>
            <p className="auth-switch">Déjà inscrit ? <span onClick={() => setShowAuth('login')}>Se connecter</span></p>
          </div>
        )}
      </div>
    </div>
  );
};

const HomePage = ({ navigate, setShowAuth }: any) => {
  const [localSlide, setLocalSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLocalSlide(prev => (prev === 0 ? 1 : 0));
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-wrapper">
      <section className="hero-main">
        <div className="hero-bg-slideshow">
          <div className={`slide slide-1 ${localSlide === 0 ? 'active' : ''}`} style={{ backgroundImage: `url(${img1})` }}></div>
          <div className={`slide slide-2 ${localSlide === 1 ? 'active' : ''}`} style={{ backgroundImage: `url(${img2})` }}></div>
        </div>
        <div className="hero-overlay-dark"></div>
        <div className="container hero-content-v2">
          <div className="hero-text-anim">
            <span className="badge-premium">Lycée Technique de Bafoussam</span>
            <h1 className="main-title">L'Excellence <br /><span>Technologique</span> au Sommet</h1>
            <p className="main-subtext">Une institution de référence formant les leaders de l'industrie camerounaise de demain. Savoir-faire, Innovation et Rigueur.</p>
            <div className="btn-stack">
              <button className="btn-primary-glow-lg" onClick={() => navigate('formations')}>Nos Filières <IconChevronRight /></button>
              <button className="btn-glass-lg" onClick={() => setShowAuth('register')}>Comment s'inscrire au concours ?</button>
            </div>
          </div>
          <div className="hero-stats-glass glass">
            <div className="mini-stat"><Counter target={5000} suffix="" /><p>Élèves</p></div>
            <div className="mini-stat"><Counter target={70} suffix="%" /><p>Réussite</p></div>
          </div>
        </div>
      </section>

      <section className="why-us padding-v">
        <div className="container">
          <div className="section-header-center" style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="badge-premium">Valeurs</span>
            <h2 style={{ fontSize: '3.5rem', marginBottom: '15px' }}>Pourquoi choisir le <span className="text-primary">LTB</span> ?</h2>
            <p style={{ color: 'var(--text-m)', fontSize: '1.2rem' }}>Une éducation d'excellence ancrée dans la pratique et l'innovation.</p>
          </div>
          <div className="why-grid">
            <div className="why-card glass">
              <div className="why-icon">🏗️</div>
              <h3>Expertise Technique</h3>
              <p>Des ateliers équipés des technologies industrielles les plus récentes pour une immersion totale.</p>
            </div>
            <div className="why-card glass">
              <div className="why-icon">🎓</div>
              <h3>Corps Enseignant Qualifié</h3>
              <p>Des ingénieurs et techniciens pédagogues dévoués à la réussite de chaque élève.</p>
            </div>
            <div className="why-card glass">
              <div className="why-icon">🤝</div>
              <h3>Insertion Professionnelle</h3>
              <p>Partenariats avec les entreprises locales pour faciliter les stages et l'accès à l'emploi.</p>
            </div>
            <div className="why-card glass">
              <div className="why-icon">🏆</div>
              <h3>Résultats d'Excellence</h3>
              <p>Un taux de réussite constant et une reconnaissance nationale de nos diplômes.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="grid-3">
            <div className="feature-card glass">
              <div className="icon-box">📚</div>
              <h3>Programmes Modernes</h3>
              <p>Des cursus révisés pour coller aux réalités du marché de l'emploi technologique.</p>
            </div>
            <div className="feature-card glass">
              <div className="icon-box">🏗️</div>
              <h3>Ateliers de Pointe</h3>
              <p>Des équipements industriels réels pour une pratique intensive dès la première année.</p>
            </div>
            <div className="feature-card glass">
              <div className="icon-box">👨‍🏫</div>
              <h3>Corps Enseignant</h3>
              <p>Des experts passionnés dévoués à la transmission des compétences et des valeurs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="formations-preview">
        <div className="container">
          <div className="section-head-flex">
            <div>
              <span className="text-secondary">Nos Filières</span>
              <h2>Domaines de <span className="text-primary">Spécialisation</span></h2>
            </div>
          </div>
          <div className="f-grid-v2">
            {[...industryFilieres, ...commercialFilieres].slice(0, 6).map(f => (
              <div key={f.code} className="f-card-v2 glass">
                <span className="code-badge">{f.code}</span>
                <div className="f-icon-container">
                  <img src={f.image} alt={f.title} className="f-image-thumbnail" />
                </div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
                <div className="btn-details" style={{ cursor: 'pointer' }} onClick={() => navigate('formations')}>Détails <IconChevronRight /></div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <button className="btn-primary-glow" onClick={() => navigate('formations')}>Voir toutes les filières →</button>
          </div>
        </div>
      </section>
    </div>
  );
};

const AboutPage = () => (
  <div className="page-standard fade-in">
    <section className="page-hero about-hero">
      <div className="container">
        <h1>Qui sommes-nous ?</h1>
        <p>L'histoire d'une ambition au service de la nation.</p>
      </div>
    </section>
    <div className="container content-flow">
      <div className="split-content">
        <div className="text-side">
          <span className="subtitle">Notre Histoire</span>
          <h2>Plus de 40 ans de formation technique</h2>
          <p>Le Lycée Technique de Bafoussam est un établissement d'enseignement secondaire situé à Douala, au Cameroun. Il propose divers programmes d'enseignement technique, y compris des spécialités comme la Science et Technologie du Tertiaire et la Maintenance et Installation des Systèmes Électroniques.</p>
          <div className="vision-box glass">

            <h4>Notre Vision</h4>
            <p>"Devenir le centre d'excellence technologique leader en Afrique Centrale en alliant innovation numérique et savoir-faire industriel traditionnel."</p>
          </div>
        </div>
        <div className="image-side-complex">
          <div className="img-stack-v2">
            <div className="stack-img main-stack"></div>
            <div className="stack-img sub-stack"></div>
            <div className="stack-decorator"></div>
          </div>
        </div>
      </div>

      <section className="admin-presentation">
        <div className="center-header">
          <h2>L'Équipe Dirigeante</h2>
          <p>Des leaders expérimentés pour une gestion d'excellence.</p>
        </div>
        <div className="grid-admin">
          <div className="admin-card-v2">
            <div className="admin-pfp"></div>
            <h4>Mr Alain</h4>
            <span className="p-role">Proviseur du Lycée</span>
          </div>

          <div className="admin-card-v2">
            <div className="admin-pfp"></div>
            <h4>Mme Claire Mbah</h4>
            <span className="p-role">Directrice des Études</span>
          </div>
        </div>
      </section>
    </div>
  </div>
);

const FormationsPage = ({ searchTerm, setSelectedFiliere }: any) => (
  <div className="page-standard">
    <section className="page-hero formations-hero">
      <div className="container">
        <h1>Nos Formations</h1>
        <p>Choisissez votre voie vers l'indépendance professionnelle.</p>
      </div>
    </section>
    <div className="container padding-v">
      <div className="formations-layout">
        <div className="category-block">
          <div className="cat-head">
            <h2>Filières Industrielles (Techniques)</h2>
            <div className="line"></div>
          </div>
          <div className="f-grid-v2">
            {industryFilieres.filter(f => f.title.toLowerCase().includes(searchTerm.toLowerCase())).map(f => (
              <div key={f.code} className="f-card-v2 glass">
                <span className="code-badge">{f.code}</span>
                <div className="f-icon-container">
                  <img src={f.image} alt={f.title} className="f-image-thumbnail" />
                </div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
                <button className="btn-details" onClick={() => setSelectedFiliere(f)}>Détails <IconChevronRight /></button>
              </div>
            ))}
          </div>
        </div>
        <div className="category-block" style={{ marginTop: '80px' }}>
          <div className="cat-head">
            <h2>Filières Commerciales (STT)</h2>
            <div className="line"></div>
          </div>
          <div className="f-grid-v2">
            {commercialFilieres.filter(f => f.title.toLowerCase().includes(searchTerm.toLowerCase())).map(f => (
              <div key={f.code} className="f-card-v2 glass">
                <span className="code-badge">{f.code}</span>
                <div className="f-icon-container">
                  <img src={f.image} alt={f.title} className="f-image-thumbnail" />
                </div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
                <button className="btn-details" onClick={() => setSelectedFiliere(f)}>Détails <IconChevronRight /></button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

const SearchResultsPage = ({ searchTerm }: any) => {
  const searchResults = searchData.filieres.filter(filiere => {
    const searchLower = searchTerm.toLowerCase();
    return (
      filiere.name.toLowerCase().includes(searchLower) ||
      filiere.id.toLowerCase().includes(searchLower) ||
      filiere.description.toLowerCase().includes(searchLower) ||
      filiere.keywords.some(keyword => keyword.toLowerCase().includes(searchLower))
    );
  });

  if (searchResults.length === 0) {
    return (
      <div className="page-standard">
        <div className="container padding-v">
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <h2>Aucun résultat trouvé</h2>
            <p>Essayez une autre recherche.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-standard">
      <section className="page-hero formations-hero">
        <div className="container">
          <h1>Résultats de recherche</h1>
          <p>Nous avons trouvé <strong>{searchResults.length}</strong> résultat{searchResults.length > 1 ? 's' : ''} pour "<strong>{searchTerm}</strong>"</p>
        </div>
      </section>
      <div className="container padding-v">
        <div className="f-grid-v2">
          {searchResults.map(filiere => (
            <div key={filiere.id} className="f-card-v2 glass">
              <span className="code-badge">{filiere.id}</span>
              <div className="f-icon-container">
                <h3 style={{ fontSize: '2.5rem', margin: '20px 0', color: '#4F46E5' }}>{filiere.id}</h3>
              </div>
              <h4>{filiere.name}</h4>
              <p>{filiere.description}</p>
              <div style={{ marginTop: '15px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {filiere.keywords.map((keyword, idx) => (
                  <span key={idx} style={{
                    background: '#4F46E5',
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '0.85rem'
                  }}>
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const DisciplinePage = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const q = query(collection(db, 'discipline'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setPosts(data);
      } catch (err) {
        console.error("Fetch discipline error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="page-standard">
      <div className="container padding-v">
        <div className="page-header">
          <span className="badge-premium">Discipline</span>
          <h1>Conseil de Discipline</h1>
          <p>Consultez les dernières décisions et le règlement intérieur du LTB.</p>
        </div>
        <div className="discipline-grid">
          {loading ? <p>Chargement...</p> : posts.map(p => (
            <div key={p.id} className="discipline-card glass fade-in">
              <div className="d-header">
                <span className={`status-badge ${p.status || 'blue'}`}>{p.category}</span>
                <span className="date-time">
                  {p.createdAt ? new Date(p.createdAt).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Date inconnue'}
                </span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.content}</p>
            </div>
          ))}
          {posts.length === 0 && !loading && (
            <div className="discipline-card glass">
              <h3>Aucune décision récente</h3>
              <p>Le conseil de discipline n'a pas encore publié de nouvelles décisions pour cette période.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const NewsPage = () => {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const q = query(collection(db, 'news'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setNews(data);
      } catch (err) {
        console.error("Fetch news error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="page-standard">
      <div className="container padding-v">
        <div className="page-header">
          <span className="badge-premium">Actualités</span>
          <h1>Dernières Annonces</h1>
          <p>Restez informé des événements et des nouvelles importantes du LTB.</p>
        </div>
        <div className="discipline-grid">
          {loading ? <p>Chargement...</p> : news.map(item => (
            <div key={item.id} className="discipline-card glass fade-in">
              <div className="d-header">
                <span className="status-badge blue">{item.category || 'Actualité'}</span>
                <span className="date-time">
                  {item.createdAt ? new Date(item.createdAt).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Date inconnue'}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.content}</p>
              {item.link && (
                <button
                  className="btn-details"
                  onClick={() => window.open(item.link.startsWith('http') ? item.link : `https://${item.link}`, '_blank')}
                  style={{ marginBottom: '20px' }}
                >
                  Voir le rapport complet
                </button>
              )}
              <div className="post-footer-minimal">
                Par Administration LTB
              </div>
            </div>
          ))}
          {news.length === 0 && !loading && (
            <div className="discipline-card glass">
              <h3>Aucune actualité</h3>
              <p>Il n'y a pas d'actualités publiées pour le moment.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const GalleryPage = () => {
  const galleryImages = [
    gal1, gal2, gal3, gal4, gal5, gal6, gal7, gal8,
    gal9, gal10, gal11, gal12, gal13, gal14, gal15, gal16
  ];

  return (
    <div className="page-standard">
      <div className="container padding-v">
        <h1 className="section-title">Le LTB en images</h1>
        <div className="gallery-v2">
          {galleryImages.map((img, i) => (
            <div key={i} className={`gallery-shot`} style={{ backgroundImage: `url(${img})` }}>
              <div className="shot-overlay">
                <span>LTB</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ContactPage = () => {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <div className="page-standard">
      <div className="container padding-v">
        <div className="contact-premium-grid">
          <div className="contact-details">
            <h1>Contactez-nous</h1>
            <p>Une question ? Un dossier à suivre ? Nos services sont disponibles du Lundi au Vendredi (8h - 15h30).</p>
            <div className="details-stack">
              <div className="d-item"><IconMap /> <span>Quartier Gouache, Bafoussam, Cameroun</span></div>
              <div className="d-item"><IconPhone /> <span>(+237) 244 55 66 77 / 677 88 99 00</span></div>
              <div className="d-item"><IconMail /> <span>contact@ltbafoussam.cm</span></div>
            </div>
            <div className="map-embed" style={{ position: 'relative' }}>
              {!mapLoaded && (
                <div className="map-loader glass">
                  <div className="spinner"></div>
                  <p>Chargement de la carte...</p>
                </div>
              )}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.6860979946864!2d10.391807275712932!3d5.464509694515153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x105f9087612f17b3%3A0xf2bc68fac840800!2sLyc%C3%A9e%20Technique%20Industrielle%20et%20Commercial%20de%20Bafoussam!5e0!3m2!1sfr!2scm!4v1771661786408!5m2!1sfr!2scm"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '20px', opacity: mapLoaded ? 1 : 0, transition: 'opacity 0.5s ease' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localisation LTB"
                onLoad={() => setMapLoaded(true)}
              />
            </div>
          </div>
          <div className="contact-form-box glass">
            <form className="p-form" onSubmit={e => e.preventDefault()}>
              <div className="form-row">
                <div className="f-group"><label>Nom</label><input type="text" placeholder="Janvier" /></div>
                <div className="f-group"><label>Email</label><input type="email" placeholder="votre@email.com" /></div>
              </div>
              <div className="f-group"><label>Sujet</label><input type="text" placeholder="Demande de renseignements" /></div>
              <div className="f-group"><label>Message</label><textarea rows={5} placeholder="Votre message détaillé..."></textarea></div>
              <button className="btn-primary-glow-full">Envoyer le message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminPage = ({ isAdmin, user, handleLogout, setShowAuth }: any) => {
  const [activeTab, setActiveTab] = useState<'discipline' | 'news'>('discipline');
  const [disciplinePosts, setDisciplinePosts] = useState<any[]>([]);
  const [newsPosts, setNewsPosts] = useState<any[]>([]);
  const [formData, setFormData] = useState({ title: '', content: '', category: '', status: 'blue', link: '' });

  useEffect(() => {
    if (isAdmin) {
      fetchDiscipline();
      fetchNews();
    }
  }, [isAdmin]);

  const fetchDiscipline = async () => {
    try {
      const q = query(collection(db, 'discipline'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      setDisciplinePosts(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (err) { console.error(err); }
  };

  const fetchNews = async () => {
    try {
      const q = query(collection(db, 'news'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      setNewsPosts(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (err) { console.error(err); }
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return alert("Vous devez être connecté.");
    setIsSubmitting(true);
    try {
      const colName = activeTab === 'discipline' ? 'discipline' : 'news';
      await addDoc(collection(db, colName), {
        ...formData,
        createdAt: new Date().toISOString(),
        createdBy: user.uid
      });
      alert(activeTab === 'discipline' ? 'Post discipline ajouté !' : 'News ajoutée !');
      activeTab === 'discipline' ? fetchDiscipline() : fetchNews();
      setFormData({ title: '', content: '', category: '', status: 'blue', link: '' });
    } catch (err: any) {
      console.error("Publication error:", err);
      alert("Erreur lors de la publication : " + err.message + "\nAssurez-vous d'avoir ajouté les règles pour 'news' et 'discipline' dans votre console Firebase.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string, table: string) => {
    if (!confirm('Voulez-vous vraiment supprimer ?')) return;
    try {
      await deleteDoc(doc(db, table, id));
      table === 'discipline' ? fetchDiscipline() : fetchNews();
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (!isAdmin) {
    return (
      <div className="page-standard centered-grid">
        <div className="login-box glass fade-in">
          <h2>Accès Réservé</h2>
          <p>Seul le Proviseur Ralph peut accéder à cette zone.</p>
          <button className="btn-primary-glow-full" onClick={() => setShowAuth('login')}>Se connecter</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-standard">
      <div className="container padding-v">
        <div className="admin-dashboard-v2 glass">
          <aside className="admin-sidebar">
            <div className="admin-info">
              <div className="pfp-lg">A</div>
              <h4>Mr Lechié Nde</h4>
              <p>ndé@gmail.com</p>
            </div>

            <nav className="admin-nav-tabs">
              <button className={activeTab === 'discipline' ? 'active' : ''} onClick={() => setActiveTab('discipline')}>Discipline</button>
              <button className={activeTab === 'news' ? 'active' : ''} onClick={() => setActiveTab('news')}>Actualités</button>
              <button className="logout-btn" onClick={handleLogout}>Déconnexion</button>
            </nav>
          </aside>

          <main className="admin-content-area">
            <header className="content-header">
              <h2>Gestion : {activeTab === 'discipline' ? 'Discipline' : 'Actualités'}</h2>
            </header>

            <div className="admin-form-box">
              <form onSubmit={handleSubmit}>
                <div className="admin-form-grid">
                  <div className="f-group">
                    <label className="admin-label">Titre de la publication</label>
                    <input type="text" className="admin-input-premium" placeholder="Ex: Résultats des examens 2026..." required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
                  </div>
                  <div className="f-group">
                    <label className="admin-label">Détails et Contenu</label>
                    <textarea rows={5} className="admin-input-premium" placeholder="Rédigez ici les détails complets de votre annonce..." required value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })}></textarea>
                  </div>
                  <div className="form-row-premium">
                    <div className="f-group">
                      <label className="admin-label">Catégorie / Badge</label>
                      <input type="text" className="admin-input-premium" placeholder="Ex: Important, Session 2026, Urgent..." value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} />
                    </div>
                    {activeTab === 'discipline' ? (
                      <div className="f-group">
                        <label className="admin-label">Niveau d'importance</label>
                        <select className="admin-input-premium" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                          <option value="blue">Information (Bleu)</option>
                          <option value="red">Urgent (Rouge)</option>
                          <option value="green">Officiel (Vert)</option>
                          <option value="orange">Avertissement (Orange)</option>
                        </select>
                      </div>
                    ) : (
                      <div className="f-group">
                        <label className="admin-label">Lien externe (Optionnel)</label>
                        <input type="url" className="admin-input-premium" placeholder="https://exemple.com/rapport.pdf" value={formData.link} onChange={e => setFormData({ ...formData, link: e.target.value })} />
                      </div>
                    )}
                  </div>
                </div>
                <button type="submit" className="btn-primary-glow" disabled={isSubmitting}>
                  {isSubmitting ? <span className="btn-loader"></span> : "Publier sur le site"}
                </button>
              </form>
            </div>

            <div className="admin-list-box">
              <h4>Publications récentes</h4>
              <div className="post-table">
                {(activeTab === 'discipline' ? disciplinePosts : newsPosts).map(p => (
                  <div key={p.id} className="post-item-admin">
                    <div className="post-details-sm">
                      <h5>{p.title}</h5>
                      <span>{p.createdAt ? new Date(p.createdAt).toLocaleDateString() : 'Date inconnue'}</span>
                    </div>
                    <div className="post-actions">
                      <button className="btn-delete-sm" onClick={() => handleDelete(p.id, activeTab)}>Supprimer</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(false);
  const [activePage, setActivePage] = useState<string>('home');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [showAuth, setShowAuth] = useState<'login' | 'register' | null>(null);
  const [selectedFiliere, setSelectedFiliere] = useState<any | null>(null);
  const [user, setUser] = useState<any>(null);
  const [_userProfile, setUserProfile] = useState<any>(null);

  // Auth Form State
  const [loginData, setLoginData] = useState({ email: '', phone: '', password: '' });
  const [registerData, setRegisterData] = useState({ email: '', password: '', phone: '', status: 'eleve' });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        fetchProfile(currentUser.uid);
        if (currentUser.email === 'ralphurgue@gmail.com') setIsAdmin(true);
      } else {
        setUserProfile(null);
        setIsAdmin(false);
      }
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribe();
    };
  }, []);

  const fetchProfile = async (uid: string) => {
    try {
      const docSnap = await getDoc(doc(db, 'profiles', uid));
      if (docSnap.exists()) setUserProfile(docSnap.data());
    } catch (err) { console.error(err); }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthLoading(true);
    try {
      await signInWithEmailAndPassword(auth, loginData.email, loginData.password);
      setShowAuth(null);
    } catch (err: any) {
      // Special case for admin: if sign in fails, try to create if not exists
      if (loginData.email === 'ralphurgue@gmail.com' && loginData.password === 'azerty') {
        if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/invalid-login-credentials') {
          try {
            await createUserWithEmailAndPassword(auth, 'ralphurgue@gmail.com', 'azerty');
            alert("Compte Administrateur (Ralph Urgue) initialisé ! Vous êtes maintenant connecté.");
            setShowAuth(null);
          } catch (signUpErr: any) {
            if (signUpErr.code === 'auth/email-already-in-use') {
              alert("L'email admin est déjà utilisé mais le mot de passe est incorrect.");
            } else {
              alert(signUpErr.message);
            }
          }
        } else {
          alert("Erreur admin : " + err.message);
        }
      } else {
        alert("Erreur : " + err.message);
      }
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthLoading(true);
    try {
      // 1. Création de l'utilisateur dans Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, registerData.email, registerData.password);
      const newUser = userCredential.user;

      // 2. Envoi dans la collection 'users' (comme spécifié dans vos règles)
      await setDoc(doc(db, 'users', newUser.uid), {
        uid: newUser.uid,
        email: registerData.email,
        phone: registerData.phone,
        status: registerData.status,
        createdAt: new Date().toISOString()
      });

      // 3. Envoi dans la collection 'profiles' (pour les infos publiques)
      await setDoc(doc(db, 'profiles', newUser.uid), {
        userId: newUser.uid, // Requis par vos règles profiles
        email: registerData.email,
        phone: registerData.phone,
        status: registerData.status,
        type: 'public_profile',
        timestamp: new Date().getTime()
      });

      alert("Inscription réussie ! Vous pouvez maintenant voir vos données dans les collections 'users' et 'profiles' de votre console Firebase.");
      setShowAuth(null);
    } catch (err: any) {
      if (err.code === 'auth/email-already-in-use') {
        alert("Cet email est déjà utilisé. Essayez de vous connecter.");
      } else {
        alert("Erreur Firebase : " + err.message);
      }
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await firebaseSignOut(auth);
    setUser(null);
    setUserProfile(null);
    setIsAdmin(false);
    navigate('home');
  };

  const navigate = (page: string) => {
    setActivePage(page);
    setSearchTerm('');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      <AuthModal
        showAuth={showAuth}
        setShowAuth={setShowAuth}
        loginData={loginData}
        setLoginData={setLoginData}
        registerData={registerData}
        setRegisterData={setRegisterData}
        handleLogin={handleLogin}
        handleRegister={handleRegister}
        isLoading={isAuthLoading}
      />

      {selectedFiliere && (
        <div className="auth-overlay" onClick={() => setSelectedFiliere(null)}>
          <div className="auth-card glass fade-in-up filiere-popup" onClick={e => e.stopPropagation()}>
            <button className="auth-close" onClick={() => setSelectedFiliere(null)}><IconClose /></button>
            <div className="popup-image-container">
              <img src={selectedFiliere.image} alt={selectedFiliere.title} className="f-image-popup" />
            </div>
            <span className="code-badge-lg">{selectedFiliere.code}</span>
            <h2>{selectedFiliere.title}</h2>
            <p>{selectedFiliere.desc}</p>
            <div className="popup-details">
              <div className="popup-tag">📋 Baccalauréat Technologique</div>
              <div className="popup-tag">📅 Formation sur 2 ans</div>
              <div className="popup-tag">🏫 Lycée Technique de Bafoussam</div>
            </div>
            <button className="btn-primary-glow-full" style={{ marginTop: '30px' }} onClick={() => { setSelectedFiliere(null); setShowAuth('register'); }}>S'inscrire à cette filière</button>
          </div>
        </div>
      )}

      <nav className={`nav-v2 ${scrolled || activePage !== 'home' ? 'nav-sticky' : ''}`}>
        <div className="container nav-wrap">
          <div className="brand" onClick={() => navigate('home')}>
            <img src={logoImg} alt="LTB Logo" className="logo-img" />
            <span className="logo-main text-logo">LTB<span>.</span></span>
          </div>


          <div className="nav-links-v2">
            <button className={activePage === 'home' ? 'active' : ''} onClick={() => navigate('home')}>Accueil</button>
            <button className={activePage === 'about' ? 'active' : ''} onClick={() => navigate('about')}>Le Lycée</button>
            <button className={activePage === 'formations' ? 'active' : ''} onClick={() => navigate('formations')}>Formations</button>
            <button className={activePage === 'discipline' ? 'active' : ''} onClick={() => navigate('discipline')}>Discipline</button>
            <button className={activePage === 'news' ? 'active' : ''} onClick={() => navigate('news')}>News</button>
            <button className={activePage === 'gallery' ? 'active' : ''} onClick={() => navigate('gallery')}>Galerie</button>
            <button className={activePage === 'contact' ? 'active' : ''} onClick={() => navigate('contact')}>Contact</button>
          </div>

          <div className="nav-extra">
            <div className="search-v2 desktop-search">
              <IconSearch />
              <input type="text" placeholder="Rechercher..." value={searchTerm} onChange={(e) => {
                setSearchTerm(e.target.value);
                if (e.target.value.trim() && activePage !== 'formations') {
                  navigate('formations');
                }
              }} />
            </div>
            <div className="auth-btns desktop-auth">
              {user ? (
                <div className="user-nav-box">
                  <span className="user-email-chip" onClick={() => isAdmin ? navigate('admin') : null}>
                    <IconUser /> {user.email}
                  </span>
                  <button className="btn-logout-icon" onClick={handleLogout} title="Déconnexion">
                    <IconLogout />
                  </button>
                </div>
              ) : (
                <>
                  <button className="btn-secondary-v2" onClick={() => setShowAuth('login')}>Se connecter</button>
                  <button className="btn-primary-v2" onClick={() => setShowAuth('register')}>S'inscrire</button>
                </>
              )}
            </div>
            <button className="menu-burger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}><IconMenu /></button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-nav-v2">
            <button className="mob-close" onClick={() => setMobileMenuOpen(false)}><IconClose /></button>
            <button onClick={() => navigate('home')}>Accueil</button>
            <button onClick={() => navigate('about')}>Le Lycée</button>
            <button onClick={() => navigate('formations')}>Formations</button>
            <button onClick={() => navigate('discipline')}>Discipline</button>
            <button onClick={() => navigate('news')}>Actualités</button>
            <button onClick={() => navigate('gallery')}>Galerie</button>
            <button onClick={() => navigate('contact')}>Contact</button>
            <div className="mob-auth-row">
              {user ? (
                <div className="user-nav-box-mob">
                  <span className="user-email-chip" onClick={() => { isAdmin ? navigate('admin') : null; setMobileMenuOpen(false); }}>
                    <IconUser /> {user.email}
                  </span>
                  <button className="btn-logout-icon" onClick={() => { handleLogout(); setMobileMenuOpen(false); }} title="Déconnexion">
                    <IconLogout /> <span>Déconnexion</span>
                  </button>
                </div>
              ) : (
                <>
                  <button className="btn-secondary-v2" onClick={() => { setShowAuth('login'); setMobileMenuOpen(false); }}>Se connecter</button>
                  <button className="btn-primary-v2" onClick={() => { setShowAuth('register'); setMobileMenuOpen(false); }}>S'inscrire</button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      <main className="main-viewport">
        {activePage === 'home' && <HomePage navigate={navigate} setShowAuth={setShowAuth} />}
        {activePage === 'about' && <AboutPage />}
        {activePage === 'formations' && (searchTerm.trim() ? <SearchResultsPage searchTerm={searchTerm} /> : <FormationsPage searchTerm={searchTerm} setSelectedFiliere={setSelectedFiliere} />)}
        {activePage === 'discipline' && <DisciplinePage />}
        {activePage === 'news' && <NewsPage />}
        {activePage === 'gallery' && <GalleryPage />}
        {activePage === 'contact' && <ContactPage />}
        {activePage === 'admin' && <AdminPage isAdmin={isAdmin} user={user} handleLogout={handleLogout} setShowAuth={setShowAuth} />}
      </main>

      <footer className="footer-v2">
        <div className="container f-grid">
          <div className="f-col f-brand">
            <img src={logoImg} alt="LTB Logo" className="logo-img-footer" />
            <span className="logo-main">LTB<span>.</span></span>

            <p>Forging excellence, building the future. Lycée Technique de Bafoussam.</p>
            <div className="f-socials">
              <a href="https://www.facebook.com/ltbaf" target="_blank" rel="noopener noreferrer" className="s-btn s-fb">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 512 512"><path d="M480 257.35c0-123.7-100.3-224-224-224s-224 100.3-224 224c0 111.8 81.9 204.47 189 221.29V322.12h-56.89v-64.77H221V208c0-56.13 33.45-87.16 84.61-87.16 24.51 0 50.15 4.38 50.15 4.38v55.13H327.5c-27.81 0-36.51 17.26-36.51 35v42h62.12l-9.92 64.77H291v156.54c107.1-16.81 189-109.48 189-221.31z" fill="currentColor" fillRule="evenodd" /></svg>
              </a>
            </div>
          </div>
          <div className="f-col">
            <h4>Navigation</h4>
            <button onClick={() => navigate('home')}>Accueil</button>
            <button onClick={() => navigate('about')}>À propos</button>
            <button onClick={() => navigate('formations')}>Formations</button>
            <button onClick={() => navigate('discipline')}>Discipline</button>
            <button onClick={() => navigate('news')}>Actualités</button>
            <button onClick={() => navigate('contact')}>Contact</button>
          </div>
          <div className="f-col">
            <h4>Informations</h4>
            <a href="#">Conditions d'admission</a>
            <a href="#">Règlement intérieur</a>
            <button className="admin-btn" onClick={() => navigate('admin')}>Administration</button>
          </div>
        </div>
        <div className="f-bottom">
          <p>&copy; 2026 Lycée Technique de Bafoussam. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
