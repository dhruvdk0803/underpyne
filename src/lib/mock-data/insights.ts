export interface Category {
  name: string;
  slug: string;
  description?: string;
}

export interface Author {
  name: string;
  bio: string;
  image?: string;
}

export interface Article {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  category: Category;
  readTime: number;
  publishedDate: string;
  author: Author;
  seoTitle: string;
  seoDescription: string;
  isFeatured: boolean;
  status: 'Draft' | 'Published';
}

export const categories: Category[] = [
  { name: "Scaling Without Hiring", slug: "scaling-without-hiring" },
  { name: "AI & Automation", slug: "ai-automation" },
  { name: "Backend Infrastructure", slug: "backend-infrastructure" },
  { name: "Operational Strategy", slug: "operational-strategy" },
  { name: "Performance Systems", slug: "performance-systems" },
];

const defaultAuthor: Author = {
  name: "Underpyne Strategy",
  bio: "Infrastructure and operational systems research.",
};

export const articles: Article[] = [
  {
    title: "The Limits of Linear Scaling in Agency Operations",
    slug: "limits-of-linear-scaling",
    excerpt: "Why adding headcount to solve delivery bottlenecks increases fixed costs and coordination overhead before yielding operational leverage.",
    content: `
      <p>As agencies scale, they inevitably hit a structural ceiling. Revenue grows, but delivery capacity does not scale linearly without proportional increases in headcount. This creates a fragile operational environment where margins compress as volume increases.</p>
      
      <h2>The Coordination Tax</h2>
      <p>Every new client adds a layer of coordination. This is the coordination tax. When teams rely on manual handoffs, fragmented communication, and siloed data, the time spent managing work begins to eclipse the time spent executing it. To solve this, agencies must look toward <a href="/architecture" class="text-[#3A5CCC] hover:underline transition-colors">infrastructure architecture</a> rather than recruitment.</p>
      
      <blockquote>Scale must be supported by systems — not additional headcount alone. Delivery capacity should expand structurally, not reactively.</blockquote>
      
      <h3>Deploying Backend Systems</h3>
      <p>By integrating <a href="/pods" class="text-[#3A5CCC] hover:underline transition-colors">dedicated backend pods</a>, organizations can offload operational strain. These systems absorb the coordination tax, allowing internal teams to focus on high-leverage strategic work.</p>
      
      <p>Before expanding your team, it is critical to <a href="/assessment" class="text-[#3A5CCC] hover:underline transition-colors">assess your current infrastructure</a> to identify where automation and backend systems can replace manual effort.</p>
    `,
    featuredImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    category: categories[0],
    readTime: 6,
    publishedDate: "2024-01-15",
    author: defaultAuthor,
    seoTitle: "The Limits of Linear Scaling | Underpyne Insights",
    seoDescription: "Why adding headcount to solve delivery bottlenecks increases fixed costs and coordination overhead.",
    isFeatured: true,
    status: 'Published'
  },
  {
    title: "Architecting the Automated Delivery Pipeline",
    slug: "automated-delivery-pipeline",
    excerpt: "Fragmented toolchains and manual handoffs create friction. Structured automation restores execution speed.",
    content: `
      <p>Speed of execution is a primary competitive advantage. However, as service complexity increases, delivery pipelines often become fragmented across multiple tools and manual processes.</p>
      
      <h2>Identifying Automation Gaps</h2>
      <p>Automation gaps occur where data must be manually moved from one system to another, or where human intervention is required simply to trigger the next phase of a workflow. These gaps introduce latency and increase the probability of errors.</p>
      
      <h3>The Infrastructure Solution</h3>
      <p>A structured <a href="/architecture" class="text-[#3A5CCC] hover:underline transition-colors">automation layer</a> eliminates these gaps. By orchestrating tasks through a centralized backend, agencies can achieve predictable, high-velocity delivery.</p>
    `,
    category: categories[1],
    readTime: 5,
    publishedDate: "2024-01-10",
    author: defaultAuthor,
    seoTitle: "Architecting the Automated Delivery Pipeline | Underpyne",
    seoDescription: "How structured automation restores execution speed in agency delivery pipelines.",
    isFeatured: false,
    status: 'Published'
  },
  {
    title: "Data Pipelines for Operational Visibility",
    slug: "data-pipelines-operational-visibility",
    excerpt: "High-value team members spend disproportionate hours aggregating data rather than executing strategic client work.",
    content: `
      <p>Reporting is often the most resource-intensive non-billable activity within an agency. When data lives in silos, compiling performance metrics requires manual extraction and formatting.</p>
      
      <h2>Centralizing Performance Data</h2>
      <p>Operational visibility requires a single source of truth. Implementing robust <a href="/architecture" class="text-[#3A5CCC] hover:underline transition-colors">performance systems</a> allows for real-time aggregation of client data.</p>
      
      <blockquote>Visibility is a prerequisite for scale. You cannot optimize what you cannot measure in real-time.</blockquote>
      
      <p>Agencies operating at scale utilize automated data pipelines to eliminate manual reporting, returning thousands of hours of capacity to their teams annually.</p>
    `,
    category: categories[4],
    readTime: 4,
    publishedDate: "2024-01-05",
    author: defaultAuthor,
    seoTitle: "Data Pipelines for Operational Visibility | Underpyne",
    seoDescription: "Eliminating manual reporting through automated data pipelines and performance systems.",
    isFeatured: false,
    status: 'Published'
  },
  {
    title: "The Transition to Embedded Infrastructure",
    slug: "transition-to-embedded-infrastructure",
    excerpt: "How agencies are replacing traditional outsourcing with dedicated, white-label backend systems.",
    content: `
      <p>Traditional outsourcing models often fail at scale due to misaligned incentives and communication friction. The modern approach relies on embedded infrastructure.</p>
      
      <h2>What is Embedded Infrastructure?</h2>
      <p>Embedded infrastructure operates as a seamless extension of your internal team. Through <a href="/pods" class="text-[#3A5CCC] hover:underline transition-colors">infrastructure pods</a>, agencies gain access to dedicated automation, development, and operational capacity without the overhead of employment.</p>
      
      <p>This model provides the structural scale necessary to manage high client volumes while maintaining strict quality control and margin stability.</p>
    `,
    category: categories[2],
    readTime: 7,
    publishedDate: "2023-12-20",
    author: defaultAuthor,
    seoTitle: "The Transition to Embedded Infrastructure | Underpyne",
    seoDescription: "Replacing traditional outsourcing with dedicated, white-label backend systems.",
    isFeatured: false,
    status: 'Published'
  }
];