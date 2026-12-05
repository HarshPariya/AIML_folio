import Image from 'next/image';
import styles from './HomeSections.module.css';

export default function ProjectPreview({
  image,
  alt,
  status,
  url,
  caption = 'Live production deployment screenshot',
}: {
  image: string;
  alt: string;
  status: string;
  url?: string;
  caption?: string;
}) {
  let hostname = 'harshpariya.dev';
  if (url) {
    try {
      hostname = new URL(url).hostname;
    } catch {
      hostname = url;
    }
  }

  return (
    <figure className={styles.preview}>
      <div className={styles.browserFrame}>
        <span aria-hidden="true">● ● ●</span>
        <span>{hostname}</span>
        <span>{status}</span>
      </div>
      <div className={styles.previewImageWrap}>
        <Image
          src={image}
          alt={alt}
          width={1440}
          height={900}
          unoptimized
          sizes="(max-width: 760px) 92vw, (max-width: 1100px) 60vw, 50vw"
        />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
