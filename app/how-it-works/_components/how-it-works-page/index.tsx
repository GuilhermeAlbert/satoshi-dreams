"use client";

import Image from "next/image";
import { useLanguage } from "@/app/_components/language-provider";
import { aboutImage } from "@/data/catalog";
import { challengeCopy } from "@/data/challenge-copy";
import { ButtonLink } from "@/ui/components/button";
import { Container } from "@/ui/components/container";
import { Icon } from "@/ui/components/icon";
import { storyCopy, storySources, type StorySourceId } from "./story-copy";
import styles from "./story.module.css";

function SourceNote({ source, label }: { source: StorySourceId; label: string }) {
  const index = storySources.findIndex((entry) => entry.id === source) + 1;

  return (
    <sup className={styles.sourceNote}>
      <a aria-label={`${label} ${index}`} href={`#source-${source}`}>[{index}]</a>
    </sup>
  );
}

function KeyIllustration({ caption }: { caption: string }) {
  return (
    <figure className={styles.scenarioFigure}>
      <div aria-hidden="true" className={styles.keyDiagram}>
        <span className={styles.keySymbol}><Icon name="key" size={38} /></span>
        <span className={styles.keyConnection} />
        <span className={styles.unlockedCoin}><Icon name="bitcoin" size={31} /></span>
        <span className={styles.lockedCoin}><Icon name="lock" size={24} /></span>
        <span className={styles.lockedCoin}><Icon name="lock" size={24} /></span>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function SignatureIllustration({ caption }: { caption: string }) {
  return (
    <figure className={styles.scenarioFigure}>
      <div aria-hidden="true" className={styles.signatureDiagram}>
        <div className={styles.signedPaper}>
          <span className={styles.paperLine} />
          <span className={styles.paperLine} />
          <span className={styles.paperSignature}>Satoshi?</span>
        </div>
        <span className={styles.signatureSeal}><Icon name="check" size={28} /></span>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function HowItWorksPage() {
  const { locale } = useLanguage();
  const text = storyCopy[locale];
  const challenge = challengeCopy[locale];
  const budget = new Intl.NumberFormat(locale).format(1_000_000);

  return (
    <main className={styles.story} id="main-content">
      <section className={styles.hero}>
        <Container className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{text.eyebrow}</p>
            <h1>{text.title}</h1>
            <p className={styles.heroIntro}>{text.intro}</p>
            <p className={styles.heroNote}>{text.heroNote}</p>
            <div className={styles.heroActions}>
              <ButtonLink href="/collections" icon={<Icon name="arrowRight" size={17} />} size="lg">
                {text.play}
              </ButtonLink>
              <a className={styles.storyAnchor} href="#the-beginning">
                {text.readStory}<Icon className="rotate-90" name="arrowRight" size={16} />
              </a>
            </div>
          </div>
          <figure className={styles.heroFigure}>
            <div className={styles.heroArt}>
              <span aria-hidden="true" className={styles.heroBackdrop}>₿</span>
              <Image
                alt=""
                className="artwork-image object-contain"
                fill
                preload
                sizes="(min-width: 1024px) 620px, 100vw"
                src={aboutImage}
              />
            </div>
            <div className={styles.budgetTicket}>
              <Icon name="bitcoin" size={22} />
              <div><span>{text.imaginaryBudget}</span><strong>{budget} <small>BTC</small></strong></div>
            </div>
            <figcaption>{text.imageCaption}</figcaption>
          </figure>
        </Container>
      </section>

      <section className={styles.origin} id="the-beginning">
        <Container>
          <p className={styles.eyebrow}>{text.originEyebrow}</p>
          <h2 className={styles.sectionTitle}>{text.originTitle}</h2>
          <ol className={styles.timeline}>
            {text.timeline.map((event) => (
              <li key={event.source}>
                <span className={styles.timelineDot} aria-hidden="true" />
                <p className={styles.timelineDate}>{event.date}</p>
                <h3>{event.title}</h3>
                <p className={styles.body}>{event.body}<SourceNote label={text.sourceLink} source={event.source} /></p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className={styles.estimate}>
        <Container className={styles.estimateGrid}>
          <div>
            <p className={styles.eyebrow}>{text.estimateEyebrow}</p>
            <h2 className={styles.sectionTitle}>{text.estimateTitle}</h2>
            <div className={styles.prose}>
              <p>{text.estimateBody}<SourceNote label={text.sourceLink} source="estimate" /></p>
              <p>{text.estimateDetail}<SourceNote label={text.sourceLink} source="estimate" /><SourceNote label={text.sourceLink} source="wallets" /></p>
              <p className={styles.gamePremise}>{text.estimateGame}</p>
            </div>
          </div>
          <aside className={styles.evidenceSheet}>
            <Icon className={styles.sheetIcon} name="coins" size={37} />
            <span className={styles.estimateStamp}>{text.estimateStamp}</span>
            <p className={styles.estimateNumber}>{text.estimateNumber}</p>
            <p className={styles.estimateLabel}>{text.estimateLabel}</p>
            <dl>
              {text.evidenceLabels.map((label, index) => (
                <div key={label}>
                  <dt><span aria-hidden="true">0{index + 1}</span>{label}</dt>
                  <dd>{text.evidenceValues[index]}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </Container>
      </section>

      <section className={styles.scenarios}>
        <Container>
          <div className={styles.scenarioIntro}>
            <p className={styles.eyebrow}>{text.scenariosEyebrow}</p>
            <h2 className={styles.sectionTitle}>{text.scenariosTitle}</h2>
            <p className={styles.body}>{text.scenariosIntro}</p>
          </div>
          <div className={styles.scenarioGrid}>
            <article className={styles.scenarioCard}>
              <p className={styles.eyebrow}>{text.keyEyebrow}</p>
              <h3>{text.keyTitle}</h3>
              <KeyIllustration caption={text.keyVisual} />
              <div className={styles.prose}>
                <p>{text.keyBody}<SourceNote label={text.sourceLink} source="transactions" /></p>
                <p>{text.keyDetail}<SourceNote label={text.sourceLink} source="wallets" /><SourceNote label={text.sourceLink} source="faq" /></p>
              </div>
            </article>
            <article className={styles.scenarioCard}>
              <p className={styles.eyebrow}>{text.returnEyebrow}</p>
              <h3>{text.returnTitle}</h3>
              <SignatureIllustration caption={text.returnVisual} />
              <div className={styles.prose}>
                <p>{text.returnBody}<SourceNote label={text.sourceLink} source="signature" /></p>
                <p>{text.returnDetail}<SourceNote label={text.sourceLink} source="consensus" /><SourceNote label={text.sourceLink} source="faq" /></p>
              </div>
            </article>
          </div>
          <aside className={styles.marketNote}>
            <span aria-hidden="true" className={styles.marketIcon}><Icon name="chart" size={30} /></span>
            <div>
              <p className={styles.eyebrow}>{text.marketLabel}</p>
              <h3>{text.marketTitle}</h3>
              <p className={styles.body}>{text.marketBody}<SourceNote label={text.sourceLink} source="faq" /></p>
            </div>
          </aside>
        </Container>
      </section>

      <section className={styles.play}>
        <Container>
          <div className={styles.playGrid}>
            <div className={styles.playInvitation}>
              <p className={styles.eyebrow}>{text.playEyebrow}</p>
              <h2 className={styles.sectionTitle}>{text.playTitle}</h2>
              <p className={styles.body}>{text.playIntro}</p>
              <ButtonLink href="/collections" icon={<Icon name="arrowRight" size={17} />} size="lg">
                {text.play}
              </ButtonLink>
            </div>
            <div>
              <h3 className={styles.rulesTitle}>{text.rulesTitle}</h3>
              <ol className={styles.rules}>
                {challenge.steps.map(([title, body], index) => (
                  <li key={title}>
                    <span className={styles.ruleNumber} aria-hidden="true">0{index + 1}</span>
                    <div><h4>{title}</h4><p>{body}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <p className={styles.quoteNote}><Icon name="clock" size={18} /><span>{text.quoteNote}</span></p>
        </Container>
      </section>

      <section aria-labelledby="story-sources" className={styles.sources}>
        <Container>
          <p className={styles.eyebrow}>{text.sourcesEyebrow}</p>
          <h2 id="story-sources">{text.sourcesTitle}</h2>
          <p className={styles.body}>{text.sourcesIntro}</p>
          <ol className={styles.sourceList}>
            {storySources.map((source, index) => (
              <li id={`source-${source.id}`} key={source.id}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <a href={source.href} rel="noreferrer" target="_blank">
                  <strong>{text.sourceNames[index]}<Icon name="arrowRight" size={14} /></strong>
                  <small>{source.publisher}</small>
                </a>
              </li>
            ))}
          </ol>
          <a className={styles.whitepaperLink} href="https://bitcoin.org/bitcoin.pdf" rel="noreferrer" target="_blank">
            <Icon name="document" size={17} />{text.whitepaper}<Icon name="arrowRight" size={14} />
          </a>
        </Container>
      </section>
    </main>
  );
}
