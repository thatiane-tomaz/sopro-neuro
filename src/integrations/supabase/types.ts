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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      app_error_logs: {
        Row: {
          created_at: string
          error_context: string | null
          error_message: string
          error_stack: string | null
          id: string
          page_url: string | null
          platform: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_context?: string | null
          error_message: string
          error_stack?: string | null
          id?: string
          page_url?: string | null
          platform?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          error_context?: string | null
          error_message?: string
          error_stack?: string | null
          id?: string
          page_url?: string | null
          platform?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      app_sessions: {
        Row: {
          id: string
          opened_at: string
          platform: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          opened_at?: string
          platform?: string | null
          user_id: string
        }
        Update: {
          id?: string
          opened_at?: string
          platform?: string | null
          user_id?: string
        }
        Relationships: []
      }
      brain_levels_config: {
        Row: {
          created_at: string
          label: string
          level: number
          max_sparks: number | null
          min_sparks: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          label: string
          level: number
          max_sparks?: number | null
          min_sparks: number
        }
        Update: {
          created_at?: string
          label?: string
          level?: number
          max_sparks?: number | null
          min_sparks?: number
        }
        Relationships: []
      }
      brain_sparks_config: {
        Row: {
          created_at: string
          description: string | null
          event_key: string
          once_per_day: boolean
          sparks_value: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          event_key: string
          once_per_day?: boolean
          sparks_value: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          event_key?: string
          once_per_day?: boolean
          sparks_value?: number
          updated_at?: string
        }
        Relationships: []
      }
      brain_sparks_log: {
        Row: {
          created_at: string
          event_key: string
          id: string
          metadata: NonNullable<Json>
          sparks_awarded: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_key: string
          id?: string
          metadata?: NonNullable<Json>
          sparks_awarded: number
          user_id: string
        }
        Update: {
          created_at?: string
          event_key?: string
          id?: string
          metadata?: NonNullable<Json>
          sparks_awarded?: number
          user_id?: string
        }
        Relationships: []
      }
      button_clicks: {
        Row: {
          button: string
          click_date: string
          count: number
          id: string
          page: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          button: string
          click_date?: string
          count?: number
          id?: string
          page: string
          updated_at?: string
        }
        Update: {
          button?: string
          click_date?: string
          count?: number
          id?: string
          page?: string
          updated_at?: string
        }
        Relationships: []
      }
      chat_prompts: {
        Row: {
          ativo: boolean
          categoria: string
          created_at: string
          id: string
          mensagem: string
          ordem: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          categoria: string
          created_at?: string
          id?: string
          mensagem: string
          ordem?: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          categoria?: string
          created_at?: string
          id?: string
          mensagem?: string
          ordem?: number
          updated_at?: string
        }
        Relationships: []
      }
      content_views: {
        Row: {
          content_identifier: string
          content_type: string
          id: string
          user_id: string
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          content_identifier: string
          content_type: string
          id?: string
          user_id: string
          viewed_at?: string
        }
        Update: {
          content_identifier?: string
          content_type?: string
          id?: string
          user_id?: string
          viewed_at?: string
        }
        Relationships: []
      }
      content_views_backup: {
        Row: {
          backed_up_at: string
          content_identifier: string
          content_type: string
          id: string
          user_id: string
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string
          content_identifier: string
          content_type: string
          id?: string
          user_id: string
          viewed_at?: string
        }
        Update: {
          backed_up_at?: string
          content_identifier?: string
          content_type?: string
          id?: string
          user_id?: string
          viewed_at?: string
        }
        Relationships: []
      }
      daily_content: {
        Row: {
          created_at: string
          day_number: number
          hypnosis_minutes: number | null
          id: string
          title: string
          updated_at: string
          video_minutes: number | null
          welcome_title: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_number: number
          hypnosis_minutes?: number | null
          id?: string
          title: string
          updated_at?: string
          video_minutes?: number | null
          welcome_title?: string | null
        }
        Update: {
          created_at?: string
          day_number?: number
          hypnosis_minutes?: number | null
          id?: string
          title?: string
          updated_at?: string
          video_minutes?: number | null
          welcome_title?: string | null
        }
        Relationships: []
      }
      daily_smoking_logs: {
        Row: {
          cigarettes_count: number
          created_at: string
          id: string
          log_date: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cigarettes_count: number
          created_at?: string
          id?: string
          log_date: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cigarettes_count?: number
          created_at?: string
          id?: string
          log_date?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      deleted_accounts: {
        Row: {
          deleted_at: string
          id: string
          reason: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          deleted_at?: string
          id?: string
          reason?: string | null
          user_id: string
        }
        Update: {
          deleted_at?: string
          id?: string
          reason?: string | null
          user_id?: string
        }
        Relationships: []
      }
      feedback_responses: {
        Row: {
          comment: string | null
          created_at: string
          day_number: number
          id: string
          question_type: string
          rating: number | null
          response: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          day_number: number
          id?: string
          question_type: string
          rating?: number | null
          response?: string | null
          user_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          day_number?: number
          id?: string
          question_type?: string
          rating?: number | null
          response?: string | null
          user_id?: string
        }
        Relationships: []
      }
      free_content_claims: {
        Row: {
          content_identifier: string
          created_at: string
          id: string
          kind: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content_identifier: string
          created_at?: string
          id?: string
          kind: string
          user_id: string
        }
        Update: {
          content_identifier?: string
          created_at?: string
          id?: string
          kind?: string
          user_id?: string
        }
        Relationships: []
      }
      freelist_users: {
        Row: {
          created_at: string
          email: string
          expires_at: string | null
          grupo: string | null
          id: string
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          expires_at?: string | null
          grupo?: string | null
          id?: string
          reason?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          expires_at?: string | null
          grupo?: string | null
          id?: string
          reason?: string | null
        }
        Relationships: []
      }
      habitos_jornada: {
        Row: {
          explicacao_missao: string | null
          habito_titulo: string
          hipnose: boolean
          hipnose_nome: string | null
          id: string
          imagem_nome: string | null
          missao: boolean
          missao_principal: string | null
          missao_secundaria: string | null
          objetivo_chat_missao: string | null
          posicao: string | null
          subtitulo_habito: string | null
          tema_fixo: boolean | null
          tipo_usuario: string | null
          updated_at: string | null
          video: boolean
          video_nome: string | null
        }
        ComputedFields: never
        Insert: {
          explicacao_missao?: string | null
          habito_titulo: string
          hipnose?: boolean
          hipnose_nome?: string | null
          id?: string
          imagem_nome?: string | null
          missao?: boolean
          missao_principal?: string | null
          missao_secundaria?: string | null
          objetivo_chat_missao?: string | null
          posicao?: string | null
          subtitulo_habito?: string | null
          tema_fixo?: boolean | null
          tipo_usuario?: string | null
          updated_at?: string | null
          video?: boolean
          video_nome?: string | null
        }
        Update: {
          explicacao_missao?: string | null
          habito_titulo?: string
          hipnose?: boolean
          hipnose_nome?: string | null
          id?: string
          imagem_nome?: string | null
          missao?: boolean
          missao_principal?: string | null
          missao_secundaria?: string | null
          objetivo_chat_missao?: string | null
          posicao?: string | null
          subtitulo_habito?: string | null
          tema_fixo?: boolean | null
          tipo_usuario?: string | null
          updated_at?: string | null
          video?: boolean
          video_nome?: string | null
        }
        Relationships: []
      }
      historico_jornada_usuario: {
        Row: {
          created_at: string
          habitos_selecionados: Json | null
          id: string
          jornada: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          habitos_selecionados?: Json | null
          id?: string
          jornada: string
          user_id: string
        }
        Update: {
          created_at?: string
          habitos_selecionados?: Json | null
          id?: string
          jornada?: string
          user_id?: string
        }
        Relationships: []
      }
      historico_jornada_usuario_backup: {
        Row: {
          backed_up_at: string
          created_at: string
          habitos_selecionados: Json | null
          id: string
          jornada: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string
          created_at?: string
          habitos_selecionados?: Json | null
          id?: string
          jornada: string
          user_id: string
        }
        Update: {
          backed_up_at?: string
          created_at?: string
          habitos_selecionados?: Json | null
          id?: string
          jornada?: string
          user_id?: string
        }
        Relationships: []
      }
      journey_tracking: {
        Row: {
          created_at: string
          finished_at: string | null
          id: string
          interaction_type: string
          progress_percentage: number | null
          started_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          finished_at?: string | null
          id?: string
          interaction_type: string
          progress_percentage?: number | null
          started_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          finished_at?: string | null
          id?: string
          interaction_type?: string
          progress_percentage?: number | null
          started_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      journey_tracking_backup: {
        Row: {
          backed_up_at: string
          created_at: string
          finished_at: string | null
          id: string
          interaction_type: string
          progress_percentage: number | null
          started_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string
          created_at?: string
          finished_at?: string | null
          id?: string
          interaction_type: string
          progress_percentage?: number | null
          started_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          backed_up_at?: string
          created_at?: string
          finished_at?: string | null
          id?: string
          interaction_type?: string
          progress_percentage?: number | null
          started_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mural_posts: {
        Row: {
          approved_at: string | null
          author_name: string | null
          color_hue: number
          content: string
          created_at: string
          day_number: number | null
          habito_titulo: string | null
          id: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          author_name?: string | null
          color_hue?: number
          content: string
          created_at?: string
          day_number?: number | null
          habito_titulo?: string | null
          id?: string
          status?: string
          user_id: string
        }
        Update: {
          approved_at?: string | null
          author_name?: string | null
          color_hue?: number
          content?: string
          created_at?: string
          day_number?: number | null
          habito_titulo?: string | null
          id?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      neo_explica: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          jornada: string | null
          ordem: number
          pasta: string
          segundos_por_imagem: number
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          jornada?: string | null
          ordem?: number
          pasta: string
          segundos_por_imagem?: number
          titulo: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          jornada?: string | null
          ordem?: number
          pasta?: string
          segundos_por_imagem?: number
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      neo_explica_estado: {
        Row: {
          exibido_em: string
          explica_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          exibido_em?: string
          explica_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          exibido_em?: string
          explica_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "neo_explica_estado_explica_id_fkey"
            columns: ["explica_id"]
            isOneToOne: false
            referencedRelation: "neo_explica"
            referencedColumns: ["id"]
          },
        ]
      }
      neo_explica_views: {
        Row: {
          aberto_em: string
          concluido_em: string | null
          explica_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aberto_em?: string
          concluido_em?: string | null
          explica_id: string
          id?: string
          user_id: string
        }
        Update: {
          aberto_em?: string
          concluido_em?: string | null
          explica_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "neo_explica_views_explica_id_fkey"
            columns: ["explica_id"]
            isOneToOne: false
            referencedRelation: "neo_explica"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_campaigns: {
        Row: {
          active: boolean
          created_at: string
          frequency: string | null
          id: string
          journey: string
          kind: string
          message: string
          min_hours_between: number
          name: string
          priority: number
          send_at: string | null
          sent_at: string | null
          slot_hours: number[]
          slot_minute: number
          title: string
          trigger_key: string | null
          updated_at: string
          weekday: number | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          frequency?: string | null
          id?: string
          journey?: string
          kind: string
          message: string
          min_hours_between?: number
          name: string
          priority?: number
          send_at?: string | null
          sent_at?: string | null
          slot_hours?: number[]
          slot_minute?: number
          title?: string
          trigger_key?: string | null
          updated_at?: string
          weekday?: number | null
        }
        Update: {
          active?: boolean
          created_at?: string
          frequency?: string | null
          id?: string
          journey?: string
          kind?: string
          message?: string
          min_hours_between?: number
          name?: string
          priority?: number
          send_at?: string | null
          sent_at?: string | null
          slot_hours?: number[]
          slot_minute?: number
          title?: string
          trigger_key?: string | null
          updated_at?: string
          weekday?: number | null
        }
        Relationships: []
      }
      notification_sends: {
        Row: {
          campaign_id: string
          cancelled_at: string | null
          id: string
          kind: string
          onesignal_notification_id: string | null
          onesignal_response: Json | null
          sent_at: string
          slot: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          cancelled_at?: string | null
          id?: string
          kind: string
          onesignal_notification_id?: string | null
          onesignal_response?: Json | null
          sent_at?: string
          slot?: string | null
          user_id: string
        }
        Update: {
          campaign_id?: string
          cancelled_at?: string | null
          id?: string
          kind?: string
          onesignal_notification_id?: string | null
          onesignal_response?: Json | null
          sent_at?: string
          slot?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "notification_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_responses: {
        Row: {
          age: string | null
          cigarettes_per_day: number | null
          completed_at: string
          gender: string | null
          id: string
          last_cigarette_date: string | null
          smoking_fears: string[] | null
          smoking_frequency: string | null
          smoking_reasons: string[] | null
          smoking_types: string[] | null
          user_id: string
          vapes_per_month: number | null
          weekly_cost: string | null
          weekly_cost_value: number | null
        }
        ComputedFields: never
        Insert: {
          age?: string | null
          cigarettes_per_day?: number | null
          completed_at?: string
          gender?: string | null
          id?: string
          last_cigarette_date?: string | null
          smoking_fears?: string[] | null
          smoking_frequency?: string | null
          smoking_reasons?: string[] | null
          smoking_types?: string[] | null
          user_id: string
          vapes_per_month?: number | null
          weekly_cost?: string | null
          weekly_cost_value?: number | null
        }
        Update: {
          age?: string | null
          cigarettes_per_day?: number | null
          completed_at?: string
          gender?: string | null
          id?: string
          last_cigarette_date?: string | null
          smoking_fears?: string[] | null
          smoking_frequency?: string | null
          smoking_reasons?: string[] | null
          smoking_types?: string[] | null
          user_id?: string
          vapes_per_month?: number | null
          weekly_cost?: string | null
          weekly_cost_value?: number | null
        }
        Relationships: []
      }
      onboarding_responses_backup: {
        Row: {
          age: string | null
          backed_up_at: string
          cigarettes_per_day: number | null
          completed_at: string
          gender: string | null
          id: string
          last_cigarette_date: string | null
          smoking_fears: string[] | null
          smoking_frequency: string | null
          smoking_reasons: string[] | null
          smoking_types: string[] | null
          user_id: string
          vapes_per_month: number | null
          weekly_cost: string | null
          weekly_cost_value: number | null
        }
        ComputedFields: never
        Insert: {
          age?: string | null
          backed_up_at?: string
          cigarettes_per_day?: number | null
          completed_at?: string
          gender?: string | null
          id?: string
          last_cigarette_date?: string | null
          smoking_fears?: string[] | null
          smoking_frequency?: string | null
          smoking_reasons?: string[] | null
          smoking_types?: string[] | null
          user_id: string
          vapes_per_month?: number | null
          weekly_cost?: string | null
          weekly_cost_value?: number | null
        }
        Update: {
          age?: string | null
          backed_up_at?: string
          cigarettes_per_day?: number | null
          completed_at?: string
          gender?: string | null
          id?: string
          last_cigarette_date?: string | null
          smoking_fears?: string[] | null
          smoking_frequency?: string | null
          smoking_reasons?: string[] | null
          smoking_types?: string[] | null
          user_id?: string
          vapes_per_month?: number | null
          weekly_cost?: string | null
          weekly_cost_value?: number | null
        }
        Relationships: []
      }
      onboarding_responses_v2: {
        Row: {
          created_at: string
          email: string | null
          id: string
          jornada_inicial: string
          respostas: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          jornada_inicial: string
          respostas?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          jornada_inicial?: string
          respostas?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      onboarding_responses_v2_backup: {
        Row: {
          backed_up_at: string
          created_at: string
          email: string | null
          id: string
          jornada_inicial: string
          respostas: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string
          created_at?: string
          email?: string | null
          id?: string
          jornada_inicial: string
          respostas?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          backed_up_at?: string
          created_at?: string
          email?: string | null
          id?: string
          jornada_inicial?: string
          respostas?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      phases: {
        Row: {
          created_at: string
          id: string
          phase_number: number
          subtitle: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          phase_number: number
          subtitle: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          phase_number?: number
          subtitle?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          brain_last_active_at: string
          brain_last_login_date: string | null
          brain_login_streak: number
          brain_sparks: number
          created_at: string
          display_name: string | null
          email: string | null
          id: string
          last_push_sent_at: string | null
          onesignal_player_id: string | null
          platform: string | null
          push_last_kind: string | null
          push_last_rotativa_id: string | null
          start_here_seen: boolean
          subscription_status: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_last_active_at?: string
          brain_last_login_date?: string | null
          brain_login_streak?: number
          brain_sparks?: number
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          last_push_sent_at?: string | null
          onesignal_player_id?: string | null
          platform?: string | null
          push_last_kind?: string | null
          push_last_rotativa_id?: string | null
          start_here_seen?: boolean
          subscription_status?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_last_active_at?: string
          brain_last_login_date?: string | null
          brain_login_streak?: number
          brain_sparks?: number
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          last_push_sent_at?: string | null
          onesignal_player_id?: string | null
          platform?: string | null
          push_last_kind?: string | null
          push_last_rotativa_id?: string | null
          start_here_seen?: boolean
          subscription_status?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      push_messages: {
        Row: {
          active: boolean
          created_at: string
          id: string
          message: string
          sequence_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          message: string
          sequence_order: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          message?: string
          sequence_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      push_send_log: {
        Row: {
          id: string
          onesignal_response: Json | null
          push_message_id: string
          recipients_count: number
          sent_at: string
          sequence_order: number
          slot: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          onesignal_response?: Json | null
          push_message_id: string
          recipients_count?: number
          sent_at?: string
          sequence_order: number
          slot: string
        }
        Update: {
          id?: string
          onesignal_response?: Json | null
          push_message_id?: string
          recipients_count?: number
          sent_at?: string
          sequence_order?: number
          slot?: string
        }
        Relationships: [
          {
            foreignKeyName: "push_send_log_push_message_id_fkey"
            columns: ["push_message_id"]
            isOneToOne: false
            referencedRelation: "push_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      resultado_missao_usuario: {
        Row: {
          consentiu_postar: boolean
          created_at: string
          habito_id: string
          id: string
          performance: Database["public"]["Enums"]["missao_performance"] | null
          postado_no_mural: boolean
          resumo_mural: string | null
          transcript: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consentiu_postar?: boolean
          created_at?: string
          habito_id: string
          id?: string
          performance?: Database["public"]["Enums"]["missao_performance"] | null
          postado_no_mural?: boolean
          resumo_mural?: string | null
          transcript?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          consentiu_postar?: boolean
          created_at?: string
          habito_id?: string
          id?: string
          performance?: Database["public"]["Enums"]["missao_performance"] | null
          postado_no_mural?: boolean
          resumo_mural?: string | null
          transcript?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "resultado_missao_usuario_habito_id_fkey"
            columns: ["habito_id"]
            isOneToOne: false
            referencedRelation: "habitos_jornada"
            referencedColumns: ["id"]
          },
        ]
      }
      resultado_missao_usuario_backup: {
        Row: {
          backed_up_at: string
          consentiu_postar: boolean
          created_at: string
          habito_id: string
          id: string
          performance: Database["public"]["Enums"]["missao_performance"] | null
          postado_no_mural: boolean
          resumo_mural: string | null
          transcript: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string
          consentiu_postar?: boolean
          created_at?: string
          habito_id: string
          id?: string
          performance?: Database["public"]["Enums"]["missao_performance"] | null
          postado_no_mural?: boolean
          resumo_mural?: string | null
          transcript?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          backed_up_at?: string
          consentiu_postar?: boolean
          created_at?: string
          habito_id?: string
          id?: string
          performance?: Database["public"]["Enums"]["missao_performance"] | null
          postado_no_mural?: boolean
          resumo_mural?: string | null
          transcript?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          amount_paid: number | null
          cancellation_notes: string | null
          cancellation_reason:
            | Database["public"]["Enums"]["cancellation_reason"]
            | null
          cancelled_at: string | null
          created_at: string
          email: string | null
          expires_at: string | null
          id: string
          plan_type: string
          platform: string | null
          previous_status:
            | Database["public"]["Enums"]["subscription_status"]
            | null
          started_at: string
          status: Database["public"]["Enums"]["subscription_status"]
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number | null
          cancellation_notes?: string | null
          cancellation_reason?:
            | Database["public"]["Enums"]["cancellation_reason"]
            | null
          cancelled_at?: string | null
          created_at?: string
          email?: string | null
          expires_at?: string | null
          id?: string
          plan_type?: string
          platform?: string | null
          previous_status?:
            | Database["public"]["Enums"]["subscription_status"]
            | null
          started_at?: string
          status?: Database["public"]["Enums"]["subscription_status"]
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          amount_paid?: number | null
          cancellation_notes?: string | null
          cancellation_reason?:
            | Database["public"]["Enums"]["cancellation_reason"]
            | null
          cancelled_at?: string | null
          created_at?: string
          email?: string | null
          expires_at?: string | null
          id?: string
          plan_type?: string
          platform?: string | null
          previous_status?:
            | Database["public"]["Enums"]["subscription_status"]
            | null
          started_at?: string
          status?: Database["public"]["Enums"]["subscription_status"]
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      subscriptions_daily: {
        Row: {
          accounts_created: number
          accounts_created_android: number
          accounts_created_freedom: number
          accounts_created_ios: number
          accounts_created_reduction: number
          payments: number
          payments_android: number
          payments_freedom: number
          payments_ios: number
          payments_reduction: number
          report_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accounts_created?: number
          accounts_created_android?: number
          accounts_created_freedom?: number
          accounts_created_ios?: number
          accounts_created_reduction?: number
          payments?: number
          payments_android?: number
          payments_freedom?: number
          payments_ios?: number
          payments_reduction?: number
          report_date: string
          updated_at?: string
        }
        Update: {
          accounts_created?: number
          accounts_created_android?: number
          accounts_created_freedom?: number
          accounts_created_ios?: number
          accounts_created_reduction?: number
          payments?: number
          payments_android?: number
          payments_freedom?: number
          payments_ios?: number
          payments_reduction?: number
          report_date?: string
          updated_at?: string
        }
        Relationships: []
      }
      triggers_content: {
        Row: {
          created_at: string
          description: string
          display_order: number
          duration_minutes: number | null
          file_name: string
          id: string
          is_active: boolean
          section: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          display_order?: number
          duration_minutes?: number | null
          file_name: string
          id?: string
          is_active?: boolean
          section?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          display_order?: number
          duration_minutes?: number | null
          file_name?: string
          id?: string
          is_active?: boolean
          section?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      ultima_jornada_usuario: {
        Row: {
          created_at: string
          jornada: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          jornada: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          jornada?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_progress_summary: {
        Row: {
          created_at: string
          email: string | null
          id: string
          last_app_access: string
          last_completed_at: string | null
          last_completed_day: number | null
          last_completed_label: string | null
          last_completed_type: string | null
          max_unlocked_day: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          last_app_access?: string
          last_completed_at?: string | null
          last_completed_day?: number | null
          last_completed_label?: string | null
          last_completed_type?: string | null
          max_unlocked_day?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          last_app_access?: string
          last_completed_at?: string | null
          last_completed_day?: number | null
          last_completed_label?: string | null
          last_completed_type?: string | null
          max_unlocked_day?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_progress_summary_backup: {
        Row: {
          backed_up_at: string
          created_at: string
          email: string | null
          id: string
          last_app_access: string
          last_completed_at: string | null
          last_completed_day: number | null
          last_completed_label: string | null
          last_completed_type: string | null
          max_unlocked_day: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string
          created_at?: string
          email?: string | null
          id?: string
          last_app_access?: string
          last_completed_at?: string | null
          last_completed_day?: number | null
          last_completed_label?: string | null
          last_completed_type?: string | null
          max_unlocked_day?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          backed_up_at?: string
          created_at?: string
          email?: string | null
          id?: string
          last_app_access?: string
          last_completed_at?: string | null
          last_completed_day?: number | null
          last_completed_label?: string | null
          last_completed_type?: string | null
          max_unlocked_day?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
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
      user_current_status: {
        Row: {
          email: string | null
          hipnose_status: string | null
          jornada: string | null
          jornada_concluida: boolean | null
          missao_status: string | null
          proximo_tema: string | null
          tema_atual: string | null
          tema_atual_posicao: number | null
          ultima_sessao: string | null
          user_id: string | null
          video_status: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      award_sparks: {
        Args: { p_event_key: string; p_metadata?: Json }
        Returns: Json
      }
      crosstab: { Args: { "": string }; Returns: Record<string, unknown>[] }
      crosstab2: {
        Args: { "": string }
        Returns: Database["public"]["CompositeTypes"]["tablefunc_crosstab_2"][]
        SetofOptions: {
          from: "*"
          to: "tablefunc_crosstab_2"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      crosstab3: {
        Args: { "": string }
        Returns: Database["public"]["CompositeTypes"]["tablefunc_crosstab_3"][]
        SetofOptions: {
          from: "*"
          to: "tablefunc_crosstab_3"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      crosstab4: {
        Args: { "": string }
        Returns: Database["public"]["CompositeTypes"]["tablefunc_crosstab_4"][]
        SetofOptions: {
          from: "*"
          to: "tablefunc_crosstab_4"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_current_subscription: {
        Args: { user_uuid: string }
        Returns: {
          amount_paid: number | null
          cancellation_notes: string | null
          cancellation_reason:
            | Database["public"]["Enums"]["cancellation_reason"]
            | null
          cancelled_at: string | null
          created_at: string
          email: string | null
          expires_at: string | null
          id: string
          plan_type: string
          platform: string | null
          previous_status:
            | Database["public"]["Enums"]["subscription_status"]
            | null
          started_at: string
          status: Database["public"]["Enums"]["subscription_status"]
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          updated_at: string
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "subscriptions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      get_day_completion_time: {
        Args: { p_day: number; p_user_id: string }
        Returns: string
      }
      get_user_journey: { Args: { p_user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_button_click: {
        Args: { _button: string; _page: string }
        Returns: undefined
      }
      is_day_completed: {
        Args: { p_day: number; p_user_id: string }
        Returns: boolean
      }
      mark_start_here_seen: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      recalculate_subscriptions_daily: {
        Args: { p_from: string; p_to: string }
        Returns: undefined
      }
      register_login_and_award: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      cancellation_reason:
        | "user_request"
        | "payment_failed"
        | "expired"
        | "upgrade"
        | "downgrade"
        | "admin_action"
      missao_performance:
        | "Quebrou o hábito"
        | "Enfraqueceu o hábito"
        | "Melhorou consciência sobre o hábito"
        | "Não teve impacto positivo"
      subscription_status: "free" | "premium" | "cancelled" | "expired"
    }
    CompositeTypes: {
      tablefunc_crosstab_2: {
        row_name: string | null
        category_1: string | null
        category_2: string | null
      }
      tablefunc_crosstab_3: {
        row_name: string | null
        category_1: string | null
        category_2: string | null
        category_3: string | null
      }
      tablefunc_crosstab_4: {
        row_name: string | null
        category_1: string | null
        category_2: string | null
        category_3: string | null
        category_4: string | null
      }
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
      app_role: ["admin", "moderator", "user"],
      cancellation_reason: [
        "user_request",
        "payment_failed",
        "expired",
        "upgrade",
        "downgrade",
        "admin_action",
      ],
      missao_performance: [
        "Quebrou o hábito",
        "Enfraqueceu o hábito",
        "Melhorou consciência sobre o hábito",
        "Não teve impacto positivo",
      ],
      subscription_status: ["free", "premium", "cancelled", "expired"],
    },
  },
} as const
