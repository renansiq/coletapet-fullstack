export declare enum ArticleCategory {
    DOG = "dog",
    CAT = "cat",
    GENERAL = "general"
}
export declare class AwarenessArticle {
    id: string;
    title: string;
    content: string;
    category: ArticleCategory;
    breedSpecific: string;
    tags: string[];
    createdAt: Date;
}
