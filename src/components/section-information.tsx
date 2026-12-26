import { Link } from '@tanstack/react-router';
import { pageMeta } from '@/lib/site';
import styles from '@/styles/site-footer.css?raw';

export const sectionDetails = {
  radio: { name: 'Fresh Radio', home: '/radio', content: 'live radio stations', introduction: 'Discover live radio stations from Uganda and around the world. Browse by country, language or genre and listen to available broadcasts.', availability: 'Live streams are supplied by broadcasters. A station may be offline, change its stream address or restrict listening in some locations.' },
  tv: { name: 'Fresh TV', home: '/tv', content: 'television channels and broadcasts', introduction: 'Explore live television channels from Uganda and around the world. Search for a channel or browse the directory to find a broadcast.', availability: 'Live channels depend on their broadcasters. A listing does not guarantee that a broadcast is currently online or available in your location.' },
  tube: { name: 'FreshTube', home: '/tube', content: 'educational videos and lesson materials', introduction: 'Find educational videos organised into learning collections. Browse lessons by subject or topic and open a video to support teaching or independent study.', availability: 'Lessons are supplementary learning resources. Check their suitability for your learners and curriculum; external videos may become unavailable.' },
  music: { name: 'Fresh Music', home: '/music', content: 'songs, recordings and artist artwork', introduction: 'Discover songs and musicians, browse artist collections and listen to available tracks.', availability: 'Recordings and artwork depend on the supplied music catalogs and media hosts. Tracks may change, become unavailable or be removed.' },
  games: { name: 'Fresh Games', home: '/games', content: 'games, game artwork and descriptions', introduction: 'Explore browser games across puzzle, arcade, action, sports and other categories. Open a game page and choose Play when you are ready.', availability: 'Games run through their original providers. Compatibility, age suitability and availability vary, and some games need more memory or mobile data than others.' },
} as const;
export type InformationSection = keyof typeof sectionDetails;
export type InformationKind = 'about' | 'disclaimer' | 'terms' | 'privacy' | 'copyright';
const titles = { about: 'About Us', disclaimer: 'Disclaimer', terms: 'Terms of Service', privacy: 'Privacy Policy', copyright: 'DMCA / Copyright' } as const;

export function sectionFooterLinks(section: InformationSection) {
  const { home } = sectionDetails[section];
  return {
    quickLinks: [{ to: `${home}/about`, label: titles.about }, { to: `${home}/disclaimer`, label: titles.disclaimer }],
    legalLinks: [{ to: `${home}/terms`, label: titles.terms }, { to: `${home}/privacy`, label: titles.privacy }, { to: `${home}/copyright`, label: titles.copyright }],
  };
}
export function sectionInformationHead(section: InformationSection, kind: InformationKind) {
  const { name, home, content } = sectionDetails[section];
  return pageMeta({ path: `${home}/${kind}`, title: `${titles[kind]} — ${name}`, description: `${titles[kind]} for ${name}: information about using ${content}.` });
}

export function SectionInformationPage({ section, kind }: { section: InformationSection; kind: InformationKind }) {
  const { name, home, content, introduction, availability } = sectionDetails[section];
  return <article className="info-page" style={{ textAlign: 'left' }}>
    <style>{styles}</style>
    <Link to={home} className="info-page__back">← Back to {name}</Link>
    <h1>{titles[kind]} — {name}</h1>
    {kind === 'about' && <>
      <p>{introduction}</p>
      <h2>Part of Fresh Teacher's Platform</h2>
      <p>{name} is the platform's dedicated section for {content}. Its own search and browsing pages help you explore this collection without mixing it with other sections.</p>
      <h2>Before you start</h2><p>{availability}</p>
      <p>For corrections or questions, include the exact {name} page address when contacting us.</p>
    </>}
    {kind === 'disclaimer' && <>
      <p>{name} helps you discover {content}. Catalog information and access are offered without a guarantee of completeness, accuracy or uninterrupted availability.</p>
      <h2>Content and availability</h2><p>{availability}</p>
      <h2>Ownership and suitability</h2><p>Access through {name} does not mean we own the content or grant permission to reuse it. Check suitability and any provider restrictions before using or sharing material.</p>
      <h2>Mobile data</h2><p>Playing media or games and downloading files can use mobile data. Your network provider's normal charges apply.</p>
    </>}
    {kind === 'terms' && <>
      <p>These terms apply when you browse or use {name} and its {content}.</p>
      <h2>Using the service</h2><p>Use the section lawfully and do not disrupt access, bypass restrictions or interfere with other visitors. Check any additional rules set by the original content provider.</p>
      <h2>Content rights</h2><p>Recordings, broadcasts, videos, games and artwork belong to their respective rights holders. A playable item or download link does not transfer ownership or authorise resale, redistribution or other unlicensed use.</p>
      <h2>Availability and costs</h2><p>{availability} You are responsible for your internet connection and mobile-data charges.</p>
      <h2>Copyright concerns</h2><p>Use the DMCA / Copyright link below to submit an identifiable content-review request.</p>
    </>}
    {kind === 'privacy' && <>
      <p>This page covers your use of {name} for browsing {content}, alongside the platform's privacy policy.</p>
      <h2>Saved choices</h2><p>The app remembers choices such as your theme and seasonal effects on your device. Clearing the app's site data removes saved preferences.</p>
      <h2>External content</h2><p>{availability} Opening external content can connect your browser to its provider. Consult that provider's published privacy policy before using its service.</p>
      <h2>Advertising and platform information</h2><p>Advertising may appear on content pages. Read the <Link to="/privacy">platform privacy policy</Link> for platform-wide information and consult the advertising provider's own policy for its services.</p>
      <h2>Your choices</h2><p>You can clear saved site data in your browser and choose not to play external content. Contact us with the {name} page address if you have a privacy question.</p>
    </>}
    {kind === 'copyright' && <>
      <p>{name} respects the rights of owners of {content}. Catalog listings do not establish ownership or give visitors a licence to republish material.</p>
      <h2>Request a review</h2><p>If you are a rights holder or authorised representative, send a copyright notice identifying the content you want reviewed.</p>
      <ul><li>Your name and contact details.</li><li>The copyrighted work and your authority to represent its owner.</li><li>The exact {name} page address and the item concerned.</li><li>A good-faith statement that the disputed use is not authorised by the rights holder, its agent or the law.</li><li>A statement that the information is accurate and, under penalty of perjury, that you are the owner or authorised representative.</li><li>Your physical or electronic signature.</li></ul>
      <h2>Corrections and disputed removal</h2><p>For an incorrect attribution or disputed removal, include the affected page, your contact details and supporting information. A request needs enough detail to identify the content and assess the claim.</p>
    </>}
    <h2>Contact {name}</h2><p>Email <a href="mailto:freshteacheruganda256@gmail.com">freshteacheruganda256@gmail.com</a> with the section name and relevant page address.</p>
  </article>;
}
