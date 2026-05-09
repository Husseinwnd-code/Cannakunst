import "./App.css";
import heroImage from "./assets/hero.jpg";

import cana1 from "./assets/cana1.jpg";
import cana2 from "./assets/cana2.jpg";
import cana3 from "./assets/cana3.jpg";

import glasfilter from "./assets/Glasfilter 8mm.jpg";
import heizstaender from "./assets/Heizständer.jpg";
import stahlsiebeGrob from "./assets/3 x stahlsiebe-grob.jpg";
import stahlsiebeFein from "./assets/3xStahlsiebe-fein.jpg";

import teppichPfau from "./assets/Fliegender Teppich-blauer Pfau.jpg";
import teppichChefchaouen from "./assets/Fliegender Teppich-Chefchaouen blau.jpg";
import teppichAuge from "./assets/Fliegender Teppich-gerötetes Auge.jpg";
import teppichOlive from "./assets/Fliegender Teppich-grüne Olive.jpg";
import teppichJasmin from "./assets/Fligender Teppich-Weißer Jasmin.jpg";

import goldeneZukunft from "./assets/Goldene Zukunft 2.jpg";
import schwarzeMagie from "./assets/Wnderdampfe-Schwarze Magie.avif";
import arabischeNaechte from "./assets/Wunderdampfe-Arabische Nächte.avif";
import logo from "./assets/logo.png";

function ProductCard({ image, title, text, badge, price  }) {
  return (
    <div className="productCardLuxury">
      <div className="productImageWrap">
        <img src={image} alt={title} />

        {badge && <div className="limitedBadge">{badge}</div>}
      </div>

      <div className="productInfo">
        <h3>{title}</h3>

        <p>{text}</p>

        <div className="productBottom">
          <div className="price">{price}</div>

          <button>Kaufen</button>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <main>
      <nav className="navbar">
        <div className="logo">
          <img src={logo} alt="cannakunst Logo" />
          <span>cannakunst</span>
        </div>

        <div className="navLinks">
          <a href="#shop">Shop</a>
          <a href="#about">Über uns</a>
          <a href="#contact">Kontakt</a>
        </div>

        <a className="navButton" href="#shop">
          Shop entdecken
        </a>
      </nav>

      <section className="hero">
        <img className="heroBg" src={heroImage} alt="Wunderdampfe" />
        <div className="overlay"></div>

        <div className="heroContent">
          <span className="tag">Handcrafted Herbal Art</span>

          <h1>
            Kräuterverdampfer
            <br />
            von cannakunst
          </h1>

          <p>
            Die Wunderdampfe verbindet Kunst, Handwerk und bewussten
            Kräutergenuss zu einem einzigartigen Erlebnis.
          </p>

          <div className="heroButtons">
            <a className="primaryBtn" href="#shop">
              Shop entdecken
            </a>

            <a className="secondaryBtn" href="#about">
              Mehr erfahren
            </a>
          </div>
        </div>
      </section>

      <section className="storySection">
        <div className="storyCard">
          <span className="storyTag">Kein gewöhnlicher Verdampfer</span>

          <h2>Die Geschichte der Wunderdampfe</h2>

          <p>
            Ich sehe schon, du interessierst dich nur für auserlesene
            Kostbarkeiten. Dann habe ich etwas, was du bestimmt zu schätzen
            weißt: Die Wunderdampfe ist lange nicht so harmlos, wie sie
            erscheint.
          </p>

          <p>
            Denn wie so oft im Leben zählt nicht nur das Äußere, sondern auch
            das Innere.
          </p>

          <p>
            Dies ist kein gewöhnlicher Verdampfer. Einst besiegelte die
            Wunderdampfe das Schicksal eines jungen Mannes — eines Burschen, der
            diesen Kräuterverdampfer hütete und viel mehr war, als das, wofür
            man ihn hielt.
          </p>

          <p>
            Er war ein Künstler voller Liebe zu dieser Pflanze und ihrer
            Vielfalt an Gerüchen, Geschmäckern und Wirkspektren.
          </p>

          <p>
            So wurde die Wunderdampfe geboren — ein besonderer
            Kräuterverdampfer, der nicht nur durch seine Form, sondern auch
            durch seine Heiztechnik begeistert.
          </p>
        </div>
      </section>

      <section className="gallerySection">
        <div className="sectionHeader">
          <span>Atmosphäre</span>
          <h2>Die Welt von cannakunst</h2>
        </div>

        <div className="galleryGrid">
          <div className="galleryItem large">
            <img src={cana1} alt="cannakunst Atmosphäre" />
          </div>

          <div className="galleryItem">
            <img src={cana2} alt="Wunderdampfe Detail" />
          </div>

          <div className="galleryItem">
            <img src={cana3} alt="cannakunst Lifestyle" />
          </div>
        </div>
      </section>

      <section id="shop" className="shop">
        <div className="sectionHeader">
          <span>Shop</span>

          <h2>Die Wunderdampfe</h2>

          <p>
            Handgefertigte Kräuterverdampfer mit künstlerischem Charakter.
          </p>
        </div>

        <div className="shopGrid">
        <ProductCard
  image={goldeneZukunft}
  title="Goldene Zukunft"
  text="Kunstvoller Kräuterverdampfer mit luxuriösem Finish und orientalischem Charakter."
  badge="Limited Edition"
  price="€380"
/>

<ProductCard
  image={arabischeNaechte}
  title="Arabische Nächte"
  text="Handgefertigter Verdampfer inspiriert von orientalischer Kunst und Atmosphäre."
  price="€380"
/>

<ProductCard
  image={schwarzeMagie}
  title="Schwarze Magie"
  text="Dunkles Design mit mystischer Ausstrahlung und einzigartigem Charakter."
  price="€380"
/>

<ProductCard
  image={glasfilter}
  title="Glasfilter 8mm"
  text="Hochwertiger Glasfilter für ein sauberes und angenehmes Dampferlebnis."
  price="€3"
/>

<ProductCard
  image={heizstaender}
  title="Heizständer"
  text="Handgefertigter Heizständer passend zur Welt von cannakunst."
  price="€10"
/>

<ProductCard
  image={stahlsiebeGrob}
  title="3x Stahlsiebe grob"
  text="Grobe Stahlsiebe als Zubehör für deine Wunderdampfe."
  price="€1"
/>

<ProductCard
  image={stahlsiebeFein}
  title="3x Stahlsiebe fein"
  text="Feine Stahlsiebe als hochwertiges Zubehör für deine Wunderdampfe."
  price="€1"
/>

<ProductCard
  image={teppichPfau}
  title="Fliegender Teppich — Blauer Pfau"
  text="Dekorativer Teppich mit besonderem Muster und künstlerischem Charakter."
  price="€20"
/>

<ProductCard
  image={teppichChefchaouen}
  title="Fliegender Teppich — Chefchaouen Blau"
  text="Orientalisch inspirierter Teppich mit tiefem Blau und edlem Look."
  price="€20"
/>

<ProductCard
  image={teppichAuge}
  title="Fliegender Teppich — Gerötetes Auge"
  text="Kleiner Teppich mit intensivem Muster und mystischer Wirkung."
  price="€20"
/>

<ProductCard
  image={teppichOlive}
  title="Fliegender Teppich — Grüne Olive"
  text="Kunstvoller Teppich mit warmer Farbe und orientalischem Stil."
  price="€20"
/>

<ProductCard
  image={teppichJasmin}
  title="Fliegender Teppich — Weißer Jasmin"
  text="Heller Teppich mit feinem Muster und luxuriöser Atmosphäre."
  price="€20"
/>
        </div>
      </section>

      <section id="about" className="about">
        <span>Über cannakunst</span>

        <h2>Kunst, Handwerk und Kräuterkultur</h2>

        <p>
          cannakunst steht für kreative Freiheit, handgefertigte Produkte und
          funktionale Objekte mit Charakter.
        </p>
      </section>

      <section className="blogSection">
        <div className="sectionHeader">
          <span>Blog</span>

          <h2>Neuigkeiten & Updates</h2>

          <p>News und Tutorials findet ihr hier immer zu aller erst.</p>
        </div>

        <div className="blogGrid">
          <div className="blogCard">
            <div className="blogDate">14.04.26</div>

            <h3>Neueesss aus der Werkstatt 🆕🌬️</h3>

            <p>
              Bald gibts Informationen zur kommenden Alternative des
              Verdampfens. Erste Fotos und Videos gibts wie immer hier und auf
              YouTube.
            </p>

            <p>
              Außerdem riechts nach Kaffeefilter ☕️👀 Endlich ist das nächste
              eigenentwickelte Produkt von cannakunst im Lager eingetroffen.
            </p>
          </div>

          <div className="blogCard">
            <div className="blogDate">15.08.25</div>

            <h3>Der Shop ist eröffnet</h3>

            <p>Freunde, es ist soweit — der Shop ist nun eröffnet.</p>

            <p>
              Kontaktiert mich gerne per Mail, Instagram oder YouTube-Kommentar,
              wenn ihr Fragen habt.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="socialSection">
        <h2>Folge cannakunst</h2>

        <div className="socialLinks">
          <a
            href="https://www.instagram.com/cannakunstcom/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>

          <a
            href="https://www.youtube.com/@cannakunstcom"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube
          </a>

          <a href="mailto:info@cannakunst.com">Email</a>
        </div>
      </section>
    </main>
  );
}

export default App;