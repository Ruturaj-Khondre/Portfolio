import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const contentDirectory = path.join(process.cwd(), "content/blog");

export interface BlogPost {
    slug: string;
    title: string;
    date: string;
    readTime: string;
    excerpt: string;
    content: string;
    tags: string[];
    coverImage?: string;
    author?: string;
}

function estimateReadTime(text: string): string {
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
}

export function formatPostDate(dateStr: string): string {
    const parsed = new Date(`${dateStr}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) {
        return dateStr;
    }
    return parsed.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

export function getAllPosts(): BlogPost[] {
    if (!fs.existsSync(contentDirectory)) {
        fs.mkdirSync(contentDirectory, { recursive: true });
        return [];
    }

    const fileNames = fs.readdirSync(contentDirectory);
    const allPostsData = fileNames
        .filter((fileName) => fileName.endsWith(".md"))
        .map((fileName) => {
            const slug = fileName.replace(/\.md$/, "");
            const fullPath = path.join(contentDirectory, fileName);
            const fileContents = fs.readFileSync(fullPath, "utf8");
            const { data, content } = matter(fileContents);

            return {
                slug,
                title: data.title || "Untitled",
                date: data.date || new Date().toISOString().split("T")[0],
                readTime: estimateReadTime(content),
                excerpt: data.excerpt || "",
                content: "",
                tags: data.tags || [],
                coverImage: data.coverImage,
                author: data.author || "Ruturaj Khondre",
            } as BlogPost;
        });

    // Sort newest first by timestamp
    return allPostsData.sort((a, b) => {
        const timeA = new Date(`${a.date}T00:00:00`).getTime();
        const timeB = new Date(`${b.date}T00:00:00`).getTime();
        if (Number.isNaN(timeA) || Number.isNaN(timeB)) {
            return a.date < b.date ? 1 : -1;
        }
        return timeB - timeA;
    });
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
    const fullPath = path.join(contentDirectory, `${slug}.md`);

    if (!fs.existsSync(fullPath)) {
        return null;
    }

    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    const processedContent = await remark().use(html).process(content);
    const contentHtml = processedContent.toString();

    return {
        slug,
        title: data.title,
        date: data.date,
        readTime: estimateReadTime(content),
        excerpt: data.excerpt,
        content: contentHtml,
        tags: data.tags || [],
        coverImage: data.coverImage,
        author: data.author || "Ruturaj Khondre",
    } as BlogPost;
}
