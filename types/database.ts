export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export interface Database {
  public: {
    Tables: {
      blog_posts: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          title: string
          slug: string
          excerpt: string | null
          content: string | null
          cover_image_url: string | null
          category: string
          read_time: string
          published: boolean
          featured: boolean
        }
        Insert: Omit<Database['public']['Tables']['blog_posts']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['blog_posts']['Insert']>
      }
      case_studies: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          title: string
          slug: string
          client: string | null
          category: string
          year: string | null
          duration: string | null
          excerpt: string | null
          content: string | null
          cover_image_url: string | null
          result_1_num: string | null
          result_1_label: string | null
          result_2_num: string | null
          result_2_label: string | null
          result_3_num: string | null
          result_3_label: string | null
          published: boolean
          featured: boolean
        }
        Insert: Omit<Database['public']['Tables']['case_studies']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['case_studies']['Insert']>
      }
      portfolio_items: {
        Row: {
          id: string
          created_at: string
          title: string
          category: string
          description: string | null
          image_url: string | null
          sort_order: number
          published: boolean
        }
        Insert: Omit<Database['public']['Tables']['portfolio_items']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['portfolio_items']['Insert']>
      }
    }
  }
}

export type BlogPost = Database['public']['Tables']['blog_posts']['Row']
export type CaseStudy = Database['public']['Tables']['case_studies']['Row']
export type PortfolioItem = Database['public']['Tables']['portfolio_items']['Row']
