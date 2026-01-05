export type Profile = {
    id: string;
    username: string;
    display_name: string | null;
    bio: string | null;
    avatar_url: string | null;
    bg_url: string | null;
    theme_color: string;
    text_color: string;
    created_at: string;
    updated_at: string;
};

export type Link = {
    id: string;
    profile_id: string;
    title: string;
    url: string;
    icon: string | null;
    order_index: number;
    created_at: string;
};
