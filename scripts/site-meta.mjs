export const home = 'https://fieldwork.kevinliu.studio/';
export const repo = 'https://github.com/Kevin-Liu-01/fieldwork';
export const author = 'https://www.kevinliu.studio/';
const description = 'Select elements, edit HTML and CSS and see the source change live. Try Fieldwork on Altura, then use it with your own app and local coding agents.';
const alt = 'The blue and white IDE monogram and the Fieldwork wordmark over the Altura mountain landscape.';
const card = home+'open-graph.jpg?v=ide';
const touch = '/apple-touch-icon.png?v=ide';

export function metadata(about = false) {
  const url = home + (about ? 'about/' : '');
  const title = about ? 'About Fieldwork — From a selection to source code' : 'Fieldwork — A visual editor for running websites';
  const summary = about ? 'How to use Fieldwork for live HTML and CSS editing, responsive testing and annotated changes with Codex or Claude Code. See what stays in the browser.' : description;
  const creator = {'@id':author+'#kevin'};
  const app = {'@id':home+'#fieldwork'};
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'Person',...creator,name:'Kevin Liu',url:author,sameAs:['https://github.com/Kevin-Liu-01']},
    {'@type':'WebSite','@id':home+'#website',url:home,name:'Fieldwork',author:creator},
    {'@type':about?'AboutPage':'WebPage','@id':url+'#page',url,name:title,description:summary,
      isPartOf:{'@id':home+'#website'},inLanguage:'en',mainEntity:app},
    {'@type':'WebApplication',...app,name:'Fieldwork',description,applicationCategory:'DeveloperApplication',
      operatingSystem:'Web browser',url:home,author:creator,logo:home+'favicon.svg',image:card,screenshot:home+'playground.jpg?v=ide',
      featureList:['Live HTML editor','Visual CSS editor','Live source editing','Responsive canvas','Screenshot comparison'],
      sameAs:repo},
    {'@type':'SoftwareSourceCode','@id':repo+'#source',name:'Fieldwork',author:creator,codeRepository:repo,
      programmingLanguage:'TypeScript',license:repo+'/blob/main/LICENSE',targetProduct:app}
  ]};
  return `<title>${title}</title>
    <meta name="description" content="${summary}">
    <meta name="author" content="Kevin Liu">
    <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
    <link rel="canonical" href="${url}">
    <link rel="author" href="${author}">
    <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">
    <link rel="icon" href="/favicon.svg" sizes="any" type="image/svg+xml">
    <link rel="apple-touch-icon" href="${touch}">
    <link rel="manifest" href="/site.webmanifest?v=ide">
    <link rel="alternate" type="text/plain" title="Fieldwork reference" href="/llms-full.txt">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Fieldwork">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${summary}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${card}">
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${alt}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${summary}">
    <meta name="twitter:image" content="${card}">
    <meta name="twitter:image:alt" content="${alt}">
    <script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

export const manifest = {
  name:'Fieldwork', short_name:'Fieldwork', description, start_url:'/', display:'browser',
  background_color:'#17212a', theme_color:'#222429',
  icons:[{src:'/favicon.svg',sizes:'any',type:'image/svg+xml'},{src:touch,sizes:'180x180',type:'image/png'}]
};
