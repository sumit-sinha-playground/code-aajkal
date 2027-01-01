import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const posts = [
  {
    href: 'ui-design-and-data-structure.html',
    title: 'UI design and the role of data structure',
    subtitle: 'A brief overview on how we can visualise the UI in terms of data',
    date: 'September 21, 2022',
  },
  {
    href: 'host-webapp-on-firebase.html',
    title: 'Build a webapp using react and host it over Firebase',
    subtitle: 'Development and deployment',
    date: 'September 19, 2022',
  },
];

function SiteNav() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <a className="brand" href="/index.html">Code Aajkal</a>
      <a className="home-link" href="/index.html">Home</a>
    </nav>
  );
}

function HomePage() {
  return (
    <>
      <header className="home-hero">
        <div className="hero-content">
          <p className="eyebrow">Development · Data structures · Algorithms</p>
          <h1>Code Aajkal</h1>
          <p className="hero-subtitle">
            Subscribe on{' '}
            <a href="https://www.youtube.com/channel/UCOWyoTBpVj3a-IZMB17HFJQ" target="_blank" rel="noreferrer">
              YouTube
            </a>
          </p>
        </div>
      </header>
      <main className="home-content">
        <div className="post-list">
          {posts.map((post) => (
            <article className="post-preview" key={post.href}>
              <a href={`/${post.href}`}>
                <h2>{post.title}</h2>
                <p>{post.subtitle}</p>
              </a>
              <time>Posted on {post.date}</time>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}

function ArticleLayout({ title, pageTitle, description, subtitle, date, children }) {
  React.useEffect(() => {
    document.title = pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [description, pageTitle]);

  return (
    <>
      <SiteNav />
      <header className="article-hero">
        <div className="article-hero-content">
          <h1>{title}</h1>
          <p className="article-subtitle">{subtitle}</p>
          <time>Posted on {date}</time>
        </div>
      </header>
      <article className="article-content">{children}</article>
    </>
  );
}

function UiDataArticle() {
  return (
    <ArticleLayout
      title="UI design and the role of data structure"
      pageTitle="Code Aajkal - UI Design and DS"
      description="Blog explaining how data structure plays an important part in UI development"
      subtitle="A brief overview on how we can visualise the UI in terms of data."
      date="September 21, 2022"
    >
      <p>
        This will be a short post but we will try to understand the advantages we can get by
        visualing the UI as a data structure.
      </p>
      <p>
        I will start with an example (as shown below) and as we go through developing the screen
        we will notice that how visualising the UI in form of the data can greatly reduce the
        code size and improve the maintenance burden
      </p>
      <img
        className="article-image"
        src="/assets/img/sample-webpage-design.png"
        alt="A page layout with a header, table of contents, photo and article text"
      />
      <p>
        The design represent a pretty ordinary page with a <strong>header section</strong>{' '}
        followed by a <strong>left panel</strong> to show table of contents and a{' '}
        <strong>main area</strong> where there is a photo with lot of text with the main content
        of the page.
      </p>
      <p>
        If I consider{' '}
        <a href="https://getbootstrap.com/docs/5.1/layout/css-grid/" target="_blank" rel="noreferrer">
          bootstrap
        </a>{' '}
        as my CSS framework then using the grid layout I can write the HTML for this type of
        design as below
      </p>
      <pre><code>{`<div class="container">
  <div class="row">
    <div class="col-12 headline">HEADLINE</div>
  </div>
  <div class="row">
    <div class="col-3">Table of contents</div>
    <div class="col-9">
      <div class="row">
        <div class="col-4">Photo</div>
        <div class="col-8">
          <div class="row">
            <div class="col-12">Paragraph 1</div>
          </div>\`
          <div class="row">
            <div class="col-12">Paragraph 2</div>
          </div>
          <div class="row">
            <div class="col-12">Paragraph 3</div>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-12">Multiple lines of articles</div>
      </div>
    </div>
  </div>
</div>`}</code></pre>
      <p>You will start to notice that there is a pattern here and the structure can be stored in an array. An example is shown below</p>
      <pre><code>{`const screen = [{
  className: 'container',
  children: [{
    className: 'row',
    children: [{ className: 'col-12', content: 'HEADLINE' }],
  }, {
    className: 'row',
    children: [{
      className: 'col-3',
      content: 'Table of content'
    }, {
      className: 'col-9',
      children: [{
        className: 'row',
        children: [{
          className: 'col-4',
          content: 'PHOTO'
        }, {
          className: 'col-8',
          children: [{
            className: 'row',
            children: [{ className: 'col-12', content: 'Paragraph 1' }]
          }, {
            className: 'row',
            children: [{ className: 'col-12', content: 'Paragraph 1' }]
          }, {
            className: 'row',
            children: [{ className: 'col-12', content: 'Paragraph 1' }]
          }]
        }]
      }, {
        className: 'row',
        children: [{ className: 'col-12', content: 'Multiple lines of articles' }],
      }]
    }],
  }]
}];`}</code></pre>
      <p>
        Using the above array we can easily generate the required HTML with the help of any of
        the UI libraries (react, angular, vue etc.) or just the plain javascript (example
        implementation) as shown below
      </p>
      <pre><code>{`function generateHTML(elements) {
  return elements.map((element) =>
    \`<div class="\${element.className}">
      \${element.content != null
        ? element.content
        : generateHTML(element.children)}
    </div>\`);
}

document.body.innerHTML = generateHTML(screen);`}</code></pre>
      <p>As you can see we went from multiple lines of HTML to just a few lines of javascript code to achieve the same UI.</p>
      <p>Now we can argue that the HTML code here is replaced with the giant array but this does provide us additional benefits such as</p>
      <ul>
        <li>Now we can get this array from an API (or import it from a separate file) and generate a new HTML altogether without ever touching our UI code.</li>
        <li>The code can be easily tested using lighter unit tests without relying a lot on screenshot comparisons.</li>
        <li>A lot of repetition (e.g. starting or closing HTML tags and setting attributes) as seen in the HTML is no longer needed etc.</li>
      </ul>
      <p>In the end I would like to mention that there will be scenarios where it is easier to just write the HTML but if there is a possibility to optimise the HTML and represent it in terms of data we should strive for that.</p>
    </ArticleLayout>
  );
}

function FirebaseArticle() {
  return (
    <ArticleLayout
      title="Firebase is an app development platform that helps you build and grow apps"
      pageTitle="Code Aajkal - Deploy on Firebase"
      description="Blog explaining an approach to build a webapp and deploy it over firebase"
      subtitle="Backed by Google and trusted by millions of businesses around the world."
      date="September 19, 2022"
    >
      <p>
        The post assumes that the reader already has a basic understanding of HTML and CSS,
        Javascript is optional but it would be good if you are already aware of the concept. In
        this post we will learn how we can build a simple web application and deploy it over the
        internet using the free service provided by the{' '}
        <a href="https://firebase.google.com/" target="_blank" rel="noreferrer">firebase</a>. The
        only pre-requisite will be a{' '}
        <a href="https://accounts.google.com/" target="_blank" rel="noreferrer">google account</a>{' '}
        which will be used to login to the firebase and create/manage our application over there.
      </p>
      <p>
        Before we start with the HTML we will first create a new application in the{' '}
        <a href="https://console.firebase.com" target="_blank" rel="noreferrer">firebase console</a>.
        You will notice a button with text "Add project", click on it and provide a unique name
        for your project.
      </p>
      <img className="article-image" src="/assets/img/firebase-new-project.png" alt="Firebase console Add project screen" />
      <p>
        You will notice that a new id below the project name is generated for you. This will act
        as the subdomain name for your website. E.g. in this case you can access the website
        using the url <span className="inline-url">https://my-new-project-29a30.web.app</span>.
        You can choose to edit this to a new unique identifier or leave it as it is.
      </p>
      <p>
        In the next step you will be asked to enable google analytics which you can choose to
        configure or skip it. For the purpose of this exercise we will skip google analytics
        integration.
      </p>
      <p>Continue and finish the setup.</p>
      <h2>The Web Application</h2>
      <p>
        To build our web application we will be using{' '}
        <a href="https://reactjs.org/" target="_blank" rel="noreferrer">react</a>. The library
        provides a CLI{' '}
        <a href="https://reactjs.org/docs/create-a-new-react-app.html" target="_blank" rel="noreferrer">
          create-react-app
        </a>{' '}
        which will help us bootstrap our application. If you don't have{' '}
        <a href="https://nodejs.org/en/download/" target="_blank" rel="noreferrer">Node JS</a>{' '}
        please download and install the same.
      </p>
      <p>To start with the development we would first need to install the CLI using the node package manager (npm) globally so we can use it anywhere.</p>
      <pre><code>$ npm install -g create-react-app</code></pre>
      <p>Once install move to the desired location in the directory (e.g. Documents folder) and run the below commands</p>
      <pre><code>{`$ create-react-app firebase-react-app
$ cd firebase-react-app`}</code></pre>
      <p>At end of this step you will notice that there are new files generated by react as shown below</p>
      <img className="article-image" src="/assets/img/firebase-sample-folder-structure.png" alt="Example React application folder structure" />
      <p>
        In order to run the webapp we you can run the below command in the terminal and access
        the page at URL <a href="http://localhost:3000">http://localhost:3000</a>
      </p>
      <pre><code>$ npm start</code></pre>
      <p>To get our files for deployment we will execute</p>
      <pre><code>$ npm run build</code></pre>
      <p>This will generate a build folder which we will use in the next step.</p>
      <h2>Deployment</h2>
      <p>
        Before we start with deployment we need to install the{' '}
        <a href="https://firebase.google.com/docs/cli#install_the_firebase_cli" target="_blank" rel="noreferrer">
          firebase-cli
        </a>. The CLI provides multiple commands to help us deploy or application smoothly.
      </p>
      <p>
        To start with deployment first create a new folder with your project name and move all
        the files from the build folder inside a new public folder. Once done, login to the
        firebase account from terminal using
      </p>
      <pre><code>$ firebase login</code></pre>
      <p>To connect your local project files to your Firebase project, run</p>
      <pre><code>$ firebase init hosting</code></pre>
      <p>
        from the root of your local project directory. This will ask few questions such as
        selecting your project from the firebase account. Please select accordingly and finish
        the setup.
      </p>
      <p>
        The CLI will create a <code>firebase.json</code> file with default content the public
        folder as created earlier will be used to serve the HTML content. You can always change
        this by editing the <strong>public</strong> key in the <code>firebase.json</code> file.
      </p>
      <p>To finish the deployment we will have to run the below command from the root of our local project directory</p>
      <pre><code>$ firebase deploy --only hosting</code></pre>
      <p>
        You can now access your website over the internet using the URL{' '}
        <span className="inline-url">https://my-new-project-29a30.web.app</span>.
      </p>
    </ArticleLayout>
  );
}

function NotFound() {
  return (
    <>
      <SiteNav />
      <main className="not-found">
        <h1>Page not found</h1>
        <p>This page isn't part of the available articles.</p>
        <a href="/index.html">Back to Code Aajkal</a>
      </main>
    </>
  );
}

function App() {
  const path = window.location.pathname;

  if (path === '/' || path === '/index.html') return <HomePage />;
  if (path === '/ui-design-and-data-structure.html') return <UiDataArticle />;
  if (path === '/host-webapp-on-firebase.html') return <FirebaseArticle />;
  return <NotFound />;
}

createRoot(document.getElementById('root')).render(<App />);
