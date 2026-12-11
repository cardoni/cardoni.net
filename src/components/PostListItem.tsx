import Link from 'next/link';
import { BlogPost } from '@/types/blog';
import CategoryBadge from './CategoryBadge';

interface PostListItemProps {
  post: BlogPost;
  index?: number;
}

export default function PostListItem({ post, index }: PostListItemProps) {
  return (
    <article className="post-row">
      <div className="post-row-link">
        <span className="post-index" aria-hidden="true">
          {String(index ?? 0).padStart(2, '0')}
        </span>
        <div className="post-row-main">
          <div className="post-meta">
            <div className="flex flex-wrap gap-2">
              {post.categories.map((category) => (
                <CategoryBadge key={category} category={category} variant="compact" />
              ))}
            </div>
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                timeZone: 'UTC',
              })}
            </time>
          </div>
          <Link href={`/${post.slug}`} className="post-row-title-link">
            <h2>{post.title}</h2>
            {post.excerptHtml ? (
              <p dangerouslySetInnerHTML={{ __html: post.excerptHtml }} />
            ) : (
              <p>{post.excerpt}</p>
            )}
            <span className="read-more-label">
              Read more
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
        </div>
        <span className="post-read-more">{post.readTime}</span>
      </div>
    </article>
  );
}
