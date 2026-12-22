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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      abandoned_cart_alerts: {
        Row: {
          cart_snapshot: NonNullable<Json>
          cutoff_hours: number
          email_outbox_id: string | null
          first_detected_at: string
          helpdesk_ticket_id: string | null
          id: string
          last_detected_at: string
          notification_id: string | null
          status: string
          total_amount: number
          total_items: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cart_snapshot?: NonNullable<Json>
          cutoff_hours?: number
          email_outbox_id?: string | null
          first_detected_at?: string
          helpdesk_ticket_id?: string | null
          id?: string
          last_detected_at?: string
          notification_id?: string | null
          status?: string
          total_amount?: number
          total_items?: number
          user_id: string
        }
        Update: {
          cart_snapshot?: NonNullable<Json>
          cutoff_hours?: number
          email_outbox_id?: string | null
          first_detected_at?: string
          helpdesk_ticket_id?: string | null
          id?: string
          last_detected_at?: string
          notification_id?: string | null
          status?: string
          total_amount?: number
          total_items?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "abandoned_cart_alerts_email_outbox_id_fkey"
            columns: ["email_outbox_id"]
            isOneToOne: false
            referencedRelation: "customer_automation_outbox"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "abandoned_cart_alerts_helpdesk_ticket_id_fkey"
            columns: ["helpdesk_ticket_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "abandoned_cart_alerts_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "admin_notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      account_payments: {
        Row: {
          account_number: string | null
          amount: number
          amount_bbd: number | null
          bank_reference: string | null
          card_saved_at: string | null
          confirmed_at: string | null
          created_at: string
          crm_customer_id: number | null
          currency: string
          fx_rate_bbd_per_usd: number | null
          gateway_fail_rc: string | null
          gateway_oid: string | null
          gateway_response_code: string | null
          id: string
          provider: string
          saved_payment_method_id: string | null
          statement_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          amount: number
          amount_bbd?: number | null
          bank_reference?: string | null
          card_saved_at?: string | null
          confirmed_at?: string | null
          created_at?: string
          crm_customer_id?: number | null
          currency?: string
          fx_rate_bbd_per_usd?: number | null
          gateway_fail_rc?: string | null
          gateway_oid?: string | null
          gateway_response_code?: string | null
          id?: string
          provider?: string
          saved_payment_method_id?: string | null
          statement_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          account_number?: string | null
          amount?: number
          amount_bbd?: number | null
          bank_reference?: string | null
          card_saved_at?: string | null
          confirmed_at?: string | null
          created_at?: string
          crm_customer_id?: number | null
          currency?: string
          fx_rate_bbd_per_usd?: number | null
          gateway_fail_rc?: string | null
          gateway_oid?: string | null
          gateway_response_code?: string | null
          id?: string
          provider?: string
          saved_payment_method_id?: string | null
          statement_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_payments_saved_payment_method_id_fkey"
            columns: ["saved_payment_method_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_methods"
            referencedColumns: ["id"]
          },
        ]
      }
      activities: {
        Row: {
          activity_type: string | null
          call_outcome: string | null
          completed_at: string | null
          contact_id: string | null
          content: string | null
          created_at: string | null
          created_by: string | null
          due_at: string | null
          id: string
          opportunity_id: string | null
          owner_id: string | null
          priority: string
          status: string | null
          task_channel: Database["public"]["Enums"]["activity_task_channel"]
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activity_type?: string | null
          call_outcome?: string | null
          completed_at?: string | null
          contact_id?: string | null
          content?: string | null
          created_at?: string | null
          created_by?: string | null
          due_at?: string | null
          id?: string
          opportunity_id?: string | null
          owner_id?: string | null
          priority?: string
          status?: string | null
          task_channel?: Database["public"]["Enums"]["activity_task_channel"]
          type?: string
          updated_at?: string
        }
        Update: {
          activity_type?: string | null
          call_outcome?: string | null
          completed_at?: string | null
          contact_id?: string | null
          content?: string | null
          created_at?: string | null
          created_by?: string | null
          due_at?: string | null
          id?: string
          opportunity_id?: string | null
          owner_id?: string | null
          priority?: string
          status?: string | null
          task_channel?: Database["public"]["Enums"]["activity_task_channel"]
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "activities_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activities_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
          {
            foreignKeyName: "activities_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
        ]
      }
      activity_attachments: {
        Row: {
          activity_id: string
          byte_size: number
          created_at: string
          file_name: string
          id: string
          mime_type: string
          storage_path: string
          uploaded_by_user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          byte_size: number
          created_at?: string
          file_name: string
          id?: string
          mime_type: string
          storage_path: string
          uploaded_by_user_id: string
        }
        Update: {
          activity_id?: string
          byte_size?: number
          created_at?: string
          file_name?: string
          id?: string
          mime_type?: string
          storage_path?: string
          uploaded_by_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_attachments_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
        ]
      }
      activity_automation_runs: {
        Row: {
          activity_id: string
          approved_at: string | null
          approved_by: string | null
          automation_id: string
          created_at: string
          error: string | null
          executed_at: string | null
          id: string
          idempotency_key: string
          proposed_action: NonNullable<Json>
          result: Json | null
          status: string
          trigger_state: string
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          approved_at?: string | null
          approved_by?: string | null
          automation_id: string
          created_at?: string
          error?: string | null
          executed_at?: string | null
          id?: string
          idempotency_key: string
          proposed_action: NonNullable<Json>
          result?: Json | null
          status?: string
          trigger_state: string
        }
        Update: {
          activity_id?: string
          approved_at?: string | null
          approved_by?: string | null
          automation_id?: string
          created_at?: string
          error?: string | null
          executed_at?: string | null
          id?: string
          idempotency_key?: string
          proposed_action?: NonNullable<Json>
          result?: Json | null
          status?: string
          trigger_state?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_automation_runs_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_automation_runs_automation_id_fkey"
            columns: ["automation_id"]
            isOneToOne: false
            referencedRelation: "activity_automations"
            referencedColumns: ["id"]
          },
        ]
      }
      activity_automations: {
        Row: {
          activity_id: string
          config: NonNullable<Json>
          created_at: string
          created_by: string | null
          enabled: boolean
          id: string
          recipe: string
          trigger_state: string
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          config?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          id?: string
          recipe: string
          trigger_state?: string
        }
        Update: {
          activity_id?: string
          config?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          id?: string
          recipe?: string
          trigger_state?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_automations_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
        ]
      }
      activity_participants: {
        Row: {
          activity_id: string
          added_by: string | null
          created_at: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          added_by?: string | null
          created_at?: string
          role: string
          user_id: string
        }
        Update: {
          activity_id?: string
          added_by?: string | null
          created_at?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_participants_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
        ]
      }
      addon_clash_rules: {
        Row: {
          addon_id_a: string
          addon_id_b: string
          created_at: string
          created_by: string | null
          id: string
          reason: string
        }
        ComputedFields: never
        Insert: {
          addon_id_a: string
          addon_id_b: string
          created_at?: string
          created_by?: string | null
          id?: string
          reason: string
        }
        Update: {
          addon_id_a?: string
          addon_id_b?: string
          created_at?: string
          created_by?: string | null
          id?: string
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "addon_clash_rules_addon_id_a_fkey"
            columns: ["addon_id_a"]
            isOneToOne: false
            referencedRelation: "addons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "addon_clash_rules_addon_id_a_fkey"
            columns: ["addon_id_a"]
            isOneToOne: false
            referencedRelation: "addons_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "addon_clash_rules_addon_id_b_fkey"
            columns: ["addon_id_b"]
            isOneToOne: false
            referencedRelation: "addons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "addon_clash_rules_addon_id_b_fkey"
            columns: ["addon_id_b"]
            isOneToOne: false
            referencedRelation: "addons_public"
            referencedColumns: ["id"]
          },
        ]
      }
      addon_pricing_sheets: {
        Row: {
          addon_id: string
          created_at: string
          id: string
          price_override: number | null
          pricing_sheet_id: string
        }
        ComputedFields: never
        Insert: {
          addon_id: string
          created_at?: string
          id?: string
          price_override?: number | null
          pricing_sheet_id: string
        }
        Update: {
          addon_id?: string
          created_at?: string
          id?: string
          price_override?: number | null
          pricing_sheet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "addon_pricing_sheets_addon_id_fkey"
            columns: ["addon_id"]
            isOneToOne: false
            referencedRelation: "addons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "addon_pricing_sheets_addon_id_fkey"
            columns: ["addon_id"]
            isOneToOne: false
            referencedRelation: "addons_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "addon_pricing_sheets_pricing_sheet_id_fkey"
            columns: ["pricing_sheet_id"]
            isOneToOne: false
            referencedRelation: "pricing_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      addons: {
        Row: {
          auto_rule: Json | null
          category: string
          cost: number
          created_at: string
          description: string
          id: string
          is_active: boolean
          is_auto: boolean
          is_popular: boolean
          name: string
          price: number
          show_on_website: boolean
          sku: string
          sort_order: number
          stock_orderable: boolean
          supplier_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auto_rule?: Json | null
          category?: string
          cost?: number
          created_at?: string
          description?: string
          id?: string
          is_active?: boolean
          is_auto?: boolean
          is_popular?: boolean
          name: string
          price?: number
          show_on_website?: boolean
          sku?: string
          sort_order?: number
          stock_orderable?: boolean
          supplier_id?: string | null
          updated_at?: string
        }
        Update: {
          auto_rule?: Json | null
          category?: string
          cost?: number
          created_at?: string
          description?: string
          id?: string
          is_active?: boolean
          is_auto?: boolean
          is_popular?: boolean
          name?: string
          price?: number
          show_on_website?: boolean
          sku?: string
          sort_order?: number
          stock_orderable?: boolean
          supplier_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "addons_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_notification_receipts: {
        Row: {
          created_at: string
          dismissed_at: string | null
          id: string
          notification_id: string
          read_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dismissed_at?: string | null
          id?: string
          notification_id: string
          read_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          dismissed_at?: string | null
          id?: string
          notification_id?: string
          read_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_notification_receipts_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "admin_notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_notifications: {
        Row: {
          created_at: string
          event_type: string
          href: string | null
          id: string
          message: string
          metadata: NonNullable<Json>
          related_ticket_id: string | null
          related_user_id: string | null
          severity: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          href?: string | null
          id?: string
          message: string
          metadata?: NonNullable<Json>
          related_ticket_id?: string | null
          related_user_id?: string | null
          severity?: string
          title: string
        }
        Update: {
          created_at?: string
          event_type?: string
          href?: string | null
          id?: string
          message?: string
          metadata?: NonNullable<Json>
          related_ticket_id?: string | null
          related_user_id?: string | null
          severity?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_notifications_related_ticket_id_fkey"
            columns: ["related_ticket_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_agent_secrets: {
        Row: {
          encrypted_secret: string
          settings_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          encrypted_secret: string
          settings_id: string
          updated_at?: string
        }
        Update: {
          encrypted_secret?: string
          settings_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_agent_secrets_settings_id_fkey"
            columns: ["settings_id"]
            isOneToOne: true
            referencedRelation: "ai_agent_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_agent_settings: {
        Row: {
          created_at: string
          enabled: boolean
          has_secret: boolean
          id: string
          last_error: string | null
          last_tested_at: string | null
          model: string | null
          provider: string
          status: string
          tenant_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          has_secret?: boolean
          id?: string
          last_error?: string | null
          last_tested_at?: string | null
          model?: string | null
          provider: string
          status?: string
          tenant_key?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          has_secret?: boolean
          id?: string
          last_error?: string | null
          last_tested_at?: string | null
          model?: string | null
          provider?: string
          status?: string
          tenant_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_spend_events: {
        Row: {
          charge_source: string | null
          charge_usd: number | null
          function_name: string
          http_status: number | null
          id: string
          input_tokens: number | null
          model: string | null
          occurred_at: string
          output_tokens: number | null
          product: string
          provider: string
          units: number | null
        }
        ComputedFields: never
        Insert: {
          charge_source?: string | null
          charge_usd?: number | null
          function_name: string
          http_status?: number | null
          id?: string
          input_tokens?: number | null
          model?: string | null
          occurred_at?: string
          output_tokens?: number | null
          product: string
          provider: string
          units?: number | null
        }
        Update: {
          charge_source?: string | null
          charge_usd?: number | null
          function_name?: string
          http_status?: number | null
          id?: string
          input_tokens?: number | null
          model?: string | null
          occurred_at?: string
          output_tokens?: number | null
          product?: string
          provider?: string
          units?: number | null
        }
        Relationships: []
      }
      ai_spend_snapshots: {
        Row: {
          as_of: string
          balance_amount: number | null
          credit_capacity_amount: number | null
          product: string
          provider: string
          source: string
          spend_30d_usd: number | null
          unit: string
          updated_at: string
          used_30d_amount: number | null
        }
        ComputedFields: never
        Insert: {
          as_of?: string
          balance_amount?: number | null
          credit_capacity_amount?: number | null
          product: string
          provider: string
          source?: string
          spend_30d_usd?: number | null
          unit?: string
          updated_at?: string
          used_30d_amount?: number | null
        }
        Update: {
          as_of?: string
          balance_amount?: number | null
          credit_capacity_amount?: number | null
          product?: string
          provider?: string
          source?: string
          spend_30d_usd?: number | null
          unit?: string
          updated_at?: string
          used_30d_amount?: number | null
        }
        Relationships: []
      }
      api_audit_log: {
        Row: {
          api_key_id: string | null
          created_at: string
          id: string
          ip: string | null
          method: string
          request_summary: Json | null
          resource: string
          resource_id: string | null
          response_summary: Json | null
          status: number
        }
        ComputedFields: never
        Insert: {
          api_key_id?: string | null
          created_at?: string
          id?: string
          ip?: string | null
          method: string
          request_summary?: Json | null
          resource: string
          resource_id?: string | null
          response_summary?: Json | null
          status: number
        }
        Update: {
          api_key_id?: string | null
          created_at?: string
          id?: string
          ip?: string | null
          method?: string
          request_summary?: Json | null
          resource?: string
          resource_id?: string | null
          response_summary?: Json | null
          status?: number
        }
        Relationships: [
          {
            foreignKeyName: "api_audit_log_api_key_id_fkey"
            columns: ["api_key_id"]
            isOneToOne: false
            referencedRelation: "api_keys"
            referencedColumns: ["id"]
          },
        ]
      }
      api_keys: {
        Row: {
          created_at: string
          created_by: string | null
          draft_pricelist_version_id: number | null
          expires_at: string | null
          id: string
          key_hash: string
          key_prefix: string
          last_used_at: string | null
          name: string
          revoked_at: string | null
          scopes: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          draft_pricelist_version_id?: number | null
          expires_at?: string | null
          id?: string
          key_hash: string
          key_prefix: string
          last_used_at?: string | null
          name: string
          revoked_at?: string | null
          scopes?: string[]
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          draft_pricelist_version_id?: number | null
          expires_at?: string | null
          id?: string
          key_hash?: string
          key_prefix?: string
          last_used_at?: string | null
          name?: string
          revoked_at?: string | null
          scopes?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "api_keys_draft_pricelist_version_id_fkey"
            columns: ["draft_pricelist_version_id"]
            isOneToOne: false
            referencedRelation: "pricelist_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_books: {
        Row: {
          accum_dep: number
          asset_id: string
          book: string
          convention: string
          created_at: string
          id: string
          method: string
          opening_accum_dep: number
          opening_as_of: string | null
          rate_pct: number | null
          residual_value: number
          updated_at: string
          useful_life_months: number
        }
        ComputedFields: never
        Insert: {
          accum_dep?: number
          asset_id: string
          book?: string
          convention?: string
          created_at?: string
          id?: string
          method?: string
          opening_accum_dep?: number
          opening_as_of?: string | null
          rate_pct?: number | null
          residual_value?: number
          updated_at?: string
          useful_life_months: number
        }
        Update: {
          accum_dep?: number
          asset_id?: string
          book?: string
          convention?: string
          created_at?: string
          id?: string
          method?: string
          opening_accum_dep?: number
          opening_as_of?: string | null
          rate_pct?: number | null
          residual_value?: number
          updated_at?: string
          useful_life_months?: number
        }
        Relationships: [
          {
            foreignKeyName: "asset_books_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_classes: {
        Row: {
          created_at: string
          default_life_months: number
          default_method: string
          default_residual_pct: number
          id: string
          is_intangible: boolean
          name: string
          qbo_accum_account: string
          qbo_cost_account: string
          qbo_disposal_account: string
          qbo_expense_cogs_account: string
          qbo_expense_overhead_account: string
          sort_order: number
          tax_class_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_life_months: number
          default_method?: string
          default_residual_pct?: number
          id?: string
          is_intangible?: boolean
          name: string
          qbo_accum_account: string
          qbo_cost_account: string
          qbo_disposal_account: string
          qbo_expense_cogs_account: string
          qbo_expense_overhead_account: string
          sort_order?: number
          tax_class_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          default_life_months?: number
          default_method?: string
          default_residual_pct?: number
          id?: string
          is_intangible?: boolean
          name?: string
          qbo_accum_account?: string
          qbo_cost_account?: string
          qbo_disposal_account?: string
          qbo_expense_cogs_account?: string
          qbo_expense_overhead_account?: string
          sort_order?: number
          tax_class_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_classes_tax_class_id_fkey"
            columns: ["tax_class_id"]
            isOneToOne: false
            referencedRelation: "asset_tax_classes"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_events: {
        Row: {
          amount: number | null
          asset_id: string
          created_at: string
          created_by: string | null
          gain_loss: number | null
          id: string
          memo: string | null
          occurred_on: string
          proceeds: number | null
          type: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          asset_id: string
          created_at?: string
          created_by?: string | null
          gain_loss?: number | null
          id?: string
          memo?: string | null
          occurred_on: string
          proceeds?: number | null
          type: string
        }
        Update: {
          amount?: number | null
          asset_id?: string
          created_at?: string
          created_by?: string | null
          gain_loss?: number | null
          id?: string
          memo?: string | null
          occurred_on?: string
          proceeds?: number | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_events_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_tax_classes: {
        Row: {
          annual_allowance_pct: number | null
          created_at: string
          id: string
          initial_allowance_pct: number | null
          name: string
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          annual_allowance_pct?: number | null
          created_at?: string
          id?: string
          initial_allowance_pct?: number | null
          name: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          annual_allowance_pct?: number | null
          created_at?: string
          id?: string
          initial_allowance_pct?: number | null
          name?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      assets: {
        Row: {
          acquired_on: string | null
          class_id: string
          cost: number
          created_at: string
          created_by: string | null
          custodian_employee_id: string | null
          description: string | null
          disposed_on: string | null
          expense_target: string
          id: string
          in_service_on: string | null
          invoice_ref: string | null
          legacy_qbo_account: string | null
          location: string | null
          manufacturer: string | null
          model: string | null
          name: string
          notes: string | null
          original_amount: number | null
          original_currency: string | null
          parent_asset_id: string | null
          serial_no: string | null
          status: string
          supplier: string | null
          tag: string
          updated_at: string
          warranty_expires_on: string | null
        }
        ComputedFields: never
        Insert: {
          acquired_on?: string | null
          class_id: string
          cost?: number
          created_at?: string
          created_by?: string | null
          custodian_employee_id?: string | null
          description?: string | null
          disposed_on?: string | null
          expense_target?: string
          id?: string
          in_service_on?: string | null
          invoice_ref?: string | null
          legacy_qbo_account?: string | null
          location?: string | null
          manufacturer?: string | null
          model?: string | null
          name: string
          notes?: string | null
          original_amount?: number | null
          original_currency?: string | null
          parent_asset_id?: string | null
          serial_no?: string | null
          status?: string
          supplier?: string | null
          tag?: string
          updated_at?: string
          warranty_expires_on?: string | null
        }
        Update: {
          acquired_on?: string | null
          class_id?: string
          cost?: number
          created_at?: string
          created_by?: string | null
          custodian_employee_id?: string | null
          description?: string | null
          disposed_on?: string | null
          expense_target?: string
          id?: string
          in_service_on?: string | null
          invoice_ref?: string | null
          legacy_qbo_account?: string | null
          location?: string | null
          manufacturer?: string | null
          model?: string | null
          name?: string
          notes?: string | null
          original_amount?: number | null
          original_currency?: string | null
          parent_asset_id?: string | null
          serial_no?: string | null
          status?: string
          supplier?: string | null
          tag?: string
          updated_at?: string
          warranty_expires_on?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "assets_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "asset_classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assets_custodian_employee_id_fkey"
            columns: ["custodian_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assets_parent_asset_id_fkey"
            columns: ["parent_asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
        ]
      }
      assistant_conversations: {
        Row: {
          audience: string
          context: NonNullable<Json>
          created_at: string
          id: string
          is_archived: boolean
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          audience?: string
          context?: NonNullable<Json>
          created_at?: string
          id?: string
          is_archived?: boolean
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          audience?: string
          context?: NonNullable<Json>
          created_at?: string
          id?: string
          is_archived?: boolean
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      assistant_editorial_opportunities: {
        Row: {
          agent_activity_id: string | null
          audience: string
          created_at: string
          editorial_activity_id: string | null
          first_observed_at: string
          id: string
          last_observed_at: string
          route: string
          source_count: number
          topic_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agent_activity_id?: string | null
          audience: string
          created_at?: string
          editorial_activity_id?: string | null
          first_observed_at: string
          id?: string
          last_observed_at: string
          route: string
          source_count?: number
          topic_key: string
          updated_at?: string
        }
        Update: {
          agent_activity_id?: string | null
          audience?: string
          created_at?: string
          editorial_activity_id?: string | null
          first_observed_at?: string
          id?: string
          last_observed_at?: string
          route?: string
          source_count?: number
          topic_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assistant_editorial_opportunities_agent_activity_id_fkey"
            columns: ["agent_activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assistant_editorial_opportunities_editorial_activity_id_fkey"
            columns: ["editorial_activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
        ]
      }
      assistant_editorial_signals: {
        Row: {
          audience: string
          id: string
          occurred_at: string
          outcome: string
          route: string
          session_hash: string
          topic_key: string
        }
        ComputedFields: never
        Insert: {
          audience: string
          id?: string
          occurred_at?: string
          outcome: string
          route: string
          session_hash: string
          topic_key: string
        }
        Update: {
          audience?: string
          id?: string
          occurred_at?: string
          outcome?: string
          route?: string
          session_hash?: string
          topic_key?: string
        }
        Relationships: []
      }
      assistant_feedback: {
        Row: {
          anonymous_session_id: string | null
          answer_mode: string | null
          audience: string
          citation_ids: NonNullable<Json>
          comment: string | null
          confidence: string | null
          conversation_id: string | null
          created_at: string
          feedback_key: string
          id: string
          intent: string | null
          message_id: string | null
          route: string | null
          source_ids: NonNullable<Json>
          updated_at: string
          user_id: string | null
          vote: string
        }
        ComputedFields: never
        Insert: {
          anonymous_session_id?: string | null
          answer_mode?: string | null
          audience?: string
          citation_ids?: NonNullable<Json>
          comment?: string | null
          confidence?: string | null
          conversation_id?: string | null
          created_at?: string
          feedback_key: string
          id?: string
          intent?: string | null
          message_id?: string | null
          route?: string | null
          source_ids?: NonNullable<Json>
          updated_at?: string
          user_id?: string | null
          vote: string
        }
        Update: {
          anonymous_session_id?: string | null
          answer_mode?: string | null
          audience?: string
          citation_ids?: NonNullable<Json>
          comment?: string | null
          confidence?: string | null
          conversation_id?: string | null
          created_at?: string
          feedback_key?: string
          id?: string
          intent?: string | null
          message_id?: string | null
          route?: string | null
          source_ids?: NonNullable<Json>
          updated_at?: string
          user_id?: string | null
          vote?: string
        }
        Relationships: [
          {
            foreignKeyName: "assistant_feedback_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "assistant_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      assistant_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          metadata: NonNullable<Json>
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          role: string
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assistant_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "assistant_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      assistant_user_memory: {
        Row: {
          category: string
          content: string
          created_at: string
          id: string
          is_active: boolean
          last_used_at: string | null
          source: string
          surface: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          content: string
          created_at?: string
          id?: string
          is_active?: boolean
          last_used_at?: string | null
          source?: string
          surface?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          id?: string
          is_active?: boolean
          last_used_at?: string | null
          source?: string
          surface?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      atlas_page_accesses: {
        Row: {
          accessed_at: string
          account_email: string | null
          id: string
          page_id: string
          page_title: string
          user_id: string | null
          version_number: number
        }
        ComputedFields: never
        Insert: {
          accessed_at?: string
          account_email?: string | null
          id?: string
          page_id: string
          page_title: string
          user_id?: string | null
          version_number: number
        }
        Update: {
          accessed_at?: string
          account_email?: string | null
          id?: string
          page_id?: string
          page_title?: string
          user_id?: string | null
          version_number?: number
        }
        Relationships: []
      }
      atlas_page_shares: {
        Row: {
          enabled: boolean
          page_id: string
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          page_id: string
          token?: string
          updated_at?: string
        }
        Update: {
          enabled?: boolean
          page_id?: string
          token?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "atlas_page_shares_page_id_fkey"
            columns: ["page_id"]
            isOneToOne: true
            referencedRelation: "help_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          action: string
          change_summary: Json | null
          created_at: string
          id: string
          new_data: Json | null
          old_data: Json | null
          reason: string | null
          record_id: string
          table_name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          change_summary?: Json | null
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          reason?: string | null
          record_id: string
          table_name: string
          user_id: string
        }
        Update: {
          action?: string
          change_summary?: Json | null
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          reason?: string | null
          record_id?: string
          table_name?: string
          user_id?: string
        }
        Relationships: []
      }
      balances: {
        Row: {
          account_number: string | null
          credit_limit: number | null
          current_balance: number | null
          customer_id: number | null
          innovations_customer_id: number
          last_payment_amount: number | null
          last_payment_date: string | null
          last_statement_amount: number | null
          last_statement_date: string | null
          synced_at: string
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          credit_limit?: number | null
          current_balance?: number | null
          customer_id?: number | null
          innovations_customer_id: number
          last_payment_amount?: number | null
          last_payment_date?: string | null
          last_statement_amount?: number | null
          last_statement_date?: string | null
          synced_at?: string
        }
        Update: {
          account_number?: string | null
          credit_limit?: number | null
          current_balance?: number | null
          customer_id?: number | null
          innovations_customer_id?: number
          last_payment_amount?: number | null
          last_payment_date?: string | null
          last_statement_amount?: number | null
          last_statement_date?: string | null
          synced_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "balances_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "balances_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "balances_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
        ]
      }
      bank_payment_portals: {
        Row: {
          bank_name: string
          innovations_eft_institution_id: number | null
          notes: string | null
          portal_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bank_name: string
          innovations_eft_institution_id?: number | null
          notes?: string | null
          portal_url?: string | null
          updated_at?: string
        }
        Update: {
          bank_name?: string
          innovations_eft_institution_id?: number | null
          notes?: string | null
          portal_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author_id: string | null
          author_name: string | null
          body_json: Json | null
          category: string | null
          content: string
          cover_image_alt: string | null
          cover_image_url: string | null
          created_at: string
          entry_type: string
          excerpt: string | null
          id: string
          is_featured: boolean
          published_at: string | null
          related_post_slugs: string[]
          seo_description: string | null
          seo_title: string | null
          slug: string | null
          source_url: string | null
          status: string
          tags: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          author_name?: string | null
          body_json?: Json | null
          category?: string | null
          content?: string
          cover_image_alt?: string | null
          cover_image_url?: string | null
          created_at?: string
          entry_type?: string
          excerpt?: string | null
          id?: string
          is_featured?: boolean
          published_at?: string | null
          related_post_slugs?: string[]
          seo_description?: string | null
          seo_title?: string | null
          slug?: string | null
          source_url?: string | null
          status?: string
          tags?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          author_name?: string | null
          body_json?: Json | null
          category?: string | null
          content?: string
          cover_image_alt?: string | null
          cover_image_url?: string | null
          created_at?: string
          entry_type?: string
          excerpt?: string | null
          id?: string
          is_featured?: boolean
          published_at?: string | null
          related_post_slugs?: string[]
          seo_description?: string | null
          seo_title?: string | null
          slug?: string | null
          source_url?: string | null
          status?: string
          tags?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      brands: {
        Row: {
          abbrev: string
          code: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      cadence_enrollments: {
        Row: {
          cadence_id: string
          completed_at: string | null
          contact_id: string
          current_step: number
          enrolled_at: string
          id: string
          last_error: string | null
          last_run_at: string | null
          next_step_due_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          cadence_id: string
          completed_at?: string | null
          contact_id: string
          current_step?: number
          enrolled_at?: string
          id?: string
          last_error?: string | null
          last_run_at?: string | null
          next_step_due_at?: string | null
          status?: string
        }
        Update: {
          cadence_id?: string
          completed_at?: string | null
          contact_id?: string
          current_step?: number
          enrolled_at?: string
          id?: string
          last_error?: string | null
          last_run_at?: string | null
          next_step_due_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "cadence_enrollments_cadence_id_fkey"
            columns: ["cadence_id"]
            isOneToOne: false
            referencedRelation: "cadences"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cadence_enrollments_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cadence_enrollments_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      cadence_steps: {
        Row: {
          body_template: string | null
          cadence_id: string
          channel: string
          delay_days: number
          id: string
          step_order: number
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          body_template?: string | null
          cadence_id: string
          channel: string
          delay_days?: number
          id?: string
          step_order: number
          subject?: string | null
        }
        Update: {
          body_template?: string | null
          cadence_id?: string
          channel?: string
          delay_days?: number
          id?: string
          step_order?: number
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cadence_steps_cadence_id_fkey"
            columns: ["cadence_id"]
            isOneToOne: false
            referencedRelation: "cadences"
            referencedColumns: ["id"]
          },
        ]
      }
      cadences: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          pipeline: string
          target_stage: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          pipeline: string
          target_stage?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          pipeline?: string
          target_stage?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cadences_pipeline_fkey"
            columns: ["pipeline"]
            isOneToOne: false
            referencedRelation: "crm_pipelines"
            referencedColumns: ["key"]
          },
        ]
      }
      call_recordings: {
        Row: {
          activity_id: string | null
          contact_id: string | null
          created_at: string
          direction: string
          duration_seconds: number | null
          extension: string | null
          id: string
          recorded_at: string
          remote_number: string | null
          source_filename: string
          storage_path: string
          summary: string | null
          transcript: string | null
        }
        ComputedFields: never
        Insert: {
          activity_id?: string | null
          contact_id?: string | null
          created_at?: string
          direction?: string
          duration_seconds?: number | null
          extension?: string | null
          id?: string
          recorded_at: string
          remote_number?: string | null
          source_filename: string
          storage_path: string
          summary?: string | null
          transcript?: string | null
        }
        Update: {
          activity_id?: string | null
          contact_id?: string | null
          created_at?: string
          direction?: string
          duration_seconds?: number | null
          extension?: string | null
          id?: string
          recorded_at?: string
          remote_number?: string | null
          source_filename?: string
          storage_path?: string
          summary?: string | null
          transcript?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "call_recordings_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_recordings_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_recordings_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      call_requests: {
        Row: {
          claimed_at: string | null
          connected_at: string | null
          contact_id: string | null
          control: string | null
          created_at: string
          destination: string
          ended_at: string | null
          error: string | null
          extension: string
          id: string
          recording: boolean
          requested_by: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          connected_at?: string | null
          contact_id?: string | null
          control?: string | null
          created_at?: string
          destination: string
          ended_at?: string | null
          error?: string | null
          extension: string
          id?: string
          recording?: boolean
          requested_by: string
          status?: string
          updated_at?: string
        }
        Update: {
          claimed_at?: string | null
          connected_at?: string | null
          contact_id?: string | null
          control?: string | null
          created_at?: string
          destination?: string
          ended_at?: string | null
          error?: string | null
          extension?: string
          id?: string
          recording?: boolean
          requested_by?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_requests_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_requests_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      campaign_activation_performance: {
        Row: {
          campaign_name: string
          channel: string
          clicks: number
          contact_id: string | null
          conversions: number
          created_at: string
          created_by: string
          event_date: string
          id: string
          impressions: number
          lead_segment: string
          lead_source: string
          metadata: NonNullable<Json>
          opportunity_id: string | null
          profile_id: string | null
          qualified_leads: number
          revenue: number
          spend: number
        }
        ComputedFields: never
        Insert: {
          campaign_name: string
          channel: string
          clicks?: number
          contact_id?: string | null
          conversions?: number
          created_at?: string
          created_by?: string
          event_date?: string
          id?: string
          impressions?: number
          lead_segment: string
          lead_source: string
          metadata?: NonNullable<Json>
          opportunity_id?: string | null
          profile_id?: string | null
          qualified_leads?: number
          revenue?: number
          spend?: number
        }
        Update: {
          campaign_name?: string
          channel?: string
          clicks?: number
          contact_id?: string | null
          conversions?: number
          created_at?: string
          created_by?: string
          event_date?: string
          id?: string
          impressions?: number
          lead_segment?: string
          lead_source?: string
          metadata?: NonNullable<Json>
          opportunity_id?: string | null
          profile_id?: string | null
          qualified_leads?: number
          revenue?: number
          spend?: number
        }
        Relationships: [
          {
            foreignKeyName: "campaign_activation_performance_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_activation_performance_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
          {
            foreignKeyName: "campaign_activation_performance_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_activation_performance_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "campaign_activation_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_activation_profiles: {
        Row: {
          audience_hypotheses: NonNullable<Json>
          channel_recommendations: NonNullable<Json>
          contact_id: string | null
          created_at: string
          created_by: string
          creative_angles: NonNullable<Json>
          id: string
          lead_segment: string
          lead_source: string
          meta_audience_definitions: NonNullable<Json>
          meta_messaging_variants: NonNullable<Json>
          opportunity_id: string | null
          packet: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience_hypotheses?: NonNullable<Json>
          channel_recommendations?: NonNullable<Json>
          contact_id?: string | null
          created_at?: string
          created_by?: string
          creative_angles?: NonNullable<Json>
          id?: string
          lead_segment: string
          lead_source?: string
          meta_audience_definitions?: NonNullable<Json>
          meta_messaging_variants?: NonNullable<Json>
          opportunity_id?: string | null
          packet?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          audience_hypotheses?: NonNullable<Json>
          channel_recommendations?: NonNullable<Json>
          contact_id?: string | null
          created_at?: string
          created_by?: string
          creative_angles?: NonNullable<Json>
          id?: string
          lead_segment?: string
          lead_source?: string
          meta_audience_definitions?: NonNullable<Json>
          meta_messaging_variants?: NonNullable<Json>
          opportunity_id?: string | null
          packet?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_activation_profiles_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_activation_profiles_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
          {
            foreignKeyName: "campaign_activation_profiles_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
        ]
      }
      cart_drafts: {
        Row: {
          created_at: string
          created_by_name: string | null
          customer_id: number | null
          id: string
          items: NonNullable<Json>
          name: string
          note: string | null
          total_amount: number
          total_items: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by_name?: string | null
          customer_id?: number | null
          id?: string
          items?: NonNullable<Json>
          name: string
          note?: string | null
          total_amount?: number
          total_items?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_by_name?: string | null
          customer_id?: number | null
          id?: string
          items?: NonNullable<Json>
          name?: string
          note?: string | null
          total_amount?: number
          total_items?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cart_drafts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "cart_drafts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cart_drafts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
        ]
      }
      cart_items: {
        Row: {
          created_at: string
          id: string
          opc_code: string | null
          product_id: number
          product_name: string
          product_price: number
          product_type: string
          quantity: number
          sku: string | null
          updated_at: string
          user_id: string
          variant_id: string | null
          variant_label: string | null
          variant_metadata: NonNullable<Json>
          variant_opc_code: string | null
          variant_sku: string | null
          variant_snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          opc_code?: string | null
          product_id: number
          product_name: string
          product_price: number
          product_type?: string
          quantity?: number
          sku?: string | null
          updated_at?: string
          user_id: string
          variant_id?: string | null
          variant_label?: string | null
          variant_metadata?: NonNullable<Json>
          variant_opc_code?: string | null
          variant_sku?: string | null
          variant_snapshot?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          id?: string
          opc_code?: string | null
          product_id?: number
          product_name?: string
          product_price?: number
          product_type?: string
          quantity?: number
          sku?: string | null
          updated_at?: string
          user_id?: string
          variant_id?: string | null
          variant_label?: string | null
          variant_metadata?: NonNullable<Json>
          variant_opc_code?: string | null
          variant_sku?: string | null
          variant_snapshot?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "cart_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "store_product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cart_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "store_product_variants_public"
            referencedColumns: ["id"]
          },
        ]
      }
      catalog_assignments: {
        Row: {
          assigned_at: string | null
          catalog_template_id: number | null
          customer_id: number | null
          id: number
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string | null
          catalog_template_id?: number | null
          customer_id?: number | null
          id?: number
        }
        Update: {
          assigned_at?: string | null
          catalog_template_id?: number | null
          customer_id?: number | null
          id?: number
        }
        Relationships: [
          {
            foreignKeyName: "catalog_assignments_catalog_template_id_fkey"
            columns: ["catalog_template_id"]
            isOneToOne: false
            referencedRelation: "catalog_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "catalog_assignments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "catalog_assignments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "catalog_assignments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
        ]
      }
      catalog_page_objects: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          height: number | null
          id: string
          is_locked: boolean
          is_visible: boolean
          label: string | null
          object_type: string
          page_id: string
          rotation: number
          style: NonNullable<Json>
          updated_at: string
          width: number
          x: number
          y: number
          z_index: number
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          created_at?: string
          height?: number | null
          id?: string
          is_locked?: boolean
          is_visible?: boolean
          label?: string | null
          object_type?: string
          page_id: string
          rotation?: number
          style?: NonNullable<Json>
          updated_at?: string
          width?: number
          x?: number
          y?: number
          z_index?: number
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          height?: number | null
          id?: string
          is_locked?: boolean
          is_visible?: boolean
          label?: string | null
          object_type?: string
          page_id?: string
          rotation?: number
          style?: NonNullable<Json>
          updated_at?: string
          width?: number
          x?: number
          y?: number
          z_index?: number
        }
        Relationships: [
          {
            foreignKeyName: "catalog_page_objects_page_id_fkey"
            columns: ["page_id"]
            isOneToOne: false
            referencedRelation: "catalog_pages"
            referencedColumns: ["id"]
          },
        ]
      }
      catalog_pages: {
        Row: {
          catalog_template_id: number
          created_at: string
          id: string
          page_number: number
          page_settings: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          catalog_template_id: number
          created_at?: string
          id?: string
          page_number?: number
          page_settings?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          catalog_template_id?: number
          created_at?: string
          id?: string
          page_number?: number
          page_settings?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "catalog_pages_catalog_template_id_fkey"
            columns: ["catalog_template_id"]
            isOneToOne: false
            referencedRelation: "catalog_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      catalog_sections: {
        Row: {
          article_id: string | null
          catalog_template_id: number | null
          custom_title: string | null
          format_choice: string | null
          id: number
          is_included: boolean | null
          pricelist_version_id: number | null
          section_type: string
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          article_id?: string | null
          catalog_template_id?: number | null
          custom_title?: string | null
          format_choice?: string | null
          id?: number
          is_included?: boolean | null
          pricelist_version_id?: number | null
          section_type: string
          sort_order?: number | null
        }
        Update: {
          article_id?: string | null
          catalog_template_id?: number | null
          custom_title?: string | null
          format_choice?: string | null
          id?: number
          is_included?: boolean | null
          pricelist_version_id?: number | null
          section_type?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "catalog_sections_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "help_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "catalog_sections_catalog_template_id_fkey"
            columns: ["catalog_template_id"]
            isOneToOne: false
            referencedRelation: "catalog_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "catalog_sections_pricelist_version_id_fkey"
            columns: ["pricelist_version_id"]
            isOneToOne: false
            referencedRelation: "pricelist_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      catalog_templates: {
        Row: {
          cover_subtitle: string | null
          cover_title: string | null
          created_at: string | null
          created_by: string | null
          gradient_color_end: string | null
          gradient_color_start: string | null
          id: number
          name: string
          status: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          cover_subtitle?: string | null
          cover_title?: string | null
          created_at?: string | null
          created_by?: string | null
          gradient_color_end?: string | null
          gradient_color_start?: string | null
          id?: number
          name: string
          status?: string
          updated_at?: string | null
        }
        Update: {
          cover_subtitle?: string | null
          cover_title?: string | null
          created_at?: string | null
          created_by?: string | null
          gradient_color_end?: string | null
          gradient_color_start?: string | null
          id?: number
          name?: string
          status?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      charge_types: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      clearance_catalogue_exclusions: {
        Row: {
          disabled: boolean
          family_key: NonNullable<Json>
          token_hash: string
          updated_at: string
          updated_by: string
        }
        ComputedFields: never
        Insert: {
          disabled?: boolean
          family_key: NonNullable<Json>
          token_hash: string
          updated_at?: string
          updated_by: string
        }
        Update: {
          disabled?: boolean
          family_key?: NonNullable<Json>
          token_hash?: string
          updated_at?: string
          updated_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "clearance_catalogue_exclusions_token_hash_fkey"
            columns: ["token_hash"]
            isOneToOne: false
            referencedRelation: "clearance_catalogue_snapshots"
            referencedColumns: ["token_hash"]
          },
        ]
      }
      clearance_catalogue_snapshots: {
        Row: {
          expires_at: string
          is_active: boolean
          snapshot: NonNullable<Json>
          source_as_of: string
          token_hash: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          expires_at: string
          is_active?: boolean
          snapshot: NonNullable<Json>
          source_as_of: string
          token_hash: string
          updated_at?: string
        }
        Update: {
          expires_at?: string
          is_active?: boolean
          snapshot?: NonNullable<Json>
          source_as_of?: string
          token_hash?: string
          updated_at?: string
        }
        Relationships: []
      }
      clearance_catalogue_visibility_events: {
        Row: {
          actor_id: string
          created_at: string
          disabled: boolean
          family_key: NonNullable<Json>
          id: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          actor_id: string
          created_at?: string
          disabled: boolean
          family_key: NonNullable<Json>
          id?: string
          token_hash: string
        }
        Update: {
          actor_id?: string
          created_at?: string
          disabled?: boolean
          family_key?: NonNullable<Json>
          id?: string
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "clearance_catalogue_visibility_events_token_hash_fkey"
            columns: ["token_hash"]
            isOneToOne: false
            referencedRelation: "clearance_catalogue_snapshots"
            referencedColumns: ["token_hash"]
          },
        ]
      }
      company_settings: {
        Row: {
          bank_account_name: string
          bank_account_no: string
          bank_branch: string
          bank_name: string
          bank_note: string
          bank_swift: string
          base_currency: string
          bill_city: string
          bill_country: string
          bill_county: string
          bill_line1: string
          bill_line2: string
          bill_postcode: string
          bill_state: string
          bill_use_physical: boolean
          business_calendar: string
          company_name: string
          company_reg_no: string
          default_due_days: number
          default_paper_size: string
          default_vat: number
          email: string
          fax: string
          feedback_email: string
          frames_duty: number
          id: string
          import_duty: number
          import_multiple: number
          labour_percent: number
          logo_file_name: string | null
          logo_url: string | null
          pdf_footer_html: string
          pdf_header_html: string
          physical_city: string
          physical_country: string
          physical_county: string
          physical_line1: string
          physical_line2: string
          physical_postcode: string
          physical_state: string
          primary_contact: string
          profit_percent: number
          ship_city: string
          ship_country: string
          ship_county: string
          ship_line1: string
          ship_line2: string
          ship_postcode: string
          ship_state: string
          ship_use_physical: boolean
          slogan: string
          tax_tin: string
          tel: string
          updated_at: string
          wholesale_stock_percentage: number
        }
        ComputedFields: never
        Insert: {
          bank_account_name?: string
          bank_account_no?: string
          bank_branch?: string
          bank_name?: string
          bank_note?: string
          bank_swift?: string
          base_currency?: string
          bill_city?: string
          bill_country?: string
          bill_county?: string
          bill_line1?: string
          bill_line2?: string
          bill_postcode?: string
          bill_state?: string
          bill_use_physical?: boolean
          business_calendar?: string
          company_name?: string
          company_reg_no?: string
          default_due_days?: number
          default_paper_size?: string
          default_vat?: number
          email?: string
          fax?: string
          feedback_email?: string
          frames_duty?: number
          id?: string
          import_duty?: number
          import_multiple?: number
          labour_percent?: number
          logo_file_name?: string | null
          logo_url?: string | null
          pdf_footer_html?: string
          pdf_header_html?: string
          physical_city?: string
          physical_country?: string
          physical_county?: string
          physical_line1?: string
          physical_line2?: string
          physical_postcode?: string
          physical_state?: string
          primary_contact?: string
          profit_percent?: number
          ship_city?: string
          ship_country?: string
          ship_county?: string
          ship_line1?: string
          ship_line2?: string
          ship_postcode?: string
          ship_state?: string
          ship_use_physical?: boolean
          slogan?: string
          tax_tin?: string
          tel?: string
          updated_at?: string
          wholesale_stock_percentage?: number
        }
        Update: {
          bank_account_name?: string
          bank_account_no?: string
          bank_branch?: string
          bank_name?: string
          bank_note?: string
          bank_swift?: string
          base_currency?: string
          bill_city?: string
          bill_country?: string
          bill_county?: string
          bill_line1?: string
          bill_line2?: string
          bill_postcode?: string
          bill_state?: string
          bill_use_physical?: boolean
          business_calendar?: string
          company_name?: string
          company_reg_no?: string
          default_due_days?: number
          default_paper_size?: string
          default_vat?: number
          email?: string
          fax?: string
          feedback_email?: string
          frames_duty?: number
          id?: string
          import_duty?: number
          import_multiple?: number
          labour_percent?: number
          logo_file_name?: string | null
          logo_url?: string | null
          pdf_footer_html?: string
          pdf_header_html?: string
          physical_city?: string
          physical_country?: string
          physical_county?: string
          physical_line1?: string
          physical_line2?: string
          physical_postcode?: string
          physical_state?: string
          primary_contact?: string
          profit_percent?: number
          ship_city?: string
          ship_country?: string
          ship_county?: string
          ship_line1?: string
          ship_line2?: string
          ship_postcode?: string
          ship_state?: string
          ship_use_physical?: boolean
          slogan?: string
          tax_tin?: string
          tel?: string
          updated_at?: string
          wholesale_stock_percentage?: number
        }
        Relationships: []
      }
      contact_email_checks: {
        Row: {
          checked_at: string
          contact_id: string
          detail: NonNullable<Json>
          email: string
          id: string
          provider: string
          status: string
        }
        ComputedFields: never
        Insert: {
          checked_at?: string
          contact_id: string
          detail?: NonNullable<Json>
          email: string
          id?: string
          provider: string
          status: string
        }
        Update: {
          checked_at?: string
          contact_id?: string
          detail?: NonNullable<Json>
          email?: string
          id?: string
          provider?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_email_checks_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_email_checks_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      contact_enrichment_attempts: {
        Row: {
          attempted_at: string
          batch_id: string | null
          contact_id: string
          error: string | null
          id: string
          match_confidence: number | null
          outcome: string
          place_id: string | null
          provider: string
          trigger_source: string
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string
          batch_id?: string | null
          contact_id: string
          error?: string | null
          id?: string
          match_confidence?: number | null
          outcome: string
          place_id?: string | null
          provider?: string
          trigger_source: string
        }
        Update: {
          attempted_at?: string
          batch_id?: string | null
          contact_id?: string
          error?: string | null
          id?: string
          match_confidence?: number | null
          outcome?: string
          place_id?: string | null
          provider?: string
          trigger_source?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_enrichment_attempts_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_enrichment_attempts_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      contact_enrichment_findings: {
        Row: {
          action_id: string | null
          applied_at: string | null
          attempt_id: string
          confidence: number
          contact_id: string
          created_at: string
          disposition: string
          field: string
          id: string
          new_value: string
          old_value: string | null
          retrieved_at: string
          source: string
          source_url: string | null
        }
        ComputedFields: never
        Insert: {
          action_id?: string | null
          applied_at?: string | null
          attempt_id: string
          confidence: number
          contact_id: string
          created_at?: string
          disposition: string
          field: string
          id?: string
          new_value: string
          old_value?: string | null
          retrieved_at?: string
          source: string
          source_url?: string | null
        }
        Update: {
          action_id?: string | null
          applied_at?: string | null
          attempt_id?: string
          confidence?: number
          contact_id?: string
          created_at?: string
          disposition?: string
          field?: string
          id?: string
          new_value?: string
          old_value?: string | null
          retrieved_at?: string
          source?: string
          source_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contact_enrichment_findings_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "copilot_actions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_enrichment_findings_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "contact_enrichment_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_enrichment_findings_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_enrichment_findings_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      contact_merge_log: {
        Row: {
          conflicts: NonNullable<Json>
          discarded: NonNullable<Json>
          dropped_before: Json | null
          dropped_id: string
          filled: NonNullable<Json>
          id: string
          kept_before: Json | null
          kept_id: string
          merged_at: string
          merged_by: string | null
          moved: NonNullable<Json>
          undone_at: string | null
          undone_by: string | null
        }
        ComputedFields: never
        Insert: {
          conflicts?: NonNullable<Json>
          discarded?: NonNullable<Json>
          dropped_before?: Json | null
          dropped_id: string
          filled?: NonNullable<Json>
          id?: string
          kept_before?: Json | null
          kept_id: string
          merged_at?: string
          merged_by?: string | null
          moved?: NonNullable<Json>
          undone_at?: string | null
          undone_by?: string | null
        }
        Update: {
          conflicts?: NonNullable<Json>
          discarded?: NonNullable<Json>
          dropped_before?: Json | null
          dropped_id?: string
          filled?: NonNullable<Json>
          id?: string
          kept_before?: Json | null
          kept_id?: string
          merged_at?: string
          merged_by?: string | null
          moved?: NonNullable<Json>
          undone_at?: string | null
          undone_by?: string | null
        }
        Relationships: []
      }
      contact_stage_events: {
        Row: {
          actor_user_id: string | null
          contact_id: string
          created_at: string
          from_stage: string | null
          id: string
          pipeline: string | null
          source: string
          to_stage: string | null
        }
        ComputedFields: never
        Insert: {
          actor_user_id?: string | null
          contact_id: string
          created_at?: string
          from_stage?: string | null
          id?: string
          pipeline?: string | null
          source?: string
          to_stage?: string | null
        }
        Update: {
          actor_user_id?: string | null
          contact_id?: string
          created_at?: string
          from_stage?: string | null
          id?: string
          pipeline?: string | null
          source?: string
          to_stage?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contact_stage_events_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_stage_events_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      contact_sync_dead_letters: {
        Row: {
          attempt_count: number
          created_at: string
          error_payload: NonNullable<Json>
          external_id: string | null
          id: string
          integration_connection_id: string
          last_error: string | null
          local_contact_id: string | null
          next_retry_at: string | null
          provider: string
          source_payload: NonNullable<Json>
          status: string
          sync_direction: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          created_at?: string
          error_payload?: NonNullable<Json>
          external_id?: string | null
          id?: string
          integration_connection_id: string
          last_error?: string | null
          local_contact_id?: string | null
          next_retry_at?: string | null
          provider?: string
          source_payload?: NonNullable<Json>
          status?: string
          sync_direction: string
          updated_at?: string
        }
        Update: {
          attempt_count?: number
          created_at?: string
          error_payload?: NonNullable<Json>
          external_id?: string | null
          id?: string
          integration_connection_id?: string
          last_error?: string | null
          local_contact_id?: string | null
          next_retry_at?: string | null
          provider?: string
          source_payload?: NonNullable<Json>
          status?: string
          sync_direction?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_sync_dead_letters_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_sync_dead_letters_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_health_metrics_dashboard"
            referencedColumns: ["integration_connection_id"]
          },
          {
            foreignKeyName: "contact_sync_dead_letters_local_contact_id_fkey"
            columns: ["local_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_sync_dead_letters_local_contact_id_fkey"
            columns: ["local_contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      contact_sync_manual_review_queue: {
        Row: {
          created_at: string
          external_id: string | null
          id: string
          integration_connection_id: string
          local_contact_id: string | null
          local_payload: NonNullable<Json>
          provider: string
          reason: string
          remote_payload: NonNullable<Json>
          resolution_note: string | null
          resolved_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          external_id?: string | null
          id?: string
          integration_connection_id: string
          local_contact_id?: string | null
          local_payload?: NonNullable<Json>
          provider?: string
          reason: string
          remote_payload?: NonNullable<Json>
          resolution_note?: string | null
          resolved_at?: string | null
        }
        Update: {
          created_at?: string
          external_id?: string | null
          id?: string
          integration_connection_id?: string
          local_contact_id?: string | null
          local_payload?: NonNullable<Json>
          provider?: string
          reason?: string
          remote_payload?: NonNullable<Json>
          resolution_note?: string | null
          resolved_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contact_sync_manual_review_queue_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_sync_manual_review_queue_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_health_metrics_dashboard"
            referencedColumns: ["integration_connection_id"]
          },
          {
            foreignKeyName: "contact_sync_manual_review_queue_local_contact_id_fkey"
            columns: ["local_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_sync_manual_review_queue_local_contact_id_fkey"
            columns: ["local_contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      contact_sync_runs: {
        Row: {
          created_at: string
          cursor_advanced: boolean
          duration_ms: number | null
          error_summary: string | null
          failure_count: number
          finished_at: string | null
          id: string
          integration_connection_id: string
          metadata: NonNullable<Json>
          provider: string
          pull_records_processed: number
          push_records_processed: number
          run_type: string
          started_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cursor_advanced?: boolean
          duration_ms?: number | null
          error_summary?: string | null
          failure_count?: number
          finished_at?: string | null
          id?: string
          integration_connection_id: string
          metadata?: NonNullable<Json>
          provider?: string
          pull_records_processed?: number
          push_records_processed?: number
          run_type: string
          started_at?: string
          status?: string
        }
        Update: {
          created_at?: string
          cursor_advanced?: boolean
          duration_ms?: number | null
          error_summary?: string | null
          failure_count?: number
          finished_at?: string | null
          id?: string
          integration_connection_id?: string
          metadata?: NonNullable<Json>
          provider?: string
          pull_records_processed?: number
          push_records_processed?: number
          run_type?: string
          started_at?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_sync_runs_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_sync_runs_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_health_metrics_dashboard"
            referencedColumns: ["integration_connection_id"]
          },
        ]
      }
      contact_tag_links: {
        Row: {
          contact_id: string
          id: string
          tag_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          id?: string
          tag_id: string
        }
        Update: {
          contact_id?: string
          id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_tag_links_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_tag_links_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
          {
            foreignKeyName: "contact_tag_links_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "contact_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_tags: {
        Row: {
          category: string
          color: string
          created_at: string
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          color?: string
          created_at?: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          category?: string
          color?: string
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      contacts: {
        Row: {
          address: string | null
          ai_intent_score: number | null
          avatar_url: string | null
          business_card_file_name: string | null
          business_card_image_url: string | null
          business_card_uploaded_at: string | null
          business_name: string | null
          city: string | null
          country: string
          country_code: string | null
          created_at: string
          email: string | null
          facebook_page_id: string | null
          google_place_id: string | null
          google_rating: number | null
          google_reviews_count: number | null
          id: string
          industry_id: string | null
          innovations_contact_id: number | null
          innovations_parent_customer_id: number | null
          instagram_handle: string | null
          is_archived: boolean
          is_company: boolean
          is_customer: boolean
          lead_score: number
          lead_segment: string | null
          lead_source: string
          linked_customer_id: number | null
          marketing_opt_out_at: string | null
          marketing_opt_out_source: string | null
          name: string
          next_action_at: string | null
          notes: string | null
          notes_doc: Json | null
          parent_id: string | null
          phone: string | null
          pipeline: string | null
          pipeline_stage: string
          salesperson: string | null
          stage: string | null
          stage_entered_at: string | null
          state: string | null
          status: string
          street: string | null
          street2: string | null
          tax_id: string | null
          type: string
          updated_at: string
          website: string | null
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          ai_intent_score?: number | null
          avatar_url?: string | null
          business_card_file_name?: string | null
          business_card_image_url?: string | null
          business_card_uploaded_at?: string | null
          business_name?: string | null
          city?: string | null
          country?: string
          country_code?: string | null
          created_at?: string
          email?: string | null
          facebook_page_id?: string | null
          google_place_id?: string | null
          google_rating?: number | null
          google_reviews_count?: number | null
          id?: string
          industry_id?: string | null
          innovations_contact_id?: number | null
          innovations_parent_customer_id?: number | null
          instagram_handle?: string | null
          is_archived?: boolean
          is_company?: boolean
          is_customer?: boolean
          lead_score?: number
          lead_segment?: string | null
          lead_source?: string
          linked_customer_id?: number | null
          marketing_opt_out_at?: string | null
          marketing_opt_out_source?: string | null
          name: string
          next_action_at?: string | null
          notes?: string | null
          notes_doc?: Json | null
          parent_id?: string | null
          phone?: string | null
          pipeline?: string | null
          pipeline_stage?: string
          salesperson?: string | null
          stage?: string | null
          stage_entered_at?: string | null
          state?: string | null
          status?: string
          street?: string | null
          street2?: string | null
          tax_id?: string | null
          type?: string
          updated_at?: string
          website?: string | null
          zip?: string | null
        }
        Update: {
          address?: string | null
          ai_intent_score?: number | null
          avatar_url?: string | null
          business_card_file_name?: string | null
          business_card_image_url?: string | null
          business_card_uploaded_at?: string | null
          business_name?: string | null
          city?: string | null
          country?: string
          country_code?: string | null
          created_at?: string
          email?: string | null
          facebook_page_id?: string | null
          google_place_id?: string | null
          google_rating?: number | null
          google_reviews_count?: number | null
          id?: string
          industry_id?: string | null
          innovations_contact_id?: number | null
          innovations_parent_customer_id?: number | null
          instagram_handle?: string | null
          is_archived?: boolean
          is_company?: boolean
          is_customer?: boolean
          lead_score?: number
          lead_segment?: string | null
          lead_source?: string
          linked_customer_id?: number | null
          marketing_opt_out_at?: string | null
          marketing_opt_out_source?: string | null
          name?: string
          next_action_at?: string | null
          notes?: string | null
          notes_doc?: Json | null
          parent_id?: string | null
          phone?: string | null
          pipeline?: string | null
          pipeline_stage?: string
          salesperson?: string | null
          stage?: string | null
          stage_entered_at?: string | null
          state?: string | null
          status?: string
          street?: string | null
          street2?: string | null
          tax_id?: string | null
          type?: string
          updated_at?: string
          website?: string | null
          zip?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contacts_industry_id_fkey"
            columns: ["industry_id"]
            isOneToOne: false
            referencedRelation: "industries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_linked_customer_id_fkey"
            columns: ["linked_customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "contacts_linked_customer_id_fkey"
            columns: ["linked_customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_linked_customer_id_fkey"
            columns: ["linked_customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
          {
            foreignKeyName: "contacts_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
          {
            foreignKeyName: "contacts_pipeline_fkey"
            columns: ["pipeline"]
            isOneToOne: false
            referencedRelation: "crm_pipelines"
            referencedColumns: ["key"]
          },
        ]
      }
      copilot_actions: {
        Row: {
          action_type: string
          approved_at: string | null
          approved_by: string | null
          contact_id: string | null
          created_at: string
          customer_id: number | null
          executed_at: string | null
          id: string
          idempotency_key: string
          last_error: string | null
          payload: NonNullable<Json>
          result: Json | null
          retry_count: number
          risk_level: number
          run_id: string
          status: string
          summary: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          approved_at?: string | null
          approved_by?: string | null
          contact_id?: string | null
          created_at?: string
          customer_id?: number | null
          executed_at?: string | null
          id?: string
          idempotency_key: string
          last_error?: string | null
          payload?: NonNullable<Json>
          result?: Json | null
          retry_count?: number
          risk_level: number
          run_id: string
          status?: string
          summary: string
          title: string
          updated_at?: string
        }
        Update: {
          action_type?: string
          approved_at?: string | null
          approved_by?: string | null
          contact_id?: string | null
          created_at?: string
          customer_id?: number | null
          executed_at?: string | null
          id?: string
          idempotency_key?: string
          last_error?: string | null
          payload?: NonNullable<Json>
          result?: Json | null
          retry_count?: number
          risk_level?: number
          run_id?: string
          status?: string
          summary?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "copilot_actions_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "copilot_actions_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
          {
            foreignKeyName: "copilot_actions_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "copilot_actions_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "copilot_actions_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
          {
            foreignKeyName: "copilot_actions_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "copilot_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      copilot_audit_events: {
        Row: {
          action_id: string | null
          actor_user_id: string | null
          created_at: string
          event_type: string
          id: string
          metadata: NonNullable<Json>
          run_id: string | null
          transcript: string | null
        }
        ComputedFields: never
        Insert: {
          action_id?: string | null
          actor_user_id?: string | null
          created_at?: string
          event_type: string
          id?: string
          metadata?: NonNullable<Json>
          run_id?: string | null
          transcript?: string | null
        }
        Update: {
          action_id?: string | null
          actor_user_id?: string | null
          created_at?: string
          event_type?: string
          id?: string
          metadata?: NonNullable<Json>
          run_id?: string | null
          transcript?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "copilot_audit_events_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "copilot_actions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "copilot_audit_events_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "copilot_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      copilot_conversations: {
        Row: {
          created_at: string
          created_by: string
          id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          title?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      copilot_messages: {
        Row: {
          attachments: NonNullable<Json>
          content: string
          conversation_id: string
          created_at: string
          id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          content?: string
          conversation_id: string
          created_at?: string
          id?: string
          role: string
        }
        Update: {
          attachments?: NonNullable<Json>
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "copilot_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "copilot_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      copilot_runs: {
        Row: {
          autonomy_level: number
          command_text: string
          conversation_id: string | null
          created_at: string
          id: string
          input_mode: string
          requested_by: string
          source_snapshot_at: string
          source_system: string
          status: string
          summary: NonNullable<Json>
          transcript: string | null
          transcript_confirmed: boolean
          updated_at: string
          workflow: string
        }
        ComputedFields: never
        Insert: {
          autonomy_level?: number
          command_text: string
          conversation_id?: string | null
          created_at?: string
          id?: string
          input_mode?: string
          requested_by: string
          source_snapshot_at?: string
          source_system?: string
          status?: string
          summary?: NonNullable<Json>
          transcript?: string | null
          transcript_confirmed?: boolean
          updated_at?: string
          workflow: string
        }
        Update: {
          autonomy_level?: number
          command_text?: string
          conversation_id?: string | null
          created_at?: string
          id?: string
          input_mode?: string
          requested_by?: string
          source_snapshot_at?: string
          source_system?: string
          status?: string
          summary?: NonNullable<Json>
          transcript?: string | null
          transcript_confirmed?: boolean
          updated_at?: string
          workflow?: string
        }
        Relationships: [
          {
            foreignKeyName: "copilot_runs_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "copilot_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "copilot_runs_workflow_fkey"
            columns: ["workflow"]
            isOneToOne: false
            referencedRelation: "copilot_workflow_settings"
            referencedColumns: ["workflow"]
          },
        ]
      }
      copilot_workflow_settings: {
        Row: {
          created_at: string
          email_subject_pattern: string
          email_template_key: string
          email_template_name: string
          model: string | null
          provider: string
          updated_at: string
          updated_by: string | null
          workflow: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_subject_pattern: string
          email_template_key: string
          email_template_name: string
          model?: string | null
          provider?: string
          updated_at?: string
          updated_by?: string | null
          workflow: string
        }
        Update: {
          created_at?: string
          email_subject_pattern?: string
          email_template_key?: string
          email_template_name?: string
          model?: string | null
          provider?: string
          updated_at?: string
          updated_by?: string | null
          workflow?: string
        }
        Relationships: []
      }
      crm_pipelines: {
        Row: {
          created_at: string
          is_active: boolean
          key: string
          label: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          is_active?: boolean
          key: string
          label: string
        }
        Update: {
          created_at?: string
          is_active?: boolean
          key?: string
          label?: string
        }
        Relationships: []
      }
      customer_addresses: {
        Row: {
          city: string
          country: string
          created_at: string
          id: string
          is_default_billing: boolean
          is_default_shipping: boolean
          label: string
          line1: string
          line2: string
          postal_code: string
          recipient: string
          state: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          city?: string
          country?: string
          created_at?: string
          id?: string
          is_default_billing?: boolean
          is_default_shipping?: boolean
          label?: string
          line1?: string
          line2?: string
          postal_code?: string
          recipient?: string
          state?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          city?: string
          country?: string
          created_at?: string
          id?: string
          is_default_billing?: boolean
          is_default_shipping?: boolean
          label?: string
          line1?: string
          line2?: string
          postal_code?: string
          recipient?: string
          state?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      customer_automation_outbox: {
        Row: {
          channel: string
          created_at: string
          id: string
          payload: NonNullable<Json>
          recipient_email: string
          sent_at: string | null
          status: string
          subject: string
          template_key: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          created_at?: string
          id?: string
          payload?: NonNullable<Json>
          recipient_email: string
          sent_at?: string | null
          status?: string
          subject: string
          template_key: string
        }
        Update: {
          channel?: string
          created_at?: string
          id?: string
          payload?: NonNullable<Json>
          recipient_email?: string
          sent_at?: string | null
          status?: string
          subject?: string
          template_key?: string
        }
        Relationships: []
      }
      customer_payment_methods: {
        Row: {
          brand: string
          cardholder_name: string
          created_at: string
          expiry_month: number
          expiry_year: number
          id: string
          is_default: boolean
          is_demo: boolean
          last4: string
          payment_token: string
          provider: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brand?: string
          cardholder_name?: string
          created_at?: string
          expiry_month?: number
          expiry_year?: number
          id?: string
          is_default?: boolean
          is_demo?: boolean
          last4?: string
          payment_token: string
          provider?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          brand?: string
          cardholder_name?: string
          created_at?: string
          expiry_month?: number
          expiry_year?: number
          id?: string
          is_default?: boolean
          is_demo?: boolean
          last4?: string
          payment_token?: string
          provider?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      customer_portal_feature_overrides: {
        Row: {
          created_at: string
          enabled: boolean
          feature_key: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          feature_key: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          feature_key?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      customer_pricing_access: {
        Row: {
          created_at: string
          id: string
          pricing_sheet_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          pricing_sheet_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          pricing_sheet_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_pricing_access_pricing_sheet_id_fkey"
            columns: ["pricing_sheet_id"]
            isOneToOne: false
            referencedRelation: "pricing_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          account_number: string | null
          address: string | null
          archived_at: string | null
          assigned_pricelist_id: number | null
          contact_id: string | null
          country_code: string | null
          created_at: string | null
          credit_limit: number | null
          default_payment_type: number | null
          eft_institution_name: string | null
          email: string | null
          id: number
          innovations_customer_id: number | null
          is_archived: boolean
          name: string
          notes: string | null
          pay_by_card: boolean | null
          pay_by_eft: boolean | null
          phone: string | null
          pipeline_stage: string | null
          portal_orders_use_bill_to_account: boolean
          type: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          address?: string | null
          archived_at?: string | null
          assigned_pricelist_id?: number | null
          contact_id?: string | null
          country_code?: string | null
          created_at?: string | null
          credit_limit?: number | null
          default_payment_type?: number | null
          eft_institution_name?: string | null
          email?: string | null
          id?: number
          innovations_customer_id?: number | null
          is_archived?: boolean
          name: string
          notes?: string | null
          pay_by_card?: boolean | null
          pay_by_eft?: boolean | null
          phone?: string | null
          pipeline_stage?: string | null
          portal_orders_use_bill_to_account?: boolean
          type?: string | null
          updated_at?: string | null
        }
        Update: {
          account_number?: string | null
          address?: string | null
          archived_at?: string | null
          assigned_pricelist_id?: number | null
          contact_id?: string | null
          country_code?: string | null
          created_at?: string | null
          credit_limit?: number | null
          default_payment_type?: number | null
          eft_institution_name?: string | null
          email?: string | null
          id?: number
          innovations_customer_id?: number | null
          is_archived?: boolean
          name?: string
          notes?: string | null
          pay_by_card?: boolean | null
          pay_by_eft?: boolean | null
          phone?: string | null
          pipeline_stage?: string | null
          portal_orders_use_bill_to_account?: boolean
          type?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customers_assigned_pricelist_id_fkey"
            columns: ["assigned_pricelist_id"]
            isOneToOne: false
            referencedRelation: "pricelist_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customers_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customers_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      departments: {
        Row: {
          active: boolean
          code: string | null
          created_at: string
          description: string | null
          head_employee_id: string | null
          id: string
          name: string
          parent_department_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code?: string | null
          created_at?: string
          description?: string | null
          head_employee_id?: string | null
          id?: string
          name: string
          parent_department_id?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string | null
          created_at?: string
          description?: string | null
          head_employee_id?: string | null
          id?: string
          name?: string
          parent_department_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "departments_head_employee_id_fkey"
            columns: ["head_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "departments_parent_department_id_fkey"
            columns: ["parent_department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      depreciation_lines: {
        Row: {
          amount: number
          asset_id: string
          class_id: string
          created_at: string
          expense_target: string
          id: string
          run_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          asset_id: string
          class_id: string
          created_at?: string
          expense_target: string
          id?: string
          run_id: string
        }
        Update: {
          amount?: number
          asset_id?: string
          class_id?: string
          created_at?: string
          expense_target?: string
          id?: string
          run_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "depreciation_lines_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "depreciation_lines_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "asset_classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "depreciation_lines_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "depreciation_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      depreciation_runs: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          book: string
          created_at: string
          created_by: string | null
          id: string
          journal_ref: string | null
          notes: string | null
          period: string
          posted_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          book?: string
          created_at?: string
          created_by?: string | null
          id?: string
          journal_ref?: string | null
          notes?: string | null
          period: string
          posted_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          book?: string
          created_at?: string
          created_by?: string | null
          id?: string
          journal_ref?: string | null
          notes?: string | null
          period?: string
          posted_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      dhl_express_secrets: {
        Row: {
          encrypted_password: string
          encrypted_username: string
          settings_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          encrypted_password: string
          encrypted_username: string
          settings_id: string
          updated_at?: string
        }
        Update: {
          encrypted_password?: string
          encrypted_username?: string
          settings_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dhl_express_secrets_settings_id_fkey"
            columns: ["settings_id"]
            isOneToOne: true
            referencedRelation: "dhl_express_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      dhl_express_settings: {
        Row: {
          account_number: string | null
          created_at: string
          enabled: boolean
          environment: string
          has_credentials: boolean
          id: string
          last_error: string | null
          last_tested_at: string | null
          status: string
          tenant_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          created_at?: string
          enabled?: boolean
          environment?: string
          has_credentials?: boolean
          id?: string
          last_error?: string | null
          last_tested_at?: string | null
          status?: string
          tenant_key?: string
          updated_at?: string
        }
        Update: {
          account_number?: string | null
          created_at?: string
          enabled?: boolean
          environment?: string
          has_credentials?: boolean
          id?: string
          last_error?: string | null
          last_tested_at?: string | null
          status?: string
          tenant_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      docstudio_billing_documents: {
        Row: {
          autosave_content: Json | null
          autosave_rendered_html: string | null
          autosave_totals: Json | null
          billing_number: string | null
          content: NonNullable<Json>
          created_at: string
          created_by_copilot: boolean
          customer_account: string | null
          customer_company: string | null
          customer_name: string | null
          deleted_at: string | null
          document_name: string
          document_type: string
          id: string
          latest_autosave_at: string | null
          owner_user_id: string
          paper_size: string
          rendered_html: string
          source_document_id: string | null
          source_document_type: string | null
          status: string
          totals: NonNullable<Json>
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          autosave_content?: Json | null
          autosave_rendered_html?: string | null
          autosave_totals?: Json | null
          billing_number?: string | null
          content?: NonNullable<Json>
          created_at?: string
          created_by_copilot?: boolean
          customer_account?: string | null
          customer_company?: string | null
          customer_name?: string | null
          deleted_at?: string | null
          document_name: string
          document_type: string
          id?: string
          latest_autosave_at?: string | null
          owner_user_id: string
          paper_size?: string
          rendered_html?: string
          source_document_id?: string | null
          source_document_type?: string | null
          status?: string
          totals?: NonNullable<Json>
          updated_at?: string
          version: string
        }
        Update: {
          autosave_content?: Json | null
          autosave_rendered_html?: string | null
          autosave_totals?: Json | null
          billing_number?: string | null
          content?: NonNullable<Json>
          created_at?: string
          created_by_copilot?: boolean
          customer_account?: string | null
          customer_company?: string | null
          customer_name?: string | null
          deleted_at?: string | null
          document_name?: string
          document_type?: string
          id?: string
          latest_autosave_at?: string | null
          owner_user_id?: string
          paper_size?: string
          rendered_html?: string
          source_document_id?: string | null
          source_document_type?: string | null
          status?: string
          totals?: NonNullable<Json>
          updated_at?: string
          version?: string
        }
        Relationships: []
      }
      docstudio_billing_sequences: {
        Row: {
          document_type: string
          next_value: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          document_type: string
          next_value?: number
          updated_at?: string
        }
        Update: {
          document_type?: string
          next_value?: number
          updated_at?: string
        }
        Relationships: []
      }
      docstudio_files: {
        Row: {
          autosave_content: Json | null
          autosave_rendered_html: string | null
          content: NonNullable<Json>
          created_at: string
          customer_account: string | null
          customer_name: string | null
          deleted_at: string | null
          file_name: string
          file_type: string
          id: string
          latest_autosave_at: string | null
          metadata: NonNullable<Json>
          owner_user_id: string
          rendered_html: string
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          autosave_content?: Json | null
          autosave_rendered_html?: string | null
          content?: NonNullable<Json>
          created_at?: string
          customer_account?: string | null
          customer_name?: string | null
          deleted_at?: string | null
          file_name: string
          file_type: string
          id?: string
          latest_autosave_at?: string | null
          metadata?: NonNullable<Json>
          owner_user_id: string
          rendered_html?: string
          updated_at?: string
          version: string
        }
        Update: {
          autosave_content?: Json | null
          autosave_rendered_html?: string | null
          content?: NonNullable<Json>
          created_at?: string
          customer_account?: string | null
          customer_name?: string | null
          deleted_at?: string | null
          file_name?: string
          file_type?: string
          id?: string
          latest_autosave_at?: string | null
          metadata?: NonNullable<Json>
          owner_user_id?: string
          rendered_html?: string
          updated_at?: string
          version?: string
        }
        Relationships: []
      }
      document_ai_secrets: {
        Row: {
          encrypted_service_account: string
          settings_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          encrypted_service_account: string
          settings_id: string
          updated_at?: string
        }
        Update: {
          encrypted_service_account?: string
          settings_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "document_ai_secrets_settings_id_fkey"
            columns: ["settings_id"]
            isOneToOne: true
            referencedRelation: "document_ai_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      document_ai_settings: {
        Row: {
          created_at: string
          enabled: boolean
          has_service_account: boolean
          id: string
          last_error: string | null
          last_tested_at: string | null
          location: string
          processor_id: string | null
          project_id: string | null
          status: string
          tenant_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          has_service_account?: boolean
          id?: string
          last_error?: string | null
          last_tested_at?: string | null
          location?: string
          processor_id?: string | null
          project_id?: string | null
          status?: string
          tenant_key?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          has_service_account?: boolean
          id?: string
          last_error?: string | null
          last_tested_at?: string | null
          location?: string
          processor_id?: string | null
          project_id?: string | null
          status?: string
          tenant_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      edge_function_health: {
        Row: {
          checked_at: string
          consecutive_failures: number
          function_name: string
          is_healthy: boolean
          last_error: string | null
          last_failure_at: string | null
          last_healthy_at: string | null
          last_run_id: string | null
        }
        ComputedFields: never
        Insert: {
          checked_at: string
          consecutive_failures?: number
          function_name: string
          is_healthy: boolean
          last_error?: string | null
          last_failure_at?: string | null
          last_healthy_at?: string | null
          last_run_id?: string | null
        }
        Update: {
          checked_at?: string
          consecutive_failures?: number
          function_name?: string
          is_healthy?: boolean
          last_error?: string | null
          last_failure_at?: string | null
          last_healthy_at?: string | null
          last_run_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "edge_function_health_last_run_id_fkey"
            columns: ["last_run_id"]
            isOneToOne: false
            referencedRelation: "edge_function_health_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      edge_function_health_runs: {
        Row: {
          checks: NonNullable<Json>
          created_at: string
          failed_count: number
          function_count: number
          id: string
          is_healthy: boolean
          release_sha: string | null
          source: string
        }
        ComputedFields: never
        Insert: {
          checks?: NonNullable<Json>
          created_at?: string
          failed_count?: number
          function_count?: number
          id?: string
          is_healthy: boolean
          release_sha?: string | null
          source: string
        }
        Update: {
          checks?: NonNullable<Json>
          created_at?: string
          failed_count?: number
          function_count?: number
          id?: string
          is_healthy?: boolean
          release_sha?: string | null
          source?: string
        }
        Relationships: []
      }
      email_resend_payloads: {
        Row: {
          created_at: string
          from_address: string | null
          html: string
          message_id: string
          recipient_email: string
          reply_to: string | null
          subject: string
          text_body: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_address?: string | null
          html: string
          message_id: string
          recipient_email: string
          reply_to?: string | null
          subject: string
          text_body?: string | null
        }
        Update: {
          created_at?: string
          from_address?: string | null
          html?: string
          message_id?: string
          recipient_email?: string
          reply_to?: string | null
          subject?: string
          text_body?: string | null
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      employee_assessments: {
        Row: {
          assessed_on: string
          created_at: string
          employee_id: string
          fact_finder: number
          follow_thru: number
          framework: string
          id: string
          implementor: number
          notes: string | null
          quick_start: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assessed_on?: string
          created_at?: string
          employee_id: string
          fact_finder: number
          follow_thru: number
          framework?: string
          id?: string
          implementor: number
          notes?: string | null
          quick_start: number
          updated_at?: string
        }
        Update: {
          assessed_on?: string
          created_at?: string
          employee_id?: string
          fact_finder?: number
          follow_thru?: number
          framework?: string
          id?: string
          implementor?: number
          notes?: string | null
          quick_start?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_assessments_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_checklist_dismissals: {
        Row: {
          created_at: string
          dismissed_by: string | null
          dismissed_until: string | null
          employee_id: string
          id: string
          item_key: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dismissed_by?: string | null
          dismissed_until?: string | null
          employee_id: string
          id?: string
          item_key: string
        }
        Update: {
          created_at?: string
          dismissed_by?: string | null
          dismissed_until?: string | null
          employee_id?: string
          id?: string
          item_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_checklist_dismissals_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_compensation: {
        Row: {
          annual_child_allowance: number
          annual_other_allowance: number
          annual_personal_allowance: number
          base_amount: number
          created_at: string
          currency: string
          effective_from: string
          effective_to: string | null
          employee_id: string
          id: string
          pay_day: number | null
          pay_frequency: string
          pay_type: string
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          annual_child_allowance?: number
          annual_other_allowance?: number
          annual_personal_allowance?: number
          base_amount: number
          created_at?: string
          currency?: string
          effective_from: string
          effective_to?: string | null
          employee_id: string
          id?: string
          pay_day?: number | null
          pay_frequency?: string
          pay_type?: string
          reason?: string | null
        }
        Update: {
          annual_child_allowance?: number
          annual_other_allowance?: number
          annual_personal_allowance?: number
          base_amount?: number
          created_at?: string
          currency?: string
          effective_from?: string
          effective_to?: string | null
          employee_id?: string
          id?: string
          pay_day?: number | null
          pay_frequency?: string
          pay_type?: string
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employee_compensation_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_contracts: {
        Row: {
          contract_type: string
          created_at: string
          employee_id: string
          end_date: string | null
          file_name: string
          file_path: string
          id: string
          notes: string | null
          position_id: string | null
          signed_date: string | null
          start_date: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contract_type?: string
          created_at?: string
          employee_id: string
          end_date?: string | null
          file_name: string
          file_path: string
          id?: string
          notes?: string | null
          position_id?: string | null
          signed_date?: string | null
          start_date?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          contract_type?: string
          created_at?: string
          employee_id?: string
          end_date?: string | null
          file_name?: string
          file_path?: string
          id?: string
          notes?: string | null
          position_id?: string | null
          signed_date?: string | null
          start_date?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_contracts_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_contracts_position_id_fkey"
            columns: ["position_id"]
            isOneToOne: false
            referencedRelation: "positions"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_managers: {
        Row: {
          created_at: string
          employee_id: string
          employee_position_id: string | null
          end_date: string | null
          id: string
          is_primary: boolean
          manager_id: string
          notes: string | null
          relationship: string
          start_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          employee_id: string
          employee_position_id?: string | null
          end_date?: string | null
          id?: string
          is_primary?: boolean
          manager_id: string
          notes?: string | null
          relationship?: string
          start_date?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          employee_id?: string
          employee_position_id?: string | null
          end_date?: string | null
          id?: string
          is_primary?: boolean
          manager_id?: string
          notes?: string | null
          relationship?: string
          start_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_managers_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_managers_employee_position_id_fkey"
            columns: ["employee_position_id"]
            isOneToOne: false
            referencedRelation: "employee_positions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_managers_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_notes: {
        Row: {
          author_id: string | null
          body: string
          category: string
          created_at: string
          employee_id: string
          id: string
          updated_at: string | null
          visibility: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          body: string
          category?: string
          created_at?: string
          employee_id: string
          id?: string
          updated_at?: string | null
          visibility?: string
        }
        Update: {
          author_id?: string | null
          body?: string
          category?: string
          created_at?: string
          employee_id?: string
          id?: string
          updated_at?: string | null
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_notes_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_pay_splits: {
        Row: {
          active: boolean
          amount: number | null
          created_at: string
          employee_id: string
          id: string
          is_remainder: boolean
          label: string
          method: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          amount?: number | null
          created_at?: string
          employee_id: string
          id?: string
          is_remainder?: boolean
          label: string
          method?: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          amount?: number | null
          created_at?: string
          employee_id?: string
          id?: string
          is_remainder?: boolean
          label?: string
          method?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_pay_splits_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_positions: {
        Row: {
          allocation_percent: number | null
          created_at: string
          employee_id: string
          end_date: string | null
          id: string
          is_primary: boolean
          position_id: string
          start_date: string | null
        }
        ComputedFields: never
        Insert: {
          allocation_percent?: number | null
          created_at?: string
          employee_id: string
          end_date?: string | null
          id?: string
          is_primary?: boolean
          position_id: string
          start_date?: string | null
        }
        Update: {
          allocation_percent?: number | null
          created_at?: string
          employee_id?: string
          end_date?: string | null
          id?: string
          is_primary?: boolean
          position_id?: string
          start_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employee_positions_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_positions_position_id_fkey"
            columns: ["position_id"]
            isOneToOne: false
            referencedRelation: "positions"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_recurring_items: {
        Row: {
          active: boolean
          amount: number | null
          created_at: string
          employee_id: string
          end_date: string | null
          id: string
          kind: string
          label: string
          loan_balance: number | null
          loan_principal: number | null
          notes: string | null
          percent: number | null
          start_date: string | null
          taxable: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          amount?: number | null
          created_at?: string
          employee_id: string
          end_date?: string | null
          id?: string
          kind: string
          label: string
          loan_balance?: number | null
          loan_principal?: number | null
          notes?: string | null
          percent?: number | null
          start_date?: string | null
          taxable?: boolean
          updated_at?: string
        }
        Update: {
          active?: boolean
          amount?: number | null
          created_at?: string
          employee_id?: string
          end_date?: string | null
          id?: string
          kind?: string
          label?: string
          loan_balance?: number | null
          loan_principal?: number | null
          notes?: string | null
          percent?: number | null
          start_date?: string | null
          taxable?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_recurring_items_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_sensitive: {
        Row: {
          bank_account_no: string | null
          bank_branch: string | null
          bank_name: string | null
          employee_id: string
          national_registration_no: string | null
          nis_no: string | null
          tax_file_no: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bank_account_no?: string | null
          bank_branch?: string | null
          bank_name?: string | null
          employee_id: string
          national_registration_no?: string | null
          nis_no?: string | null
          tax_file_no?: string | null
          updated_at?: string
        }
        Update: {
          bank_account_no?: string | null
          bank_branch?: string | null
          bank_name?: string | null
          employee_id?: string
          national_registration_no?: string | null
          nis_no?: string | null
          tax_file_no?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_sensitive_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: true
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_tax_years: {
        Row: {
          claims: NonNullable<Json>
          created_at: string
          employee_id: string
          id: string
          notes: string | null
          opening_income: number
          opening_months: number
          opening_paye: number
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          claims?: NonNullable<Json>
          created_at?: string
          employee_id: string
          id?: string
          notes?: string | null
          opening_income?: number
          opening_months?: number
          opening_paye?: number
          updated_at?: string
          year: number
        }
        Update: {
          claims?: NonNullable<Json>
          created_at?: string
          employee_id?: string
          id?: string
          notes?: string | null
          opening_income?: number
          opening_months?: number
          opening_paye?: number
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "employee_tax_years_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employees: {
        Row: {
          address: string | null
          contact_id: string | null
          created_at: string
          date_of_birth: string | null
          department: string | null
          department_id: string | null
          email: string | null
          emergency_contacts: NonNullable<Json>
          employee_no: string | null
          employment_type: string
          first_name: string
          hire_date: string | null
          id: string
          job_title: string | null
          last_name: string
          manager_id: string | null
          nis_exempt_reason: string | null
          paye_exempt_reason: string | null
          phone: string | null
          preferred_name: string | null
          rr_levy_exempt: boolean
          status: string
          tax_code: string | null
          termination_date: string | null
          termination_reason: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          contact_id?: string | null
          created_at?: string
          date_of_birth?: string | null
          department?: string | null
          department_id?: string | null
          email?: string | null
          emergency_contacts?: NonNullable<Json>
          employee_no?: string | null
          employment_type?: string
          first_name: string
          hire_date?: string | null
          id?: string
          job_title?: string | null
          last_name: string
          manager_id?: string | null
          nis_exempt_reason?: string | null
          paye_exempt_reason?: string | null
          phone?: string | null
          preferred_name?: string | null
          rr_levy_exempt?: boolean
          status?: string
          tax_code?: string | null
          termination_date?: string | null
          termination_reason?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          address?: string | null
          contact_id?: string | null
          created_at?: string
          date_of_birth?: string | null
          department?: string | null
          department_id?: string | null
          email?: string | null
          emergency_contacts?: NonNullable<Json>
          employee_no?: string | null
          employment_type?: string
          first_name?: string
          hire_date?: string | null
          id?: string
          job_title?: string | null
          last_name?: string
          manager_id?: string | null
          nis_exempt_reason?: string | null
          paye_exempt_reason?: string | null
          phone?: string | null
          preferred_name?: string | null
          rr_levy_exempt?: boolean
          status?: string
          tax_code?: string | null
          termination_date?: string | null
          termination_reason?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employees_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: true
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: true
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
          {
            foreignKeyName: "employees_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      finishtypes: {
        Row: {
          abbrev: string
          code: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      gated_guide_content: {
        Row: {
          slug: string
          strings: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          slug: string
          strings: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          slug?: string
          strings?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      gatekeeper_contract_secrets: {
        Row: {
          contract_id: string
          encrypted_hash_routing: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contract_id: string
          encrypted_hash_routing: string
          updated_at?: string
        }
        Update: {
          contract_id?: string
          encrypted_hash_routing?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gatekeeper_contract_secrets_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: true
            referencedRelation: "gatekeeper_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      gatekeeper_contracts: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          origin_lab_id: string
          origin_retailer_name: string
          origin_type: string | null
          receiver_lab_id: string
          receiver_retailer_name: string
          receiver_type: string | null
          settings_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          origin_lab_id: string
          origin_retailer_name: string
          origin_type?: string | null
          receiver_lab_id: string
          receiver_retailer_name: string
          receiver_type?: string | null
          settings_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          origin_lab_id?: string
          origin_retailer_name?: string
          origin_type?: string | null
          receiver_lab_id?: string
          receiver_retailer_name?: string
          receiver_type?: string | null
          settings_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gatekeeper_contracts_settings_id_fkey"
            columns: ["settings_id"]
            isOneToOne: false
            referencedRelation: "gatekeeper_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      gatekeeper_dispatch_logs: {
        Row: {
          action: string
          actor_user_id: string | null
          created_at: string
          duration_ms: number | null
          endpoint: string | null
          error_message: string | null
          http_method: string | null
          http_status: number | null
          id: string
          order_kind: string | null
          phase: string
          request_snapshot: NonNullable<Json>
          response_snapshot: NonNullable<Json>
          submission_id: string | null
          success: boolean
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id?: string | null
          created_at?: string
          duration_ms?: number | null
          endpoint?: string | null
          error_message?: string | null
          http_method?: string | null
          http_status?: number | null
          id?: string
          order_kind?: string | null
          phase?: string
          request_snapshot?: NonNullable<Json>
          response_snapshot?: NonNullable<Json>
          submission_id?: string | null
          success?: boolean
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          created_at?: string
          duration_ms?: number | null
          endpoint?: string | null
          error_message?: string | null
          http_method?: string | null
          http_status?: number | null
          id?: string
          order_kind?: string | null
          phase?: string
          request_snapshot?: NonNullable<Json>
          response_snapshot?: NonNullable<Json>
          submission_id?: string | null
          success?: boolean
        }
        Relationships: []
      }
      gatekeeper_secrets: {
        Row: {
          auth_token_expires_at: string | null
          encrypted_auth_token: string | null
          encrypted_jwt_key: string
          encrypted_jwt_secret: string
          settings_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_token_expires_at?: string | null
          encrypted_auth_token?: string | null
          encrypted_jwt_key: string
          encrypted_jwt_secret: string
          settings_id: string
          updated_at?: string
        }
        Update: {
          auth_token_expires_at?: string | null
          encrypted_auth_token?: string | null
          encrypted_jwt_key?: string
          encrypted_jwt_secret?: string
          settings_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gatekeeper_secrets_settings_id_fkey"
            columns: ["settings_id"]
            isOneToOne: true
            referencedRelation: "gatekeeper_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      gatekeeper_settings: {
        Row: {
          created_at: string
          enabled: boolean
          environment: string
          fallback_to_innovations: boolean
          has_credentials: boolean
          id: string
          lab_name: string
          last_auth_refresh_at: string | null
          last_connected_at: string | null
          last_error: string | null
          last_receipt_at: string | null
          last_status_pull_at: string | null
          last_status_success_at: string | null
          origin_lab_id: string
          status: string
          status_poll_degraded_at: string | null
          status_poll_enabled: boolean
          status_pull_failure_count: number
          status_pull_next_attempt_at: string | null
          status_pull_token: string | null
          tenant_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          environment?: string
          fallback_to_innovations?: boolean
          has_credentials?: boolean
          id?: string
          lab_name: string
          last_auth_refresh_at?: string | null
          last_connected_at?: string | null
          last_error?: string | null
          last_receipt_at?: string | null
          last_status_pull_at?: string | null
          last_status_success_at?: string | null
          origin_lab_id: string
          status?: string
          status_poll_degraded_at?: string | null
          status_poll_enabled?: boolean
          status_pull_failure_count?: number
          status_pull_next_attempt_at?: string | null
          status_pull_token?: string | null
          tenant_key?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          environment?: string
          fallback_to_innovations?: boolean
          has_credentials?: boolean
          id?: string
          lab_name?: string
          last_auth_refresh_at?: string | null
          last_connected_at?: string | null
          last_error?: string | null
          last_receipt_at?: string | null
          last_status_pull_at?: string | null
          last_status_success_at?: string | null
          origin_lab_id?: string
          status?: string
          status_poll_degraded_at?: string | null
          status_poll_enabled?: boolean
          status_pull_failure_count?: number
          status_pull_next_attempt_at?: string | null
          status_pull_token?: string | null
          tenant_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      help_article_contexts: {
        Row: {
          article_id: string
          context_slug: string
          id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          context_slug: string
          id?: string
        }
        Update: {
          article_id?: string
          context_slug?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "help_article_contexts_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "help_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      help_article_shares: {
        Row: {
          article_id: string
          can_edit: boolean
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          can_edit?: boolean
          created_at?: string
          user_id: string
        }
        Update: {
          article_id?: string
          can_edit?: boolean
          created_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "help_article_shares_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "help_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      help_article_versions: {
        Row: {
          article_id: string
          body_snapshot: NonNullable<Json>
          change_note: string | null
          saved_at: string
          saved_by: string | null
          title_snapshot: string
          version_id: string
          version_number: number
        }
        ComputedFields: never
        Insert: {
          article_id: string
          body_snapshot: NonNullable<Json>
          change_note?: string | null
          saved_at?: string
          saved_by?: string | null
          title_snapshot: string
          version_id?: string
          version_number: number
        }
        Update: {
          article_id?: string
          body_snapshot?: NonNullable<Json>
          change_note?: string | null
          saved_at?: string
          saved_by?: string | null
          title_snapshot?: string
          version_id?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "help_article_versions_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "help_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      help_articles: {
        Row: {
          author_id: string | null
          body_html: string | null
          body_json: Json | null
          category: string
          content: string
          content_type: string
          created_at: string
          description: string
          doc_type: string | null
          draft_body_json: Json | null
          draft_saved_at: string | null
          draft_title: string | null
          full_width: boolean | null
          id: string
          is_active: boolean
          is_public: boolean | null
          last_edited_by: string | null
          owner_id: string | null
          page_slug: string
          parent_id: string | null
          published_at: string | null
          section_id: string | null
          slug: string | null
          sort_order: number
          space: string | null
          status: string
          summary: string
          title: string
          updated_at: string
          version_number: number
          visibility: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          body_html?: string | null
          body_json?: Json | null
          category?: string
          content?: string
          content_type?: string
          created_at?: string
          description?: string
          doc_type?: string | null
          draft_body_json?: Json | null
          draft_saved_at?: string | null
          draft_title?: string | null
          full_width?: boolean | null
          id?: string
          is_active?: boolean
          is_public?: boolean | null
          last_edited_by?: string | null
          owner_id?: string | null
          page_slug: string
          parent_id?: string | null
          published_at?: string | null
          section_id?: string | null
          slug?: string | null
          sort_order?: number
          space?: string | null
          status?: string
          summary?: string
          title: string
          updated_at?: string
          version_number?: number
          visibility?: string
        }
        Update: {
          author_id?: string | null
          body_html?: string | null
          body_json?: Json | null
          category?: string
          content?: string
          content_type?: string
          created_at?: string
          description?: string
          doc_type?: string | null
          draft_body_json?: Json | null
          draft_saved_at?: string | null
          draft_title?: string | null
          full_width?: boolean | null
          id?: string
          is_active?: boolean
          is_public?: boolean | null
          last_edited_by?: string | null
          owner_id?: string | null
          page_slug?: string
          parent_id?: string | null
          published_at?: string | null
          section_id?: string | null
          slug?: string | null
          sort_order?: number
          space?: string | null
          status?: string
          summary?: string
          title?: string
          updated_at?: string
          version_number?: number
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "help_articles_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "help_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      help_feedback: {
        Row: {
          article_id: string
          created_at: string
          feedback_type: string
          id: string
          page_slug: string | null
          suggestion_text: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          created_at?: string
          feedback_type: string
          id?: string
          page_slug?: string | null
          suggestion_text?: string | null
          user_id: string
        }
        Update: {
          article_id?: string
          created_at?: string
          feedback_type?: string
          id?: string
          page_slug?: string | null
          suggestion_text?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "help_feedback_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "help_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_followup_queue: {
        Row: {
          cancelled_at: string | null
          created_at: string
          followup_type: string
          id: string
          scheduled_for: string
          sent_at: string | null
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string | null
          created_at?: string
          followup_type: string
          id?: string
          scheduled_for: string
          sent_at?: string | null
          ticket_id: string
        }
        Update: {
          cancelled_at?: string | null
          created_at?: string
          followup_type?: string
          id?: string
          scheduled_for?: string
          sent_at?: string | null
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_followup_queue_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_inbound_email_log: {
        Row: {
          created_at: string
          from_address: string | null
          id: string
          mailbox: string
          message_id: string
          subject: string | null
          ticket_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_address?: string | null
          id?: string
          mailbox?: string
          message_id: string
          subject?: string | null
          ticket_id?: string | null
        }
        Update: {
          created_at?: string
          from_address?: string | null
          id?: string
          mailbox?: string
          message_id?: string
          subject?: string | null
          ticket_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_inbound_email_log_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_lab_escalation_config: {
        Row: {
          enabled: boolean
          recipient_emails: string[]
          recipient_user_ids: string[]
          team_id: string
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          recipient_emails: string[]
          recipient_user_ids: string[]
          team_id: string
        }
        Update: {
          enabled?: boolean
          recipient_emails?: string[]
          recipient_user_ids?: string[]
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_lab_escalation_config_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: true
            referencedRelation: "helpdesk_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_lab_escalation_mail: {
        Row: {
          attempts: number
          claimed_by: string | null
          created_at: string
          id: string
          next_attempt_at: string
          recipient_email: string
          recipient_user_id: string
          state: string
          team_id: string
          ticket_ids: string[]
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          claimed_by?: string | null
          created_at?: string
          id?: string
          next_attempt_at?: string
          recipient_email: string
          recipient_user_id: string
          state?: string
          team_id: string
          ticket_ids: string[]
        }
        Update: {
          attempts?: number
          claimed_by?: string | null
          created_at?: string
          id?: string
          next_attempt_at?: string
          recipient_email?: string
          recipient_user_id?: string
          state?: string
          team_id?: string
          ticket_ids?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_lab_escalation_mail_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_notification_queue: {
        Row: {
          account_contact_id: string
          attempts: number
          created_at: string
          id: string
          kind: string
          last_error: string | null
          recipient_email: string
          recipient_name: string | null
          sent_at: string | null
          skipped_reason: string | null
        }
        ComputedFields: never
        Insert: {
          account_contact_id: string
          attempts?: number
          created_at?: string
          id?: string
          kind?: string
          last_error?: string | null
          recipient_email: string
          recipient_name?: string | null
          sent_at?: string | null
          skipped_reason?: string | null
        }
        Update: {
          account_contact_id?: string
          attempts?: number
          created_at?: string
          id?: string
          kind?: string
          last_error?: string | null
          recipient_email?: string
          recipient_name?: string | null
          sent_at?: string | null
          skipped_reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_notification_queue_account_contact_id_fkey"
            columns: ["account_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "helpdesk_notification_queue_account_contact_id_fkey"
            columns: ["account_contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      helpdesk_priorities: {
        Row: {
          color: string
          created_at: string | null
          id: string
          is_active: boolean
          label: string
          level: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string | null
          id?: string
          is_active?: boolean
          label: string
          level: number
          updated_at?: string | null
        }
        Update: {
          color?: string
          created_at?: string | null
          id?: string
          is_active?: boolean
          label?: string
          level?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      helpdesk_sla_policies: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          id: string
          name: string
          priority_filter: number | null
          target_hours: number
          target_stage_id: string | null
          team_id: string | null
          tenant_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name: string
          priority_filter?: number | null
          target_hours?: number
          target_stage_id?: string | null
          team_id?: string | null
          tenant_key?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          priority_filter?: number | null
          target_hours?: number
          target_stage_id?: string | null
          team_id?: string | null
          tenant_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_sla_policies_target_stage_id_fkey"
            columns: ["target_stage_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_ticket_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "helpdesk_sla_policies_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_team_members: {
        Row: {
          created_at: string
          id: string
          role: string
          team_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: string
          team_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: string
          team_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_team_members_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_teams: {
        Row: {
          assignment_mode: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          tenant_key: string
          updated_at: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          assignment_mode?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          tenant_key?: string
          updated_at?: string
          visibility?: string
        }
        Update: {
          assignment_mode?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          tenant_key?: string
          updated_at?: string
          visibility?: string
        }
        Relationships: []
      }
      helpdesk_ticket_attachments: {
        Row: {
          byte_size: number
          created_at: string
          file_name: string
          id: string
          message_id: string | null
          mime_type: string
          storage_path: string
          ticket_id: string
          uploaded_by_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          byte_size: number
          created_at?: string
          file_name: string
          id?: string
          message_id?: string | null
          mime_type: string
          storage_path: string
          ticket_id: string
          uploaded_by_user_id?: string | null
        }
        Update: {
          byte_size?: number
          created_at?: string
          file_name?: string
          id?: string
          message_id?: string | null
          mime_type?: string
          storage_path?: string
          ticket_id?: string
          uploaded_by_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_ticket_attachments_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_ticket_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "helpdesk_ticket_attachments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_ticket_events: {
        Row: {
          actor_user_id: string | null
          created_at: string
          event_type: string
          id: string
          payload: Json | null
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          actor_user_id?: string | null
          created_at?: string
          event_type: string
          id?: string
          payload?: Json | null
          ticket_id: string
        }
        Update: {
          actor_user_id?: string | null
          created_at?: string
          event_type?: string
          id?: string
          payload?: Json | null
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_ticket_events_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_ticket_message_revisions: {
        Row: {
          action: string
          actor_user_id: string | null
          body: string
          created_at: string
          id: string
          message_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id?: string | null
          body: string
          created_at?: string
          id?: string
          message_id: string
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          body?: string
          created_at?: string
          id?: string
          message_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_ticket_message_revisions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_ticket_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_ticket_messages: {
        Row: {
          body: string
          client_message_id: string
          created_at: string
          direction: string
          edited_at: string | null
          id: string
          is_automated: boolean
          retracted_at: string | null
          sender_email: string | null
          sender_name: string | null
          sender_user_id: string | null
          sent_at: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          client_message_id: string
          created_at?: string
          direction: string
          edited_at?: string | null
          id?: string
          is_automated?: boolean
          retracted_at?: string | null
          sender_email?: string | null
          sender_name?: string | null
          sender_user_id?: string | null
          sent_at?: string
          ticket_id: string
        }
        Update: {
          body?: string
          client_message_id?: string
          created_at?: string
          direction?: string
          edited_at?: string | null
          id?: string
          is_automated?: boolean
          retracted_at?: string | null
          sender_email?: string | null
          sender_name?: string | null
          sender_user_id?: string | null
          sent_at?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_ticket_review_queue_items: {
        Row: {
          created_at: string
          id: string
          queue_name: string
          resolved_at: string | null
          resolved_by: string | null
          source_reference: string | null
          source_signal: string | null
          status: string
          tenant_key: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          queue_name: string
          resolved_at?: string | null
          resolved_by?: string | null
          source_reference?: string | null
          source_signal?: string | null
          status?: string
          tenant_key?: string
          ticket_id: string
        }
        Update: {
          created_at?: string
          id?: string
          queue_name?: string
          resolved_at?: string | null
          resolved_by?: string | null
          source_reference?: string | null
          source_signal?: string | null
          status?: string
          tenant_key?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_ticket_review_queue_items_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_ticket_sla_status: {
        Row: {
          created_at: string
          deadline_at: string | null
          id: string
          reached_at: string | null
          sla_policy_id: string
          status: string
          ticket_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deadline_at?: string | null
          id?: string
          reached_at?: string | null
          sla_policy_id: string
          status?: string
          ticket_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          deadline_at?: string | null
          id?: string
          reached_at?: string | null
          sla_policy_id?: string
          status?: string
          ticket_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_ticket_sla_status_sla_policy_id_fkey"
            columns: ["sla_policy_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_sla_policies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "helpdesk_ticket_sla_status_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_ticket_stages: {
        Row: {
          created_at: string
          id: string
          is_closed: boolean
          is_folded: boolean
          name: string
          sequence: number
          tenant_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_closed?: boolean
          is_folded?: boolean
          name: string
          sequence?: number
          tenant_key?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_closed?: boolean
          is_folded?: boolean
          name?: string
          sequence?: number
          tenant_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      helpdesk_ticket_tag_rel: {
        Row: {
          id: string
          tag_id: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          tag_id: string
          ticket_id: string
        }
        Update: {
          id?: string
          tag_id?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_ticket_tag_rel_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_ticket_tags"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "helpdesk_ticket_tag_rel_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_ticket_tags: {
        Row: {
          color: string
          created_at: string
          id: string
          name: string
          tenant_key: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          id?: string
          name: string
          tenant_key?: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          name?: string
          tenant_key?: string
        }
        Relationships: []
      }
      helpdesk_ticket_types: {
        Row: {
          code: string | null
          created_at: string
          id: string
          is_active: boolean
          name: string
          tenant_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          tenant_key?: string
          updated_at?: string
        }
        Update: {
          code?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          tenant_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      helpdesk_ticket_watchers: {
        Row: {
          contact_email: string | null
          contact_name: string | null
          created_at: string
          id: string
          is_permanent: boolean
          staff_email: string | null
          staff_name: string | null
          ticket_id: string
          user_id: string | null
          watcher_type: string
        }
        ComputedFields: never
        Insert: {
          contact_email?: string | null
          contact_name?: string | null
          created_at?: string
          id?: string
          is_permanent?: boolean
          staff_email?: string | null
          staff_name?: string | null
          ticket_id: string
          user_id?: string | null
          watcher_type: string
        }
        Update: {
          contact_email?: string | null
          contact_name?: string | null
          created_at?: string
          id?: string
          is_permanent?: boolean
          staff_email?: string | null
          staff_name?: string | null
          ticket_id?: string
          user_id?: string | null
          watcher_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_ticket_watchers_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      helpdesk_tickets: {
        Row: {
          assigned_at: string | null
          closed_at: string | null
          contact_token: string
          created_at: string
          customer_email: string | null
          deadline: string | null
          description: string
          first_response_at: string | null
          id: string
          lab_escalated_at: string | null
          opened_at: string | null
          owner_user_id: string | null
          partner_contact_id: string | null
          priority: number
          sla_paused_at: string | null
          sla_paused_duration_seconds: number
          source_authentication_required: boolean | null
          source_channel: string
          source_metadata: Json | null
          source_role_mode: string | null
          source_route_context: string | null
          source_session_id: string | null
          stage_id: string | null
          team_id: string | null
          tenant_key: string
          ticket_number: string
          ticket_type_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string | null
          closed_at?: string | null
          contact_token?: string
          created_at?: string
          customer_email?: string | null
          deadline?: string | null
          description?: string
          first_response_at?: string | null
          id?: string
          lab_escalated_at?: string | null
          opened_at?: string | null
          owner_user_id?: string | null
          partner_contact_id?: string | null
          priority?: number
          sla_paused_at?: string | null
          sla_paused_duration_seconds?: number
          source_authentication_required?: boolean | null
          source_channel?: string
          source_metadata?: Json | null
          source_role_mode?: string | null
          source_route_context?: string | null
          source_session_id?: string | null
          stage_id?: string | null
          team_id?: string | null
          tenant_key?: string
          ticket_number: string
          ticket_type_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          assigned_at?: string | null
          closed_at?: string | null
          contact_token?: string
          created_at?: string
          customer_email?: string | null
          deadline?: string | null
          description?: string
          first_response_at?: string | null
          id?: string
          lab_escalated_at?: string | null
          opened_at?: string | null
          owner_user_id?: string | null
          partner_contact_id?: string | null
          priority?: number
          sla_paused_at?: string | null
          sla_paused_duration_seconds?: number
          source_authentication_required?: boolean | null
          source_channel?: string
          source_metadata?: Json | null
          source_role_mode?: string | null
          source_route_context?: string | null
          source_session_id?: string | null
          stage_id?: string | null
          team_id?: string | null
          tenant_key?: string
          ticket_number?: string
          ticket_type_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "helpdesk_tickets_partner_contact_id_fkey"
            columns: ["partner_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "helpdesk_tickets_partner_contact_id_fkey"
            columns: ["partner_contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
          {
            foreignKeyName: "helpdesk_tickets_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_ticket_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "helpdesk_tickets_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "helpdesk_tickets_ticket_type_id_fkey"
            columns: ["ticket_type_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_ticket_types"
            referencedColumns: ["id"]
          },
        ]
      }
      import_batches: {
        Row: {
          created_at: string
          error_count: number
          file_name: string
          id: string
          status: string
          success_count: number
          total_rows: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_count?: number
          file_name: string
          id?: string
          status?: string
          success_count?: number
          total_rows?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          error_count?: number
          file_name?: string
          id?: string
          status?: string
          success_count?: number
          total_rows?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      import_ref_mappings: {
        Row: {
          created_at: string
          csv_value: string
          id: string
          mapped_id: string
          ref_table: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          csv_value: string
          id?: string
          mapped_id: string
          ref_table: string
        }
        Update: {
          created_at?: string
          csv_value?: string
          id?: string
          mapped_id?: string
          ref_table?: string
        }
        Relationships: []
      }
      industries: {
        Row: {
          created_at: string
          full_name: string
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name?: string
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      inn_currencies: {
        Row: {
          currency_id: number
          currency_name: string | null
          current_exchange_rate: number | null
          decimal_places: number | null
          last_synced_at: string
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
          symbol: string | null
        }
        ComputedFields: never
        Insert: {
          currency_id: number
          currency_name?: string | null
          current_exchange_rate?: number | null
          decimal_places?: number | null
          last_synced_at?: string
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
          symbol?: string | null
        }
        Update: {
          currency_id?: number
          currency_name?: string | null
          current_exchange_rate?: number | null
          decimal_places?: number | null
          last_synced_at?: string
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
          symbol?: string | null
        }
        Relationships: []
      }
      inn_customer_price_list: {
        Row: {
          account_number: string | null
          add_price_list_id: number | null
          customer_id: number
          customer_name: string | null
          fin_edged_price_list_id: number | null
          fin_uncut_price_list_id: number | null
          frame_price_list_id: number | null
          freight_price_list_id: number | null
          is_active: boolean | null
          last_synced_at: string
          misc_item_price_list_id: number | null
          os_price_list_id: number | null
          package_price_list_id: number | null
          price_list_id: number | null
          prism_price_list_id: number | null
          rx_edged_price_list_id: number | null
          rx_uncut_price_list_id: number | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
          special_price_list_id: number | null
          stock_lens_price_list_id: number | null
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          add_price_list_id?: number | null
          customer_id: number
          customer_name?: string | null
          fin_edged_price_list_id?: number | null
          fin_uncut_price_list_id?: number | null
          frame_price_list_id?: number | null
          freight_price_list_id?: number | null
          is_active?: boolean | null
          last_synced_at?: string
          misc_item_price_list_id?: number | null
          os_price_list_id?: number | null
          package_price_list_id?: number | null
          price_list_id?: number | null
          prism_price_list_id?: number | null
          rx_edged_price_list_id?: number | null
          rx_uncut_price_list_id?: number | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
          special_price_list_id?: number | null
          stock_lens_price_list_id?: number | null
        }
        Update: {
          account_number?: string | null
          add_price_list_id?: number | null
          customer_id?: number
          customer_name?: string | null
          fin_edged_price_list_id?: number | null
          fin_uncut_price_list_id?: number | null
          frame_price_list_id?: number | null
          freight_price_list_id?: number | null
          is_active?: boolean | null
          last_synced_at?: string
          misc_item_price_list_id?: number | null
          os_price_list_id?: number | null
          package_price_list_id?: number | null
          price_list_id?: number | null
          prism_price_list_id?: number | null
          rx_edged_price_list_id?: number | null
          rx_uncut_price_list_id?: number | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
          special_price_list_id?: number | null
          stock_lens_price_list_id?: number | null
        }
        Relationships: []
      }
      inn_invoice_lines: {
        Row: {
          category_type: number | null
          cost_price: number | null
          customer_id: number | null
          description: string | null
          invoice_id: number | null
          invoice_line_id: number
          invoice_price: number | null
          invoice_time: string | null
          last_synced_at: string
          line_number: number | null
          package_id: number | null
          price_group_id: number | null
          price_list_id: number | null
          price_list_name: string | null
          price_list_price: number | null
          quantity: number | null
          reference_order_id: number | null
          sku: string | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
          suppressed: boolean | null
        }
        ComputedFields: never
        Insert: {
          category_type?: number | null
          cost_price?: number | null
          customer_id?: number | null
          description?: string | null
          invoice_id?: number | null
          invoice_line_id: number
          invoice_price?: number | null
          invoice_time?: string | null
          last_synced_at?: string
          line_number?: number | null
          package_id?: number | null
          price_group_id?: number | null
          price_list_id?: number | null
          price_list_name?: string | null
          price_list_price?: number | null
          quantity?: number | null
          reference_order_id?: number | null
          sku?: string | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
          suppressed?: boolean | null
        }
        Update: {
          category_type?: number | null
          cost_price?: number | null
          customer_id?: number | null
          description?: string | null
          invoice_id?: number | null
          invoice_line_id?: number
          invoice_price?: number | null
          invoice_time?: string | null
          last_synced_at?: string
          line_number?: number | null
          package_id?: number | null
          price_group_id?: number | null
          price_list_id?: number | null
          price_list_name?: string | null
          price_list_price?: number | null
          quantity?: number | null
          reference_order_id?: number | null
          sku?: string | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
          suppressed?: boolean | null
        }
        Relationships: []
      }
      inn_lab_extras: {
        Row: {
          destination_format: number | null
          lab_extra_id: number
          lab_num: number | null
          last_synced_at: string
          local_lab: number | null
          price_list_id: number | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
          taxable: boolean | null
        }
        ComputedFields: never
        Insert: {
          destination_format?: number | null
          lab_extra_id: number
          lab_num?: number | null
          last_synced_at?: string
          local_lab?: number | null
          price_list_id?: number | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
          taxable?: boolean | null
        }
        Update: {
          destination_format?: number | null
          lab_extra_id?: number
          lab_num?: number | null
          last_synced_at?: string
          local_lab?: number | null
          price_list_id?: number | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
          taxable?: boolean | null
        }
        Relationships: []
      }
      inn_labs: {
        Row: {
          abbr: string | null
          flags: number | null
          flags2: number | null
          lab_id: number | null
          lab_num: number
          last_synced_at: string
          name: string | null
          po_supplier_id: number | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          abbr?: string | null
          flags?: number | null
          flags2?: number | null
          lab_id?: number | null
          lab_num: number
          last_synced_at?: string
          name?: string | null
          po_supplier_id?: number | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
        }
        Update: {
          abbr?: string | null
          flags?: number | null
          flags2?: number | null
          lab_id?: number | null
          lab_num?: number
          last_synced_at?: string
          name?: string | null
          po_supplier_id?: number | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
        }
        Relationships: []
      }
      inn_lens_alias: {
        Row: {
          alias: string | null
          group_num: number | null
          last_synced_at: string
          lens_alias_id: number
          lens_option_id: number | null
          lens_type_num: number | null
          material_num: number | null
          mf_num: number | null
          option_num: number | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          alias?: string | null
          group_num?: number | null
          last_synced_at?: string
          lens_alias_id: number
          lens_option_id?: number | null
          lens_type_num?: number | null
          material_num?: number | null
          mf_num?: number | null
          option_num?: number | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
        }
        Update: {
          alias?: string | null
          group_num?: number | null
          last_synced_at?: string
          lens_alias_id?: number
          lens_option_id?: number | null
          lens_type_num?: number | null
          material_num?: number | null
          mf_num?: number | null
          option_num?: number | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
        }
        Relationships: []
      }
      inn_lens_items: {
        Row: {
          add_cyl: number | null
          base_sphere: number | null
          cost: number | null
          diameter: number | null
          fin_semi: number | null
          flags: number | null
          flags2: number | null
          group_num: number | null
          is_off: boolean | null
          item_num: number | null
          last_synced_at: string
          lens_item_id: number
          lens_option_id: number | null
          lens_type_num: number | null
          manufacturer: number | null
          material_num: number | null
          mf_num: number | null
          name: string | null
          on_active_path: boolean | null
          option_num: number | null
          price1: number | null
          reorder_cost: number | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          add_cyl?: number | null
          base_sphere?: number | null
          cost?: number | null
          diameter?: number | null
          fin_semi?: number | null
          flags?: number | null
          flags2?: number | null
          group_num?: number | null
          is_off?: never
          item_num?: number | null
          last_synced_at?: string
          lens_item_id: number
          lens_option_id?: number | null
          lens_type_num?: number | null
          manufacturer?: number | null
          material_num?: number | null
          mf_num?: number | null
          name?: string | null
          on_active_path?: boolean | null
          option_num?: number | null
          price1?: number | null
          reorder_cost?: number | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
        }
        Update: {
          add_cyl?: number | null
          base_sphere?: number | null
          cost?: number | null
          diameter?: number | null
          fin_semi?: number | null
          flags?: number | null
          flags2?: number | null
          group_num?: number | null
          is_off?: never
          item_num?: number | null
          last_synced_at?: string
          lens_item_id?: number
          lens_option_id?: number | null
          lens_type_num?: number | null
          manufacturer?: number | null
          material_num?: number | null
          mf_num?: number | null
          name?: string | null
          on_active_path?: boolean | null
          option_num?: number | null
          price1?: number | null
          reorder_cost?: number | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
        }
        Relationships: []
      }
      inn_lens_options: {
        Row: {
          abbrev: string | null
          add_group: number | null
          bill_code: string | null
          cost: number | null
          flags: number | null
          flags2: number | null
          group_num: number | null
          is_off: boolean | null
          lab: number | null
          last_synced_at: string
          lens_option_id: number
          lens_type_id: number | null
          lens_type_num: number | null
          material_num: number | null
          mf_num: number | null
          name: string | null
          option_num: number | null
          price_chart: number | null
          price1: number | null
          settings: number | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          abbrev?: string | null
          add_group?: number | null
          bill_code?: string | null
          cost?: number | null
          flags?: number | null
          flags2?: number | null
          group_num?: number | null
          is_off?: never
          lab?: number | null
          last_synced_at?: string
          lens_option_id: number
          lens_type_id?: number | null
          lens_type_num?: number | null
          material_num?: number | null
          mf_num?: number | null
          name?: string | null
          option_num?: number | null
          price_chart?: number | null
          price1?: number | null
          settings?: number | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
        }
        Update: {
          abbrev?: string | null
          add_group?: number | null
          bill_code?: string | null
          cost?: number | null
          flags?: number | null
          flags2?: number | null
          group_num?: number | null
          is_off?: never
          lab?: number | null
          last_synced_at?: string
          lens_option_id?: number
          lens_type_id?: number | null
          lens_type_num?: number | null
          material_num?: number | null
          mf_num?: number | null
          name?: string | null
          option_num?: number | null
          price_chart?: number | null
          price1?: number | null
          settings?: number | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
        }
        Relationships: []
      }
      inn_lens_types: {
        Row: {
          abbrev: string | null
          code: number | null
          flags: number | null
          group_num: number | null
          is_off: boolean | null
          last_synced_at: string
          lens_type_id: number
          lens_type_num: number | null
          material_num: number | null
          mf_num: number | null
          mf_type_id: number | null
          name: string | null
          settings: number | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          abbrev?: string | null
          code?: number | null
          flags?: number | null
          group_num?: number | null
          is_off?: never
          last_synced_at?: string
          lens_type_id: number
          lens_type_num?: number | null
          material_num?: number | null
          mf_num?: number | null
          mf_type_id?: number | null
          name?: string | null
          settings?: number | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
        }
        Update: {
          abbrev?: string | null
          code?: number | null
          flags?: number | null
          group_num?: number | null
          is_off?: never
          last_synced_at?: string
          lens_type_id?: number
          lens_type_num?: number | null
          material_num?: number | null
          mf_num?: number | null
          mf_type_id?: number | null
          name?: string | null
          settings?: number | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
        }
        Relationships: []
      }
      inn_material_groups: {
        Row: {
          abbrev: string | null
          flags: number | null
          group_num: number | null
          is_off: boolean | null
          je_default: boolean | null
          last_synced_at: string
          material_group_id: number
          name: string | null
          settings: number | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          abbrev?: string | null
          flags?: number | null
          group_num?: number | null
          is_off?: never
          je_default?: boolean | null
          last_synced_at?: string
          material_group_id: number
          name?: string | null
          settings?: number | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
        }
        Update: {
          abbrev?: string | null
          flags?: number | null
          group_num?: number | null
          is_off?: never
          je_default?: boolean | null
          last_synced_at?: string
          material_group_id?: number
          name?: string | null
          settings?: number | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
        }
        Relationships: []
      }
      inn_materials: {
        Row: {
          abbrev: string | null
          flags: number | null
          group_num: number | null
          is_off: boolean | null
          last_synced_at: string
          material_group_id: number | null
          material_id: number
          material_num: number | null
          name: string | null
          refractive_index: number | null
          settings: number | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          abbrev?: string | null
          flags?: number | null
          group_num?: number | null
          is_off?: never
          last_synced_at?: string
          material_group_id?: number | null
          material_id: number
          material_num?: number | null
          name?: string | null
          refractive_index?: number | null
          settings?: number | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
        }
        Update: {
          abbrev?: string | null
          flags?: number | null
          group_num?: number | null
          is_off?: never
          last_synced_at?: string
          material_group_id?: number | null
          material_id?: number
          material_num?: number | null
          name?: string | null
          refractive_index?: number | null
          settings?: number | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
        }
        Relationships: []
      }
      inn_mf_types: {
        Row: {
          abbrev: string | null
          flags: number | null
          group_num: number | null
          is_off: boolean | null
          last_synced_at: string
          material_id: number | null
          material_num: number | null
          mf_num: number | null
          mf_type_id: number
          name: string | null
          settings: number | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          abbrev?: string | null
          flags?: number | null
          group_num?: number | null
          is_off?: never
          last_synced_at?: string
          material_id?: number | null
          material_num?: number | null
          mf_num?: number | null
          mf_type_id: number
          name?: string | null
          settings?: number | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
        }
        Update: {
          abbrev?: string | null
          flags?: number | null
          group_num?: number | null
          is_off?: never
          last_synced_at?: string
          material_id?: number | null
          material_num?: number | null
          mf_num?: number | null
          mf_type_id?: number
          name?: string | null
          settings?: number | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
        }
        Relationships: []
      }
      inn_package_items: {
        Row: {
          exclusion: boolean | null
          id01: number | null
          id02: number | null
          id03: number | null
          id04: number | null
          id05: number | null
          id06: number | null
          item_type: number | null
          last_synced_at: string
          package_id: number | null
          package_item_id: number
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          exclusion?: boolean | null
          id01?: number | null
          id02?: number | null
          id03?: number | null
          id04?: number | null
          id05?: number | null
          id06?: number | null
          item_type?: number | null
          last_synced_at?: string
          package_id?: number | null
          package_item_id: number
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
        }
        Update: {
          exclusion?: boolean | null
          id01?: number | null
          id02?: number | null
          id03?: number | null
          id04?: number | null
          id05?: number | null
          id06?: number | null
          item_type?: number | null
          last_synced_at?: string
          package_id?: number | null
          package_item_id?: number
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
        }
        Relationships: []
      }
      inn_packages: {
        Row: {
          active_end_date: string | null
          active_start_date: string | null
          and_misc_inclusion: boolean | null
          and_rule_exclusion: boolean | null
          and_rule_inclusion: boolean | null
          is_active: boolean | null
          last_synced_at: string
          package_id: number
          package_name: string | null
          power_over_std: boolean | null
          priority: number | null
          sku: string | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
          suppress_lines: number | null
        }
        ComputedFields: never
        Insert: {
          active_end_date?: string | null
          active_start_date?: string | null
          and_misc_inclusion?: boolean | null
          and_rule_exclusion?: boolean | null
          and_rule_inclusion?: boolean | null
          is_active?: boolean | null
          last_synced_at?: string
          package_id: number
          package_name?: string | null
          power_over_std?: boolean | null
          priority?: number | null
          sku?: string | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
          suppress_lines?: number | null
        }
        Update: {
          active_end_date?: string | null
          active_start_date?: string | null
          and_misc_inclusion?: boolean | null
          and_rule_exclusion?: boolean | null
          and_rule_inclusion?: boolean | null
          is_active?: boolean | null
          last_synced_at?: string
          package_id?: number
          package_name?: string | null
          power_over_std?: boolean | null
          priority?: number | null
          sku?: string | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
          suppress_lines?: number | null
        }
        Relationships: []
      }
      inn_price_lens_groups: {
        Row: {
          code: string | null
          flags: number | null
          is_active: boolean | null
          last_synced_at: string
          price_lens_group_id: number
          price_lens_group_name: string | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          code?: string | null
          flags?: number | null
          is_active?: boolean | null
          last_synced_at?: string
          price_lens_group_id: number
          price_lens_group_name?: string | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
        }
        Update: {
          code?: string | null
          flags?: number | null
          is_active?: boolean | null
          last_synced_at?: string
          price_lens_group_id?: number
          price_lens_group_name?: string | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
        }
        Relationships: []
      }
      inn_price_lists: {
        Row: {
          active_end_date: string | null
          active_start_date: string | null
          and_rule: boolean | null
          apply_freight_charges: boolean | null
          code: string | null
          cost_plus_amount: number | null
          cost_plus_percent: number | null
          cost_plus_pricing: boolean | null
          cost_plus_type: number | null
          currency_id: number | null
          discount_percent: number | null
          discount_pricelist: boolean | null
          edging_charge: number | null
          enabled_decimals: boolean | null
          flat_edging_charge: boolean | null
          gen_pricing_error: number | null
          include_power_rx: boolean | null
          include_power_stock: boolean | null
          invoice_type_id: number | null
          is_active: boolean | null
          last_synced_at: string
          num_decimals: number | null
          parent_price_list_id: number | null
          power_over_std: boolean | null
          price_edging_on_farmout: boolean | null
          price_list_group: number | null
          price_list_id: number
          price_list_name: string | null
          prompt_use_stock_flags: number | null
          prompt_use_stock_price: boolean | null
          rule_based_selection: boolean | null
          rule_priority: number | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
          suppress_zero_freight: boolean | null
          suppress_zero_lines: number | null
          use_rx_if_no_stock_price: boolean | null
          use_stock_price: boolean | null
        }
        ComputedFields: never
        Insert: {
          active_end_date?: string | null
          active_start_date?: string | null
          and_rule?: boolean | null
          apply_freight_charges?: boolean | null
          code?: string | null
          cost_plus_amount?: number | null
          cost_plus_percent?: number | null
          cost_plus_pricing?: boolean | null
          cost_plus_type?: number | null
          currency_id?: number | null
          discount_percent?: number | null
          discount_pricelist?: boolean | null
          edging_charge?: number | null
          enabled_decimals?: boolean | null
          flat_edging_charge?: boolean | null
          gen_pricing_error?: number | null
          include_power_rx?: boolean | null
          include_power_stock?: boolean | null
          invoice_type_id?: number | null
          is_active?: boolean | null
          last_synced_at?: string
          num_decimals?: number | null
          parent_price_list_id?: number | null
          power_over_std?: boolean | null
          price_edging_on_farmout?: boolean | null
          price_list_group?: number | null
          price_list_id: number
          price_list_name?: string | null
          prompt_use_stock_flags?: number | null
          prompt_use_stock_price?: boolean | null
          rule_based_selection?: boolean | null
          rule_priority?: number | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
          suppress_zero_freight?: boolean | null
          suppress_zero_lines?: number | null
          use_rx_if_no_stock_price?: boolean | null
          use_stock_price?: boolean | null
        }
        Update: {
          active_end_date?: string | null
          active_start_date?: string | null
          and_rule?: boolean | null
          apply_freight_charges?: boolean | null
          code?: string | null
          cost_plus_amount?: number | null
          cost_plus_percent?: number | null
          cost_plus_pricing?: boolean | null
          cost_plus_type?: number | null
          currency_id?: number | null
          discount_percent?: number | null
          discount_pricelist?: boolean | null
          edging_charge?: number | null
          enabled_decimals?: boolean | null
          flat_edging_charge?: boolean | null
          gen_pricing_error?: number | null
          include_power_rx?: boolean | null
          include_power_stock?: boolean | null
          invoice_type_id?: number | null
          is_active?: boolean | null
          last_synced_at?: string
          num_decimals?: number | null
          parent_price_list_id?: number | null
          power_over_std?: boolean | null
          price_edging_on_farmout?: boolean | null
          price_list_group?: number | null
          price_list_id?: number
          price_list_name?: string | null
          prompt_use_stock_flags?: number | null
          prompt_use_stock_price?: boolean | null
          rule_based_selection?: boolean | null
          rule_priority?: number | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
          suppress_zero_freight?: boolean | null
          suppress_zero_lines?: number | null
          use_rx_if_no_stock_price?: boolean | null
          use_stock_price?: boolean | null
        }
        Relationships: []
      }
      inn_price_package_items: {
        Row: {
          ih_price: boolean | null
          ih_retail_name: boolean | null
          last_synced_at: string
          package_id: number | null
          price: number | null
          price_package_id: number | null
          price_package_item_id: number
          retail_name: string | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          ih_price?: boolean | null
          ih_retail_name?: boolean | null
          last_synced_at?: string
          package_id?: number | null
          price?: number | null
          price_package_id?: number | null
          price_package_item_id: number
          retail_name?: string | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
        }
        Update: {
          ih_price?: boolean | null
          ih_retail_name?: boolean | null
          last_synced_at?: string
          package_id?: number | null
          price?: number | null
          price_package_id?: number | null
          price_package_item_id?: number
          retail_name?: string | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
        }
        Relationships: []
      }
      inn_price_package_members: {
        Row: {
          last_synced_at: string
          package_id: number | null
          price_list_id: number | null
          price_package_id: number | null
          price_package_member_id: number
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          last_synced_at?: string
          package_id?: number | null
          price_list_id?: number | null
          price_package_id?: number | null
          price_package_member_id: number
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
        }
        Update: {
          last_synced_at?: string
          package_id?: number | null
          price_list_id?: number | null
          price_package_id?: number | null
          price_package_member_id?: number
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
        }
        Relationships: []
      }
      inn_price_packages: {
        Row: {
          flags: number | null
          ih_price: boolean | null
          invoice_flags: number | null
          is_active: boolean | null
          is_discount: boolean | null
          last_synced_at: string
          modifier_value: number | null
          price: number | null
          price_list_id: number | null
          price_package_id: number
          price_package_name: string | null
          pricesheet_type: number | null
          retail_name: string | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          flags?: number | null
          ih_price?: boolean | null
          invoice_flags?: number | null
          is_active?: boolean | null
          is_discount?: boolean | null
          last_synced_at?: string
          modifier_value?: number | null
          price?: number | null
          price_list_id?: number | null
          price_package_id: number
          price_package_name?: string | null
          pricesheet_type?: number | null
          retail_name?: string | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
        }
        Update: {
          flags?: number | null
          ih_price?: boolean | null
          invoice_flags?: number | null
          is_active?: boolean | null
          is_discount?: boolean | null
          last_synced_at?: string
          modifier_value?: number | null
          price?: number | null
          price_list_id?: number | null
          price_package_id?: number
          price_package_name?: string | null
          pricesheet_type?: number | null
          retail_name?: string | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
        }
        Relationships: []
      }
      inn_pricelist_map: {
        Row: {
          created_at: string
          inn_price_list_id: number
          note: string | null
          pricelist_version_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          inn_price_list_id: number
          note?: string | null
          pricelist_version_id: number
        }
        Update: {
          created_at?: string
          inn_price_list_id?: number
          note?: string | null
          pricelist_version_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "inn_pricelist_map_pricelist_version_id_fkey"
            columns: ["pricelist_version_id"]
            isOneToOne: true
            referencedRelation: "pricelist_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      inn_rx_pos_items: {
        Row: {
          ih_price: boolean | null
          invoice_type_id: number | null
          last_synced_at: string
          lens_option_num: number | null
          lens_type_num: number | null
          material_group_num: number | null
          material_num: number | null
          max_cylinder: number | null
          max_sphere: number | null
          mf_type_num: number | null
          min_cylinder: number | null
          min_sphere: number | null
          modifier_is_discount: boolean | null
          modifier_type: number | null
          modifier_value: number | null
          pos_charge_id: number | null
          pos_diopter_price: number | null
          pos_diopter_value: number | null
          price: number | null
          price_lens_group_id: number | null
          price_rx_pos_item_id: number
          price_rx_pos_sheet_id: number | null
          retail_name: string | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          ih_price?: boolean | null
          invoice_type_id?: number | null
          last_synced_at?: string
          lens_option_num?: number | null
          lens_type_num?: number | null
          material_group_num?: number | null
          material_num?: number | null
          max_cylinder?: number | null
          max_sphere?: number | null
          mf_type_num?: number | null
          min_cylinder?: number | null
          min_sphere?: number | null
          modifier_is_discount?: boolean | null
          modifier_type?: number | null
          modifier_value?: number | null
          pos_charge_id?: number | null
          pos_diopter_price?: number | null
          pos_diopter_value?: number | null
          price?: number | null
          price_lens_group_id?: number | null
          price_rx_pos_item_id: number
          price_rx_pos_sheet_id?: number | null
          retail_name?: string | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
        }
        Update: {
          ih_price?: boolean | null
          invoice_type_id?: number | null
          last_synced_at?: string
          lens_option_num?: number | null
          lens_type_num?: number | null
          material_group_num?: number | null
          material_num?: number | null
          max_cylinder?: number | null
          max_sphere?: number | null
          mf_type_num?: number | null
          min_cylinder?: number | null
          min_sphere?: number | null
          modifier_is_discount?: boolean | null
          modifier_type?: number | null
          modifier_value?: number | null
          pos_charge_id?: number | null
          pos_diopter_price?: number | null
          pos_diopter_value?: number | null
          price?: number | null
          price_lens_group_id?: number | null
          price_rx_pos_item_id?: number
          price_rx_pos_sheet_id?: number | null
          retail_name?: string | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
        }
        Relationships: []
      }
      inn_rx_pos_members: {
        Row: {
          edged: number | null
          last_synced_at: string
          price_lens_group_id: number | null
          price_list_id: number | null
          price_rx_pos_member_id: number
          price_rx_pos_sheet_id: number | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
          uncut: number | null
        }
        ComputedFields: never
        Insert: {
          edged?: number | null
          last_synced_at?: string
          price_lens_group_id?: number | null
          price_list_id?: number | null
          price_rx_pos_member_id: number
          price_rx_pos_sheet_id?: number | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
          uncut?: number | null
        }
        Update: {
          edged?: number | null
          last_synced_at?: string
          price_lens_group_id?: number | null
          price_list_id?: number | null
          price_rx_pos_member_id?: number
          price_rx_pos_sheet_id?: number | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
          uncut?: number | null
        }
        Relationships: []
      }
      inn_rx_pos_sheets: {
        Row: {
          edged: boolean | null
          edging_charge: number | null
          flat_edging_charge: boolean | null
          gl_account_id: number | null
          grid_layout: number | null
          ih_price: boolean | null
          is_active: boolean | null
          is_discount: boolean | null
          last_synced_at: string
          modifier_value: number | null
          price: number | null
          price_list_id: number | null
          price_pos_charge_id: number | null
          price_rx_pos_sheet_id: number
          pricesheet_type: number | null
          retail_name: string | null
          sheet_name: string | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
          uncut: boolean | null
          use_edging_price_list: boolean | null
        }
        ComputedFields: never
        Insert: {
          edged?: boolean | null
          edging_charge?: number | null
          flat_edging_charge?: boolean | null
          gl_account_id?: number | null
          grid_layout?: number | null
          ih_price?: boolean | null
          is_active?: boolean | null
          is_discount?: boolean | null
          last_synced_at?: string
          modifier_value?: number | null
          price?: number | null
          price_list_id?: number | null
          price_pos_charge_id?: number | null
          price_rx_pos_sheet_id: number
          pricesheet_type?: number | null
          retail_name?: string | null
          sheet_name?: string | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
          uncut?: boolean | null
          use_edging_price_list?: boolean | null
        }
        Update: {
          edged?: boolean | null
          edging_charge?: number | null
          flat_edging_charge?: boolean | null
          gl_account_id?: number | null
          grid_layout?: number | null
          ih_price?: boolean | null
          is_active?: boolean | null
          is_discount?: boolean | null
          last_synced_at?: string
          modifier_value?: number | null
          price?: number | null
          price_list_id?: number | null
          price_pos_charge_id?: number | null
          price_rx_pos_sheet_id?: number
          pricesheet_type?: number | null
          retail_name?: string | null
          sheet_name?: string | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
          uncut?: boolean | null
          use_edging_price_list?: boolean | null
        }
        Relationships: []
      }
      inn_stock_lens_items: {
        Row: {
          cylinder: number | null
          diameter: number | null
          ih_price: boolean | null
          invoice_type_id: number | null
          last_synced_at: string
          lens_option_num: number | null
          lens_type_num: number | null
          material_group_num: number | null
          material_num: number | null
          mf_type_num: number | null
          modifier_is_discount: boolean | null
          modifier_type: number | null
          modifier_value: number | null
          price: number | null
          price_stock_lens_id: number | null
          price_stock_lens_item_id: number
          retail_name: string | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
          sphere: number | null
          vendor_id: number | null
        }
        ComputedFields: never
        Insert: {
          cylinder?: number | null
          diameter?: number | null
          ih_price?: boolean | null
          invoice_type_id?: number | null
          last_synced_at?: string
          lens_option_num?: number | null
          lens_type_num?: number | null
          material_group_num?: number | null
          material_num?: number | null
          mf_type_num?: number | null
          modifier_is_discount?: boolean | null
          modifier_type?: number | null
          modifier_value?: number | null
          price?: number | null
          price_stock_lens_id?: number | null
          price_stock_lens_item_id: number
          retail_name?: string | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
          sphere?: number | null
          vendor_id?: number | null
        }
        Update: {
          cylinder?: number | null
          diameter?: number | null
          ih_price?: boolean | null
          invoice_type_id?: number | null
          last_synced_at?: string
          lens_option_num?: number | null
          lens_type_num?: number | null
          material_group_num?: number | null
          material_num?: number | null
          mf_type_num?: number | null
          modifier_is_discount?: boolean | null
          modifier_type?: number | null
          modifier_value?: number | null
          price?: number | null
          price_stock_lens_id?: number | null
          price_stock_lens_item_id?: number
          retail_name?: string | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
          sphere?: number | null
          vendor_id?: number | null
        }
        Relationships: []
      }
      inn_stock_lenses: {
        Row: {
          grid_layout: number | null
          is_active: boolean | null
          is_discount: boolean | null
          last_synced_at: string
          modifier_value: number | null
          price_lens_group_id: number | null
          price_list_id: number | null
          price_stock_lens_id: number
          pricesheet_type: number | null
          retail_name: string | null
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
          stock_lens_name: string | null
        }
        ComputedFields: never
        Insert: {
          grid_layout?: number | null
          is_active?: boolean | null
          is_discount?: boolean | null
          last_synced_at?: string
          modifier_value?: number | null
          price_lens_group_id?: number | null
          price_list_id?: number | null
          price_stock_lens_id: number
          pricesheet_type?: number | null
          retail_name?: string | null
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
          stock_lens_name?: string | null
        }
        Update: {
          grid_layout?: number | null
          is_active?: boolean | null
          is_discount?: boolean | null
          last_synced_at?: string
          modifier_value?: number | null
          price_lens_group_id?: number | null
          price_list_id?: number | null
          price_stock_lens_id?: number
          pricesheet_type?: number | null
          retail_name?: string | null
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
          stock_lens_name?: string | null
        }
        Relationships: []
      }
      inn_stock_vendors: {
        Row: {
          last_synced_at: string
          price_stock_lens_id: number | null
          price_stock_vendor_id: number
          source_changed_at: string
          source_hash: string
          source_updated_at: string | null
          vendor_id: number | null
        }
        ComputedFields: never
        Insert: {
          last_synced_at?: string
          price_stock_lens_id?: number | null
          price_stock_vendor_id: number
          source_changed_at?: string
          source_hash: string
          source_updated_at?: string | null
          vendor_id?: number | null
        }
        Update: {
          last_synced_at?: string
          price_stock_lens_id?: number | null
          price_stock_vendor_id?: number
          source_changed_at?: string
          source_hash?: string
          source_updated_at?: string | null
          vendor_id?: number | null
        }
        Relationships: []
      }
      innovations_family_lens_map: {
        Row: {
          confidence: number
          created_at: string
          id: string
          innovations_lens_id: string
          lens_id: string
          match_source: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          confidence?: number
          created_at?: string
          id?: string
          innovations_lens_id: string
          lens_id: string
          match_source?: string
          updated_at?: string
        }
        Update: {
          confidence?: number
          created_at?: string
          id?: string
          innovations_lens_id?: string
          lens_id?: string
          match_source?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "innovations_family_lens_map_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "inn_recon_website_lens_off"
            referencedColumns: ["lens_id"]
          },
          {
            foreignKeyName: "innovations_family_lens_map_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "innovations_family_lens_map_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses_public"
            referencedColumns: ["id"]
          },
        ]
      }
      innovations_lens_aliases: {
        Row: {
          alias: string
          category: string
          color_code: string
          color_description: string
          is_active: boolean
          material_code: string
          material_description: string
          mf_type: string
          pricing_key: string
          style_code: string
          style_description: string
          suppliers: string[]
          synced_at: string
        }
        ComputedFields: never
        Insert: {
          alias: string
          category?: string
          color_code: string
          color_description: string
          is_active?: boolean
          material_code: string
          material_description: string
          mf_type?: string
          pricing_key?: string
          style_code: string
          style_description: string
          suppliers?: string[]
          synced_at?: string
        }
        Update: {
          alias?: string
          category?: string
          color_code?: string
          color_description?: string
          is_active?: boolean
          material_code?: string
          material_description?: string
          mf_type?: string
          pricing_key?: string
          style_code?: string
          style_description?: string
          suppliers?: string[]
          synced_at?: string
        }
        Relationships: []
      }
      innovations_store_lens_power_rows: {
        Row: {
          add: number | null
          base: number | null
          cylinder: number | null
          diameter: number | null
          id: string
          innovations_lens_id: string
          innovations_power_row_id: string
          left_opc: string | null
          right_opc: string | null
          sphere: number | null
          stock_on_hand: number
          synced_at: string
        }
        ComputedFields: never
        Insert: {
          add?: number | null
          base?: number | null
          cylinder?: number | null
          diameter?: number | null
          id?: string
          innovations_lens_id: string
          innovations_power_row_id: string
          left_opc?: string | null
          right_opc?: string | null
          sphere?: number | null
          stock_on_hand?: number
          synced_at?: string
        }
        Update: {
          add?: number | null
          base?: number | null
          cylinder?: number | null
          diameter?: number | null
          id?: string
          innovations_lens_id?: string
          innovations_power_row_id?: string
          left_opc?: string | null
          right_opc?: string | null
          sphere?: number | null
          stock_on_hand?: number
          synced_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "innovations_store_lens_power_rows_innovations_lens_id_fkey"
            columns: ["innovations_lens_id"]
            isOneToOne: false
            referencedRelation: "innovations_store_lenses"
            referencedColumns: ["innovations_lens_id"]
          },
        ]
      }
      innovations_store_lenses: {
        Row: {
          finish_type: string | null
          id: string
          innovations_lens_id: string
          is_enabled: boolean
          lens_state: string
          lens_type: string | null
          manufacturer: string | null
          material: string | null
          material_group: string | null
          mf_type: string | null
          name: string
          option_name: string | null
          synced_at: string
        }
        ComputedFields: never
        Insert: {
          finish_type?: string | null
          id?: string
          innovations_lens_id: string
          is_enabled?: boolean
          lens_state: string
          lens_type?: string | null
          manufacturer?: string | null
          material?: string | null
          material_group?: string | null
          mf_type?: string | null
          name: string
          option_name?: string | null
          synced_at?: string
        }
        Update: {
          finish_type?: string | null
          id?: string
          innovations_lens_id?: string
          is_enabled?: boolean
          lens_state?: string
          lens_type?: string | null
          manufacturer?: string | null
          material?: string | null
          material_group?: string | null
          mf_type?: string | null
          name?: string
          option_name?: string | null
          synced_at?: string
        }
        Relationships: []
      }
      innovations_sync_dead_letters: {
        Row: {
          api_key_id: string | null
          created_at: string
          entity: string
          external_id: string | null
          id: string
          last_error: string | null
          source_payload: NonNullable<Json>
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          api_key_id?: string | null
          created_at?: string
          entity: string
          external_id?: string | null
          id?: string
          last_error?: string | null
          source_payload?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Update: {
          api_key_id?: string | null
          created_at?: string
          entity?: string
          external_id?: string | null
          id?: string
          last_error?: string | null
          source_payload?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      innovations_sync_requests: {
        Row: {
          claimed_at: string | null
          created_at: string
          entities: string[]
          finished_at: string | null
          id: string
          requested_at: string
          requested_by: string | null
          result: Json | null
          status: string
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          created_at?: string
          entities?: string[]
          finished_at?: string | null
          id?: string
          requested_at?: string
          requested_by?: string | null
          result?: Json | null
          status?: string
        }
        Update: {
          claimed_at?: string | null
          created_at?: string
          entities?: string[]
          finished_at?: string | null
          id?: string
          requested_at?: string
          requested_by?: string | null
          result?: Json | null
          status?: string
        }
        Relationships: []
      }
      innovations_sync_runs: {
        Row: {
          api_key_id: string | null
          created_at: string
          dry_run: boolean
          entity: string
          error_summary: string | null
          failed: number
          finished_at: string
          id: string
          received: number
          started_at: string
          status: string
          upserted: number
        }
        ComputedFields: never
        Insert: {
          api_key_id?: string | null
          created_at?: string
          dry_run?: boolean
          entity: string
          error_summary?: string | null
          failed?: number
          finished_at?: string
          id?: string
          received?: number
          started_at?: string
          status?: string
          upserted?: number
        }
        Update: {
          api_key_id?: string | null
          created_at?: string
          dry_run?: boolean
          entity?: string
          error_summary?: string | null
          failed?: number
          finished_at?: string
          id?: string
          received?: number
          started_at?: string
          status?: string
          upserted?: number
        }
        Relationships: []
      }
      integration_audit_events: {
        Row: {
          actor_user_id: string | null
          created_at: string
          event_payload: NonNullable<Json>
          event_type: string
          id: string
          integration_connection_id: string
          provider: string
          tenant_key: string
        }
        ComputedFields: never
        Insert: {
          actor_user_id?: string | null
          created_at?: string
          event_payload?: NonNullable<Json>
          event_type: string
          id?: string
          integration_connection_id: string
          provider: string
          tenant_key: string
        }
        Update: {
          actor_user_id?: string | null
          created_at?: string
          event_payload?: NonNullable<Json>
          event_type?: string
          id?: string
          integration_connection_id?: string
          provider?: string
          tenant_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "integration_audit_events_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "integration_audit_events_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_health_metrics_dashboard"
            referencedColumns: ["integration_connection_id"]
          },
        ]
      }
      integration_conflict_queue: {
        Row: {
          conflict_payload: NonNullable<Json>
          created_at: string
          id: string
          integration_connection_id: string
          local_identifier: string | null
          overridden_at: string | null
          overridden_by: string | null
          provider: string
          resolution_status: string
          resolution_winner: string | null
          source_identifier: string
          source_model: string
          tenant_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          conflict_payload?: NonNullable<Json>
          created_at?: string
          id?: string
          integration_connection_id: string
          local_identifier?: string | null
          overridden_at?: string | null
          overridden_by?: string | null
          provider: string
          resolution_status?: string
          resolution_winner?: string | null
          source_identifier: string
          source_model: string
          tenant_key: string
          updated_at?: string
        }
        Update: {
          conflict_payload?: NonNullable<Json>
          created_at?: string
          id?: string
          integration_connection_id?: string
          local_identifier?: string | null
          overridden_at?: string | null
          overridden_by?: string | null
          provider?: string
          resolution_status?: string
          resolution_winner?: string | null
          source_identifier?: string
          source_model?: string
          tenant_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "integration_conflict_queue_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "integration_conflict_queue_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_health_metrics_dashboard"
            referencedColumns: ["integration_connection_id"]
          },
        ]
      }
      integration_connection_secrets: {
        Row: {
          created_at: string
          encrypted_secret: string
          id: string
          integration_connection_id: string
          key_version: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          encrypted_secret: string
          id?: string
          integration_connection_id: string
          key_version?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          encrypted_secret?: string
          id?: string
          integration_connection_id?: string
          key_version?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "integration_connection_secrets_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: true
            referencedRelation: "integration_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "integration_connection_secrets_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: true
            referencedRelation: "integration_health_metrics_dashboard"
            referencedColumns: ["integration_connection_id"]
          },
        ]
      }
      integration_connections: {
        Row: {
          auth_mode: string
          base_url: string
          conflict_policy: string
          created_at: string
          database_name: string
          dry_run_enabled: boolean
          environment: string
          id: string
          incremental_enabled: boolean
          last_health_check_at: string | null
          last_sync_cursor_at: string | null
          last_sync_export_count: number
          last_sync_failure_count: number
          last_sync_finished_at: string | null
          last_sync_import_count: number
          last_sync_started_at: string | null
          provider: string
          pull_cursor: string | null
          push_cursor: string | null
          retry_state: string | null
          status: string
          sync_batch_size: number
          sync_direction: string
          sync_interval_minutes: number
          tenant_key: string
          updated_at: string
          user_identifier: string | null
        }
        ComputedFields: never
        Insert: {
          auth_mode?: string
          base_url?: string
          conflict_policy?: string
          created_at?: string
          database_name?: string
          dry_run_enabled?: boolean
          environment?: string
          id?: string
          incremental_enabled?: boolean
          last_health_check_at?: string | null
          last_sync_cursor_at?: string | null
          last_sync_export_count?: number
          last_sync_failure_count?: number
          last_sync_finished_at?: string | null
          last_sync_import_count?: number
          last_sync_started_at?: string | null
          provider: string
          pull_cursor?: string | null
          push_cursor?: string | null
          retry_state?: string | null
          status?: string
          sync_batch_size?: number
          sync_direction?: string
          sync_interval_minutes?: number
          tenant_key?: string
          updated_at?: string
          user_identifier?: string | null
        }
        Update: {
          auth_mode?: string
          base_url?: string
          conflict_policy?: string
          created_at?: string
          database_name?: string
          dry_run_enabled?: boolean
          environment?: string
          id?: string
          incremental_enabled?: boolean
          last_health_check_at?: string | null
          last_sync_cursor_at?: string | null
          last_sync_export_count?: number
          last_sync_failure_count?: number
          last_sync_finished_at?: string | null
          last_sync_import_count?: number
          last_sync_started_at?: string | null
          provider?: string
          pull_cursor?: string | null
          push_cursor?: string | null
          retry_state?: string | null
          status?: string
          sync_batch_size?: number
          sync_direction?: string
          sync_interval_minutes?: number
          tenant_key?: string
          updated_at?: string
          user_identifier?: string | null
        }
        Relationships: []
      }
      integration_structured_logs: {
        Row: {
          created_at: string
          event_name: string
          id: string
          integration_connection_id: string | null
          log_level: string
          payload: NonNullable<Json>
          provider: string
          redacted_payload: NonNullable<Json>
          tenant_key: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_name: string
          id?: string
          integration_connection_id?: string | null
          log_level: string
          payload?: NonNullable<Json>
          provider: string
          redacted_payload?: NonNullable<Json>
          tenant_key: string
        }
        Update: {
          created_at?: string
          event_name?: string
          id?: string
          integration_connection_id?: string | null
          log_level?: string
          payload?: NonNullable<Json>
          provider?: string
          redacted_payload?: NonNullable<Json>
          tenant_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "integration_structured_logs_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "integration_structured_logs_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_health_metrics_dashboard"
            referencedColumns: ["integration_connection_id"]
          },
        ]
      }
      integration_sync_errors: {
        Row: {
          created_at: string
          error_code: string | null
          error_message: string
          error_payload: NonNullable<Json>
          first_seen_at: string
          id: string
          integration_connection_id: string
          last_seen_at: string
          local_identifier: string | null
          provider: string
          redacted_payload: NonNullable<Json>
          resolved_at: string | null
          resolved_by: string | null
          retry_count: number
          source_identifier: string
          source_model: string
          status: string
          sync_job_id: string | null
          tenant_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_code?: string | null
          error_message: string
          error_payload?: NonNullable<Json>
          first_seen_at?: string
          id?: string
          integration_connection_id: string
          last_seen_at?: string
          local_identifier?: string | null
          provider: string
          redacted_payload?: NonNullable<Json>
          resolved_at?: string | null
          resolved_by?: string | null
          retry_count?: number
          source_identifier: string
          source_model?: string
          status?: string
          sync_job_id?: string | null
          tenant_key: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          error_code?: string | null
          error_message?: string
          error_payload?: NonNullable<Json>
          first_seen_at?: string
          id?: string
          integration_connection_id?: string
          last_seen_at?: string
          local_identifier?: string | null
          provider?: string
          redacted_payload?: NonNullable<Json>
          resolved_at?: string | null
          resolved_by?: string | null
          retry_count?: number
          source_identifier?: string
          source_model?: string
          status?: string
          sync_job_id?: string | null
          tenant_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "integration_sync_errors_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "integration_sync_errors_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_health_metrics_dashboard"
            referencedColumns: ["integration_connection_id"]
          },
          {
            foreignKeyName: "integration_sync_errors_local_identifier_fkey"
            columns: ["local_identifier"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "integration_sync_errors_local_identifier_fkey"
            columns: ["local_identifier"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
          {
            foreignKeyName: "integration_sync_errors_sync_job_id_fkey"
            columns: ["sync_job_id"]
            isOneToOne: false
            referencedRelation: "integration_sync_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      integration_sync_jobs: {
        Row: {
          completed_at: string | null
          created_at: string
          error_message: string | null
          id: string
          integration_connection_id: string
          provider: string
          requested_at: string
          requested_by: string
          started_at: string | null
          status: string
          sync_kind: string
          tenant_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          integration_connection_id: string
          provider: string
          requested_at?: string
          requested_by: string
          started_at?: string | null
          status?: string
          sync_kind: string
          tenant_key: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          integration_connection_id?: string
          provider?: string
          requested_at?: string
          requested_by?: string
          started_at?: string | null
          status?: string
          sync_kind?: string
          tenant_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "integration_sync_jobs_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "integration_sync_jobs_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_health_metrics_dashboard"
            referencedColumns: ["integration_connection_id"]
          },
        ]
      }
      integration_sync_run_metrics: {
        Row: {
          created_at: string
          error_rate: number | null
          id: string
          integration_connection_id: string
          provider: string
          records_failed: number
          records_processed: number
          run_completed_at: string | null
          run_started_at: string
          source_cursor_at: string | null
          source_lag_seconds: number | null
          success: boolean
          sync_job_id: string | null
          tenant_key: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_rate?: never
          id?: string
          integration_connection_id: string
          provider: string
          records_failed?: number
          records_processed?: number
          run_completed_at?: string | null
          run_started_at: string
          source_cursor_at?: string | null
          source_lag_seconds?: number | null
          success?: boolean
          sync_job_id?: string | null
          tenant_key: string
        }
        Update: {
          created_at?: string
          error_rate?: never
          id?: string
          integration_connection_id?: string
          provider?: string
          records_failed?: number
          records_processed?: number
          run_completed_at?: string | null
          run_started_at?: string
          source_cursor_at?: string | null
          source_lag_seconds?: number | null
          success?: boolean
          sync_job_id?: string | null
          tenant_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "integration_sync_run_metrics_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "integration_sync_run_metrics_integration_connection_id_fkey"
            columns: ["integration_connection_id"]
            isOneToOne: false
            referencedRelation: "integration_health_metrics_dashboard"
            referencedColumns: ["integration_connection_id"]
          },
          {
            foreignKeyName: "integration_sync_run_metrics_sync_job_id_fkey"
            columns: ["sync_job_id"]
            isOneToOne: false
            referencedRelation: "integration_sync_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_audits: {
        Row: {
          contact_id: string
          generated_at: string | null
          id: string
          pdf_url: string | null
          raw_data: Json | null
          summary: string | null
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          generated_at?: string | null
          id?: string
          pdf_url?: string | null
          raw_data?: Json | null
          summary?: string | null
        }
        Update: {
          contact_id?: string
          generated_at?: string | null
          id?: string
          pdf_url?: string | null
          raw_data?: Json | null
          summary?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_audits_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_audits_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      lead_discovery_identities: {
        Row: {
          city: string | null
          country: string | null
          display_name: string
          first_seen_at: string
          formatted_address: string | null
          id: string
          identity_key: string
          last_seen_at: string
          normalized_name: string
          website: string | null
          website_host: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          country?: string | null
          display_name: string
          first_seen_at?: string
          formatted_address?: string | null
          id?: string
          identity_key: string
          last_seen_at?: string
          normalized_name: string
          website?: string | null
          website_host?: string | null
        }
        Update: {
          city?: string | null
          country?: string | null
          display_name?: string
          first_seen_at?: string
          formatted_address?: string | null
          id?: string
          identity_key?: string
          last_seen_at?: string
          normalized_name?: string
          website?: string | null
          website_host?: string | null
        }
        Relationships: []
      }
      lead_discovery_links: {
        Row: {
          confirmed_at: string
          confirmed_by: string | null
          contact_id: string | null
          id: string
          identity_id: string
          link_kind: string
          revoked_at: string | null
          revoked_by: string | null
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string
          confirmed_by?: string | null
          contact_id?: string | null
          id?: string
          identity_id: string
          link_kind: string
          revoked_at?: string | null
          revoked_by?: string | null
        }
        Update: {
          confirmed_at?: string
          confirmed_by?: string | null
          contact_id?: string | null
          id?: string
          identity_id?: string
          link_kind?: string
          revoked_at?: string | null
          revoked_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_discovery_links_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_discovery_links_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
          {
            foreignKeyName: "lead_discovery_links_identity_id_fkey"
            columns: ["identity_id"]
            isOneToOne: false
            referencedRelation: "lead_discovery_identities"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_discovery_reviews: {
        Row: {
          connection_strength: string
          contact_id: string | null
          follow_up_due_at: string | null
          follow_up_owner: string | null
          id: string
          identity_id: string
          needs_follow_up: boolean
          note_id: string | null
          opportunity_id: string | null
          reviewed_at: string
          reviewed_by: string | null
          task_id: string | null
        }
        ComputedFields: never
        Insert: {
          connection_strength?: string
          contact_id?: string | null
          follow_up_due_at?: string | null
          follow_up_owner?: string | null
          id?: string
          identity_id: string
          needs_follow_up?: boolean
          note_id?: string | null
          opportunity_id?: string | null
          reviewed_at?: string
          reviewed_by?: string | null
          task_id?: string | null
        }
        Update: {
          connection_strength?: string
          contact_id?: string | null
          follow_up_due_at?: string | null
          follow_up_owner?: string | null
          id?: string
          identity_id?: string
          needs_follow_up?: boolean
          note_id?: string | null
          opportunity_id?: string | null
          reviewed_at?: string
          reviewed_by?: string | null
          task_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_discovery_reviews_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_discovery_reviews_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
          {
            foreignKeyName: "lead_discovery_reviews_identity_id_fkey"
            columns: ["identity_id"]
            isOneToOne: true
            referencedRelation: "lead_discovery_identities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_discovery_reviews_note_id_fkey"
            columns: ["note_id"]
            isOneToOne: false
            referencedRelation: "notes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_discovery_reviews_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_discovery_reviews_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_provider_credentials: {
        Row: {
          created_at: string
          credential: string
          id: string
          provider: string
          tenant_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credential?: string
          id?: string
          provider: string
          tenant_key?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          credential?: string
          id?: string
          provider?: string
          tenant_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      leave_adjustments: {
        Row: {
          created_at: string
          created_by: string | null
          days: number
          effective_date: string
          employee_id: string
          id: string
          leave_type_id: string
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          days: number
          effective_date?: string
          employee_id: string
          id?: string
          leave_type_id: string
          reason: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          days?: number
          effective_date?: string
          employee_id?: string
          id?: string
          leave_type_id?: string
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "leave_adjustments_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_adjustments_leave_type_id_fkey"
            columns: ["leave_type_id"]
            isOneToOne: false
            referencedRelation: "leave_types"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_policy: {
        Row: {
          id: boolean
          tracking_from: string
          updated_at: string
          work_days: number[]
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          tracking_from?: string
          updated_at?: string
          work_days?: number[]
        }
        Update: {
          id?: boolean
          tracking_from?: string
          updated_at?: string
          work_days?: number[]
        }
        Relationships: []
      }
      leave_requests: {
        Row: {
          created_at: string
          created_by: string | null
          days: number
          decided_at: string | null
          decided_by: string | null
          decision_note: string | null
          employee_id: string
          end_date: string
          id: string
          leave_type_id: string
          reason: string | null
          start_date: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          days: number
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          employee_id: string
          end_date: string
          id?: string
          leave_type_id: string
          reason?: string | null
          start_date: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          days?: number
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          employee_id?: string
          end_date?: string
          id?: string
          leave_type_id?: string
          reason?: string | null
          start_date?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "leave_requests_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_leave_type_id_fkey"
            columns: ["leave_type_id"]
            isOneToOne: false
            referencedRelation: "leave_types"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_types: {
        Row: {
          active: boolean
          basis: string
          carry_over_max_days: number | null
          certificate_after_days: number | null
          code: string
          created_at: string
          entitlement_tiers: NonNullable<Json>
          id: string
          legal_basis: string | null
          name: string
          notes: string | null
          payroll_effect: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          basis?: string
          carry_over_max_days?: number | null
          certificate_after_days?: number | null
          code: string
          created_at?: string
          entitlement_tiers?: NonNullable<Json>
          id?: string
          legal_basis?: string | null
          name: string
          notes?: string | null
          payroll_effect?: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          basis?: string
          carry_over_max_days?: number | null
          certificate_after_days?: number | null
          code?: string
          created_at?: string
          entitlement_tiers?: NonNullable<Json>
          id?: string
          legal_basis?: string | null
          name?: string
          notes?: string | null
          payroll_effect?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      legacy_rates: {
        Row: {
          created_at: string
          currency: string | null
          description: string
          effective_date: string | null
          id: string
          is_active: boolean
          rate_code: string
          updated_at: string
          value: number
          value_type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string | null
          description?: string
          effective_date?: string | null
          id?: string
          is_active?: boolean
          rate_code: string
          updated_at?: string
          value?: number
          value_type?: string
        }
        Update: {
          created_at?: string
          currency?: string | null
          description?: string
          effective_date?: string | null
          id?: string
          is_active?: boolean
          rate_code?: string
          updated_at?: string
          value?: number
          value_type?: string
        }
        Relationships: []
      }
      lens_alias_map: {
        Row: {
          confirmed_at: string | null
          confirmed_by: string | null
          created_at: string
          id: string
          innovations_alias: string
          is_primary: boolean
          lens_id: string
          lens_option_id: string | null
          match_confidence: number | null
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          id?: string
          innovations_alias: string
          is_primary?: boolean
          lens_id: string
          lens_option_id?: string | null
          match_confidence?: number | null
        }
        Update: {
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          id?: string
          innovations_alias?: string
          is_primary?: boolean
          lens_id?: string
          lens_option_id?: string | null
          match_confidence?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "lens_alias_map_innovations_alias_fkey"
            columns: ["innovations_alias"]
            isOneToOne: false
            referencedRelation: "innovations_lens_aliases"
            referencedColumns: ["alias"]
          },
          {
            foreignKeyName: "lens_alias_map_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "inn_recon_website_lens_off"
            referencedColumns: ["lens_id"]
          },
          {
            foreignKeyName: "lens_alias_map_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lens_alias_map_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lens_alias_map_lens_option_id_fkey"
            columns: ["lens_option_id"]
            isOneToOne: false
            referencedRelation: "lens_options"
            referencedColumns: ["id"]
          },
        ]
      }
      lens_lens_options: {
        Row: {
          extra_cost: number
          id: string
          lens_id: string
          lens_option_id: string
        }
        ComputedFields: never
        Insert: {
          extra_cost?: number
          id?: string
          lens_id: string
          lens_option_id: string
        }
        Update: {
          extra_cost?: number
          id?: string
          lens_id?: string
          lens_option_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lens_lens_options_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "inn_recon_website_lens_off"
            referencedColumns: ["lens_id"]
          },
          {
            foreignKeyName: "lens_lens_options_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lens_lens_options_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lens_lens_options_lens_option_id_fkey"
            columns: ["lens_option_id"]
            isOneToOne: false
            referencedRelation: "lens_options"
            referencedColumns: ["id"]
          },
        ]
      }
      lens_options: {
        Row: {
          abbrev: string
          code: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      lens_recommendation_rule_sets: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          name: string
          notes: string | null
          published_at: string | null
          published_by: string | null
          status: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          notes?: string | null
          published_at?: string | null
          published_by?: string | null
          status?: string
          updated_at?: string
          version?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          notes?: string | null
          published_at?: string | null
          published_by?: string | null
          status?: string
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      lens_recommendation_rules: {
        Row: {
          coating: string | null
          conditions: NonNullable<Json>
          created_at: string
          id: string
          priority: number
          product_id: string
          reasons: string[]
          rule_set_id: string
          tier: string
          turnaround_max_days: number | null
          turnaround_min_days: number | null
          updated_at: string
          warnings: string[]
        }
        ComputedFields: never
        Insert: {
          coating?: string | null
          conditions?: NonNullable<Json>
          created_at?: string
          id?: string
          priority?: number
          product_id: string
          reasons?: string[]
          rule_set_id: string
          tier: string
          turnaround_max_days?: number | null
          turnaround_min_days?: number | null
          updated_at?: string
          warnings?: string[]
        }
        Update: {
          coating?: string | null
          conditions?: NonNullable<Json>
          created_at?: string
          id?: string
          priority?: number
          product_id?: string
          reasons?: string[]
          rule_set_id?: string
          tier?: string
          turnaround_max_days?: number | null
          turnaround_min_days?: number | null
          updated_at?: string
          warnings?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "lens_recommendation_rules_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "inn_recon_website_lens_off"
            referencedColumns: ["lens_id"]
          },
          {
            foreignKeyName: "lens_recommendation_rules_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "lenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lens_recommendation_rules_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "lenses_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lens_recommendation_rules_rule_set_id_fkey"
            columns: ["rule_set_id"]
            isOneToOne: false
            referencedRelation: "lens_recommendation_rule_sets"
            referencedColumns: ["id"]
          },
        ]
      }
      lenses: {
        Row: {
          add_max: number | null
          add_min: number | null
          base_price: number
          brand_id: string
          created_at: string
          cyl_max: number
          cyl_min: number
          excluded_at: string | null
          excluded_by: string | null
          excluded_from_anchor: boolean
          excluded_reason: string | null
          finishtype_id: string | null
          full_lab: boolean
          id: string
          index_value: number
          is_active: boolean
          lenstype_id: string
          material_id: string
          mftype_id: string
          name: string
          notes: string | null
          pricing_category: string | null
          pricing_index: string | null
          sell_price: number
          show_in_pricelist: boolean
          show_in_ws_pricelist: boolean
          show_on_website: boolean
          sph_max: number
          sph_min: number
          supplier_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          add_max?: number | null
          add_min?: number | null
          base_price: number
          brand_id: string
          created_at?: string
          cyl_max: number
          cyl_min: number
          excluded_at?: string | null
          excluded_by?: string | null
          excluded_from_anchor?: boolean
          excluded_reason?: string | null
          finishtype_id?: string | null
          full_lab?: boolean
          id?: string
          index_value: number
          is_active?: boolean
          lenstype_id: string
          material_id: string
          mftype_id: string
          name: string
          notes?: string | null
          pricing_category?: string | null
          pricing_index?: string | null
          sell_price: number
          show_in_pricelist?: boolean
          show_in_ws_pricelist?: boolean
          show_on_website?: boolean
          sph_max: number
          sph_min: number
          supplier_id: string
          updated_at?: string
        }
        Update: {
          add_max?: number | null
          add_min?: number | null
          base_price?: number
          brand_id?: string
          created_at?: string
          cyl_max?: number
          cyl_min?: number
          excluded_at?: string | null
          excluded_by?: string | null
          excluded_from_anchor?: boolean
          excluded_reason?: string | null
          finishtype_id?: string | null
          full_lab?: boolean
          id?: string
          index_value?: number
          is_active?: boolean
          lenstype_id?: string
          material_id?: string
          mftype_id?: string
          name?: string
          notes?: string | null
          pricing_category?: string | null
          pricing_index?: string | null
          sell_price?: number
          show_in_pricelist?: boolean
          show_in_ws_pricelist?: boolean
          show_on_website?: boolean
          sph_max?: number
          sph_min?: number
          supplier_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lenses_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lenses_finishtype_id_fkey"
            columns: ["finishtype_id"]
            isOneToOne: false
            referencedRelation: "finishtypes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lenses_lenstype_id_fkey"
            columns: ["lenstype_id"]
            isOneToOne: false
            referencedRelation: "lenstypes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lenses_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lenses_mftype_id_fkey"
            columns: ["mftype_id"]
            isOneToOne: false
            referencedRelation: "mftypes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lenses_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      lenstypes: {
        Row: {
          abbrev: string
          code: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      live_data_gateway_agents: {
        Row: {
          agent_name: string
          agent_version: string | null
          api_key_id: string
          capabilities: string[]
          connected_at: string
          last_error: string | null
          last_seen_at: string
        }
        ComputedFields: never
        Insert: {
          agent_name?: string
          agent_version?: string | null
          api_key_id: string
          capabilities?: string[]
          connected_at?: string
          last_error?: string | null
          last_seen_at?: string
        }
        Update: {
          agent_name?: string
          agent_version?: string | null
          api_key_id?: string
          capabilities?: string[]
          connected_at?: string
          last_error?: string | null
          last_seen_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_data_gateway_agents_api_key_id_fkey"
            columns: ["api_key_id"]
            isOneToOne: true
            referencedRelation: "api_keys"
            referencedColumns: ["id"]
          },
        ]
      }
      live_data_gateway_request_log: {
        Row: {
          action: string
          created_at: string
          id: number
          latency_ms: number
          operation: string | null
          status_code: number
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: never
          latency_ms: number
          operation?: string | null
          status_code: number
        }
        Update: {
          action?: string
          created_at?: string
          id?: never
          latency_ms?: number
          operation?: string | null
          status_code?: number
        }
        Relationships: []
      }
      live_data_gateway_requests: {
        Row: {
          arguments: NonNullable<Json>
          claimed_at: string | null
          claimed_by: string | null
          completed_at: string | null
          consumed_at: string | null
          error_code: string | null
          error_message: string | null
          expires_at: string
          id: string
          operation: string
          purge_after: string
          requested_at: string
          requested_by: string
          response_payload: Json | null
          source: string
          status: string
          target: NonNullable<Json>
          website_customer_id: number | null
        }
        ComputedFields: never
        Insert: {
          arguments?: NonNullable<Json>
          claimed_at?: string | null
          claimed_by?: string | null
          completed_at?: string | null
          consumed_at?: string | null
          error_code?: string | null
          error_message?: string | null
          expires_at?: string
          id?: string
          operation: string
          purge_after?: string
          requested_at?: string
          requested_by: string
          response_payload?: Json | null
          source: string
          status?: string
          target?: NonNullable<Json>
          website_customer_id?: number | null
        }
        Update: {
          arguments?: NonNullable<Json>
          claimed_at?: string | null
          claimed_by?: string | null
          completed_at?: string | null
          consumed_at?: string | null
          error_code?: string | null
          error_message?: string | null
          expires_at?: string
          id?: string
          operation?: string
          purge_after?: string
          requested_at?: string
          requested_by?: string
          response_payload?: Json | null
          source?: string
          status?: string
          target?: NonNullable<Json>
          website_customer_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "live_data_gateway_requests_claimed_by_fkey"
            columns: ["claimed_by"]
            isOneToOne: false
            referencedRelation: "api_keys"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_data_gateway_requests_website_customer_id_fkey"
            columns: ["website_customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "live_data_gateway_requests_website_customer_id_fkey"
            columns: ["website_customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_data_gateway_requests_website_customer_id_fkey"
            columns: ["website_customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
        ]
      }
      material_upgrades: {
        Row: {
          delta_bbd: number | null
          full_price_bbd: number | null
          id: number
          material: string
          notes: string | null
          updated_at: string | null
          upgrade_name: string
        }
        ComputedFields: never
        Insert: {
          delta_bbd?: number | null
          full_price_bbd?: number | null
          id?: number
          material: string
          notes?: string | null
          updated_at?: string | null
          upgrade_name: string
        }
        Update: {
          delta_bbd?: number | null
          full_price_bbd?: number | null
          id?: number
          material?: string
          notes?: string | null
          updated_at?: string | null
          upgrade_name?: string
        }
        Relationships: []
      }
      materials: {
        Row: {
          abbrev: string
          code: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      matrix_allocations: {
        Row: {
          allocated_price_bbd: number | null
          category: string
          id: number
          is_active: boolean | null
          lens_id: string | null
          material_index: string
          pricelist_version_id: number | null
          treatment_type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          allocated_price_bbd?: number | null
          category: string
          id?: number
          is_active?: boolean | null
          lens_id?: string | null
          material_index: string
          pricelist_version_id?: number | null
          treatment_type: string
          updated_at?: string | null
        }
        Update: {
          allocated_price_bbd?: number | null
          category?: string
          id?: number
          is_active?: boolean | null
          lens_id?: string | null
          material_index?: string
          pricelist_version_id?: number | null
          treatment_type?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "matrix_allocations_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "inn_recon_website_lens_off"
            referencedColumns: ["lens_id"]
          },
          {
            foreignKeyName: "matrix_allocations_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matrix_allocations_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matrix_allocations_pricelist_version_id_fkey"
            columns: ["pricelist_version_id"]
            isOneToOne: false
            referencedRelation: "pricelist_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      mftypes: {
        Row: {
          abbrev: string
          code: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      notes: {
        Row: {
          contact_id: string
          content: string
          created_at: string | null
          id: string
          is_ai_generated: boolean | null
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          content: string
          created_at?: string | null
          id?: string
          is_ai_generated?: boolean | null
        }
        Update: {
          contact_id?: string
          content?: string
          created_at?: string | null
          id?: string
          is_ai_generated?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "notes_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notes_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      nps_responses: {
        Row: {
          comment: string | null
          contact_email: string | null
          created_at: string
          id: string
          metadata: Json | null
          score: number
          source_id: string | null
          source_label: string | null
          trigger_context: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          contact_email?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          score: number
          source_id?: string | null
          source_label?: string | null
          trigger_context: string
          user_id?: string | null
        }
        Update: {
          comment?: string | null
          contact_email?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          score?: number
          source_id?: string | null
          source_label?: string | null
          trigger_context?: string
          user_id?: string | null
        }
        Relationships: []
      }
      operator_attention_snoozes: {
        Row: {
          snoozed_until: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          snoozed_until: string
          updated_at?: string
          user_id: string
        }
        Update: {
          snoozed_until?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      opportunities: {
        Row: {
          audit_pdf_url: string | null
          close_date: string | null
          contact_id: string
          country: string | null
          created_at: string | null
          estimated_value: number | null
          expected_value: number | null
          id: string
          source: string | null
          stage: string | null
          status: string | null
          title: string | null
          updated_at: string | null
          volume_tier: string | null
        }
        ComputedFields: never
        Insert: {
          audit_pdf_url?: string | null
          close_date?: string | null
          contact_id: string
          country?: string | null
          created_at?: string | null
          estimated_value?: number | null
          expected_value?: number | null
          id?: string
          source?: string | null
          stage?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string | null
          volume_tier?: string | null
        }
        Update: {
          audit_pdf_url?: string | null
          close_date?: string | null
          contact_id?: string
          country?: string | null
          created_at?: string | null
          estimated_value?: number | null
          expected_value?: number | null
          id?: string
          source?: string | null
          stage?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string | null
          volume_tier?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "opportunities_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "opportunities_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      order_activity: {
        Row: {
          avg_gap_days: number | null
          contact_id: string | null
          innovations_customer_id: number
          last_order_date: string | null
          orders_last_30_days: number
          orders_last_7_days: number
          orders_last_90_days: number
          synced_at: string
        }
        ComputedFields: never
        Insert: {
          avg_gap_days?: number | null
          contact_id?: string | null
          innovations_customer_id: number
          last_order_date?: string | null
          orders_last_30_days?: number
          orders_last_7_days?: number
          orders_last_90_days?: number
          synced_at?: string
        }
        Update: {
          avg_gap_days?: number | null
          contact_id?: string | null
          innovations_customer_id?: number
          last_order_date?: string | null
          orders_last_30_days?: number
          orders_last_7_days?: number
          orders_last_90_days?: number
          synced_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_activity_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_activity_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      order_dispatch_settings: {
        Row: {
          auto_transmit: boolean
          dispatch_token: string
          endpoint_url: string | null
          gateway_key: string | null
          id: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          auto_transmit?: boolean
          dispatch_token?: string
          endpoint_url?: string | null
          gateway_key?: string | null
          id?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          auto_transmit?: boolean
          dispatch_token?: string
          endpoint_url?: string | null
          gateway_key?: string | null
          id?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      order_extra_invoices: {
        Row: {
          account_id: number
          created_at: string
          created_by: string
          id: string
          invoice_number: string
          lines: NonNullable<Json>
          order_id: string | null
          payment_id: string
          request_key: string
          rx_submission_id: string | null
          stock_submission_id: string | null
          total_bbd: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_id: number
          created_at?: string
          created_by: string
          id?: string
          invoice_number?: string
          lines: NonNullable<Json>
          order_id?: string | null
          payment_id: string
          request_key: string
          rx_submission_id?: string | null
          stock_submission_id?: string | null
          total_bbd: number
          user_id: string
        }
        Update: {
          account_id?: number
          created_at?: string
          created_by?: string
          id?: string
          invoice_number?: string
          lines?: NonNullable<Json>
          order_id?: string | null
          payment_id?: string
          request_key?: string
          rx_submission_id?: string | null
          stock_submission_id?: string | null
          total_bbd?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_extra_invoices_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "order_extra_invoices_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_extra_invoices_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
          {
            foreignKeyName: "order_extra_invoices_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_extra_invoices_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: true
            referencedRelation: "walk_in_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_extra_invoices_rx_submission_id_fkey"
            columns: ["rx_submission_id"]
            isOneToOne: false
            referencedRelation: "rx_order_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_extra_invoices_stock_submission_id_fkey"
            columns: ["stock_submission_id"]
            isOneToOne: false
            referencedRelation: "stock_order_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          created_at: string
          id: string
          opc_code: string | null
          order_id: string
          product_id: number
          product_name: string
          product_price: number
          product_type: string
          quantity: number
          sku: string | null
          unit_price_snapshot: number
          variant_id: string | null
          variant_label: string | null
          variant_metadata: NonNullable<Json>
          variant_opc_code: string | null
          variant_sku: string | null
          variant_snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          opc_code?: string | null
          order_id: string
          product_id: number
          product_name: string
          product_price: number
          product_type?: string
          quantity?: number
          sku?: string | null
          unit_price_snapshot?: number
          variant_id?: string | null
          variant_label?: string | null
          variant_metadata?: NonNullable<Json>
          variant_opc_code?: string | null
          variant_sku?: string | null
          variant_snapshot?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          id?: string
          opc_code?: string | null
          order_id?: string
          product_id?: number
          product_name?: string
          product_price?: number
          product_type?: string
          quantity?: number
          sku?: string | null
          unit_price_snapshot?: number
          variant_id?: string | null
          variant_label?: string | null
          variant_metadata?: NonNullable<Json>
          variant_opc_code?: string | null
          variant_sku?: string | null
          variant_snapshot?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "store_product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "store_product_variants_public"
            referencedColumns: ["id"]
          },
        ]
      }
      order_payment_events: {
        Row: {
          created_at: string
          event_type: string
          id: string
          payload: NonNullable<Json>
          payment_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          payload?: NonNullable<Json>
          payment_id: string
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          payload?: NonNullable<Json>
          payment_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_payment_events_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "order_payments"
            referencedColumns: ["id"]
          },
        ]
      }
      order_payment_links: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          order_id: string
          status: string
          token: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          order_id: string
          status?: string
          token: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          order_id?: string
          status?: string
          token?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_payment_links_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_payments: {
        Row: {
          amount: number
          card_brand: string | null
          card_last4: string | null
          created_at: string
          gateway_fail_rc: string | null
          gateway_hosteddataid: string | null
          gateway_oid: string | null
          gateway_response_code: string | null
          id: string
          metadata: NonNullable<Json>
          order_id: string
          payment_method_id: string | null
          payment_token: string | null
          provider: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          card_brand?: string | null
          card_last4?: string | null
          created_at?: string
          gateway_fail_rc?: string | null
          gateway_hosteddataid?: string | null
          gateway_oid?: string | null
          gateway_response_code?: string | null
          id?: string
          metadata?: NonNullable<Json>
          order_id: string
          payment_method_id?: string | null
          payment_token?: string | null
          provider?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          card_brand?: string | null
          card_last4?: string | null
          created_at?: string
          gateway_fail_rc?: string | null
          gateway_hosteddataid?: string | null
          gateway_oid?: string | null
          gateway_response_code?: string | null
          id?: string
          metadata?: NonNullable<Json>
          order_id?: string
          payment_method_id?: string | null
          payment_token?: string | null
          provider?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_payments_payment_method_id_fkey"
            columns: ["payment_method_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_methods"
            referencedColumns: ["id"]
          },
        ]
      }
      order_revisions: {
        Row: {
          actor_user_id: string | null
          after_snapshot: NonNullable<Json>
          before_snapshot: NonNullable<Json>
          created_at: string
          customer_note: string | null
          id: string
          internal_note: string | null
          order_id: string
          revision_type: string
        }
        ComputedFields: never
        Insert: {
          actor_user_id?: string | null
          after_snapshot?: NonNullable<Json>
          before_snapshot?: NonNullable<Json>
          created_at?: string
          customer_note?: string | null
          id?: string
          internal_note?: string | null
          order_id: string
          revision_type: string
        }
        Update: {
          actor_user_id?: string | null
          after_snapshot?: NonNullable<Json>
          before_snapshot?: NonNullable<Json>
          created_at?: string
          customer_note?: string | null
          id?: string
          internal_note?: string | null
          order_id?: string
          revision_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_revisions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          billing_address: Json | null
          checkout_method: string
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          customer_name: string | null
          id: string
          shipping_address: Json | null
          status: string
          total_amount: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          billing_address?: Json | null
          checkout_method?: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          customer_name?: string | null
          id?: string
          shipping_address?: Json | null
          status?: string
          total_amount: number
          updated_at?: string
          user_id: string
        }
        Update: {
          billing_address?: Json | null
          checkout_method?: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          customer_name?: string | null
          id?: string
          shipping_address?: Json | null
          status?: string
          total_amount?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      outreach_outbox: {
        Row: {
          approved_at: string | null
          attachments: NonNullable<Json>
          auto_send: boolean
          body: string | null
          channel: string
          claimed_at: string | null
          contact_id: string
          created_at: string
          enrollment_id: string | null
          error: string | null
          generated_by: string
          id: string
          send_attempts: number
          sent_at: string | null
          status: string
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          attachments?: NonNullable<Json>
          auto_send?: boolean
          body?: string | null
          channel: string
          claimed_at?: string | null
          contact_id: string
          created_at?: string
          enrollment_id?: string | null
          error?: string | null
          generated_by?: string
          id?: string
          send_attempts?: number
          sent_at?: string | null
          status?: string
          subject?: string | null
        }
        Update: {
          approved_at?: string | null
          attachments?: NonNullable<Json>
          auto_send?: boolean
          body?: string | null
          channel?: string
          claimed_at?: string | null
          contact_id?: string
          created_at?: string
          enrollment_id?: string | null
          error?: string | null
          generated_by?: string
          id?: string
          send_attempts?: number
          sent_at?: string | null
          status?: string
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "outreach_outbox_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outreach_outbox_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
          {
            foreignKeyName: "outreach_outbox_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "cadence_enrollments"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_gateway_secrets: {
        Row: {
          encrypted_secret: string
          settings_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          encrypted_secret: string
          settings_id: string
          updated_at?: string
        }
        Update: {
          encrypted_secret?: string
          settings_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_gateway_secrets_settings_id_fkey"
            columns: ["settings_id"]
            isOneToOne: true
            referencedRelation: "payment_gateway_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_gateway_settings: {
        Row: {
          created_at: string
          currency: string
          enabled: boolean
          environment: string
          has_secret: boolean
          id: string
          last_tested_at: string | null
          provider: string
          status: string
          store_id: string | null
          tenant_key: string
          timezone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          enabled?: boolean
          environment?: string
          has_secret?: boolean
          id?: string
          last_tested_at?: string | null
          provider?: string
          status?: string
          store_id?: string | null
          tenant_key?: string
          timezone?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          currency?: string
          enabled?: boolean
          environment?: string
          has_secret?: boolean
          id?: string
          last_tested_at?: string | null
          provider?: string
          status?: string
          store_id?: string | null
          tenant_key?: string
          timezone?: string
          updated_at?: string
        }
        Relationships: []
      }
      payroll_archives: {
        Row: {
          created_at: string
          created_by: string
          id: string
          run_id: string
          sha256: string
          size_bytes: number
          storage_path: string
          totals: NonNullable<Json>
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string
          id?: string
          run_id: string
          sha256: string
          size_bytes: number
          storage_path: string
          totals: NonNullable<Json>
          version: number
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          run_id?: string
          sha256?: string
          size_bytes?: number
          storage_path?: string
          totals?: NonNullable<Json>
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "payroll_archives_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "payroll_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_runs: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          created_by: string | null
          excluded_employee_ids: string[]
          id: string
          notes: string | null
          paid_at: string | null
          pay_date: string | null
          period_start: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          excluded_employee_ids?: string[]
          id?: string
          notes?: string | null
          paid_at?: string | null
          pay_date?: string | null
          period_start: string
          status?: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          excluded_employee_ids?: string[]
          id?: string
          notes?: string | null
          paid_at?: string | null
          pay_date?: string | null
          period_start?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      payslips: {
        Row: {
          adjustments: NonNullable<Json>
          annual_allowances: number
          base_pay: number
          created_at: string
          employee_id: string
          gross: number
          id: string
          lines: NonNullable<Json>
          net: number
          nis: number
          other_deductions: number
          overrides: NonNullable<Json>
          paye: number
          rr_levy: number
          rules_source: string | null
          run_id: string
          splits: NonNullable<Json>
          taxable: number
          updated_at: string
          warnings: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          adjustments?: NonNullable<Json>
          annual_allowances?: number
          base_pay: number
          created_at?: string
          employee_id: string
          gross: number
          id?: string
          lines?: NonNullable<Json>
          net: number
          nis: number
          other_deductions: number
          overrides?: NonNullable<Json>
          paye: number
          rr_levy: number
          rules_source?: string | null
          run_id: string
          splits?: NonNullable<Json>
          taxable: number
          updated_at?: string
          warnings?: NonNullable<Json>
        }
        Update: {
          adjustments?: NonNullable<Json>
          annual_allowances?: number
          base_pay?: number
          created_at?: string
          employee_id?: string
          gross?: number
          id?: string
          lines?: NonNullable<Json>
          net?: number
          nis?: number
          other_deductions?: number
          overrides?: NonNullable<Json>
          paye?: number
          rr_levy?: number
          rules_source?: string | null
          run_id?: string
          splits?: NonNullable<Json>
          taxable?: number
          updated_at?: string
          warnings?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "payslips_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payslips_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "payroll_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_account_audit_events: {
        Row: {
          actor_user_id: string | null
          created_at: string
          customer_id: number
          event_type: string
          id: string
          membership_id: string | null
          metadata: NonNullable<Json>
          subject_user_id: string
        }
        ComputedFields: never
        Insert: {
          actor_user_id?: string | null
          created_at?: string
          customer_id: number
          event_type: string
          id?: string
          membership_id?: string | null
          metadata?: NonNullable<Json>
          subject_user_id: string
        }
        Update: {
          actor_user_id?: string | null
          created_at?: string
          customer_id?: number
          event_type?: string
          id?: string
          membership_id?: string | null
          metadata?: NonNullable<Json>
          subject_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_account_audit_events_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "portal_account_audit_events_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_account_audit_events_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
          {
            foreignKeyName: "portal_account_audit_events_membership_id_fkey"
            columns: ["membership_id"]
            isOneToOne: false
            referencedRelation: "portal_account_memberships"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_account_memberships: {
        Row: {
          access_role: string
          approved_at: string | null
          approved_by: string | null
          contact_id: string
          created_at: string
          customer_id: number
          id: string
          is_default: boolean
          revoked_at: string | null
          source: string
          status: string
          suspended_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_role?: string
          approved_at?: string | null
          approved_by?: string | null
          contact_id: string
          created_at?: string
          customer_id: number
          id?: string
          is_default?: boolean
          revoked_at?: string | null
          source?: string
          status?: string
          suspended_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_role?: string
          approved_at?: string | null
          approved_by?: string | null
          contact_id?: string
          created_at?: string
          customer_id?: number
          id?: string
          is_default?: boolean
          revoked_at?: string | null
          source?: string
          status?: string
          suspended_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_account_memberships_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_account_memberships_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
          {
            foreignKeyName: "portal_account_memberships_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "portal_account_memberships_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_account_memberships_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
        ]
      }
      portal_customer_edging_preferences: {
        Row: {
          customer_id: number
          include_edging: boolean
        }
        ComputedFields: never
        Insert: {
          customer_id: number
          include_edging?: boolean
        }
        Update: {
          customer_id?: number
          include_edging?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "portal_customer_edging_preferences_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: true
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "portal_customer_edging_preferences_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: true
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_customer_edging_preferences_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: true
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
        ]
      }
      portal_membership_feature_overrides: {
        Row: {
          created_at: string
          enabled: boolean
          feature_key: string
          id: string
          membership_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled: boolean
          feature_key: string
          id?: string
          membership_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          feature_key?: string
          id?: string
          membership_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_membership_feature_overrides_membership_id_fkey"
            columns: ["membership_id"]
            isOneToOne: false
            referencedRelation: "portal_account_memberships"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_pricelist_edging_preferences: {
        Row: {
          customer_id: number
          include_edging: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          customer_id: number
          include_edging?: boolean
          user_id: string
        }
        Update: {
          customer_id?: number
          include_edging?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_pricelist_edging_preferences_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "portal_pricelist_edging_preferences_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_pricelist_edging_preferences_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
        ]
      }
      positions: {
        Row: {
          active: boolean
          created_at: string
          department: string
          department_id: string
          headcount: number
          id: string
          job_description: string | null
          job_description_file_name: string | null
          job_description_path: string | null
          reports_to_position_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          department: string
          department_id: string
          headcount?: number
          id?: string
          job_description?: string | null
          job_description_file_name?: string | null
          job_description_path?: string | null
          reports_to_position_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          department?: string
          department_id?: string
          headcount?: number
          id?: string
          job_description?: string | null
          job_description_file_name?: string | null
          job_description_path?: string | null
          reports_to_position_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "positions_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "positions_reports_to_position_id_fkey"
            columns: ["reports_to_position_id"]
            isOneToOne: false
            referencedRelation: "positions"
            referencedColumns: ["id"]
          },
        ]
      }
      price_catalog: {
        Row: {
          id: string
          product_id: string | null
          web_enabled: boolean | null
          web_price: number | null
          wspl_enabled: boolean | null
        }
        ComputedFields: never
        Insert: {
          id: string
          product_id?: string | null
          web_enabled?: boolean | null
          web_price?: number | null
          wspl_enabled?: boolean | null
        }
        Update: {
          id?: string
          product_id?: string | null
          web_enabled?: boolean | null
          web_price?: number | null
          wspl_enabled?: boolean | null
        }
        Relationships: []
      }
      price_matrix: {
        Row: {
          category: string
          created_at: string | null
          id: number
          index_1_50: number | null
          index_1_53: number | null
          index_1_59: number | null
          index_1_60: number | null
          index_1_67: number | null
          index_1_74: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string | null
          id?: number
          index_1_50?: number | null
          index_1_53?: number | null
          index_1_59?: number | null
          index_1_60?: number | null
          index_1_67?: number | null
          index_1_74?: number | null
          updated_at?: string | null
        }
        Update: {
          category?: string
          created_at?: string | null
          id?: number
          index_1_50?: number | null
          index_1_53?: number | null
          index_1_59?: number | null
          index_1_60?: number | null
          index_1_67?: number | null
          index_1_74?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      pricelist_catalog_rows: {
        Row: {
          bbd_price: number | null
          catalog_type: string
          created_at: string
          display_description: string
          id: string
          item_id: string | null
          pricelist_version_id: number
          row_key: string
          row_type: string
          section: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bbd_price?: number | null
          catalog_type?: string
          created_at?: string
          display_description?: string
          id?: string
          item_id?: string | null
          pricelist_version_id: number
          row_key: string
          row_type: string
          section: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          bbd_price?: number | null
          catalog_type?: string
          created_at?: string
          display_description?: string
          id?: string
          item_id?: string | null
          pricelist_version_id?: number
          row_key?: string
          row_type?: string
          section?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pricelist_catalog_rows_pricelist_version_id_fkey"
            columns: ["pricelist_version_id"]
            isOneToOne: false
            referencedRelation: "pricelist_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      pricelist_child_sections: {
        Row: {
          child_discount_percent: number | null
          child_markup_percent: number | null
          created_at: string | null
          id: number
          pricelist_version_id: number | null
          section_type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          child_discount_percent?: number | null
          child_markup_percent?: number | null
          created_at?: string | null
          id?: number
          pricelist_version_id?: number | null
          section_type: string
          updated_at?: string | null
        }
        Update: {
          child_discount_percent?: number | null
          child_markup_percent?: number | null
          created_at?: string | null
          id?: number
          pricelist_version_id?: number | null
          section_type?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pricelist_child_sections_pricelist_version_id_fkey"
            columns: ["pricelist_version_id"]
            isOneToOne: false
            referencedRelation: "pricelist_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      pricelist_line_overrides: {
        Row: {
          child_section_id: number | null
          id: number
          overridden_price_bbd: number | null
          override_source: string
          reason: string | null
          reference_id: string
          reference_type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          child_section_id?: number | null
          id?: number
          overridden_price_bbd?: number | null
          override_source?: string
          reason?: string | null
          reference_id: string
          reference_type: string
          updated_at?: string | null
        }
        Update: {
          child_section_id?: number | null
          id?: number
          overridden_price_bbd?: number | null
          override_source?: string
          reason?: string | null
          reference_id?: string
          reference_type?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pricelist_line_overrides_child_section_id_fkey"
            columns: ["child_section_id"]
            isOneToOne: false
            referencedRelation: "pricelist_child_sections"
            referencedColumns: ["id"]
          },
        ]
      }
      pricelist_lines: {
        Row: {
          approved_by: string | null
          created_at: string
          created_by: string | null
          custom_price: number
          id: string
          item_ref: string
          pricelist_id: string
          reason: string | null
          source: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          custom_price: number
          id?: string
          item_ref: string
          pricelist_id: string
          reason?: string | null
          source?: string
          updated_at?: string
        }
        Update: {
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          custom_price?: number
          id?: string
          item_ref?: string
          pricelist_id?: string
          reason?: string | null
          source?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pricelist_lines_item_ref_fkey"
            columns: ["item_ref"]
            isOneToOne: false
            referencedRelation: "pricing_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pricelist_lines_pricelist_id_fkey"
            columns: ["pricelist_id"]
            isOneToOne: false
            referencedRelation: "pricelists"
            referencedColumns: ["id"]
          },
        ]
      }
      pricelist_notes: {
        Row: {
          content: string | null
          id: number
          section: string | null
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          id?: number
          section?: string | null
          sort_order?: number | null
        }
        Update: {
          content?: string | null
          id?: number
          section?: string | null
          sort_order?: number | null
        }
        Relationships: []
      }
      pricelist_overrides: {
        Row: {
          category: string | null
          created_at: string | null
          id: number
          index_column: string | null
          overridden_price: number | null
          pricelist_version_id: number | null
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          id?: number
          index_column?: string | null
          overridden_price?: number | null
          pricelist_version_id?: number | null
          reason?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          id?: number
          index_column?: string | null
          overridden_price?: number | null
          pricelist_version_id?: number | null
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pricelist_overrides_pricelist_version_id_fkey"
            columns: ["pricelist_version_id"]
            isOneToOne: false
            referencedRelation: "pricelist_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      pricelist_versions: {
        Row: {
          base_currency: string | null
          created_at: string | null
          discount_percent: number | null
          format_type: string | null
          id: number
          is_template: boolean | null
          markup_percent: number | null
          master_discount_percent: number | null
          master_markup_percent: number | null
          name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          base_currency?: string | null
          created_at?: string | null
          discount_percent?: number | null
          format_type?: string | null
          id?: number
          is_template?: boolean | null
          markup_percent?: number | null
          master_discount_percent?: number | null
          master_markup_percent?: number | null
          name: string
          updated_at?: string | null
        }
        Update: {
          base_currency?: string | null
          created_at?: string | null
          discount_percent?: number | null
          format_type?: string | null
          id?: number
          is_template?: boolean | null
          markup_percent?: number | null
          master_discount_percent?: number | null
          master_markup_percent?: number | null
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      pricelists: {
        Row: {
          created_at: string
          created_by: string | null
          customer_id: number | null
          id: string
          kind: string
          name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          customer_id?: number | null
          id?: string
          kind: string
          name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          customer_id?: number | null
          id?: string
          kind?: string
          name?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pricelists_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "pricelists_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pricelists_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
        ]
      }
      pricing_audit: {
        Row: {
          action: string
          actor: string | null
          after: Json | null
          at: string
          before: Json | null
          entity: string
          entity_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor?: string | null
          after?: Json | null
          at?: string
          before?: Json | null
          entity: string
          entity_id: string
          id?: string
        }
        Update: {
          action?: string
          actor?: string | null
          after?: Json | null
          at?: string
          before?: Json | null
          entity?: string
          entity_id?: string
          id?: string
        }
        Relationships: []
      }
      pricing_input_rows: {
        Row: {
          batch_id: string
          created_at: string
          error_messages: string[]
          id: string
          lens_id: string | null
          raw_data: NonNullable<Json>
          resolved_data: Json | null
          row_number: number
          status: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          created_at?: string
          error_messages?: string[]
          id?: string
          lens_id?: string | null
          raw_data: NonNullable<Json>
          resolved_data?: Json | null
          row_number: number
          status?: string
        }
        Update: {
          batch_id?: string
          created_at?: string
          error_messages?: string[]
          id?: string
          lens_id?: string | null
          raw_data?: NonNullable<Json>
          resolved_data?: Json | null
          row_number?: number
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "pricing_input_rows_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "import_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pricing_input_rows_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "inn_recon_website_lens_off"
            referencedColumns: ["lens_id"]
          },
          {
            foreignKeyName: "pricing_input_rows_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pricing_input_rows_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses_public"
            referencedColumns: ["id"]
          },
        ]
      }
      pricing_items: {
        Row: {
          created_at: string
          id: string
          material: string
          tier: string
          treatment: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          material: string
          tier: string
          treatment: string
        }
        Update: {
          created_at?: string
          id?: string
          material?: string
          tier?: string
          treatment?: string
        }
        Relationships: []
      }
      pricing_settings: {
        Row: {
          avg_days_in_stock: number
          base_currency: string
          block_below_floor: boolean
          block_loss: boolean
          brokerage_fee: number
          category_margin_floors: NonNullable<Json>
          category_target_margins: NonNullable<Json>
          cost_of_capital: number
          created_at: string
          created_by: string | null
          duty_rates: NonNullable<Json>
          freight_method: string
          fx_fee_percent: number
          fx_rates: NonNullable<Json>
          fx_risk_buffer: number
          id: string
          import_charges_percent: number
          import_costing_fx_rates: NonNullable<Json>
          insurance_percent: number
          inventory_holding: number
          is_active: boolean
          label: string | null
          max_price_increase: number
          overhead_percent: number
          port_charges: number
          price_reduction_threshold: number
          psychological_rounding: boolean
          require_concession_reason: boolean
          rounding_rule: number
          shrinkage_percent: number
          target_margin: number
          vat_rate: number
          version: number
        }
        ComputedFields: never
        Insert: {
          avg_days_in_stock?: number
          base_currency?: string
          block_below_floor?: boolean
          block_loss?: boolean
          brokerage_fee?: number
          category_margin_floors?: NonNullable<Json>
          category_target_margins?: NonNullable<Json>
          cost_of_capital?: number
          created_at?: string
          created_by?: string | null
          duty_rates?: NonNullable<Json>
          freight_method?: string
          fx_fee_percent?: number
          fx_rates?: NonNullable<Json>
          fx_risk_buffer?: number
          id?: string
          import_charges_percent?: number
          import_costing_fx_rates?: NonNullable<Json>
          insurance_percent?: number
          inventory_holding?: number
          is_active?: boolean
          label?: string | null
          max_price_increase?: number
          overhead_percent?: number
          port_charges?: number
          price_reduction_threshold?: number
          psychological_rounding?: boolean
          require_concession_reason?: boolean
          rounding_rule?: number
          shrinkage_percent?: number
          target_margin?: number
          vat_rate?: number
          version?: number
        }
        Update: {
          avg_days_in_stock?: number
          base_currency?: string
          block_below_floor?: boolean
          block_loss?: boolean
          brokerage_fee?: number
          category_margin_floors?: NonNullable<Json>
          category_target_margins?: NonNullable<Json>
          cost_of_capital?: number
          created_at?: string
          created_by?: string | null
          duty_rates?: NonNullable<Json>
          freight_method?: string
          fx_fee_percent?: number
          fx_rates?: NonNullable<Json>
          fx_risk_buffer?: number
          id?: string
          import_charges_percent?: number
          import_costing_fx_rates?: NonNullable<Json>
          insurance_percent?: number
          inventory_holding?: number
          is_active?: boolean
          label?: string | null
          max_price_increase?: number
          overhead_percent?: number
          port_charges?: number
          price_reduction_threshold?: number
          psychological_rounding?: boolean
          require_concession_reason?: boolean
          rounding_rule?: number
          shrinkage_percent?: number
          target_margin?: number
          vat_rate?: number
          version?: number
        }
        Relationships: []
      }
      pricing_sheets: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      product_variant_configs: {
        Row: {
          attributes: NonNullable<Json>
          created_at: string
          id: string
          opc_template: string | null
          product_id: string
          product_type: string
          settings: NonNullable<Json>
          sku_template: string | null
          updated_at: string
          variant_mode: string
        }
        ComputedFields: never
        Insert: {
          attributes?: NonNullable<Json>
          created_at?: string
          id?: string
          opc_template?: string | null
          product_id: string
          product_type: string
          settings?: NonNullable<Json>
          sku_template?: string | null
          updated_at?: string
          variant_mode?: string
        }
        Update: {
          attributes?: NonNullable<Json>
          created_at?: string
          id?: string
          opc_template?: string | null
          product_id?: string
          product_type?: string
          settings?: NonNullable<Json>
          sku_template?: string | null
          updated_at?: string
          variant_mode?: string
        }
        Relationships: []
      }
      product_variants: {
        Row: {
          allow_backorder: boolean
          attribute_values: NonNullable<Json>
          cost: number | null
          created_at: string
          display_label: string | null
          id: string
          is_active: boolean
          low_stock_threshold: number
          metadata: NonNullable<Json>
          opc_code: string | null
          price: number
          product_id: string
          product_type: string
          sku: string | null
          sort_order: number
          stock_qty: number | null
          title: string
          updated_at: string
          variant_key: string
          variant_mode: string
        }
        ComputedFields: never
        Insert: {
          allow_backorder?: boolean
          attribute_values?: NonNullable<Json>
          cost?: number | null
          created_at?: string
          display_label?: string | null
          id?: string
          is_active?: boolean
          low_stock_threshold?: number
          metadata?: NonNullable<Json>
          opc_code?: string | null
          price?: number
          product_id: string
          product_type: string
          sku?: string | null
          sort_order?: number
          stock_qty?: number | null
          title: string
          updated_at?: string
          variant_key: string
          variant_mode?: string
        }
        Update: {
          allow_backorder?: boolean
          attribute_values?: NonNullable<Json>
          cost?: number | null
          created_at?: string
          display_label?: string | null
          id?: string
          is_active?: boolean
          low_stock_threshold?: number
          metadata?: NonNullable<Json>
          opc_code?: string | null
          price?: number
          product_id?: string
          product_type?: string
          sku?: string | null
          sort_order?: number
          stock_qty?: number | null
          title?: string
          updated_at?: string
          variant_key?: string
          variant_mode?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          archived_at: string | null
          archived_by: string | null
          audience: string | null
          avatar_url: string | null
          billing_address: Json | null
          bio: string | null
          claimed_account_number: string | null
          created_at: string
          crm_contact_id: string | null
          crm_customer_id: number | null
          display_name: string | null
          email: string | null
          email_verified_at: string | null
          full_name: string | null
          id: string
          interest_intent: string | null
          last_portal_login_at: string | null
          onboarding_completed_at: string | null
          organization_name: string | null
          phone: string | null
          portal_access_approved_at: string | null
          portal_access_approved_by: string | null
          portal_access_approved_note: string | null
          portal_access_approved_override: boolean
          portal_access_note: string | null
          portal_access_status: string | null
          portal_invite_email_sent_at: string | null
          portal_invite_email_sent_by: string | null
          profile_completed_at: string | null
          shipping_address: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_by?: string | null
          audience?: string | null
          avatar_url?: string | null
          billing_address?: Json | null
          bio?: string | null
          claimed_account_number?: string | null
          created_at?: string
          crm_contact_id?: string | null
          crm_customer_id?: number | null
          display_name?: string | null
          email?: string | null
          email_verified_at?: string | null
          full_name?: string | null
          id?: string
          interest_intent?: string | null
          last_portal_login_at?: string | null
          onboarding_completed_at?: string | null
          organization_name?: string | null
          phone?: string | null
          portal_access_approved_at?: string | null
          portal_access_approved_by?: string | null
          portal_access_approved_note?: string | null
          portal_access_approved_override?: boolean
          portal_access_note?: string | null
          portal_access_status?: string | null
          portal_invite_email_sent_at?: string | null
          portal_invite_email_sent_by?: string | null
          profile_completed_at?: string | null
          shipping_address?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          archived_at?: string | null
          archived_by?: string | null
          audience?: string | null
          avatar_url?: string | null
          billing_address?: Json | null
          bio?: string | null
          claimed_account_number?: string | null
          created_at?: string
          crm_contact_id?: string | null
          crm_customer_id?: number | null
          display_name?: string | null
          email?: string | null
          email_verified_at?: string | null
          full_name?: string | null
          id?: string
          interest_intent?: string | null
          last_portal_login_at?: string | null
          onboarding_completed_at?: string | null
          organization_name?: string | null
          phone?: string | null
          portal_access_approved_at?: string | null
          portal_access_approved_by?: string | null
          portal_access_approved_note?: string | null
          portal_access_approved_override?: boolean
          portal_access_note?: string | null
          portal_access_status?: string | null
          portal_invite_email_sent_at?: string | null
          portal_invite_email_sent_by?: string | null
          profile_completed_at?: string | null
          shipping_address?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      public_inquiries: {
        Row: {
          business_name: string | null
          created_at: string
          email: string
          honeypot: string | null
          id: string
          inquiry_type: string
          ip_hint: string | null
          message: string | null
          name: string
          notes: string | null
          page_slug: string | null
          phone: string | null
          source_channel: string
        }
        ComputedFields: never
        Insert: {
          business_name?: string | null
          created_at?: string
          email: string
          honeypot?: string | null
          id?: string
          inquiry_type?: string
          ip_hint?: string | null
          message?: string | null
          name: string
          notes?: string | null
          page_slug?: string | null
          phone?: string | null
          source_channel?: string
        }
        Update: {
          business_name?: string | null
          created_at?: string
          email?: string
          honeypot?: string | null
          id?: string
          inquiry_type?: string
          ip_hint?: string | null
          message?: string | null
          name?: string
          notes?: string | null
          page_slug?: string | null
          phone?: string | null
          source_channel?: string
        }
        Relationships: []
      }
      public_payment_attempts: {
        Row: {
          attempted_at: string
          id: number
          ip_hash: string
          kind: string
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string
          id?: number
          ip_hash: string
          kind: string
        }
        Update: {
          attempted_at?: string
          id?: number
          ip_hash?: string
          kind?: string
        }
        Relationships: []
      }
      qbo_gateway_rate_limits: {
        Row: {
          bucket_key: string
          request_count: number
          updated_at: string
          window_started_at: string
        }
        ComputedFields: never
        Insert: {
          bucket_key: string
          request_count?: number
          updated_at?: string
          window_started_at?: string
        }
        Update: {
          bucket_key?: string
          request_count?: number
          updated_at?: string
          window_started_at?: string
        }
        Relationships: []
      }
      qbo_integration_commands: {
        Row: {
          claimed_at: string | null
          command: string
          completed_at: string | null
          environment: string
          error_message_sanitized: string | null
          id: string
          requested_at: string
          requested_by: string
          result_sanitized: Json | null
          status: string
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          command: string
          completed_at?: string | null
          environment?: string
          error_message_sanitized?: string | null
          id?: string
          requested_at?: string
          requested_by: string
          result_sanitized?: Json | null
          status?: string
        }
        Update: {
          claimed_at?: string | null
          command?: string
          completed_at?: string | null
          environment?: string
          error_message_sanitized?: string | null
          id?: string
          requested_at?: string
          requested_by?: string
          result_sanitized?: Json | null
          status?: string
        }
        Relationships: []
      }
      qbo_integration_state: {
        Row: {
          company_name: string | null
          connected_at: string | null
          created_by: string | null
          environment: string
          last_error_code: string | null
          last_error_message_sanitized: string | null
          last_reconciliation_at: string | null
          last_reconciliation_status: string | null
          last_refresh_at: string | null
          provider: string
          realm_id_masked: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_name?: string | null
          connected_at?: string | null
          created_by?: string | null
          environment?: string
          last_error_code?: string | null
          last_error_message_sanitized?: string | null
          last_reconciliation_at?: string | null
          last_reconciliation_status?: string | null
          last_refresh_at?: string | null
          provider?: string
          realm_id_masked?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          company_name?: string | null
          connected_at?: string | null
          created_by?: string | null
          environment?: string
          last_error_code?: string | null
          last_error_message_sanitized?: string | null
          last_reconciliation_at?: string | null
          last_reconciliation_status?: string | null
          last_refresh_at?: string | null
          provider?: string
          realm_id_masked?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      qbo_oauth_transactions: {
        Row: {
          authorization_code_ciphertext: string | null
          callback_received_at: string | null
          claimed_at: string | null
          claimed_by: string | null
          completed_at: string | null
          created_at: string
          created_by: string
          environment: string
          expires_at: string
          failure_code: string | null
          failure_message_sanitized: string | null
          id: string
          realm_id_masked: string | null
          redirect_uri: string
          state_hash: string
        }
        ComputedFields: never
        Insert: {
          authorization_code_ciphertext?: string | null
          callback_received_at?: string | null
          claimed_at?: string | null
          claimed_by?: string | null
          completed_at?: string | null
          created_at?: string
          created_by: string
          environment?: string
          expires_at: string
          failure_code?: string | null
          failure_message_sanitized?: string | null
          id?: string
          realm_id_masked?: string | null
          redirect_uri: string
          state_hash: string
        }
        Update: {
          authorization_code_ciphertext?: string | null
          callback_received_at?: string | null
          claimed_at?: string | null
          claimed_by?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string
          environment?: string
          expires_at?: string
          failure_code?: string | null
          failure_message_sanitized?: string | null
          id?: string
          realm_id_masked?: string | null
          redirect_uri?: string
          state_hash?: string
        }
        Relationships: []
      }
      quote_frame_details: {
        Row: {
          a_mm: number | null
          b_mm: number | null
          brand: string | null
          bridge_mm: number | null
          created_at: string
          dbl_mm: number | null
          ed_mm: number | null
          id: string
          is_uncut: boolean
          job_scope: string
          model_colour: string | null
          mount_type: string | null
          quote_id: string
          shape_source_file: string | null
          shape_traced_axis: number | null
          shape_traced_ed: number | null
          standard_shape_id: string | null
          trace_geometry: Json | null
          uncut_price: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          a_mm?: number | null
          b_mm?: number | null
          brand?: string | null
          bridge_mm?: number | null
          created_at?: string
          dbl_mm?: number | null
          ed_mm?: number | null
          id?: string
          is_uncut?: boolean
          job_scope?: string
          model_colour?: string | null
          mount_type?: string | null
          quote_id: string
          shape_source_file?: string | null
          shape_traced_axis?: number | null
          shape_traced_ed?: number | null
          standard_shape_id?: string | null
          trace_geometry?: Json | null
          uncut_price?: number | null
          updated_at?: string
        }
        Update: {
          a_mm?: number | null
          b_mm?: number | null
          brand?: string | null
          bridge_mm?: number | null
          created_at?: string
          dbl_mm?: number | null
          ed_mm?: number | null
          id?: string
          is_uncut?: boolean
          job_scope?: string
          model_colour?: string | null
          mount_type?: string | null
          quote_id?: string
          shape_source_file?: string | null
          shape_traced_axis?: number | null
          shape_traced_ed?: number | null
          standard_shape_id?: string | null
          trace_geometry?: Json | null
          uncut_price?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "quote_frame_details_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: true
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quote_frame_details_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: true
            referencedRelation: "quotes_customer"
            referencedColumns: ["id"]
          },
        ]
      }
      quote_lines: {
        Row: {
          assistance_note: string | null
          created_at: string
          description_override: string | null
          gp_amount: number
          gp_percent: number
          group_key: string | null
          id: string
          innovations_alias: string | null
          item_name: string
          line_note: string | null
          line_type: string
          needs_assistance: boolean
          override_note: string | null
          override_reason: string | null
          parent_line_id: string | null
          price_override: boolean
          product_id: string | null
          profit_status: string
          qty: number
          quote_id: string
          sku: string
          sort_order: number
          threshold_percent: number
          threshold_status: string
          unit_base_price_bbd: number
          unit_cost_landed_bbd: number
          unit_sell_price_bbd: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assistance_note?: string | null
          created_at?: string
          description_override?: string | null
          gp_amount?: number
          gp_percent?: number
          group_key?: string | null
          id?: string
          innovations_alias?: string | null
          item_name?: string
          line_note?: string | null
          line_type?: string
          needs_assistance?: boolean
          override_note?: string | null
          override_reason?: string | null
          parent_line_id?: string | null
          price_override?: boolean
          product_id?: string | null
          profit_status?: string
          qty?: number
          quote_id: string
          sku?: string
          sort_order?: number
          threshold_percent?: number
          threshold_status?: string
          unit_base_price_bbd?: number
          unit_cost_landed_bbd?: number
          unit_sell_price_bbd?: number
          updated_at?: string
        }
        Update: {
          assistance_note?: string | null
          created_at?: string
          description_override?: string | null
          gp_amount?: number
          gp_percent?: number
          group_key?: string | null
          id?: string
          innovations_alias?: string | null
          item_name?: string
          line_note?: string | null
          line_type?: string
          needs_assistance?: boolean
          override_note?: string | null
          override_reason?: string | null
          parent_line_id?: string | null
          price_override?: boolean
          product_id?: string | null
          profit_status?: string
          qty?: number
          quote_id?: string
          sku?: string
          sort_order?: number
          threshold_percent?: number
          threshold_status?: string
          unit_base_price_bbd?: number
          unit_cost_landed_bbd?: number
          unit_sell_price_bbd?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "quote_lines_innovations_alias_fkey"
            columns: ["innovations_alias"]
            isOneToOne: false
            referencedRelation: "innovations_lens_aliases"
            referencedColumns: ["alias"]
          },
          {
            foreignKeyName: "quote_lines_parent_line_id_fkey"
            columns: ["parent_line_id"]
            isOneToOne: false
            referencedRelation: "quote_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quote_lines_parent_line_id_fkey"
            columns: ["parent_line_id"]
            isOneToOne: false
            referencedRelation: "quote_lines_customer"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quote_lines_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quote_lines_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes_customer"
            referencedColumns: ["id"]
          },
        ]
      }
      quotes: {
        Row: {
          account_id: number | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          created_by: string
          currency: string
          customer_name: string
          gp_amount: number
          gp_percent: number
          grand_total: number
          helpdesk_ticket_id: string | null
          id: string
          is_test: boolean
          lead_time_days: number | null
          notes_customer: string | null
          notes_internal: string | null
          price_profile_id: string | null
          quote_number: string
          quote_type: string
          rx_order_number: number | null
          rx_payload: Json | null
          status: string
          subtotal_sell: number
          total_landed_cost: number
          updated_at: string
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          account_id?: number | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          created_by: string
          currency?: string
          customer_name?: string
          gp_amount?: number
          gp_percent?: number
          grand_total?: number
          helpdesk_ticket_id?: string | null
          id?: string
          is_test?: boolean
          lead_time_days?: number | null
          notes_customer?: string | null
          notes_internal?: string | null
          price_profile_id?: string | null
          quote_number: string
          quote_type: string
          rx_order_number?: number | null
          rx_payload?: Json | null
          status?: string
          subtotal_sell?: number
          total_landed_cost?: number
          updated_at?: string
          valid_until?: string | null
        }
        Update: {
          account_id?: number | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          created_by?: string
          currency?: string
          customer_name?: string
          gp_amount?: number
          gp_percent?: number
          grand_total?: number
          helpdesk_ticket_id?: string | null
          id?: string
          is_test?: boolean
          lead_time_days?: number | null
          notes_customer?: string | null
          notes_internal?: string | null
          price_profile_id?: string | null
          quote_number?: string
          quote_type?: string
          rx_order_number?: number | null
          rx_payload?: Json | null
          status?: string
          subtotal_sell?: number
          total_landed_cost?: number
          updated_at?: string
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quotes_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "quotes_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotes_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
          {
            foreignKeyName: "quotes_helpdesk_ticket_id_fkey"
            columns: ["helpdesk_ticket_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      role_permissions: {
        Row: {
          can_edit: boolean
          can_view: boolean
          created_at: string
          feature: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          can_edit?: boolean
          can_view?: boolean
          created_at?: string
          feature: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Update: {
          can_edit?: boolean
          can_view?: boolean
          created_at?: string
          feature?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Relationships: []
      }
      runtime_error_events: {
        Row: {
          browser: string | null
          component_stack: string | null
          created_at: string
          detail: string | null
          id: string
          release_version: string | null
          route: string | null
          source: string
          title: string
          url: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          browser?: string | null
          component_stack?: string | null
          created_at?: string
          detail?: string | null
          id?: string
          release_version?: string | null
          route?: string | null
          source: string
          title: string
          url?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          browser?: string | null
          component_stack?: string | null
          created_at?: string
          detail?: string | null
          id?: string
          release_version?: string | null
          route?: string | null
          source?: string
          title?: string
          url?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      rx_capture_jobs: {
        Row: {
          account_id: number | null
          created_at: string
          created_by: string | null
          draft: Json | null
          error: string | null
          extra_paths: NonNullable<Json>
          extraction: Json | null
          file_name: string | null
          id: string
          local_order_id: string | null
          mime_type: string | null
          model: string | null
          purge_after: string
          quote_id: string | null
          source: string
          status: string
          storage_path: string | null
        }
        ComputedFields: never
        Insert: {
          account_id?: number | null
          created_at?: string
          created_by?: string | null
          draft?: Json | null
          error?: string | null
          extra_paths?: NonNullable<Json>
          extraction?: Json | null
          file_name?: string | null
          id?: string
          local_order_id?: string | null
          mime_type?: string | null
          model?: string | null
          purge_after?: string
          quote_id?: string | null
          source?: string
          status?: string
          storage_path?: string | null
        }
        Update: {
          account_id?: number | null
          created_at?: string
          created_by?: string | null
          draft?: Json | null
          error?: string | null
          extra_paths?: NonNullable<Json>
          extraction?: Json | null
          file_name?: string | null
          id?: string
          local_order_id?: string | null
          mime_type?: string | null
          model?: string | null
          purge_after?: string
          quote_id?: string | null
          source?: string
          status?: string
          storage_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rx_capture_jobs_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "rx_capture_jobs_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rx_capture_jobs_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
          {
            foreignKeyName: "rx_capture_jobs_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rx_capture_jobs_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes_customer"
            referencedColumns: ["id"]
          },
        ]
      }
      rx_capture_settings: {
        Row: {
          id: boolean
          notify_token: string
          purge_token: string
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          notify_token?: string
          purge_token?: string
        }
        Update: {
          id?: boolean
          notify_token?: string
          purge_token?: string
        }
        Relationships: []
      }
      rx_details: {
        Row: {
          created_at: string
          fitting_height: string | null
          id: string
          od_add: number | null
          od_axis: number | null
          od_bc: number | null
          od_cyl: number | null
          od_ercd: number | null
          od_eye_level: number | null
          od_face_form_angle: number | null
          od_fpd: number | null
          od_height: string | null
          od_inset: number | null
          od_npd: number | null
          od_object_distance: number | null
          od_oc: number | null
          od_panto: number | null
          od_prism_dir: string | null
          od_prism_value: number | null
          od_prism2_dir: string | null
          od_prism2_value: number | null
          od_slab_off: number | null
          od_special_thickness: string | null
          od_sph: number | null
          od_vertex_fitted: number | null
          od_vertex_refracted: number | null
          os_add: number | null
          os_axis: number | null
          os_bc: number | null
          os_cyl: number | null
          os_ercd: number | null
          os_eye_level: number | null
          os_face_form_angle: number | null
          os_fpd: number | null
          os_height: string | null
          os_inset: number | null
          os_npd: number | null
          os_object_distance: number | null
          os_oc: number | null
          os_panto: number | null
          os_prism_dir: string | null
          os_prism_value: number | null
          os_prism2_dir: string | null
          os_prism2_value: number | null
          os_slab_off: number | null
          os_special_thickness: string | null
          os_sph: number | null
          os_vertex_fitted: number | null
          os_vertex_refracted: number | null
          pd: string | null
          quote_line_id: string
          rx_notes: string | null
          seg_height: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fitting_height?: string | null
          id?: string
          od_add?: number | null
          od_axis?: number | null
          od_bc?: number | null
          od_cyl?: number | null
          od_ercd?: number | null
          od_eye_level?: number | null
          od_face_form_angle?: number | null
          od_fpd?: number | null
          od_height?: string | null
          od_inset?: number | null
          od_npd?: number | null
          od_object_distance?: number | null
          od_oc?: number | null
          od_panto?: number | null
          od_prism_dir?: string | null
          od_prism_value?: number | null
          od_prism2_dir?: string | null
          od_prism2_value?: number | null
          od_slab_off?: number | null
          od_special_thickness?: string | null
          od_sph?: number | null
          od_vertex_fitted?: number | null
          od_vertex_refracted?: number | null
          os_add?: number | null
          os_axis?: number | null
          os_bc?: number | null
          os_cyl?: number | null
          os_ercd?: number | null
          os_eye_level?: number | null
          os_face_form_angle?: number | null
          os_fpd?: number | null
          os_height?: string | null
          os_inset?: number | null
          os_npd?: number | null
          os_object_distance?: number | null
          os_oc?: number | null
          os_panto?: number | null
          os_prism_dir?: string | null
          os_prism_value?: number | null
          os_prism2_dir?: string | null
          os_prism2_value?: number | null
          os_slab_off?: number | null
          os_special_thickness?: string | null
          os_sph?: number | null
          os_vertex_fitted?: number | null
          os_vertex_refracted?: number | null
          pd?: string | null
          quote_line_id: string
          rx_notes?: string | null
          seg_height?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          fitting_height?: string | null
          id?: string
          od_add?: number | null
          od_axis?: number | null
          od_bc?: number | null
          od_cyl?: number | null
          od_ercd?: number | null
          od_eye_level?: number | null
          od_face_form_angle?: number | null
          od_fpd?: number | null
          od_height?: string | null
          od_inset?: number | null
          od_npd?: number | null
          od_object_distance?: number | null
          od_oc?: number | null
          od_panto?: number | null
          od_prism_dir?: string | null
          od_prism_value?: number | null
          od_prism2_dir?: string | null
          od_prism2_value?: number | null
          od_slab_off?: number | null
          od_special_thickness?: string | null
          od_sph?: number | null
          od_vertex_fitted?: number | null
          od_vertex_refracted?: number | null
          os_add?: number | null
          os_axis?: number | null
          os_bc?: number | null
          os_cyl?: number | null
          os_ercd?: number | null
          os_eye_level?: number | null
          os_face_form_angle?: number | null
          os_fpd?: number | null
          os_height?: string | null
          os_inset?: number | null
          os_npd?: number | null
          os_object_distance?: number | null
          os_oc?: number | null
          os_panto?: number | null
          os_prism_dir?: string | null
          os_prism_value?: number | null
          os_prism2_dir?: string | null
          os_prism2_value?: number | null
          os_slab_off?: number | null
          os_special_thickness?: string | null
          os_sph?: number | null
          os_vertex_fitted?: number | null
          os_vertex_refracted?: number | null
          pd?: string | null
          quote_line_id?: string
          rx_notes?: string | null
          seg_height?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rx_details_quote_line_id_fkey"
            columns: ["quote_line_id"]
            isOneToOne: true
            referencedRelation: "quote_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rx_details_quote_line_id_fkey"
            columns: ["quote_line_id"]
            isOneToOne: true
            referencedRelation: "quote_lines_customer"
            referencedColumns: ["id"]
          },
        ]
      }
      rx_lens_advice_rules: {
        Row: {
          active: boolean
          code: string
          detail: string | null
          label: string
          params: NonNullable<Json>
          sort_order: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          detail?: string | null
          label: string
          params?: NonNullable<Json>
          sort_order?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          active?: boolean
          code?: string
          detail?: string | null
          label?: string
          params?: NonNullable<Json>
          sort_order?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      rx_order_drafts: {
        Row: {
          created_at: string
          created_by_name: string | null
          customer_id: number | null
          id: string
          input_payload: NonNullable<Json>
          name: string
          patient_reference: string | null
          recommendation_snapshot: Json | null
          rule_set_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by_name?: string | null
          customer_id?: number | null
          id?: string
          input_payload?: NonNullable<Json>
          name: string
          patient_reference?: string | null
          recommendation_snapshot?: Json | null
          rule_set_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_by_name?: string | null
          customer_id?: number | null
          id?: string
          input_payload?: NonNullable<Json>
          name?: string
          patient_reference?: string | null
          recommendation_snapshot?: Json | null
          rule_set_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rx_order_drafts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "rx_order_drafts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rx_order_drafts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
          {
            foreignKeyName: "rx_order_drafts_rule_set_id_fkey"
            columns: ["rule_set_id"]
            isOneToOne: false
            referencedRelation: "lens_recommendation_rule_sets"
            referencedColumns: ["id"]
          },
        ]
      }
      rx_order_events: {
        Row: {
          actor_id: string | null
          created_at: string
          detail: NonNullable<Json>
          event: string
          from_status: string | null
          id: string
          quote_id: string
          submission_id: string | null
          to_status: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          created_at?: string
          detail?: NonNullable<Json>
          event: string
          from_status?: string | null
          id?: string
          quote_id: string
          submission_id?: string | null
          to_status?: string | null
        }
        Update: {
          actor_id?: string | null
          created_at?: string
          detail?: NonNullable<Json>
          event?: string
          from_status?: string | null
          id?: string
          quote_id?: string
          submission_id?: string | null
          to_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rx_order_events_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rx_order_events_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes_customer"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rx_order_events_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "rx_order_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      rx_order_submissions: {
        Row: {
          account_id: number | null
          approved_at: string | null
          approved_by: string | null
          attempts: number
          auto_transmit: boolean
          claimed_at: string | null
          created_at: string
          dispatch_fallback_at: string | null
          dispatch_fallback_from: string | null
          dispatch_fallback_reason: string | null
          dispatch_provider: string
          gatekeeper_order_id: number
          id: string
          lab_status: string | null
          lab_status_at: string | null
          lab_status_detail: string | null
          last_error: string | null
          mode: number
          order_id: string | null
          payload: NonNullable<Json>
          quote_id: string
          result_code: number | null
          result_message: string | null
          rxt_data: string | null
          status: string
          submitted_at: string | null
          transport: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id?: number | null
          approved_at?: string | null
          approved_by?: string | null
          attempts?: number
          auto_transmit?: boolean
          claimed_at?: string | null
          created_at?: string
          dispatch_fallback_at?: string | null
          dispatch_fallback_from?: string | null
          dispatch_fallback_reason?: string | null
          dispatch_provider?: string
          gatekeeper_order_id?: number
          id?: string
          lab_status?: string | null
          lab_status_at?: string | null
          lab_status_detail?: string | null
          last_error?: string | null
          mode?: number
          order_id?: string | null
          payload?: NonNullable<Json>
          quote_id: string
          result_code?: number | null
          result_message?: string | null
          rxt_data?: string | null
          status?: string
          submitted_at?: string | null
          transport?: string | null
          updated_at?: string
        }
        Update: {
          account_id?: number | null
          approved_at?: string | null
          approved_by?: string | null
          attempts?: number
          auto_transmit?: boolean
          claimed_at?: string | null
          created_at?: string
          dispatch_fallback_at?: string | null
          dispatch_fallback_from?: string | null
          dispatch_fallback_reason?: string | null
          dispatch_provider?: string
          gatekeeper_order_id?: number
          id?: string
          lab_status?: string | null
          lab_status_at?: string | null
          lab_status_detail?: string | null
          last_error?: string | null
          mode?: number
          order_id?: string | null
          payload?: NonNullable<Json>
          quote_id?: string
          result_code?: number | null
          result_message?: string | null
          rxt_data?: string | null
          status?: string
          submitted_at?: string | null
          transport?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rx_order_submissions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "rx_order_submissions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rx_order_submissions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
          {
            foreignKeyName: "rx_order_submissions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rx_order_submissions_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: true
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rx_order_submissions_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: true
            referencedRelation: "quotes_customer"
            referencedColumns: ["id"]
          },
        ]
      }
      rx_price_categories: {
        Row: {
          created_at: string
          default_name: string
          grouping_id: number
          id: number
          is_active: boolean
          key: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_name: string
          grouping_id: number
          id?: number
          is_active?: boolean
          key: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          default_name?: string
          grouping_id?: number
          id?: number
          is_active?: boolean
          key?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rx_price_categories_grouping_id_fkey"
            columns: ["grouping_id"]
            isOneToOne: false
            referencedRelation: "rx_price_groupings"
            referencedColumns: ["id"]
          },
        ]
      }
      rx_price_category_versions: {
        Row: {
          category_id: number
          created_at: string
          display_name: string | null
          id: number
          is_enabled: boolean
          pricelist_version_id: number
          sort_order: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id: number
          created_at?: string
          display_name?: string | null
          id?: number
          is_enabled?: boolean
          pricelist_version_id: number
          sort_order?: number | null
          updated_at?: string
        }
        Update: {
          category_id?: number
          created_at?: string
          display_name?: string | null
          id?: number
          is_enabled?: boolean
          pricelist_version_id?: number
          sort_order?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rx_price_category_versions_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "rx_price_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rx_price_category_versions_pricelist_version_id_fkey"
            columns: ["pricelist_version_id"]
            isOneToOne: false
            referencedRelation: "pricelist_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      rx_price_grouping_versions: {
        Row: {
          created_at: string
          display_name: string | null
          grouping_id: number
          id: number
          is_enabled: boolean
          pricelist_version_id: number
          sort_order: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          grouping_id: number
          id?: number
          is_enabled?: boolean
          pricelist_version_id: number
          sort_order?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          grouping_id?: number
          id?: number
          is_enabled?: boolean
          pricelist_version_id?: number
          sort_order?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rx_price_grouping_versions_grouping_id_fkey"
            columns: ["grouping_id"]
            isOneToOne: false
            referencedRelation: "rx_price_groupings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rx_price_grouping_versions_pricelist_version_id_fkey"
            columns: ["pricelist_version_id"]
            isOneToOne: false
            referencedRelation: "pricelist_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      rx_price_groupings: {
        Row: {
          created_at: string
          default_name: string
          id: number
          is_active: boolean
          key: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_name: string
          id?: number
          is_active?: boolean
          key: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          default_name?: string
          id?: number
          is_active?: boolean
          key?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      rx_surcharge_rules: {
        Row: {
          active: boolean
          amount: number
          basis: string
          code: string
          detail: string | null
          label: string
          per_eye: boolean
          sort_order: number
          threshold: number | null
          tier2_amount: number | null
          tier2_threshold: number | null
          unit_amount: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          amount?: number
          basis: string
          code: string
          detail?: string | null
          label: string
          per_eye?: boolean
          sort_order?: number
          threshold?: number | null
          tier2_amount?: number | null
          tier2_threshold?: number | null
          unit_amount?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          active?: boolean
          amount?: number
          basis?: string
          code?: string
          detail?: string | null
          label?: string
          per_eye?: boolean
          sort_order?: number
          threshold?: number | null
          tier2_amount?: number | null
          tier2_threshold?: number | null
          unit_amount?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      scotia_gateway_events: {
        Row: {
          amount: number | null
          approval_code: string | null
          approved: boolean | null
          association_response_code: string | null
          created_at: string
          currency: string | null
          endpoint_url: string | null
          env: string | null
          fail_rc: string | null
          fail_reason: string | null
          http_status: number | null
          id: string
          kind: string
          notes: string | null
          oid: string | null
          outcome: string
          request_params: Json | null
          response_params: Json | null
          store_id: string | null
          terminal_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          approval_code?: string | null
          approved?: boolean | null
          association_response_code?: string | null
          created_at?: string
          currency?: string | null
          endpoint_url?: string | null
          env?: string | null
          fail_rc?: string | null
          fail_reason?: string | null
          http_status?: number | null
          id?: string
          kind: string
          notes?: string | null
          oid?: string | null
          outcome: string
          request_params?: Json | null
          response_params?: Json | null
          store_id?: string | null
          terminal_id?: string | null
        }
        Update: {
          amount?: number | null
          approval_code?: string | null
          approved?: boolean | null
          association_response_code?: string | null
          created_at?: string
          currency?: string | null
          endpoint_url?: string | null
          env?: string | null
          fail_rc?: string | null
          fail_reason?: string | null
          http_status?: number | null
          id?: string
          kind?: string
          notes?: string | null
          oid?: string | null
          outcome?: string
          request_params?: Json | null
          response_params?: Json | null
          store_id?: string | null
          terminal_id?: string | null
        }
        Relationships: []
      }
      scotia_prepared_transactions: {
        Row: {
          chargetotal: number
          created_at: string
          id: string
          oid: string
          txndatetime: string
        }
        ComputedFields: never
        Insert: {
          chargetotal: number
          created_at?: string
          id?: string
          oid: string
          txndatetime: string
        }
        Update: {
          chargetotal?: number
          created_at?: string
          id?: string
          oid?: string
          txndatetime?: string
        }
        Relationships: []
      }
      security_alerts: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          alert_type: string
          created_at: string
          dedupe_key: string
          details: NonNullable<Json>
          first_seen_at: string
          id: string
          last_seen_at: string
          occurrence_count: number
          resolved_at: string | null
          resolved_by: string | null
          severity: string
          state: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type: string
          created_at?: string
          dedupe_key: string
          details?: NonNullable<Json>
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          occurrence_count?: number
          resolved_at?: string | null
          resolved_by?: string | null
          severity: string
          state?: string
          title: string
          updated_at?: string
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type?: string
          created_at?: string
          dedupe_key?: string
          details?: NonNullable<Json>
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          occurrence_count?: number
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: string
          state?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      security_audit_events: {
        Row: {
          actor_role: string | null
          actor_user_id: string | null
          category: string
          created_at: string
          event_type: string
          id: string
          ip_hint: string | null
          occurred_at: string
          payload: NonNullable<Json>
          redacted_payload: NonNullable<Json>
          request_id: string | null
          severity: string
          source_function: string | null
          source_path: string | null
          status_code: number | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          actor_role?: string | null
          actor_user_id?: string | null
          category: string
          created_at?: string
          event_type: string
          id?: string
          ip_hint?: string | null
          occurred_at?: string
          payload?: NonNullable<Json>
          redacted_payload?: NonNullable<Json>
          request_id?: string | null
          severity?: string
          source_function?: string | null
          source_path?: string | null
          status_code?: number | null
          user_agent?: string | null
        }
        Update: {
          actor_role?: string | null
          actor_user_id?: string | null
          category?: string
          created_at?: string
          event_type?: string
          id?: string
          ip_hint?: string | null
          occurred_at?: string
          payload?: NonNullable<Json>
          redacted_payload?: NonNullable<Json>
          request_id?: string | null
          severity?: string
          source_function?: string | null
          source_path?: string | null
          status_code?: number | null
          user_agent?: string | null
        }
        Relationships: []
      }
      shipment_charges: {
        Row: {
          amount_bbd: number
          charge_type: string
          created_at: string
          duty_bbd: number | null
          id: string
          notes: string | null
          shipment_id: string
          sort_order: number
          updated_at: string
          vat_bbd: number | null
          vat_reclaimable: boolean | null
        }
        ComputedFields: never
        Insert: {
          amount_bbd?: number
          charge_type: string
          created_at?: string
          duty_bbd?: number | null
          id?: string
          notes?: string | null
          shipment_id: string
          sort_order?: number
          updated_at?: string
          vat_bbd?: number | null
          vat_reclaimable?: boolean | null
        }
        Update: {
          amount_bbd?: number
          charge_type?: string
          created_at?: string
          duty_bbd?: number | null
          id?: string
          notes?: string | null
          shipment_id?: string
          sort_order?: number
          updated_at?: string
          vat_bbd?: number | null
          vat_reclaimable?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "shipment_charges_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      shipment_document_extractions: {
        Row: {
          approved_at: string | null
          approved_by_user_id: string | null
          created_at: string
          created_by_user_id: string | null
          document_id: string
          document_kind: string
          extracted_fields: NonNullable<Json>
          extracted_text: string | null
          id: string
          processor_id: string
          provider: string
          shipment_id: string
          status: string
          template_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by_user_id?: string | null
          created_at?: string
          created_by_user_id?: string | null
          document_id: string
          document_kind?: string
          extracted_fields?: NonNullable<Json>
          extracted_text?: string | null
          id?: string
          processor_id: string
          provider?: string
          shipment_id: string
          status?: string
          template_id?: string | null
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by_user_id?: string | null
          created_at?: string
          created_by_user_id?: string | null
          document_id?: string
          document_kind?: string
          extracted_fields?: NonNullable<Json>
          extracted_text?: string | null
          id?: string
          processor_id?: string
          provider?: string
          shipment_id?: string
          status?: string
          template_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shipment_document_extractions_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "shipment_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipment_document_extractions_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      shipment_document_templates: {
        Row: {
          approved_field_mapping: NonNullable<Json>
          created_at: string
          created_by_user_id: string
          document_kind: string
          fingerprint: NonNullable<Json>
          id: string
          last_used_at: string | null
          supplier_id: string | null
          updated_at: string
          usage_count: number
        }
        ComputedFields: never
        Insert: {
          approved_field_mapping?: NonNullable<Json>
          created_at?: string
          created_by_user_id: string
          document_kind: string
          fingerprint?: NonNullable<Json>
          id?: string
          last_used_at?: string | null
          supplier_id?: string | null
          updated_at?: string
          usage_count?: number
        }
        Update: {
          approved_field_mapping?: NonNullable<Json>
          created_at?: string
          created_by_user_id?: string
          document_kind?: string
          fingerprint?: NonNullable<Json>
          id?: string
          last_used_at?: string | null
          supplier_id?: string | null
          updated_at?: string
          usage_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "shipment_document_templates_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      shipment_documents: {
        Row: {
          byte_size: number
          created_at: string
          id: string
          mime_type: string
          original_file_name: string
          shipment_id: string
          source_kind: string
          storage_path: string
          uploaded_by_user_id: string
        }
        ComputedFields: never
        Insert: {
          byte_size: number
          created_at?: string
          id?: string
          mime_type: string
          original_file_name: string
          shipment_id: string
          source_kind?: string
          storage_path: string
          uploaded_by_user_id: string
        }
        Update: {
          byte_size?: number
          created_at?: string
          id?: string
          mime_type?: string
          original_file_name?: string
          shipment_id?: string
          source_kind?: string
          storage_path?: string
          uploaded_by_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shipment_documents_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      shipment_evidence_links: {
        Row: {
          approved_at: string
          approved_by_user_id: string
          bounds: NonNullable<Json>
          created_at: string
          document_id: string
          id: string
          page_number: number
          shipment_id: string
          source_text: string | null
          target_key: string
          target_kind: string
          target_record_id: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string
          approved_by_user_id: string
          bounds?: NonNullable<Json>
          created_at?: string
          document_id: string
          id?: string
          page_number?: number
          shipment_id: string
          source_text?: string | null
          target_key: string
          target_kind: string
          target_record_id?: string | null
        }
        Update: {
          approved_at?: string
          approved_by_user_id?: string
          bounds?: NonNullable<Json>
          created_at?: string
          document_id?: string
          id?: string
          page_number?: number
          shipment_id?: string
          source_text?: string | null
          target_key?: string
          target_kind?: string
          target_record_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shipment_evidence_links_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "shipment_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipment_evidence_links_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      shipment_lines: {
        Row: {
          addon_id: string | null
          created_at: string
          description: string
          id: string
          innovations_order_id: number | null
          lens_id: string | null
          line_fob_foreign: number
          linked_sell_total_bbd: number | null
          markup_percent: number
          product_type: string
          quantity: number
          shipment_id: string
          sort_order: number
          supply_id: string | null
          unit_fob_foreign: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          addon_id?: string | null
          created_at?: string
          description?: string
          id?: string
          innovations_order_id?: number | null
          lens_id?: string | null
          line_fob_foreign?: number
          linked_sell_total_bbd?: number | null
          markup_percent?: number
          product_type?: string
          quantity?: number
          shipment_id: string
          sort_order?: number
          supply_id?: string | null
          unit_fob_foreign?: number
          updated_at?: string
        }
        Update: {
          addon_id?: string | null
          created_at?: string
          description?: string
          id?: string
          innovations_order_id?: number | null
          lens_id?: string | null
          line_fob_foreign?: number
          linked_sell_total_bbd?: number | null
          markup_percent?: number
          product_type?: string
          quantity?: number
          shipment_id?: string
          sort_order?: number
          supply_id?: string | null
          unit_fob_foreign?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shipment_lines_addon_id_fkey"
            columns: ["addon_id"]
            isOneToOne: false
            referencedRelation: "addons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipment_lines_addon_id_fkey"
            columns: ["addon_id"]
            isOneToOne: false
            referencedRelation: "addons_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipment_lines_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "inn_recon_website_lens_off"
            referencedColumns: ["lens_id"]
          },
          {
            foreignKeyName: "shipment_lines_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipment_lines_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipment_lines_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "shipments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipment_lines_supply_id_fkey"
            columns: ["supply_id"]
            isOneToOne: false
            referencedRelation: "supplies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipment_lines_supply_id_fkey"
            columns: ["supply_id"]
            isOneToOne: false
            referencedRelation: "supplies_public"
            referencedColumns: ["id"]
          },
        ]
      }
      shipment_types: {
        Row: {
          code: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      shipments: {
        Row: {
          binder_created_at: string | null
          binder_storage_path: string | null
          commodity: string
          created_at: string
          created_by: string
          currency: string
          date_ordered: string | null
          date_received: string
          exchange_rate: number
          fob_foreign: number
          freight_provider: string
          fxf_actual_bbd: number | null
          fxf_applicability: string | null
          fxf_basis_bbd: number | null
          fxf_expected_bbd: number | null
          fxf_override_at: string | null
          fxf_override_by: string | null
          fxf_override_reason: string | null
          fxf_rate: number | null
          fxf_variance_bbd: number | null
          id: string
          invoice_date: string
          invoice_number: string
          invoice_total_foreign: number
          parent_id: string | null
          po_ref: string | null
          settlement_method: string | null
          status: Database["public"]["Enums"]["shipment_status"]
          supplier_id: string
          type: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          binder_created_at?: string | null
          binder_storage_path?: string | null
          commodity?: string
          created_at?: string
          created_by: string
          currency?: string
          date_ordered?: string | null
          date_received: string
          exchange_rate?: number
          fob_foreign?: number
          freight_provider?: string
          fxf_actual_bbd?: number | null
          fxf_applicability?: string | null
          fxf_basis_bbd?: number | null
          fxf_expected_bbd?: number | null
          fxf_override_at?: string | null
          fxf_override_by?: string | null
          fxf_override_reason?: string | null
          fxf_rate?: number | null
          fxf_variance_bbd?: number | null
          id?: string
          invoice_date: string
          invoice_number: string
          invoice_total_foreign?: number
          parent_id?: string | null
          po_ref?: string | null
          settlement_method?: string | null
          status?: Database["public"]["Enums"]["shipment_status"]
          supplier_id: string
          type: string
          updated_at?: string
          version?: number
        }
        Update: {
          binder_created_at?: string | null
          binder_storage_path?: string | null
          commodity?: string
          created_at?: string
          created_by?: string
          currency?: string
          date_ordered?: string | null
          date_received?: string
          exchange_rate?: number
          fob_foreign?: number
          freight_provider?: string
          fxf_actual_bbd?: number | null
          fxf_applicability?: string | null
          fxf_basis_bbd?: number | null
          fxf_expected_bbd?: number | null
          fxf_override_at?: string | null
          fxf_override_by?: string | null
          fxf_override_reason?: string | null
          fxf_rate?: number | null
          fxf_variance_bbd?: number | null
          id?: string
          invoice_date?: string
          invoice_number?: string
          invoice_total_foreign?: number
          parent_id?: string | null
          po_ref?: string | null
          settlement_method?: string | null
          status?: Database["public"]["Enums"]["shipment_status"]
          supplier_id?: string
          type?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "shipments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "shipments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipments_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      staff_extensions: {
        Row: {
          created_at: string
          extension: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          extension: string
          user_id: string
        }
        Update: {
          created_at?: string
          extension?: string
          user_id?: string
        }
        Relationships: []
      }
      staff_public_cards: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          display_name: string
          email: string | null
          is_published: boolean
          linkedin_url: string | null
          organization_name: string | null
          phone: string | null
          skills: string[]
          slug: string
          title: string | null
          updated_at: string
          user_id: string
          website_url: string | null
          whatsapp_phone: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name: string
          email?: string | null
          is_published?: boolean
          linkedin_url?: string | null
          organization_name?: string | null
          phone?: string | null
          skills?: string[]
          slug: string
          title?: string | null
          updated_at?: string
          user_id: string
          website_url?: string | null
          whatsapp_phone?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string
          email?: string | null
          is_published?: boolean
          linkedin_url?: string | null
          organization_name?: string | null
          phone?: string | null
          skills?: string[]
          slug?: string
          title?: string | null
          updated_at?: string
          user_id?: string
          website_url?: string | null
          whatsapp_phone?: string | null
        }
        Relationships: []
      }
      statement_document_jobs: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          completed_at: string | null
          created_at: string
          discovered_at: string
          email_message_id: string | null
          email_status: string
          emailed_at: string | null
          error_details: Json | null
          error_message: string | null
          id: string
          idempotency_key: string
          innovations_statement_id: number
          locked_at: string | null
          locked_by: string | null
          max_retries: number
          next_retry_at: string
          one_drive_drive_id: string | null
          one_drive_item_id: string | null
          one_drive_path: string | null
          one_drive_url: string | null
          pdf_bytes: number | null
          pdf_filename: string | null
          pdf_template_version: string
          retry_count: number
          skip_reason: string | null
          statement_id: number | null
          status: string
          updated_at: string
          upload_status: string
          uploaded_at: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          completed_at?: string | null
          created_at?: string
          discovered_at?: string
          email_message_id?: string | null
          email_status?: string
          emailed_at?: string | null
          error_details?: Json | null
          error_message?: string | null
          id?: string
          idempotency_key: string
          innovations_statement_id: number
          locked_at?: string | null
          locked_by?: string | null
          max_retries?: number
          next_retry_at?: string
          one_drive_drive_id?: string | null
          one_drive_item_id?: string | null
          one_drive_path?: string | null
          one_drive_url?: string | null
          pdf_bytes?: number | null
          pdf_filename?: string | null
          pdf_template_version?: string
          retry_count?: number
          skip_reason?: string | null
          statement_id?: number | null
          status?: string
          updated_at?: string
          upload_status?: string
          uploaded_at?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          completed_at?: string | null
          created_at?: string
          discovered_at?: string
          email_message_id?: string | null
          email_status?: string
          emailed_at?: string | null
          error_details?: Json | null
          error_message?: string | null
          id?: string
          idempotency_key?: string
          innovations_statement_id?: number
          locked_at?: string | null
          locked_by?: string | null
          max_retries?: number
          next_retry_at?: string
          one_drive_drive_id?: string | null
          one_drive_item_id?: string | null
          one_drive_path?: string | null
          one_drive_url?: string | null
          pdf_bytes?: number | null
          pdf_filename?: string | null
          pdf_template_version?: string
          retry_count?: number
          skip_reason?: string | null
          statement_id?: number | null
          status?: string
          updated_at?: string
          upload_status?: string
          uploaded_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "statement_document_jobs_statement_id_fkey"
            columns: ["statement_id"]
            isOneToOne: false
            referencedRelation: "statements"
            referencedColumns: ["id"]
          },
        ]
      }
      statement_lines: {
        Row: {
          amount: number | null
          created_at: string
          id: number
          innovations_statement_id: number
          innovations_statement_item_id: number
          invoice_id: number | null
          order_id: number | null
          order_type: number | null
          order_type_name: string | null
          patient: string | null
          payment_method: string | null
          post_date: string | null
          reference: string | null
          synced_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          created_at?: string
          id?: never
          innovations_statement_id: number
          innovations_statement_item_id: number
          invoice_id?: number | null
          order_id?: number | null
          order_type?: number | null
          order_type_name?: string | null
          patient?: string | null
          payment_method?: string | null
          post_date?: string | null
          reference?: string | null
          synced_at?: string
        }
        Update: {
          amount?: number | null
          created_at?: string
          id?: never
          innovations_statement_id?: number
          innovations_statement_item_id?: number
          invoice_id?: number | null
          order_id?: number | null
          order_type?: number | null
          order_type_name?: string | null
          patient?: string | null
          payment_method?: string | null
          post_date?: string | null
          reference?: string | null
          synced_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "statement_lines_innovations_statement_id_fkey"
            columns: ["innovations_statement_id"]
            isOneToOne: false
            referencedRelation: "statements"
            referencedColumns: ["innovations_statement_id"]
          },
        ]
      }
      statements: {
        Row: {
          account_number: string | null
          aging_amount_1: number | null
          aging_amount_2: number | null
          aging_amount_3: number | null
          aging_amount_4: number | null
          allowance: number | null
          closing_balance: number | null
          created_at: string
          customer_id: number | null
          discount: number | null
          due_date: string | null
          finance_charges: number | null
          from_date: string | null
          id: number
          innovations_customer_id: number
          innovations_emailed: boolean
          innovations_statement_id: number
          opening_balance: number | null
          payments: number | null
          portal_emailed_at: string | null
          printed: boolean
          statement_date: string | null
          status: number | null
          synced_at: string
          to_date: string | null
          transactions: number | null
          void: boolean
          volume_discount: number | null
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          aging_amount_1?: number | null
          aging_amount_2?: number | null
          aging_amount_3?: number | null
          aging_amount_4?: number | null
          allowance?: number | null
          closing_balance?: number | null
          created_at?: string
          customer_id?: number | null
          discount?: number | null
          due_date?: string | null
          finance_charges?: number | null
          from_date?: string | null
          id?: never
          innovations_customer_id: number
          innovations_emailed?: boolean
          innovations_statement_id: number
          opening_balance?: number | null
          payments?: number | null
          portal_emailed_at?: string | null
          printed?: boolean
          statement_date?: string | null
          status?: number | null
          synced_at?: string
          to_date?: string | null
          transactions?: number | null
          void?: boolean
          volume_discount?: number | null
        }
        Update: {
          account_number?: string | null
          aging_amount_1?: number | null
          aging_amount_2?: number | null
          aging_amount_3?: number | null
          aging_amount_4?: number | null
          allowance?: number | null
          closing_balance?: number | null
          created_at?: string
          customer_id?: number | null
          discount?: number | null
          due_date?: string | null
          finance_charges?: number | null
          from_date?: string | null
          id?: never
          innovations_customer_id?: number
          innovations_emailed?: boolean
          innovations_statement_id?: number
          opening_balance?: number | null
          payments?: number | null
          portal_emailed_at?: string | null
          printed?: boolean
          statement_date?: string | null
          status?: number | null
          synced_at?: string
          to_date?: string | null
          transactions?: number | null
          void?: boolean
          volume_discount?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "statements_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "statements_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "statements_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
        ]
      }
      stock_order_submissions: {
        Row: {
          account_id: number
          approved_at: string | null
          approved_by: string | null
          attempts: number
          auto_transmit: boolean
          claimed_at: string | null
          created_at: string
          created_by: string | null
          dispatch_provider: string
          docstudio_document_id: string | null
          filename: string | null
          gatekeeper_order_id: number
          id: string
          lab_status: string | null
          lab_status_at: string | null
          lab_status_detail: string | null
          last_error: string | null
          order_id: string | null
          order_reference: string | null
          payload: NonNullable<Json>
          po_number: string | null
          quote_id: string | null
          receipt: Json | null
          released_at: string | null
          status: string
          transport: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id: number
          approved_at?: string | null
          approved_by?: string | null
          attempts?: number
          auto_transmit?: boolean
          claimed_at?: string | null
          created_at?: string
          created_by?: string | null
          dispatch_provider?: string
          docstudio_document_id?: string | null
          filename?: string | null
          gatekeeper_order_id?: number
          id?: string
          lab_status?: string | null
          lab_status_at?: string | null
          lab_status_detail?: string | null
          last_error?: string | null
          order_id?: string | null
          order_reference?: string | null
          payload?: NonNullable<Json>
          po_number?: string | null
          quote_id?: string | null
          receipt?: Json | null
          released_at?: string | null
          status?: string
          transport?: string | null
          updated_at?: string
        }
        Update: {
          account_id?: number
          approved_at?: string | null
          approved_by?: string | null
          attempts?: number
          auto_transmit?: boolean
          claimed_at?: string | null
          created_at?: string
          created_by?: string | null
          dispatch_provider?: string
          docstudio_document_id?: string | null
          filename?: string | null
          gatekeeper_order_id?: number
          id?: string
          lab_status?: string | null
          lab_status_at?: string | null
          lab_status_detail?: string | null
          last_error?: string | null
          order_id?: string | null
          order_reference?: string | null
          payload?: NonNullable<Json>
          po_number?: string | null
          quote_id?: string | null
          receipt?: Json | null
          released_at?: string | null
          status?: string
          transport?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_order_submissions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "stock_order_submissions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_order_submissions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
          {
            foreignKeyName: "stock_order_submissions_docstudio_document_id_fkey"
            columns: ["docstudio_document_id"]
            isOneToOne: false
            referencedRelation: "docstudio_billing_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_order_submissions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_order_submissions_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_order_submissions_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes_customer"
            referencedColumns: ["id"]
          },
        ]
      }
      store_product_media: {
        Row: {
          created_at: string
          id: string
          image_url: string
          is_active: boolean
          product_id: string
          product_type: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url: string
          is_active?: boolean
          product_id: string
          product_type: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string
          is_active?: boolean
          product_id?: string
          product_type?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      store_product_overrides: {
        Row: {
          created_at: string
          id: string
          is_published: boolean | null
          is_vat_taxable: boolean
          product_id: string
          product_type: string
          quantity_label: string | null
          updated_at: string
          website_badges: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_published?: boolean | null
          is_vat_taxable?: boolean
          product_id: string
          product_type: string
          quantity_label?: string | null
          updated_at?: string
          website_badges?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          id?: string
          is_published?: boolean | null
          is_vat_taxable?: boolean
          product_id?: string
          product_type?: string
          quantity_label?: string | null
          updated_at?: string
          website_badges?: NonNullable<Json>
        }
        Relationships: []
      }
      store_product_variant_settings: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          created_by: string | null
          id: string
          opc_template: string | null
          product_id: string
          product_type: string
          sku_template: string | null
          updated_at: string
          updated_by: string | null
          variant_mode: Database["public"]["Enums"]["store_variant_mode"]
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          id?: string
          opc_template?: string | null
          product_id: string
          product_type: string
          sku_template?: string | null
          updated_at?: string
          updated_by?: string | null
          variant_mode?: Database["public"]["Enums"]["store_variant_mode"]
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          id?: string
          opc_template?: string | null
          product_id?: string
          product_type?: string
          sku_template?: string | null
          updated_at?: string
          updated_by?: string | null
          variant_mode?: Database["public"]["Enums"]["store_variant_mode"]
        }
        Relationships: []
      }
      store_product_variants: {
        Row: {
          allow_backorder: boolean
          attributes: NonNullable<Json>
          cost: number | null
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          low_stock_threshold: number
          metadata: NonNullable<Json>
          opc_code: string | null
          price: number
          product_id: string
          product_type: string
          reserved_qty: number
          sku: string | null
          sort_order: number
          stock_qty: number
          title: string
          updated_at: string
          updated_by: string | null
          variant_key: string
        }
        ComputedFields: never
        Insert: {
          allow_backorder?: boolean
          attributes?: NonNullable<Json>
          cost?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          low_stock_threshold?: number
          metadata?: NonNullable<Json>
          opc_code?: string | null
          price?: number
          product_id: string
          product_type: string
          reserved_qty?: number
          sku?: string | null
          sort_order?: number
          stock_qty?: number
          title: string
          updated_at?: string
          updated_by?: string | null
          variant_key: string
        }
        Update: {
          allow_backorder?: boolean
          attributes?: NonNullable<Json>
          cost?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          low_stock_threshold?: number
          metadata?: NonNullable<Json>
          opc_code?: string | null
          price?: number
          product_id?: string
          product_type?: string
          reserved_qty?: number
          sku?: string | null
          sort_order?: number
          stock_qty?: number
          title?: string
          updated_at?: string
          updated_by?: string | null
          variant_key?: string
        }
        Relationships: []
      }
      store_variant_audit_logs: {
        Row: {
          action: string
          actor_user_id: string | null
          after_state: Json | null
          before_state: Json | null
          created_at: string
          id: string
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id?: string | null
          after_state?: Json | null
          before_state?: Json | null
          created_at?: string
          id?: string
          variant_id?: string | null
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          after_state?: Json | null
          before_state?: Json | null
          created_at?: string
          id?: string
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "store_variant_audit_logs_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "store_product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "store_variant_audit_logs_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "store_product_variants_public"
            referencedColumns: ["id"]
          },
        ]
      }
      suppliers: {
        Row: {
          abbrev: string
          code: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      supplies: {
        Row: {
          base_price: number
          bb_item: boolean
          bin: string
          brand_id: string | null
          category: string
          created_at: string
          currency: string
          description: string
          detail: string
          duty_added: boolean
          id: string
          image_url: string | null
          innovations_misc_item_id: number | null
          inventory_qty: number | null
          is_active: boolean
          labour_added: boolean
          last_synced_at: string | null
          name: string
          notes: string | null
          preferred: boolean
          quantity_per_unit: number
          sell_price: number
          show_in_pricelist: boolean
          show_on_website: boolean
          sku: string | null
          source: string
          stk_wspl: boolean
          stocked: boolean
          supplier_id: string | null
          unit: string
          updated_at: string
          vat_paid: boolean
        }
        ComputedFields: never
        Insert: {
          base_price?: number
          bb_item?: boolean
          bin?: string
          brand_id?: string | null
          category?: string
          created_at?: string
          currency?: string
          description?: string
          detail?: string
          duty_added?: boolean
          id?: string
          image_url?: string | null
          innovations_misc_item_id?: number | null
          inventory_qty?: number | null
          is_active?: boolean
          labour_added?: boolean
          last_synced_at?: string | null
          name: string
          notes?: string | null
          preferred?: boolean
          quantity_per_unit?: number
          sell_price?: number
          show_in_pricelist?: boolean
          show_on_website?: boolean
          sku?: string | null
          source?: string
          stk_wspl?: boolean
          stocked?: boolean
          supplier_id?: string | null
          unit?: string
          updated_at?: string
          vat_paid?: boolean
        }
        Update: {
          base_price?: number
          bb_item?: boolean
          bin?: string
          brand_id?: string | null
          category?: string
          created_at?: string
          currency?: string
          description?: string
          detail?: string
          duty_added?: boolean
          id?: string
          image_url?: string | null
          innovations_misc_item_id?: number | null
          inventory_qty?: number | null
          is_active?: boolean
          labour_added?: boolean
          last_synced_at?: string | null
          name?: string
          notes?: string | null
          preferred?: boolean
          quantity_per_unit?: number
          sell_price?: number
          show_in_pricelist?: boolean
          show_on_website?: boolean
          sku?: string | null
          source?: string
          stk_wspl?: boolean
          stocked?: boolean
          supplier_id?: string | null
          unit?: string
          updated_at?: string
          vat_paid?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "supplies_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplies_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      supply_categories: {
        Row: {
          abbrev: string
          code: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          abbrev?: string
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      user_currency_preferences: {
        Row: {
          currency_code: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          currency_code: string
          updated_at?: string
          user_id: string
        }
        Update: {
          currency_code?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_launcher_pins: {
        Row: {
          created_at: string
          route: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          route: string
          user_id: string
        }
        Update: {
          created_at?: string
          route?: string
          user_id?: string
        }
        Relationships: []
      }
      user_presence: {
        Row: {
          availability_mode: string
          last_heartbeat_at: string
          last_seen_at: string
          role_scope: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          availability_mode?: string
          last_heartbeat_at?: string
          last_seen_at?: string
          role_scope?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          availability_mode?: string
          last_heartbeat_at?: string
          last_seen_at?: string
          role_scope?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_price_overrides: {
        Row: {
          created_at: string
          currency_code: string
          custom_price: number
          id: string
          row_key: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency_code?: string
          custom_price: number
          id?: string
          row_key: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          currency_code?: string
          custom_price?: number
          id?: string
          row_key?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_tour_progress: {
        Row: {
          completed_at: string | null
          last_step: number | null
          seen_at: string | null
          tour_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          last_step?: number | null
          seen_at?: string | null
          tour_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          last_step?: number | null
          seen_at?: string | null
          tour_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      walk_in_payment_settings: {
        Row: {
          claim_code_ttl_minutes: number
          email_link_ttl_hours: number
          id: boolean
          self_serve_enabled: boolean
          self_serve_max_amount: number
          self_serve_min_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          claim_code_ttl_minutes?: number
          email_link_ttl_hours?: number
          id?: boolean
          self_serve_enabled?: boolean
          self_serve_max_amount?: number
          self_serve_min_amount?: number
          updated_at?: string
        }
        Update: {
          claim_code_ttl_minutes?: number
          email_link_ttl_hours?: number
          id?: boolean
          self_serve_enabled?: boolean
          self_serve_max_amount?: number
          self_serve_min_amount?: number
          updated_at?: string
        }
        Relationships: []
      }
      walk_in_payments: {
        Row: {
          amount: number
          card_brand: string | null
          card_last4: string | null
          claim_attempts: number
          claim_code_hash: string | null
          contact_id: string | null
          created_at: string
          created_by: string | null
          currency: string
          customer_email: string | null
          customer_name: string
          gateway_fail_rc: string | null
          gateway_oid: string | null
          gateway_response_code: string | null
          gateway_transaction_id: string | null
          id: string
          link_expires_at: string | null
          link_token_hash: string | null
          matched_at: string | null
          matched_by: string | null
          needs_matching: boolean
          order_reference: string | null
          origin: string
          paid_at: string | null
          payment_reference: string
          provider: string
          published_at: string | null
          reason: string | null
          status: string
          token_used_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          card_brand?: string | null
          card_last4?: string | null
          claim_attempts?: number
          claim_code_hash?: string | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_email?: string | null
          customer_name: string
          gateway_fail_rc?: string | null
          gateway_oid?: string | null
          gateway_response_code?: string | null
          gateway_transaction_id?: string | null
          id?: string
          link_expires_at?: string | null
          link_token_hash?: string | null
          matched_at?: string | null
          matched_by?: string | null
          needs_matching?: boolean
          order_reference?: string | null
          origin?: string
          paid_at?: string | null
          payment_reference: string
          provider?: string
          published_at?: string | null
          reason?: string | null
          status?: string
          token_used_at?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          card_brand?: string | null
          card_last4?: string | null
          claim_attempts?: number
          claim_code_hash?: string | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_email?: string | null
          customer_name?: string
          gateway_fail_rc?: string | null
          gateway_oid?: string | null
          gateway_response_code?: string | null
          gateway_transaction_id?: string | null
          id?: string
          link_expires_at?: string | null
          link_token_hash?: string | null
          matched_at?: string | null
          matched_by?: string | null
          needs_matching?: boolean
          order_reference?: string | null
          origin?: string
          paid_at?: string | null
          payment_reference?: string
          provider?: string
          published_at?: string | null
          reason?: string | null
          status?: string
          token_used_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "walk_in_payments_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "walk_in_payments_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      website_analytics_pageviews: {
        Row: {
          device_type: string
          id: number
          occurred_at: string
          pathname: string
          referrer_host: string
          session_id: string
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          device_type?: string
          id?: number
          occurred_at?: string
          pathname: string
          referrer_host?: string
          session_id: string
          visitor_id: string
        }
        Update: {
          device_type?: string
          id?: number
          occurred_at?: string
          pathname?: string
          referrer_host?: string
          session_id?: string
          visitor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "website_analytics_pageviews_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "website_analytics_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      website_analytics_sessions: {
        Row: {
          created_at: string
          device_type: string
          duration_seconds: number
          engaged: boolean
          id: string
          is_returning_visitor: boolean
          landing_path: string
          last_seen_at: string
          pageview_count: number
          referrer_host: string
          started_at: string
          updated_at: string
          user_agent: string | null
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_type?: string
          duration_seconds?: number
          engaged?: boolean
          id?: string
          is_returning_visitor?: boolean
          landing_path?: string
          last_seen_at?: string
          pageview_count?: number
          referrer_host?: string
          started_at?: string
          updated_at?: string
          user_agent?: string | null
          visitor_id: string
        }
        Update: {
          created_at?: string
          device_type?: string
          duration_seconds?: number
          engaged?: boolean
          id?: string
          is_returning_visitor?: boolean
          landing_path?: string
          last_seen_at?: string
          pageview_count?: number
          referrer_host?: string
          started_at?: string
          updated_at?: string
          user_agent?: string | null
          visitor_id?: string
        }
        Relationships: []
      }
      website_analytics_web_vitals: {
        Row: {
          device_type: string
          id: number
          metric_delta: number
          metric_id: string
          metric_name: string
          metric_rating: string
          metric_value: number
          occurred_at: string
          pathname: string
          session_id: string
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          device_type?: string
          id?: number
          metric_delta?: number
          metric_id: string
          metric_name: string
          metric_rating?: string
          metric_value: number
          occurred_at?: string
          pathname: string
          session_id: string
          visitor_id: string
        }
        Update: {
          device_type?: string
          id?: number
          metric_delta?: number
          metric_id?: string
          metric_name?: string
          metric_rating?: string
          metric_value?: number
          occurred_at?: string
          pathname?: string
          session_id?: string
          visitor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "website_analytics_web_vitals_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "website_analytics_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      website_features: {
        Row: {
          description: string | null
          enabled: boolean
          key: string
          label: string
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          enabled?: boolean
          key: string
          label: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          description?: string | null
          enabled?: boolean
          key?: string
          label?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      whatsapp_messages: {
        Row: {
          body: string
          contact_id: string | null
          created_at: string
          direction: string
          error: string | null
          id: string
          sent_by: string
          sent_by_name: string | null
          status: string
          to_phone: string
          wa_message_id: string | null
        }
        ComputedFields: never
        Insert: {
          body: string
          contact_id?: string | null
          created_at?: string
          direction?: string
          error?: string | null
          id?: string
          sent_by: string
          sent_by_name?: string | null
          status: string
          to_phone: string
          wa_message_id?: string | null
        }
        Update: {
          body?: string
          contact_id?: string | null
          created_at?: string
          direction?: string
          error?: string | null
          id?: string
          sent_by?: string
          sent_by_name?: string | null
          status?: string
          to_phone?: string
          wa_message_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_messages_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_messages_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_order_health"
            referencedColumns: ["contact_id"]
          },
        ]
      }
      wholesale_inquiries: {
        Row: {
          business_name: string
          business_type: string
          comments: string | null
          contact_name: string
          created_at: string
          email: string
          id: string
          location: string | null
          monthly_volume: string | null
          phone: string | null
          referral_source: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          business_name: string
          business_type?: string
          comments?: string | null
          contact_name: string
          created_at?: string
          email: string
          id?: string
          location?: string | null
          monthly_volume?: string | null
          phone?: string | null
          referral_source?: string | null
          status?: string
        }
        Update: {
          business_name?: string
          business_type?: string
          comments?: string | null
          contact_name?: string
          created_at?: string
          email?: string
          id?: string
          location?: string | null
          monthly_volume?: string | null
          phone?: string | null
          referral_source?: string | null
          status?: string
        }
        Relationships: []
      }
      wiki_headings: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          parent_id: string | null
          slug: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          parent_id?: string | null
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          parent_id?: string | null
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wiki_headings_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "wiki_headings"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      addons_public: {
        Row: {
          auto_rule: Json | null
          category: string | null
          created_at: string | null
          description: string | null
          id: string | null
          is_active: boolean | null
          is_auto: boolean | null
          name: string | null
          price: number | null
          show_on_website: boolean | null
          sku: string | null
          sort_order: number | null
          supplier_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          auto_rule?: Json | null
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string | null
          is_active?: boolean | null
          is_auto?: boolean | null
          name?: string | null
          price?: number | null
          show_on_website?: boolean | null
          sku?: string | null
          sort_order?: number | null
          supplier_id?: string | null
          updated_at?: string | null
        }
        Update: {
          auto_rule?: Json | null
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string | null
          is_active?: boolean | null
          is_auto?: boolean | null
          name?: string | null
          price?: number | null
          show_on_website?: boolean | null
          sku?: string | null
          sort_order?: number | null
          supplier_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "addons_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_spend_daily: {
        Row: {
          charge_usd: number | null
          day: string | null
          function_name: string | null
          input_tokens: number | null
          output_tokens: number | null
          product: string | null
          provider: string | null
          requests: number | null
          successful_requests: number | null
          units: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      balances_public: {
        Row: {
          account_number: string | null
          credit_limit: number | null
          current_balance: number | null
          customer_id: number | null
          last_payment_amount: number | null
          last_payment_date: string | null
          last_statement_amount: number | null
          last_statement_date: string | null
          synced_at: string | null
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          credit_limit?: number | null
          current_balance?: number | null
          customer_id?: number | null
          last_payment_amount?: number | null
          last_payment_date?: string | null
          last_statement_amount?: number | null
          last_statement_date?: string | null
          synced_at?: string | null
        }
        Update: {
          account_number?: string | null
          credit_limit?: number | null
          current_balance?: number | null
          customer_id?: number | null
          last_payment_amount?: number | null
          last_payment_date?: string | null
          last_statement_amount?: number | null
          last_statement_date?: string | null
          synced_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "balances_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "balances_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "balances_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
        ]
      }
      catalog_live: {
        Row: {
          category: string | null
          cost: number | null
          created_at: string | null
          currency: string | null
          id: string | null
          is_active: boolean | null
          lenstype: string | null
          material: string | null
          mftype: string | null
          name: string | null
          product_id: string | null
          product_type: string | null
          sell_price: number | null
          sku: string | null
          supplier_id: string | null
          supplier_name: string | null
          updated_at: string | null
          web_enabled: boolean | null
          wspl_enabled: boolean | null
        }
        ComputedFields: never
        Relationships: []
      }
      crm_funnel_summary: {
        Row: {
          avg_days_in_stage: number | null
          contacts: number | null
          entered_last_30_days: number | null
          pipeline: string | null
          stage: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "contacts_pipeline_fkey"
            columns: ["pipeline"]
            isOneToOne: false
            referencedRelation: "crm_pipelines"
            referencedColumns: ["key"]
          },
        ]
      }
      customer_account_number_duplicates: {
        Row: {
          account_number: string | null
          customer_contact_ids: string[] | null
          customer_ids: number[] | null
          customer_is_erp: boolean[] | null
          customer_names: string[] | null
          duplicate_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      customer_order_health: {
        Row: {
          avg_gap_days: number | null
          contact_id: string | null
          health: string | null
          last_order_date: string | null
          name: string | null
          orders_last_30_days: number | null
          pipeline: string | null
          quiet_days: number | null
          stage: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "contacts_pipeline_fkey"
            columns: ["pipeline"]
            isOneToOne: false
            referencedRelation: "crm_pipelines"
            referencedColumns: ["key"]
          },
        ]
      }
      customer_payment_profile_public: {
        Row: {
          account_number: string | null
          customer_id: number | null
          default_payment_type: number | null
          eft_institution_name: string | null
          name: string | null
          pay_by_card: boolean | null
          pay_by_eft: boolean | null
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          customer_id?: number | null
          default_payment_type?: number | null
          eft_institution_name?: string | null
          name?: string | null
          pay_by_card?: boolean | null
          pay_by_eft?: boolean | null
        }
        Update: {
          account_number?: string | null
          customer_id?: number | null
          default_payment_type?: number | null
          eft_institution_name?: string | null
          name?: string | null
          pay_by_card?: boolean | null
          pay_by_eft?: boolean | null
        }
        Relationships: []
      }
      inn_lens_active_full_path: {
        Row: {
          alias_count: number | null
          group_num: number | null
          lens_option_id: number | null
          lens_type_name: string | null
          lens_type_num: number | null
          material_group_name: string | null
          material_name: string | null
          material_num: number | null
          mf_num: number | null
          mf_type_name: string | null
          option_name: string | null
          option_num: number | null
          path_code: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      inn_lens_path_status: {
        Row: {
          first_failing_level: string | null
          first_failing_reason: string | null
          group_num: number | null
          group_state: string | null
          has_missing_ancestor: boolean | null
          lens_option_id: number | null
          lens_type_name: string | null
          lens_type_num: number | null
          lens_type_state: string | null
          material_group_name: string | null
          material_name: string | null
          material_num: number | null
          material_state: string | null
          mf_num: number | null
          mf_type_name: string | null
          mf_type_state: string | null
          on_full_path: boolean | null
          option_name: string | null
          option_num: number | null
          option_only_on: boolean | null
          option_state: string | null
          path_code: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      inn_lens_path_summary: {
        Row: {
          metric: string | null
          n: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      inn_recon_price_vs_website: {
        Row: {
          alias: string | null
          allocation_id: number | null
          category: string | null
          diff_vs_max_bbd: number | null
          diff_vs_min_bbd: number | null
          inn_max_per_eye_bbd: number | null
          inn_min_per_eye_bbd: number | null
          inn_price_list_id: number | null
          inn_price_list_name: string | null
          inn_price_rows: number | null
          lens_id: string | null
          lens_name: string | null
          lens_option_id: number | null
          material_index: string | null
          option_on_full_path: boolean | null
          path_code: string | null
          pricelist_version_id: number | null
          status: string | null
          treatment_type: string | null
          version_name: string | null
          website_pair_bbd: number | null
          website_per_eye_bbd: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "lens_alias_map_innovations_alias_fkey"
            columns: ["alias"]
            isOneToOne: false
            referencedRelation: "innovations_lens_aliases"
            referencedColumns: ["alias"]
          },
          {
            foreignKeyName: "matrix_allocations_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "inn_recon_website_lens_off"
            referencedColumns: ["lens_id"]
          },
          {
            foreignKeyName: "matrix_allocations_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matrix_allocations_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matrix_allocations_pricelist_version_id_fkey"
            columns: ["pricelist_version_id"]
            isOneToOne: false
            referencedRelation: "pricelist_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      inn_recon_primary_alias: {
        Row: {
          alias: string | null
          lens_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "lens_alias_map_innovations_alias_fkey"
            columns: ["alias"]
            isOneToOne: false
            referencedRelation: "innovations_lens_aliases"
            referencedColumns: ["alias"]
          },
          {
            foreignKeyName: "lens_alias_map_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "inn_recon_website_lens_off"
            referencedColumns: ["lens_id"]
          },
          {
            foreignKeyName: "lens_alias_map_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lens_alias_map_lens_id_fkey"
            columns: ["lens_id"]
            isOneToOne: false
            referencedRelation: "lenses_public"
            referencedColumns: ["id"]
          },
        ]
      }
      inn_recon_stale_cost_lists: {
        Row: {
          currency_id: number | null
          flag: string | null
          lab_count: number | null
          labs: string | null
          list_updated: string | null
          n_items: number | null
          n_items_before_2022: number | null
          newest_item_updated: string | null
          oldest_item_updated: string | null
          price_list_id: number | null
          price_list_name: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      inn_recon_website_lens_off: {
        Row: {
          alias: string | null
          first_failing_level: string | null
          first_failing_reason: string | null
          group_state: string | null
          innovations_option_name: string | null
          lens_id: string | null
          lens_name: string | null
          lens_option_id: number | null
          lens_type_state: string | null
          material_state: string | null
          mf_type_state: string | null
          option_state: string | null
          path_code: string | null
          reason: string | null
          show_in_pricelist: boolean | null
          show_in_ws_pricelist: boolean | null
          show_on_website: boolean | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "lens_alias_map_innovations_alias_fkey"
            columns: ["alias"]
            isOneToOne: false
            referencedRelation: "innovations_lens_aliases"
            referencedColumns: ["alias"]
          },
        ]
      }
      inn_recon_zero_cost_lens_lines: {
        Row: {
          charged_unsuppressed: boolean | null
          cost_price: number | null
          customer_id: number | null
          description: string | null
          invoice_id: number | null
          invoice_line_id: number | null
          invoice_price: number | null
          invoice_time: string | null
          package_id: number | null
          price_group_id: number | null
          price_list_id: number | null
          price_list_name: string | null
          price_list_price: number | null
          quantity: number | null
          reference_order_id: number | null
          sku: string | null
          suppressed: boolean | null
        }
        ComputedFields: never
        Insert: {
          charged_unsuppressed?: never
          cost_price?: number | null
          customer_id?: number | null
          description?: string | null
          invoice_id?: number | null
          invoice_line_id?: number | null
          invoice_price?: number | null
          invoice_time?: string | null
          package_id?: number | null
          price_group_id?: number | null
          price_list_id?: number | null
          price_list_name?: string | null
          price_list_price?: number | null
          quantity?: number | null
          reference_order_id?: number | null
          sku?: string | null
          suppressed?: boolean | null
        }
        Update: {
          charged_unsuppressed?: never
          cost_price?: number | null
          customer_id?: number | null
          description?: string | null
          invoice_id?: number | null
          invoice_line_id?: number | null
          invoice_price?: number | null
          invoice_time?: string | null
          package_id?: number | null
          price_group_id?: number | null
          price_list_id?: number | null
          price_list_name?: string | null
          price_list_price?: number | null
          quantity?: number | null
          reference_order_id?: number | null
          sku?: string | null
          suppressed?: boolean | null
        }
        Relationships: []
      }
      inn_recon_zero_cost_lens_summary: {
        Row: {
          invoice_month: string | null
          price_list_id: number | null
          price_list_name: string | null
          revenue_on_zero_cost_lines: number | null
          zero_cost_lines: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      innovations_sync_freshness: {
        Row: {
          age: string | null
          entity: string | null
          is_stale: boolean | null
          last_attempt_at: string | null
          last_delivered_at: string | null
          last_status: string | null
          max_age: string | null
          tier: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      integration_health_metrics_dashboard: {
        Row: {
          error_rate: number | null
          integration_connection_id: string | null
          lag_behind_source_seconds: number | null
          last_successful_run_at: string | null
          provider: string | null
          records_processed_per_run: number | null
          tenant_key: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      lenses_public: {
        Row: {
          id: string | null
          is_active: boolean | null
          lenstype_id: string | null
          material_id: string | null
          mftype_id: string | null
          name: string | null
          notes: string | null
          sell_price: number | null
          show_on_website: boolean | null
        }
        ComputedFields: never
        Insert: {
          id?: string | null
          is_active?: boolean | null
          lenstype_id?: string | null
          material_id?: string | null
          mftype_id?: string | null
          name?: string | null
          notes?: string | null
          sell_price?: number | null
          show_on_website?: boolean | null
        }
        Update: {
          id?: string | null
          is_active?: boolean | null
          lenstype_id?: string | null
          material_id?: string | null
          mftype_id?: string | null
          name?: string | null
          notes?: string | null
          sell_price?: number | null
          show_on_website?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "lenses_lenstype_id_fkey"
            columns: ["lenstype_id"]
            isOneToOne: false
            referencedRelation: "lenstypes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lenses_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lenses_mftype_id_fkey"
            columns: ["mftype_id"]
            isOneToOne: false
            referencedRelation: "mftypes"
            referencedColumns: ["id"]
          },
        ]
      }
      nps_score_summary: {
        Row: {
          detractors: number | null
          nps_score: number | null
          passives: number | null
          promoters: number | null
          total_responses: number | null
          trigger_context: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      pricelist_variance: {
        Row: {
          custom_price: number | null
          customer_id: number | null
          delta: number | null
          item_ref: string | null
          master_price: number | null
          pct: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "pricelist_lines_item_ref_fkey"
            columns: ["item_ref"]
            isOneToOne: false
            referencedRelation: "pricing_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pricelists_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "pricelists_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pricelists_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
        ]
      }
      quote_lines_customer: {
        Row: {
          created_at: string | null
          description_override: string | null
          group_key: string | null
          id: string | null
          item_name: string | null
          line_note: string | null
          line_type: string | null
          parent_line_id: string | null
          product_id: string | null
          qty: number | null
          quote_id: string | null
          sku: string | null
          sort_order: number | null
          unit_sell_price_bbd: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description_override?: string | null
          group_key?: string | null
          id?: string | null
          item_name?: string | null
          line_note?: string | null
          line_type?: string | null
          parent_line_id?: string | null
          product_id?: string | null
          qty?: number | null
          quote_id?: string | null
          sku?: string | null
          sort_order?: number | null
          unit_sell_price_bbd?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description_override?: string | null
          group_key?: string | null
          id?: string | null
          item_name?: string | null
          line_note?: string | null
          line_type?: string | null
          parent_line_id?: string | null
          product_id?: string | null
          qty?: number | null
          quote_id?: string | null
          sku?: string | null
          sort_order?: number | null
          unit_sell_price_bbd?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quote_lines_parent_line_id_fkey"
            columns: ["parent_line_id"]
            isOneToOne: false
            referencedRelation: "quote_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quote_lines_parent_line_id_fkey"
            columns: ["parent_line_id"]
            isOneToOne: false
            referencedRelation: "quote_lines_customer"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quote_lines_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quote_lines_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes_customer"
            referencedColumns: ["id"]
          },
        ]
      }
      quotes_customer: {
        Row: {
          account_id: number | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string | null
          created_by: string | null
          currency: string | null
          customer_name: string | null
          grand_total: number | null
          helpdesk_ticket_id: string | null
          id: string | null
          lead_time_days: number | null
          notes_customer: string | null
          quote_number: string | null
          quote_type: string | null
          status: string | null
          subtotal_sell: number | null
          updated_at: string | null
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          account_id?: number | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          customer_name?: string | null
          grand_total?: number | null
          helpdesk_ticket_id?: string | null
          id?: string | null
          lead_time_days?: number | null
          notes_customer?: string | null
          quote_number?: string | null
          quote_type?: string | null
          status?: string | null
          subtotal_sell?: number | null
          updated_at?: string | null
          valid_until?: string | null
        }
        Update: {
          account_id?: number | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          customer_name?: string | null
          grand_total?: number | null
          helpdesk_ticket_id?: string | null
          id?: string | null
          lead_time_days?: number | null
          notes_customer?: string | null
          quote_number?: string | null
          quote_type?: string | null
          status?: string | null
          subtotal_sell?: number | null
          updated_at?: string | null
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quotes_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "quotes_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotes_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
          {
            foreignKeyName: "quotes_helpdesk_ticket_id_fkey"
            columns: ["helpdesk_ticket_id"]
            isOneToOne: false
            referencedRelation: "helpdesk_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      scotia_payment_activity: {
        Row: {
          account_name: string | null
          account_number: string | null
          amount: number | null
          currency: string | null
          occurred_at: string | null
          payment_reference: string | null
          status: string | null
          transaction_type: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      statement_lines_public: {
        Row: {
          account_number: string | null
          amount: number | null
          customer_id: number | null
          id: number | null
          invoice_id: number | null
          order_type: number | null
          patient: string | null
          post_date: string | null
          reference: string | null
          statement_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "statements_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "statements_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "statements_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
        ]
      }
      statements_public: {
        Row: {
          account_number: string | null
          closing_balance: number | null
          customer_id: number | null
          discount: number | null
          due_date: string | null
          finance_charges: number | null
          id: string | null
          innovations_emailed: boolean | null
          opening_balance: number | null
          payments: number | null
          period_end: string | null
          period_start: string | null
          portal_emailed_at: string | null
          printed: boolean | null
          status: number | null
          synced_at: string | null
          void: boolean | null
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          closing_balance?: number | null
          customer_id?: number | null
          discount?: number | null
          due_date?: string | null
          finance_charges?: number | null
          id?: never
          innovations_emailed?: boolean | null
          opening_balance?: number | null
          payments?: number | null
          period_end?: string | null
          period_start?: string | null
          portal_emailed_at?: string | null
          printed?: boolean | null
          status?: number | null
          synced_at?: string | null
          void?: boolean | null
        }
        Update: {
          account_number?: string | null
          closing_balance?: number | null
          customer_id?: number | null
          discount?: number | null
          due_date?: string | null
          finance_charges?: number | null
          id?: never
          innovations_emailed?: boolean | null
          opening_balance?: number | null
          payments?: number | null
          period_end?: string | null
          period_start?: string | null
          portal_emailed_at?: string | null
          printed?: boolean | null
          status?: number | null
          synced_at?: string | null
          void?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "statements_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_payment_profile_public"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "statements_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "statements_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "stock_lens_eligible_accounts"
            referencedColumns: ["account_id"]
          },
        ]
      }
      stock_lens_eligible_accounts: {
        Row: {
          account_id: number | null
          pricelist_version_id: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "customers_assigned_pricelist_id_fkey"
            columns: ["pricelist_version_id"]
            isOneToOne: false
            referencedRelation: "pricelist_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      store_product_variant_summary: {
        Row: {
          active_variants: number | null
          low_stock_variants: number | null
          max_price: number | null
          min_price: number | null
          product_id: string | null
          product_type: string | null
          total_variants: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      store_product_variants_public: {
        Row: {
          attributes: Json | null
          id: string | null
          low_stock_threshold: number | null
          metadata: Json | null
          opc_code: string | null
          price: number | null
          product_id: string | null
          product_type: string | null
          sku: string | null
          stock_qty: number | null
          title: string | null
          variant_key: string | null
        }
        ComputedFields: never
        Insert: {
          attributes?: Json | null
          id?: string | null
          low_stock_threshold?: number | null
          metadata?: Json | null
          opc_code?: string | null
          price?: number | null
          product_id?: string | null
          product_type?: string | null
          sku?: string | null
          stock_qty?: number | null
          title?: string | null
          variant_key?: string | null
        }
        Update: {
          attributes?: Json | null
          id?: string | null
          low_stock_threshold?: number | null
          metadata?: Json | null
          opc_code?: string | null
          price?: number | null
          product_id?: string | null
          product_type?: string | null
          sku?: string | null
          stock_qty?: number | null
          title?: string | null
          variant_key?: string | null
        }
        Relationships: []
      }
      supplies_public: {
        Row: {
          category: string | null
          description: string | null
          id: string | null
          image_url: string | null
          name: string | null
          quantity_per_unit: number | null
          sell_price: number | null
          unit: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          description?: string | null
          id?: string | null
          image_url?: string | null
          name?: string | null
          quantity_per_unit?: number | null
          sell_price?: number | null
          unit?: string | null
        }
        Update: {
          category?: string | null
          description?: string | null
          id?: string | null
          image_url?: string | null
          name?: string | null
          quantity_per_unit?: number | null
          sell_price?: number | null
          unit?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      _checkout_price_floors: { Args: { p_user_id: string }; Returns: Json }
      _checkout_validate_item_prices: {
        Args: { p_items: Json; p_user_id: string }
        Returns: undefined
      }
      _price_stock_order_items: {
        Args: { p_items: Json; p_pricelist_version_id: number }
        Returns: {
          order_total: number
          priced_items: Json
        }[]
      }
      _rx_lens_price_cell: {
        Args: {
          p_color_description: string
          p_mf_type: string
          p_pricing_key: string
          p_style_description: string
        }
        Returns: Record<string, unknown>
      }
      _rx_order_server_price: { Args: { p_quote_id: string }; Returns: Json }
      _store_cart_product_id: {
        Args: { p_product_id: string; p_product_type: string }
        Returns: number
      }
      add_variant_items_to_cart: {
        Args: { p_items: Json; p_target_user_id?: string }
        Returns: number
      }
      api_get_or_create_catalog_draft: {
        Args: { p_api_key_id: string }
        Returns: number
      }
      apply_contact_enrichment: {
        Args: { p_contact_id: string; p_finding_ids: string[] }
        Returns: number
      }
      approve_depreciation_run: {
        Args: { _run_id: string }
        Returns: undefined
      }
      approve_payroll_run: { Args: { _run_id: string }; Returns: undefined }
      approve_pending_payment: {
        Args: { p_order_id: string }
        Returns: undefined
      }
      approve_rx_submission: {
        Args: { p_dispatch_provider?: string; p_id: string }
        Returns: undefined
      }
      assign_customer_account_number: {
        Args: { p_account_number: string; p_customer_id: number }
        Returns: {
          account_number: string
          conflict_account_number: string
          conflict_customer_id: number
          conflict_customer_name: string
          customer_id: number
          message: string
          ok: boolean
          status: string
        }[]
      }
      atlas_open_shared_page: { Args: { p_token: string }; Returns: Json }
      atlas_personal_can_edit: { Args: { p_article: string }; Returns: boolean }
      atlas_personal_can_read: { Args: { p_article: string }; Returns: boolean }
      atlas_personal_owner: { Args: { p_article: string }; Returns: boolean }
      atlas_set_page_sharing: {
        Args: { p_enabled: boolean; p_page_id: string }
        Returns: Json
      }
      audit_product_cost_rls: {
        Args: Record<PropertyKey, never>
        Returns: {
          issue: string
          object_name: string
          object_type: string
        }[]
      }
      begin_gatekeeper_status_pull: {
        Args: { p_force?: boolean }
        Returns: boolean
      }
      begin_order_extra_invoice_payment: {
        Args: { p_invoice_id: string }
        Returns: string
      }
      build_rx_submission_payload: {
        Args: { p_quote_id: string }
        Returns: Json
      }
      bulk_toggle_anchor_exclusion: {
        Args: { p_excluded: boolean; p_lens_ids: string[]; p_reason?: string }
        Returns: number
      }
      cache_gatekeeper_auth_token: {
        Args: { p_actor_user_id?: string; p_auth_token: string }
        Returns: undefined
      }
      can_access_account_draft: {
        Args: { p_customer_id: number; p_write: boolean }
        Returns: boolean
      }
      can_access_customer_lab_pricing: {
        Args: { p_customer_id?: number; p_user_id?: string }
        Returns: boolean
      }
      can_access_customer_portal_feature: {
        Args: { p_feature_key?: string; p_user_id?: string }
        Returns: boolean
      }
      can_access_customer_pricing: {
        Args: { p_user_id?: string }
        Returns: boolean
      }
      can_access_customer_statement: {
        Args: { p_user_id?: string }
        Returns: boolean
      }
      can_access_financial_data: {
        Args: { p_user_id?: string }
        Returns: boolean
      }
      can_access_helpdesk_ticket: {
        Args: { p_ticket_id: string; p_user_id?: string }
        Returns: boolean
      }
      can_access_portal_account: {
        Args: { p_customer_id: number; p_user_id?: string }
        Returns: boolean
      }
      can_access_portal_account_feature: {
        Args: {
          p_customer_id: number
          p_feature_key: string
          p_user_id?: string
        }
        Returns: boolean
      }
      can_finance: { Args: { _user_id: string }; Returns: boolean }
      can_hr: { Args: { _user_id: string }; Returns: boolean }
      can_manage_assets: { Args: { _user_id: string }; Returns: boolean }
      can_write_customer_quote: {
        Args: { p_quote_type: string; p_user_id?: string }
        Returns: boolean
      }
      cancel_integration_sync_job: {
        Args: { p_sync_job_id: string }
        Returns: undefined
      }
      cancel_my_rx_order: { Args: { p_quote_id: string }; Returns: Json }
      cancel_order: {
        Args: { p_order_id: string; p_reason: string }
        Returns: undefined
      }
      cancel_own_leave_request: {
        Args: { _request_id: string }
        Returns: undefined
      }
      cancel_rx_submission: { Args: { p_id: string }; Returns: undefined }
      cancel_stock_order_submission: {
        Args: { p_id: string }
        Returns: undefined
      }
      cancel_walk_in_payment: {
        Args: { p_payment_id: string }
        Returns: undefined
      }
      claim_helpdesk_lab_escalation_mail: {
        Args: { p_lease: string }
        Returns: {
          attempts: number
          id: string
          recipient_email: string
        }[]
      }
      claim_live_data_gateway_request: {
        Args: { p_agent_key_id: string }
        Returns: {
          arguments: Json
          expires_at: string
          id: string
          operation: string
          source: string
          target: Json
        }[]
      }
      clearance_manage: {
        Args: {
          p_action: string
          p_disabled?: boolean
          p_family_key?: Json
          p_token: string
        }
        Returns: Json
      }
      clearance_publish_authorized: {
        Args: { p_api_key: string; p_snapshot: Json; p_token_hash: string }
        Returns: Json
      }
      clearance_read: { Args: { p_token: string }; Returns: Json }
      close_helpdesk_ticket_by_token: {
        Args: { p_token: string }
        Returns: boolean
      }
      close_helpdesk_ticket_for_participant: {
        Args: { p_ticket_id: string }
        Returns: boolean
      }
      confirm_account_payment: {
        Args: { p_bank_reference?: string; p_payment_id: string }
        Returns: string
      }
      contact_ids_by_phone: { Args: { p_last7: string }; Returns: string[] }
      contact_link_kinds: { Args: { _contact_id: string }; Returns: string[] }
      create_api_key: {
        Args: { p_expires_at?: string; p_name: string; p_scopes: string[] }
        Returns: Json
      }
      create_pending_statement_payment: {
        Args: {
          p_account_number?: string
          p_actor_user_id?: string
          p_amount: number
          p_crm_customer_id?: number
          p_statement_id?: string
        }
        Returns: {
          amount_bbd: number
          amount_usd: number
          fx_rate_bbd_per_usd: number
          payment_id: string
        }[]
      }
      create_self_serve_walk_in_payment: {
        Args: {
          p_amount: number
          p_customer_email?: string
          p_customer_name: string
          p_reason?: string
        }
        Returns: Json
      }
      create_walk_in_payment: {
        Args: {
          p_amount: number
          p_customer_email?: string
          p_customer_name: string
          p_order_reference?: string
          p_reason?: string
        }
        Returns: string
      }
      crm_call_kpis: {
        Args: { p_end_date?: string; p_period?: string; p_start_date?: string }
        Returns: {
          calls: number
          calls_per_day: number
          owner_id: string
          period_end: string
          period_start: string
          reached: number
          working_days: number
        }[]
      }
      crm_dashboard_kpis: {
        Args: { p_end_date?: string; p_period?: string; p_start_date?: string }
        Returns: {
          avg_markup: number
          contacts_count: number
          landed_costing_total: number
          open_opportunities: number
          overdue_activities: number
          period_end: string
          period_start: string
          price_items_count: number
          quote_acceptance_rate: number
        }[]
      }
      crm_merge_contacts: {
        Args: { p_drop: string; p_dry_run?: boolean; p_keep: string }
        Returns: Json
      }
      crm_merge_ref_allowed: {
        Args: { p_column: string; p_table: string }
        Returns: boolean
      }
      crm_unmerge_contacts: {
        Args: { p_actor_user_id: string; p_log_id: string }
        Returns: Json
      }
      delete_ai_agent_settings: {
        Args: { p_actor_user_id?: string; p_provider: string }
        Returns: undefined
      }
      delete_unlinked_contacts: { Args: { _ids: string[] }; Returns: Json }
      dispose_asset: {
        Args: {
          _asset_id: string
          _memo: string
          _on: string
          _proceeds: number
          _write_off: boolean
        }
        Returns: number
      }
      draft_person_name: { Args: { p_user_id: string }; Returns: string }
      edit_helpdesk_ticket_message: {
        Args: { p_body: string; p_message_id: string }
        Returns: boolean
      }
      effective_price: {
        Args: { p_customer_id: number; p_item_ref: string }
        Returns: number
      }
      effective_prices_for_customer: {
        Args: { p_customer_id: number }
        Returns: {
          item_ref: string
          material: string
          price: number
          tier: string
          treatment: string
        }[]
      }
      employee_extension: { Args: { _employee_id: string }; Returns: string }
      employee_login_email: { Args: { _employee_id: string }; Returns: string }
      enqueue_due_odoo_sync_jobs: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      enqueue_stock_submission_for_order: {
        Args: { p_order_id: string }
        Returns: string
      }
      find_customer_by_account_number: {
        Args: { p_account_number: string }
        Returns: {
          account_number: string
          id: number
          innovations_customer_id: number
          name: string
        }[]
      }
      get_active_usd_fx_rate: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      get_addons_safe: {
        Args: Record<PropertyKey, never>
        Returns: {
          auto_rule: Json
          category: string
          cost: number
          created_at: string
          description: string
          id: string
          is_active: boolean
          is_auto: boolean
          name: string
          price: number
          show_on_website: boolean
          sku: string
          sort_order: number
          supplier_id: string
          updated_at: string
        }[]
      }
      get_ai_agent_credentials: {
        Args: { p_provider: string }
        Returns: {
          api_key: string
          enabled: boolean
          model: string
        }[]
      }
      get_all_orders_admin: {
        Args: { p_limit?: number; p_offset?: number; p_status_filter?: string }
        Returns: {
          checkout_method: string
          contact_email: string
          contact_phone: string
          created_at: string
          customer_name: string
          id: string
          payment_provider: string
          payment_status: string
          status: string
          total_amount: number
          updated_at: string
          user_id: string
        }[]
      }
      get_customer_command_center: {
        Args: { p_customer_id?: number }
        Returns: Json
      }
      get_customer_payment_profile: {
        Args: { p_customer_id?: number }
        Returns: {
          account_number: string
          customer_id: number
          default_payment_type: string
          eft_institution_name: string
          name: string
          pay_by_card: boolean
          pay_by_eft: boolean
        }[]
      }
      get_customer_quote_lines: {
        Args: { p_quote_id: string }
        Returns: {
          assistance_note: string
          created_at: string
          description_override: string
          group_key: string
          id: string
          innovations_alias: string
          item_name: string
          line_note: string
          line_type: string
          needs_assistance: boolean
          parent_line_id: string
          product_id: string
          qty: number
          quote_id: string
          sku: string
          sort_order: number
          unit_sell_price_bbd: number
          updated_at: string
        }[]
      }
      get_dhl_express_credentials: {
        Args: Record<PropertyKey, never>
        Returns: {
          account_number: string
          api_password: string
          api_username: string
          enabled: boolean
          environment: string
        }[]
      }
      get_document_ai_credentials: {
        Args: Record<PropertyKey, never>
        Returns: {
          enabled: boolean
          location: string
          processor_id: string
          project_id: string
          service_account_json: string
        }[]
      }
      get_gatekeeper_connection_credentials: {
        Args: Record<PropertyKey, never>
        Returns: {
          auth_token: string
          auth_token_expires_at: string
          environment: string
          jwt_key: string
          jwt_secret: string
          lab_name: string
          last_auth_refresh_at: string
          origin_lab_id: string
        }[]
      }
      get_gatekeeper_credentials: {
        Args: Record<PropertyKey, never>
        Returns: {
          auth_token: string
          auth_token_expires_at: string
          contract_id: string
          enabled: boolean
          environment: string
          hash_routing: string
          jwt_key: string
          jwt_secret: string
          last_auth_refresh_at: string
          receiver_lab_id: string
          receiver_retailer_name: string
        }[]
      }
      get_integration_connection_secret: {
        Args: { p_connection_id: string }
        Returns: string
      }
      get_lead_provider_credentials: {
        Args: { p_tenant_key?: string }
        Returns: Json
      }
      get_lenses_safe: {
        Args: Record<PropertyKey, never>
        Returns: {
          add_max: number
          add_min: number
          base_price: number
          brand_id: string
          created_at: string
          cyl_max: number
          cyl_min: number
          finishtype_id: string
          full_lab: boolean
          id: string
          index_value: number
          is_active: boolean
          lenstype_id: string
          material_id: string
          mftype_id: string
          name: string
          notes: string
          sell_price: number
          show_in_pricelist: boolean
          show_in_ws_pricelist: boolean
          show_on_website: boolean
          sph_max: number
          sph_min: number
          supplier_id: string
          updated_at: string
        }[]
      }
      get_my_contact_shipping_address: {
        Args: { p_contact_id: string }
        Returns: {
          city: string
          country: string
          phone: string
          recipient: string
          source: string
          state: string
          street: string
          street2: string
          zip: string
        }[]
      }
      get_my_rx_order_status: { Args: { p_quote_id: string }; Returns: Json }
      get_order_dispatch_settings: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_portal_account_memberships: {
        Args: { p_user_id?: string }
        Returns: {
          access_role: string
          account_number: string
          assigned_pricelist_id: number
          can_access_pricing: boolean
          can_access_statements: boolean
          contact_id: string
          customer_id: number
          customer_name: string
          feature_overrides: Json
          is_default: boolean
          membership_id: string
          membership_status: string
          payment_terms: string
          portal_orders_use_bill_to_account: boolean
        }[]
      }
      get_portal_erp_account_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_portal_erp_order_lookup: {
        Args: Record<PropertyKey, never>
        Returns: {
          account_number: string
          portal_orders_use_bill_to_account: boolean
        }[]
      }
      get_portal_help_articles: {
        Args: { _context_slug: string }
        Returns: {
          body_json: Json
          content: string
          content_type: string
          id: string
          sort_order: number
          title: string
        }[]
      }
      get_quote_lines_safe: {
        Args: { p_quote_id: string }
        Returns: {
          created_at: string
          description_override: string
          gp_amount: number
          gp_percent: number
          group_key: string
          id: string
          item_name: string
          line_type: string
          override_note: string
          override_reason: string
          parent_line_id: string
          price_override: boolean
          product_id: string
          profit_status: string
          qty: number
          quote_id: string
          sku: string
          sort_order: number
          threshold_percent: number
          threshold_status: string
          unit_base_price_bbd: number
          unit_cost_landed_bbd: number
          unit_sell_price_bbd: number
          updated_at: string
        }[]
      }
      get_rx_addons: {
        Args: Record<PropertyKey, never>
        Returns: {
          auto_rule: Json
          category: string
          created_at: string
          description: string
          id: string
          is_active: boolean
          is_auto: boolean
          name: string
          price: number
          show_on_website: boolean
          sku: string
          sort_order: number
          updated_at: string
        }[]
      }
      get_rx_catalog_aliases: {
        Args: Record<PropertyKey, never>
        Returns: {
          alias: string
          category: string
          color_code: string
          color_description: string
          is_active: boolean
          material_code: string
          material_description: string
          mf_type: string
          pricing_key: string
          style_code: string
          style_description: string
        }[]
      }
      get_rx_fx_rates: { Args: Record<PropertyKey, never>; Returns: Json }
      get_scotia_credentials: {
        Args: Record<PropertyKey, never>
        Returns: {
          currency: string
          enabled: boolean
          environment: string
          shared_secret: string
          store_id: string
          timezone: string
        }[]
      }
      get_stock_order_catalog: {
        Args: { p_account_id: number }
        Returns: {
          category: string
          has_variants: boolean
          name: string
          price_source: string
          product_id: string
          product_type: string
          sku: string
          source_trail: Json
          unit_cost: number
          unit_price: number
        }[]
      }
      get_store_product_variants_public: {
        Args: { p_product_id: string; p_product_type: string }
        Returns: {
          allow_backorder: boolean
          attributes: Json
          id: string
          is_active: boolean
          low_stock_threshold: number
          metadata: Json
          opc_code: string
          price: number
          product_id: string
          product_type: string
          reserved_qty: number
          sku: string
          sort_order: number
          stock_qty: number
          title: string
          variant_key: string
        }[]
      }
      get_supplies_safe: {
        Args: Record<PropertyKey, never>
        Returns: {
          base_price: number
          bb_item: boolean
          bin: string
          brand_id: string
          category: string
          created_at: string
          currency: string
          description: string
          detail: string
          duty_added: boolean
          id: string
          image_url: string
          is_active: boolean
          labour_added: boolean
          name: string
          notes: string
          preferred: boolean
          quantity_per_unit: number
          sell_price: number
          show_in_pricelist: boolean
          show_on_website: boolean
          sku: string
          stk_wspl: boolean
          stocked: boolean
          supplier_id: string
          unit: string
          updated_at: string
          vat_paid: boolean
        }[]
      }
      has_any_role: { Args: { _user_id: string }; Returns: boolean }
      has_edit_role: { Args: { _user_id: string }; Returns: boolean }
      has_restricted_role: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_staff_role: { Args: { _user_id: string }; Returns: boolean }
      helpdesk_contact_recipients: {
        Args: { p_contact_id: string }
        Returns: {
          account_name: string
          contact_id: string
          email: string
          name: string
        }[]
      }
      helpdesk_enqueue_account_notice: {
        Args: { p_account_contact_id: string; p_email: string; p_name: string }
        Returns: undefined
      }
      helpdesk_lab_escalation_recipients: {
        Args: { p_team_id: string }
        Returns: {
          email: string
          user_id: string
        }[]
      }
      helpdesk_ticket_recipients: {
        Args: { p_ticket_id: string }
        Returns: {
          account_name: string
          contact_id: string
          email: string
          name: string
        }[]
      }
      helpdesk_visible_contact_ids: {
        Args: { p_user_id: string }
        Returns: string[]
      }
      hr_refresh_manager_cache: {
        Args: { _employee_id: string }
        Returns: undefined
      }
      hr_sync_employee_from_position: {
        Args: { _employee_id: string }
        Returns: undefined
      }
      import_opening_assets: {
        Args: { _as_of: string; _rows: Json }
        Returns: number
      }
      insert_helpdesk_ticket_autoresponse: {
        Args: { p_ticket_id: string }
        Returns: undefined
      }
      integration_secret_encryption_key: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      is_credit_approved_portal_user: {
        Args: { p_user_id?: string }
        Returns: boolean
      }
      is_employee_self: { Args: { _employee_id: string }; Returns: boolean }
      is_manager_of_employee: {
        Args: { _employee_id: string }
        Returns: boolean
      }
      is_paid_in_run: { Args: { _run_id: string }; Returns: boolean }
      issue_order_extra_invoice: {
        Args: {
          p_kind: string
          p_lines: Json
          p_request_key: string
          p_submission_id: string
          p_user_id: string
        }
        Returns: string
      }
      lead_finder_apply_link: {
        Args: { p_contact_id: string; p_identity_id: string; p_kind: string }
        Returns: undefined
      }
      lead_finder_clear_link: {
        Args: { p_identity_key: string }
        Returns: Json
      }
      lead_finder_confirm_link: {
        Args: { p_contact_id: string; p_identity: Json }
        Returns: Json
      }
      lead_finder_mark_customer: { Args: { p_identity: Json }; Returns: Json }
      lead_finder_save_lead: { Args: { p_payload: Json }; Returns: Json }
      lead_finder_touch_identity: {
        Args: { p_identity: Json }
        Returns: string
      }
      link_employee_login: {
        Args: { _email: string; _employee_id: string }
        Returns: string
      }
      list_lead_provider_credentials_status: {
        Args: { p_tenant_key?: string }
        Returns: {
          configured: boolean
          provider: string
          updated_at: string
        }[]
      }
      list_my_rx_orders: { Args: Record<PropertyKey, never>; Returns: Json[] }
      list_order_extra_invoices: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      list_staff_names: {
        Args: Record<PropertyKey, never>
        Returns: {
          name: string
          user_id: string
        }[]
      }
      lock_own_helpdesk_message: {
        Args: { p_message_id: string }
        Returns: {
          body: string
          client_message_id: string
          created_at: string
          direction: string
          edited_at: string | null
          id: string
          is_automated: boolean
          retracted_at: string | null
          sender_email: string | null
          sender_name: string | null
          sender_user_id: string | null
          sent_at: string
          ticket_id: string
        }
        SetofOptions: {
          from: "*"
          to: "helpdesk_ticket_messages"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      log_gatekeeper_dispatch: {
        Args: {
          p_action: string
          p_actor_user_id?: string
          p_alert?: boolean
          p_duration_ms?: number
          p_endpoint?: string
          p_error_message?: string
          p_http_method?: string
          p_http_status?: number
          p_order_kind?: string
          p_phase?: string
          p_request?: Json
          p_response?: Json
          p_submission_id?: string
          p_success: boolean
        }
        Returns: string
      }
      log_integration_event: {
        Args: {
          p_event_name: string
          p_integration_connection_id: string
          p_log_level: string
          p_payload?: Json
          p_provider: string
          p_tenant_key: string
        }
        Returns: string
      }
      log_payroll_archive_download: {
        Args: { _archive_id: string }
        Returns: undefined
      }
      log_rx_order_event: {
        Args: {
          p_detail?: Json
          p_event: string
          p_from?: string
          p_quote_id: string
          p_submission_id?: string
          p_to?: string
        }
        Returns: undefined
      }
      log_security_event: {
        Args: {
          p_actor_role?: string
          p_actor_user_id?: string
          p_category: string
          p_event_type: string
          p_ip_hint?: string
          p_occurred_at?: string
          p_payload?: Json
          p_request_id?: string
          p_severity?: string
          p_source_function?: string
          p_source_path?: string
          p_status_code?: number
          p_user_agent?: string
        }
        Returns: string
      }
      lookup_innovations_order_lens_total: {
        Args: { p_order_id: number }
        Returns: {
          lens_lines: number
          lens_total_bbd: number
        }[]
      }
      manage_integration_sync_error: {
        Args: { p_action: string; p_error_id: string }
        Returns: undefined
      }
      match_walk_in_payment: {
        Args: {
          p_contact_id?: string
          p_order_reference?: string
          p_payment_id: string
        }
        Returns: undefined
      }
      materialize_pricelist_adjustments: {
        Args: {
          p_base_currency: string
          p_child_adjustments: Json
          p_discount_percent: number
          p_format_type: string
          p_is_template: boolean
          p_markup_percent: number
          p_master_discount_percent: number
          p_master_markup_percent: number
          p_name: string
          p_replace_manual?: boolean
          p_version_id: number
        }
        Returns: {
          applied_count: number
          preserved_manual_count: number
          removed_count: number
          section_type: string
        }[]
      }
      next_billing_number: {
        Args: { p_document_type: string }
        Returns: string
      }
      normalized_customer_account_number: {
        Args: { p_account_number: string }
        Returns: string
      }
      payment_secret_encryption_key: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      payroll_run_released: { Args: { _run_id: string }; Returns: boolean }
      place_customer_order: {
        Args: {
          p_actor_user_id?: string
          p_checkout?: Json
          p_items: Json
          p_target_user_id: string
        }
        Returns: string
      }
      place_customer_order_v2: {
        Args: {
          p_actor_user_id?: string
          p_checkout?: Json
          p_items: Json
          p_target_user_id: string
        }
        Returns: string
      }
      place_customer_order_with_shipping: {
        Args: {
          p_actor_user_id?: string
          p_checkout?: Json
          p_items: Json
          p_shipping_amount?: number
          p_target_user_id: string
        }
        Returns: string
      }
      place_rx_order_direct: {
        Args: { p_checkout?: Json; p_items: Json }
        Returns: string
      }
      portal_assigned_pricelist_addons: {
        Args: { p_customer_id?: number }
        Returns: {
          bbd_price: number
          catalog_type: string
          display_description: string
          item_id: string
          row_key: string
          row_type: string
          section: string
          sort_order: number
        }[]
      }
      portal_assigned_pricelist_catalog: {
        Args: { p_catalog_type: string; p_customer_id?: number }
        Returns: {
          bbd_price: number
          catalog_type: string
          display_description: string
          item_id: string
          row_key: string
          row_type: string
          section: string
          sort_order: number
        }[]
      }
      portal_assigned_pricelist_details: {
        Args: { p_customer_id?: number }
        Returns: {
          name: string
          updated_at: string
        }[]
      }
      portal_assigned_pricelist_matrix: {
        Args: { p_customer_id?: number }
        Returns: {
          allocated_price_bbd: number
          category: string
          lens_id: string
          material_index: string
          treatment_type: string
        }[]
      }
      portal_assigned_pricelist_updated_at: {
        Args: { p_customer_id?: number }
        Returns: string
      }
      portal_contact_is_unclaimed: {
        Args: { p_contact_id: string }
        Returns: boolean
      }
      portal_customer_stock_prices: {
        Args: { p_customer_id: number }
        Returns: {
          bbd_price: number
          item_id: string
          item_type: string
          price_source: string
        }[]
      }
      portal_membership_has_contact_tag: {
        Args: {
          p_customer_id: number
          p_tag_names: string[]
          p_user_id: string
        }
        Returns: boolean
      }
      portal_pricing_currency_settings: {
        Args: Record<PropertyKey, never>
        Returns: {
          bbd_per_unit: number
          currency_code: string
          is_default: boolean
        }[]
      }
      portal_rx_pricing_structure: {
        Args: { p_customer_id?: number }
        Returns: Json
      }
      portal_user_owns_contact: {
        Args: { p_contact_id: string }
        Returns: boolean
      }
      profile_privileged_fields_match: {
        Args: {
          _crm_contact_id: string
          _crm_customer_id: number
          _id: string
          _portal_access_approved_override: boolean
          _portal_access_status: string
          _user_id: string
        }
        Returns: boolean
      }
      publish_clearance_catalogue: {
        Args: { p_snapshot: Json; p_token_hash: string }
        Returns: boolean
      }
      publish_lens_recommendation_rule_set: {
        Args: { p_rule_set_id: string }
        Returns: undefined
      }
      publish_walk_in_payment: {
        Args: {
          p_amount: number
          p_contact_id?: string
          p_customer_email?: string
          p_customer_name: string
          p_order_reference?: string
          p_origin: string
          p_reason?: string
        }
        Returns: Json
      }
      publish_walk_in_payment_with_expiry: {
        Args: {
          p_amount: number
          p_contact_id?: string
          p_customer_email?: string
          p_customer_name: string
          p_expires_at: string
          p_order_reference?: string
          p_reason?: string
        }
        Returns: Json
      }
      purge_live_data_gateway: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      qbo_consume_rate_limit: {
        Args: {
          p_bucket_key: string
          p_limit: number
          p_window_seconds: number
        }
        Returns: boolean
      }
      queue_abandoned_cart_alerts: {
        Args: { p_cutoff_hours?: number }
        Returns: Json
      }
      queue_account_payment_receipt: {
        Args: { p_kind: string; p_payment_id: string }
        Returns: undefined
      }
      queue_helpdesk_lab_escalations: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      recommend_lenses: { Args: { p_input: Json }; Returns: Json }
      record_ai_agent_test: {
        Args: {
          p_actor_user_id?: string
          p_error_message?: string
          p_provider: string
          p_success: boolean
        }
        Returns: undefined
      }
      record_assistant_editorial_signal: {
        Args: {
          p_audience: string
          p_outcome: string
          p_route: string
          p_session_hash: string
          p_topic_key: string
        }
        Returns: {
          agent_activity_id: string
          editorial_activity_id: string
          qualified: boolean
          source_count: number
        }[]
      }
      record_customer_portal_login: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      record_dhl_express_test: {
        Args: {
          p_actor_user_id?: string
          p_error_message?: string
          p_success: boolean
        }
        Returns: undefined
      }
      record_document_ai_test: {
        Args: {
          p_actor_user_id?: string
          p_error_message?: string
          p_success: boolean
        }
        Returns: undefined
      }
      record_edge_function_health: {
        Args: { p_checks: Json; p_release_sha: string; p_source: string }
        Returns: string
      }
      record_gatekeeper_result: {
        Args: {
          p_error_message?: string
          p_order_kind?: string
          p_receipt?: Json
          p_submission_id: string
          p_success: boolean
        }
        Returns: undefined
      }
      record_gatekeeper_status: {
        Args: {
          p_detail?: string
          p_order_kind: string
          p_status: string
          p_submission_id: string
        }
        Returns: undefined
      }
      record_gatekeeper_status_pull_outcome: {
        Args: { p_error_message?: string; p_success: boolean }
        Returns: {
          entered_degraded_state: boolean
          failure_count: number
          next_attempt_at: string
        }[]
      }
      record_incident_runbook_execution: {
        Args: {
          p_completed_at?: string
          p_executed_by: string
          p_incident_key: string
          p_notes?: string
          p_runbook_name: string
          p_started_at?: string
          p_status?: string
        }
        Returns: string
      }
      record_payment_gateway_test: {
        Args: { p_actor_user_id?: string; p_success: boolean }
        Returns: undefined
      }
      record_public_payment_attempt: {
        Args: {
          p_ip_hash: string
          p_kind: string
          p_max_attempts: number
          p_window_minutes: number
        }
        Returns: boolean
      }
      record_walk_in_cash_payment: {
        Args: {
          p_amount: number
          p_contact_id?: string
          p_customer_email?: string
          p_customer_name: string
          p_order_reference?: string
          p_reason?: string
        }
        Returns: string
      }
      redact_pii_jsonb: { Args: { p_payload: Json }; Returns: Json }
      redact_security_payload: { Args: { p_payload: Json }; Returns: Json }
      release_stock_order_submission: {
        Args: { p_dispatch_provider?: string; p_id: string }
        Returns: undefined
      }
      replace_gatekeeper_contracts: {
        Args: { p_actor_user_id?: string; p_contracts: Json }
        Returns: undefined
      }
      request_gatekeeper_auto_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      requeue_gatekeeper_rx_to_innovations: {
        Args: { p_reason: string; p_submission_id: string }
        Returns: boolean
      }
      resolve_contact_customer_links: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      resolve_customer_price: {
        Args: {
          p_customer_id: number
          p_product_id: string
          p_product_type: string
        }
        Returns: {
          price_source: string
          unit_price: number
        }[]
      }
      resolve_non_erp_duplicate_account_link: {
        Args: { p_account_number: string }
        Returns: {
          account_number: string
          canonical_customer_id: number
          cleared_customer_ids: number[]
          message: string
          ok: boolean
          status: string
        }[]
      }
      resolve_stock_order_price: {
        Args: {
          p_account_id: number
          p_manual_price?: number
          p_manual_reason?: string
          p_product_id: string
          p_product_type: string
        }
        Returns: {
          price_source: string
          source_trail: Json
          unit_cost: number
          unit_price: number
        }[]
      }
      resolve_walk_in_payment_link: {
        Args: { p_claim_code?: string; p_redeem?: boolean; p_token?: string }
        Returns: {
          amount: number
          currency: string
          customer_email: string
          customer_name: string
          id: string
          origin: string
          payment_reference: string
          reason: string
        }[]
      }
      retract_helpdesk_ticket_message: {
        Args: { p_message_id: string }
        Returns: boolean
      }
      reveal_employee_sensitive: {
        Args: { _employee_id: string }
        Returns: {
          bank_account_no: string | null
          bank_branch: string | null
          bank_name: string | null
          employee_id: string
          national_registration_no: string | null
          nis_no: string | null
          tax_file_no: string | null
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "employee_sensitive"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      revert_account_to_master: {
        Args: { p_customer_id: number }
        Returns: undefined
      }
      revert_line_to_master: {
        Args: { p_customer_id: number; p_item_ref: string }
        Returns: undefined
      }
      revert_on_account_order_to_draft: {
        Args: { p_order_id: string }
        Returns: string
      }
      revoke_api_key: { Args: { p_id: string }; Returns: undefined }
      rx_order_facts: { Args: { p_quote_id: string }; Returns: Json }
      rx_order_is_mine: {
        Args: { p_quote_id: string; p_uid: string }
        Returns: boolean
      }
      save_employee_sensitive: {
        Args: {
          _bank_account_no: string
          _bank_branch: string
          _bank_name: string
          _employee_id: string
          _national_registration_no: string
          _nis_no: string
          _tax_file_no: string
        }
        Returns: undefined
      }
      save_rx_order: {
        Args: { p_is_test?: boolean; p_payload: Json; p_quote_id: string }
        Returns: Json
      }
      save_stock_order_as_quote: {
        Args: { p_submission_id: string }
        Returns: {
          docstudio_document_id: string
          quote_id: string
          quote_number: string
        }[]
      }
      save_stock_order_draft: {
        Args: {
          p_account_id?: number
          p_instructions?: string
          p_items?: Json
          p_order_reference?: string
          p_po_number?: string
          p_submission_id?: string
        }
        Returns: {
          order_total: number
          submission_id: string
        }[]
      }
      select_contacts_for_enrichment: {
        Args: { p_limit?: number; p_mode?: string }
        Returns: {
          business_name: string
          city: string
          country: string
          country_code: string
          google_place_id: string
          id: string
          innovations_contact_id: number
          name: string
          phone: string
          state: string
          street: string
          website: string
          zip: string
        }[]
      }
      send_helpdesk_ticket_message: {
        Args: {
          p_body: string
          p_client_message_id: string
          p_internal_note?: boolean
          p_ticket_id: string
        }
        Returns: {
          body: string
          client_message_id: string
          created_at: string
          direction: string
          id: string
          sender_email: string
          sender_name: string
          sender_user_id: string
          sent_at: string
          ticket_id: string
        }[]
      }
      set_custom_price: {
        Args: {
          p_customer_id: number
          p_item_ref: string
          p_price: number
          p_reason?: string
          p_source?: string
        }
        Returns: undefined
      }
      set_employee_extension: {
        Args: { _employee_id: string; _extension: string }
        Returns: string
      }
      set_gatekeeper_delivery_route: {
        Args: {
          p_actor_user_id?: string
          p_contract_id: string
          p_enabled: boolean
          p_fallback_to_innovations?: boolean
          p_status_poll_enabled?: boolean
        }
        Returns: undefined
      }
      set_master_price: {
        Args: { p_item_ref: string; p_price: number }
        Returns: undefined
      }
      set_order_auto_transmit: {
        Args: { p_enabled: boolean }
        Returns: undefined
      }
      set_portal_customer_edging_preference: {
        Args: { p_customer_id: number; p_include_edging: boolean }
        Returns: undefined
      }
      settle_scotia_payment: {
        Args: { p_actor_user_id?: string; p_gateway?: Json; p_order_id: string }
        Returns: string
      }
      settle_statement_payment: {
        Args: { p_gateway?: Json; p_payment_id: string }
        Returns: string
      }
      settle_walk_in_payment: {
        Args: { p_gateway?: Json; p_payment_id: string }
        Returns: string
      }
      stage_stock_order_submission: {
        Args: {
          p_account_id: number
          p_instructions: string
          p_items: Json
          p_order_reference: string
          p_po_number: string
        }
        Returns: {
          order_total: number
          submission_id: string
        }[]
      }
      store_gatekeeper_connection: {
        Args: {
          p_actor_user_id?: string
          p_auth_token: string
          p_contracts: Json
          p_environment: string
          p_jwt_key: string
          p_jwt_secret: string
          p_lab_name: string
          p_origin_lab_id: string
        }
        Returns: undefined
      }
      submit_customer_quote_request: {
        Args: {
          p_account_id?: number
          p_customer_name: string
          p_request_details: string
        }
        Returns: {
          quote_id: string
          quote_number: string
          ticket_id: string
          ticket_number: string
        }[]
      }
      submit_reviewed_rx_capture: {
        Args: { p_job_id: string }
        Returns: string
      }
      submit_rx_order_to_queue: {
        Args: { p_quote_id: string }
        Returns: string
      }
      sweep_stale_order_claims: {
        Args: { p_older_than?: string }
        Returns: number
      }
      sync_customer_portal_identity: {
        Args: { p_user_id?: string }
        Returns: {
          assigned_pricelist_id: number
          crm_contact_id: string
          crm_customer_id: number
          customer_name: string
          email_verified: boolean
          organization_name: string
          payment_terms: string
          portal_access_note: string
          portal_access_status: string
          profile_completed: boolean
          profile_id: string
        }[]
      }
      timeout_stale_integration_sync_jobs: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      toggle_anchor_exclusion: {
        Args: { p_excluded: boolean; p_lens_id: string; p_reason?: string }
        Returns: undefined
      }
      transition_crm_activity: {
        Args: {
          p_activity_id: string
          p_due_at?: string
          p_state: string
          p_update_due?: boolean
        }
        Returns: {
          activity_id: string
          approved_at: string | null
          approved_by: string | null
          automation_id: string
          created_at: string
          error: string | null
          executed_at: string | null
          id: string
          idempotency_key: string
          proposed_action: NonNullable<Json>
          result: Json | null
          status: string
          trigger_state: string
        }[]
        SetofOptions: {
          from: "*"
          to: "activity_automation_runs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      trigger_integration_sync_job: {
        Args: { p_provider: string; p_sync_kind: string; p_tenant_key: string }
        Returns: string
      }
      update_api_key_scopes: {
        Args: { p_id: string; p_scopes: string[] }
        Returns: undefined
      }
      update_my_contact_shipping_address: {
        Args: {
          p_city: string
          p_contact_id: string
          p_country: string
          p_state: string
          p_street: string
          p_street2: string
          p_zip: string
        }
        Returns: undefined
      }
      upsert_ai_agent_settings: {
        Args: {
          p_actor_user_id?: string
          p_api_key?: string
          p_enabled?: boolean
          p_model?: string
          p_provider: string
        }
        Returns: string
      }
      upsert_dhl_express_settings: {
        Args: {
          p_account_number: string
          p_actor_user_id?: string
          p_api_password?: string
          p_api_username?: string
          p_enabled?: boolean
          p_environment?: string
        }
        Returns: string
      }
      upsert_document_ai_settings: {
        Args: {
          p_actor_user_id?: string
          p_enabled?: boolean
          p_location?: string
          p_processor_id?: string
          p_project_id: string
          p_service_account_json?: string
        }
        Returns: string
      }
      upsert_integration_connection:
        | {
            Args: {
              p_auth_mode: string
              p_base_url: string
              p_conflict_policy: string
              p_credential_value: string
              p_database_name: string
              p_dry_run_enabled: boolean
              p_environment: string
              p_incremental_enabled: boolean
              p_provider: string
              p_sync_direction: string
              p_tenant_key: string
              p_user_identifier: string
            }
            Returns: string
          }
        | {
            Args: {
              p_auth_mode: string
              p_base_url: string
              p_conflict_policy: string
              p_credential_value: string
              p_database_name: string
              p_dry_run_enabled: boolean
              p_environment: string
              p_incremental_enabled: boolean
              p_provider: string
              p_sync_direction: string
              p_tenant_key: string
              p_test_connection?: boolean
              p_user_identifier: string
            }
            Returns: string
          }
      upsert_integration_connection_with_secret:
        | {
            Args: {
              p_auth_mode: string
              p_base_url: string
              p_conflict_policy: string
              p_credential_value: string
              p_database_name: string
              p_dry_run_enabled: boolean
              p_environment: string
              p_incremental_enabled: boolean
              p_provider: string
              p_sync_direction: string
              p_tenant_key: string
              p_user_identifier: string
            }
            Returns: string
          }
        | {
            Args: {
              p_auth_mode: string
              p_base_url: string
              p_conflict_policy: string
              p_credential_value: string
              p_database_name: string
              p_dry_run_enabled: boolean
              p_environment: string
              p_incremental_enabled: boolean
              p_provider: string
              p_sync_direction: string
              p_tenant_key: string
              p_test_connection?: boolean
              p_user_identifier: string
            }
            Returns: string
          }
      upsert_lead_provider_credential: {
        Args: {
          p_credential: string
          p_provider: string
          p_tenant_key?: string
        }
        Returns: undefined
      }
      upsert_payment_gateway_settings: {
        Args: {
          p_actor_user_id?: string
          p_currency?: string
          p_enabled?: boolean
          p_environment?: string
          p_shared_secret?: string
          p_store_id: string
          p_timezone?: string
        }
        Returns: string
      }
      upsert_presence_heartbeat: {
        Args: { p_role_scope?: string; p_status?: string }
        Returns: undefined
      }
      upsert_security_alert: {
        Args: {
          p_alert_type: string
          p_dedupe_key: string
          p_details?: Json
          p_severity: string
          p_title: string
        }
        Returns: string
      }
      upsert_website_analytics_session: {
        Args: { p_session: Json }
        Returns: undefined
      }
      user_assigned_pricelist_version_ids: {
        Args: { p_user_id?: string }
        Returns: number[]
      }
      verify_api_key: {
        Args: { p_token: string }
        Returns: {
          id: string
          name: string
          scopes: string[]
        }[]
      }
      verify_gatekeeper_dispatch_token: {
        Args: { p_token: string }
        Returns: boolean
      }
      verify_gatekeeper_status_pull_token: {
        Args: { p_token: string }
        Returns: boolean
      }
    }
    Enums: {
      activity_task_channel: "todo" | "agent_todo"
      app_role:
        | "admin"
        | "operator"
        | "viewer"
        | "customer"
        | "office_admin"
        | "accountant"
      shipment_status: "draft" | "reviewed" | "locked"
      store_variant_mode:
        | "none"
        | "lens_grid"
        | "standard_options"
        | "service_config"
        | "generic_matrix"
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
      activity_task_channel: ["todo", "agent_todo"],
      app_role: [
        "admin",
        "operator",
        "viewer",
        "customer",
        "office_admin",
        "accountant",
      ],
      shipment_status: ["draft", "reviewed", "locked"],
      store_variant_mode: [
        "none",
        "lens_grid",
        "standard_options",
        "service_config",
        "generic_matrix",
      ],
    },
  },
} as const
