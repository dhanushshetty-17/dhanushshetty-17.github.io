import Image from "next/image";
import SectionHead from "../../components/ui/SectionHead";
import { credentials } from "../../data/credentials";
import { asset, pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("Credentials", "Selected software engineering, cloud, AI, and security credentials earned by Dhanush Shetty.", "/certifications");

export default function Certifications() {
  return (
    <div className="wrap page">
      <SectionHead label="Learning and milestones" title="Credentials" note="Selected coursework, technical badges, and a software development job simulation." />
      <ul className="credential-list">
        {credentials.map((item) => (
          <li key={item.slug}>
            <article className="credential-row">
              <p className="eyebrow credential-date">{item.date}</p>
              <div>
                <p className="eyebrow">{item.category}</p>
                <h2>{item.title}</h2>
                <p className="issuer">{item.issuer}</p>
                <p>{item.description}</p>
                <div className="credential-evidence">
                  <details>
                    <summary>View certificate preview</summary>
                    <a href={asset(`/credentials/${item.slug}.webp`)} target="_blank" rel="noreferrer" aria-label={`Open full certificate image for ${item.title}`}>
                      <Image src={asset(`/credentials/${item.slug}.webp`)} width={item.imageSize[0]} height={item.imageSize[1]}
                        alt={`Certificate for ${item.title}, issued by ${item.issuer}`} />
                    </a>
                  </details>
                  {item.originalPdf && <a className="text-link" href={asset(`/credentials/${item.slug}.pdf`)}>Open original PDF <span aria-hidden="true">↗</span></a>}
                  {item.verify && <a className="text-link" href={item.verify}>{item.verifyLabel} <span aria-hidden="true">↗</span></a>}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
