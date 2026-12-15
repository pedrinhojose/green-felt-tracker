export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      analise_ia: {
        Row: {
          conteudo: string
          id: string
          jackpot_total: number | null
          last_game_number: number | null
          season_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          conteudo?: string
          id?: string
          jackpot_total?: number | null
          last_game_number?: number | null
          season_id?: string | null
          updated_at?: string
        }
        Update: {
          conteudo?: string
          id?: string
          jackpot_total?: number | null
          last_game_number?: number | null
          season_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      apahub_access_keys: {
        Row: {
          access_email: string
          apahub_user_id: string | null
          created_at: string
          created_by: string
          id: string
          is_active: boolean
          organization_id: string
          organization_name: string
          password_hash: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_email: string
          apahub_user_id?: string | null
          created_at?: string
          created_by: string
          id?: string
          is_active?: boolean
          organization_id: string
          organization_name: string
          password_hash: string
          updated_at?: string
        }
        Update: {
          access_email?: string
          apahub_user_id?: string | null
          created_at?: string
          created_by?: string
          id?: string
          is_active?: boolean
          organization_id?: string
          organization_name?: string
          password_hash?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "apahub_access_keys_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      app_settings: {
        Row: {
          created_at: string
          key: string
          updated_at: string
          value: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          key: string
          updated_at?: string
          value?: string | null
        }
        Update: {
          created_at?: string
          key?: string
          updated_at?: string
          value?: string | null
        }
        Relationships: []
      }
      caixinha_transactions: {
        Row: {
          amount: number
          created_at: string
          created_by: string
          description: string
          id: string
          organization_id: string | null
          season_id: string
          type: string
          user_id: string
          withdrawal_date: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by: string
          description: string
          id?: string
          organization_id?: string | null
          season_id: string
          type?: string
          user_id: string
          withdrawal_date?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string
          description?: string
          id?: string
          organization_id?: string | null
          season_id?: string
          type?: string
          user_id?: string
          withdrawal_date?: string
        }
        Relationships: []
      }
      cash_players_sessions: {
        Row: {
          cash_table_id: string
          cashout_amount: number
          created_at: string
          id: string
          joined_at: string
          left_at: string | null
          notes: string | null
          organization_id: string
          player_id: string
          seat_number: number | null
          status: Database["public"]["Enums"]["cash_session_status"]
          total_buyin: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cash_table_id: string
          cashout_amount?: number
          created_at?: string
          id?: string
          joined_at?: string
          left_at?: string | null
          notes?: string | null
          organization_id: string
          player_id: string
          seat_number?: number | null
          status?: Database["public"]["Enums"]["cash_session_status"]
          total_buyin?: number
          updated_at?: string
        }
        Update: {
          cash_table_id?: string
          cashout_amount?: number
          created_at?: string
          id?: string
          joined_at?: string
          left_at?: string | null
          notes?: string | null
          organization_id?: string
          player_id?: string
          seat_number?: number | null
          status?: Database["public"]["Enums"]["cash_session_status"]
          total_buyin?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cash_players_sessions_cash_table_id_fkey"
            columns: ["cash_table_id"]
            isOneToOne: false
            referencedRelation: "cash_tables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_players_sessions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_players_sessions_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      cash_tables: {
        Row: {
          big_blind: number
          closed_at: string | null
          created_at: string
          created_by: string | null
          game_variant: string
          id: string
          max_buyin: number
          min_buyin: number
          name: string
          notes: string | null
          organization_id: string
          rake_cap: number
          rake_percent: number
          small_blind: number
          status: Database["public"]["Enums"]["cash_table_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          big_blind?: number
          closed_at?: string | null
          created_at?: string
          created_by?: string | null
          game_variant?: string
          id?: string
          max_buyin?: number
          min_buyin?: number
          name: string
          notes?: string | null
          organization_id: string
          rake_cap?: number
          rake_percent?: number
          small_blind?: number
          status?: Database["public"]["Enums"]["cash_table_status"]
          updated_at?: string
        }
        Update: {
          big_blind?: number
          closed_at?: string | null
          created_at?: string
          created_by?: string | null
          game_variant?: string
          id?: string
          max_buyin?: number
          min_buyin?: number
          name?: string
          notes?: string | null
          organization_id?: string
          rake_cap?: number
          rake_percent?: number
          small_blind?: number
          status?: Database["public"]["Enums"]["cash_table_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cash_tables_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      cash_transactions: {
        Row: {
          amount: number
          cash_table_id: string
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          organization_id: string
          session_id: string
          transaction_type: Database["public"]["Enums"]["cash_transaction_type"]
        }
        ComputedFields: never
        Insert: {
          amount?: number
          cash_table_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          organization_id: string
          session_id: string
          transaction_type: Database["public"]["Enums"]["cash_transaction_type"]
        }
        Update: {
          amount?: number
          cash_table_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          organization_id?: string
          session_id?: string
          transaction_type?: Database["public"]["Enums"]["cash_transaction_type"]
        }
        Relationships: [
          {
            foreignKeyName: "cash_transactions_cash_table_id_fkey"
            columns: ["cash_table_id"]
            isOneToOne: false
            referencedRelation: "cash_tables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_transactions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_transactions_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "cash_players_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      club_fund_transactions: {
        Row: {
          amount: number
          created_at: string
          date: string
          description: string
          id: string
          organization_id: string | null
          season_id: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          date?: string
          description: string
          id?: string
          organization_id?: string | null
          season_id: string
          type: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          date?: string
          description?: string
          id?: string
          organization_id?: string | null
          season_id?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      eliminations: {
        Row: {
          created_at: string
          eliminated_player_id: string
          elimination_time: string
          eliminator_player_id: string | null
          game_id: string
          id: string
          organization_id: string | null
          position: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          eliminated_player_id: string
          elimination_time?: string
          eliminator_player_id?: string | null
          game_id: string
          id?: string
          organization_id?: string | null
          position: number
          user_id: string
        }
        Update: {
          created_at?: string
          eliminated_player_id?: string
          elimination_time?: string
          eliminator_player_id?: string | null
          game_id?: string
          id?: string
          organization_id?: string | null
          position?: number
          user_id?: string
        }
        Relationships: []
      }
      gallery_folders: {
        Row: {
          created_at: string
          created_by: string
          id: string
          name: string
          organization_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          name: string
          organization_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          name?: string
          organization_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gallery_folders_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      gallery_photos: {
        Row: {
          caption: string | null
          created_at: string
          event_date: string | null
          file_size: number | null
          folder_id: string | null
          game_id: string | null
          id: string
          organization_id: string
          photo_url: string
          season_id: string | null
          thumbnail_url: string
          updated_at: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          event_date?: string | null
          file_size?: number | null
          folder_id?: string | null
          game_id?: string | null
          id?: string
          organization_id: string
          photo_url: string
          season_id?: string | null
          thumbnail_url: string
          updated_at?: string
          uploaded_by: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          event_date?: string | null
          file_size?: number | null
          folder_id?: string | null
          game_id?: string | null
          id?: string
          organization_id?: string
          photo_url?: string
          season_id?: string | null
          thumbnail_url?: string
          updated_at?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "gallery_photos_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "gallery_folders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gallery_photos_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      game_player_settlements: {
        Row: {
          amount: number
          created_at: string
          game_id: string
          id: string
          notes: string | null
          offset_amount: number
          organization_id: string
          payment_method: string | null
          player_id: string
          settled_at: string | null
          settled_by: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          game_id: string
          id?: string
          notes?: string | null
          offset_amount?: number
          organization_id: string
          payment_method?: string | null
          player_id: string
          settled_at?: string | null
          settled_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          game_id?: string
          id?: string
          notes?: string | null
          offset_amount?: number
          organization_id?: string
          payment_method?: string | null
          player_id?: string
          settled_at?: string | null
          settled_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_player_settlements_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_player_settlements_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_player_settlements_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      games: {
        Row: {
          created_at: string
          date: string
          dinner_cost: number | null
          id: string
          is_finished: boolean
          is_standalone: boolean
          number: number
          organization_id: string | null
          players: NonNullable<Json>
          public_share_token: string | null
          season_id: string | null
          standalone_config: Json | null
          total_prize_pool: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          dinner_cost?: number | null
          id: string
          is_finished?: boolean
          is_standalone?: boolean
          number: number
          organization_id?: string | null
          players?: NonNullable<Json>
          public_share_token?: string | null
          season_id?: string | null
          standalone_config?: Json | null
          total_prize_pool?: number
          user_id: string
        }
        Update: {
          created_at?: string
          date?: string
          dinner_cost?: number | null
          id?: string
          is_finished?: boolean
          is_standalone?: boolean
          number?: number
          organization_id?: string | null
          players?: NonNullable<Json>
          public_share_token?: string | null
          season_id?: string | null
          standalone_config?: Json | null
          total_prize_pool?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "games_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "games_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_members: {
        Row: {
          created_at: string
          id: string
          organization_id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          organization_id: string
          role?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          organization_id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_viewer_keys: {
        Row: {
          access_email: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          organization_id: string
          password_hash: string
          updated_at: string
          viewer_user_id: string
        }
        ComputedFields: never
        Insert: {
          access_email: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          organization_id: string
          password_hash: string
          updated_at?: string
          viewer_user_id: string
        }
        Update: {
          access_email?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          organization_id?: string
          password_hash?: string
          updated_at?: string
          viewer_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_viewer_keys_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string
          id: string
          is_blocked: boolean
          name: string
          plan_status: string
          settings: NonNullable<Json>
          subscription_plan: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_blocked?: boolean
          name: string
          plan_status?: string
          settings?: NonNullable<Json>
          subscription_plan?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_blocked?: boolean
          name?: string
          plan_status?: string
          settings?: NonNullable<Json>
          subscription_plan?: string
          updated_at?: string
        }
        Relationships: []
      }
      players: {
        Row: {
          birth_date: string | null
          city: string | null
          created_at: string
          id: string
          is_active: boolean
          name: string
          organization_id: string | null
          phone: string | null
          photo_base64: string | null
          photo_url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          birth_date?: string | null
          city?: string | null
          created_at?: string
          id: string
          is_active?: boolean
          name: string
          organization_id?: string | null
          phone?: string | null
          photo_base64?: string | null
          photo_url?: string | null
          user_id: string
        }
        Update: {
          birth_date?: string | null
          city?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          organization_id?: string | null
          phone?: string | null
          photo_base64?: string | null
          photo_url?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "players_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          default_role: Database["public"]["Enums"]["app_role"]
          full_name: string | null
          id: string
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          default_role?: Database["public"]["Enums"]["app_role"]
          full_name?: string | null
          id: string
          updated_at?: string
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          default_role?: Database["public"]["Enums"]["app_role"]
          full_name?: string | null
          id?: string
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      rankings: {
        Row: {
          best_position: number
          games_played: number
          id: string
          organization_id: string | null
          photo_url: string | null
          player_id: string
          player_name: string
          season_id: string
          total_points: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          best_position?: number
          games_played?: number
          id: string
          organization_id?: string | null
          photo_url?: string | null
          player_id: string
          player_name: string
          season_id: string
          total_points?: number
          user_id: string
        }
        Update: {
          best_position?: number
          games_played?: number
          id?: string
          organization_id?: string | null
          photo_url?: string | null
          player_id?: string
          player_name?: string
          season_id?: string
          total_points?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rankings_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rankings_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      season_jackpot_distributions: {
        Row: {
          created_at: string
          distributed_at: string
          id: string
          organization_id: string | null
          percentage: number
          player_id: string
          player_name: string
          position: number
          prize_amount: number
          season_id: string
          total_jackpot: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          distributed_at?: string
          id?: string
          organization_id?: string | null
          percentage: number
          player_id: string
          player_name: string
          position: number
          prize_amount: number
          season_id: string
          total_jackpot: number
          user_id: string
        }
        Update: {
          created_at?: string
          distributed_at?: string
          id?: string
          organization_id?: string | null
          percentage?: number
          player_id?: string
          player_name?: string
          position?: number
          prize_amount?: number
          season_id?: string
          total_jackpot?: number
          user_id?: string
        }
        Relationships: []
      }
      seasons: {
        Row: {
          blind_structure: NonNullable<Json>
          caixinha_balance: number
          created_at: string
          elimination_reward_config: Json | null
          end_date: string | null
          expected_end_date: string | null
          financial_params: NonNullable<Json>
          game_frequency: string
          games_per_period: number
          games_per_week: number
          host_schedule: NonNullable<Json>
          house_rules: string | null
          id: string
          is_active: boolean
          jackpot: number
          name: string
          organization_id: string | null
          public_share_token: string | null
          score_schema: NonNullable<Json>
          season_prize_schema: NonNullable<Json>
          start_date: string
          user_id: string
          weekly_prize_schema: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          blind_structure?: NonNullable<Json>
          caixinha_balance?: number
          created_at?: string
          elimination_reward_config?: Json | null
          end_date?: string | null
          expected_end_date?: string | null
          financial_params?: NonNullable<Json>
          game_frequency?: string
          games_per_period?: number
          games_per_week?: number
          host_schedule?: NonNullable<Json>
          house_rules?: string | null
          id: string
          is_active?: boolean
          jackpot?: number
          name: string
          organization_id?: string | null
          public_share_token?: string | null
          score_schema?: NonNullable<Json>
          season_prize_schema?: NonNullable<Json>
          start_date: string
          user_id: string
          weekly_prize_schema?: NonNullable<Json>
        }
        Update: {
          blind_structure?: NonNullable<Json>
          caixinha_balance?: number
          created_at?: string
          elimination_reward_config?: Json | null
          end_date?: string | null
          expected_end_date?: string | null
          financial_params?: NonNullable<Json>
          game_frequency?: string
          games_per_period?: number
          games_per_week?: number
          host_schedule?: NonNullable<Json>
          house_rules?: string | null
          id?: string
          is_active?: boolean
          jackpot?: number
          name?: string
          organization_id?: string | null
          public_share_token?: string | null
          score_schema?: NonNullable<Json>
          season_prize_schema?: NonNullable<Json>
          start_date?: string
          user_id?: string
          weekly_prize_schema?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "seasons_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_apahub_access_key: {
        Args: {
          p_access_email: string
          p_organization_id: string
          p_organization_name: string
          p_password: string
        }
        Returns: {
          key_access_email: string
          key_created_at: string
          key_id: string
          key_is_active: boolean
          key_organization_id: string
          key_organization_name: string
          key_updated_at: string
        }[]
      }
      create_organization_viewer_key: {
        Args: {
          p_access_email: string
          p_organization_id: string
          p_password: string
          p_viewer_user_id: string
        }
        Returns: {
          key_access_email: string
          key_created_at: string
          key_id: string
          key_is_active: boolean
          key_organization_id: string
          key_updated_at: string
        }[]
      }
      create_organization_with_admin: {
        Args: { p_name: string }
        Returns: {
          id: string
          name: string
        }[]
      }
      get_caixinha_stats: { Args: { p_season_id: string }; Returns: Json }
      get_super_admin_dashboard: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_user_organizations: {
        Args: { p_user_id: string }
        Returns: {
          name: string
          organization_id: string
          role: string
        }[]
      }
      get_user_roles: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"][]
      }
      has_role: {
        Args: {
          p_role: Database["public"]["Enums"]["app_role"]
          p_user_id: string
        }
        Returns: boolean
      }
      is_admin_of_organization: { Args: { org_id: string }; Returns: boolean }
      is_current_user_viewer_account: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_member_of_organization: { Args: { org_id: string }; Returns: boolean }
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
      is_viewer_of_organization: { Args: { org_id: string }; Returns: boolean }
      set_user_role: {
        Args: { p_role: string; p_user_id: string }
        Returns: undefined
      }
      settle_game_with_offsets: { Args: { p_game_id: string }; Returns: Json }
      super_admin_set_organization_status: {
        Args: {
          p_is_blocked?: boolean
          p_organization_id: string
          p_plan_status?: string
          p_subscription_plan?: string
        }
        Returns: undefined
      }
      toggle_apahub_access_key: {
        Args: { p_organization_id: string }
        Returns: boolean
      }
      toggle_organization_viewer_key: {
        Args: { p_organization_id: string }
        Returns: boolean
      }
      update_apahub_access_key_password: {
        Args: { p_new_password: string; p_organization_id: string }
        Returns: boolean
      }
      update_organization_viewer_password: {
        Args: { p_new_password: string; p_organization_id: string }
        Returns: boolean
      }
      user_can_access_organization: {
        Args: { org_id: string }
        Returns: boolean
      }
      user_can_access_organization_members: {
        Args: { org_id: string }
        Returns: boolean
      }
      user_can_admin_organization: {
        Args: { org_id: string }
        Returns: boolean
      }
      user_can_manage_organization_members: {
        Args: { org_id: string }
        Returns: boolean
      }
      user_organization_check: { Args: { org_id: string }; Returns: boolean }
      verify_apahub_login: {
        Args: { p_email: string; p_password: string }
        Returns: {
          organization_id: string
          organization_name: string
        }[]
      }
      verify_organization_viewer_login: {
        Args: { p_email: string; p_password: string }
        Returns: {
          access_email: string
          organization_id: string
          viewer_user_id: string
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "player" | "viewer" | "super_admin"
      cash_session_status: "sitting" | "cashed_out"
      cash_table_status: "active" | "closed"
      cash_transaction_type: "buyin" | "rebuy" | "cashout"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "player", "viewer", "super_admin"],
      cash_session_status: ["sitting", "cashed_out"],
      cash_table_status: ["active", "closed"],
      cash_transaction_type: ["buyin", "rebuy", "cashout"],
    },
  },
} as const
