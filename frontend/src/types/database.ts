export interface Database {
  public: {
    Tables: {
      posts: {
        Row: { id: string; title: string; content: string; created_at: string; author_id: string }
        Insert: { id?: string; title: string; content: string; author_id: string }
        Update: { title?: string; content?: string }
      }
      comments: {
        Row: { id: string; post_id: string; body: string; created_at: string }
        Insert: { post_id: string; body: string }
        Update: { body?: string }
      }
      stories: {
        Row: { id: string; image_url: string; created_at: string }
        Insert: { image_url: string }
        Update: { image_url?: string }
      }
      works: {
        Row: { id: string; title: string; description: string; link: string }
        Insert: { title: string; description: string; link: string }
        Update: { title?: string; description?: string; link?: string }
      }
      profiles: {
        Row: { id: string; username: string; avatar_url: string | null }
        Insert: { id: string; username: string; avatar_url?: string | null }
        Update: { username?: string; avatar_url?: string | null }
      }
    }
  }
}

export type Post = Database['public']['Tables']['posts']['Row']
export type Comment = Database['public']['Tables']['comments']['Row']
export type Story = Database['public']['Tables']['stories']['Row']
export type Work = Database['public']['Tables']['works']['Row']
export type Profile = Database['public']['Tables']['profiles']['Row']
