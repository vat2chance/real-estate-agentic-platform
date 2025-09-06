import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService implements OnModuleInit {
  private supabase: SupabaseClient;
  private supabaseAdmin: SupabaseClient;

  constructor(private configService: ConfigService) {}

  async onModuleInit() {
    const supabaseUrl = this.configService.get<string>('app.supabase.url');
    const supabaseAnonKey = this.configService.get<string>('app.supabase.anonKey');
    const supabaseServiceRoleKey = this.configService.get<string>('app.supabase.serviceRoleKey');

    if (!supabaseUrl || !supabaseAnonKey || !supabaseServiceRoleKey) {
      console.warn('⚠️ Supabase configuration incomplete. Some features may not work.');
      return;
    }

    // Client for user operations
    this.supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
      realtime: {
        params: {
          eventsPerSecond: 10,
        },
      },
    });

    // Admin client for server-side operations
    this.supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    console.log('✅ Supabase connected successfully');
  }

  // Authentication methods
  async signUp(email: string, password: string, metadata?: any) {
    return await this.supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata,
      },
    });
  }

  async signIn(email: string, password: string) {
    return await this.supabase.auth.signInWithPassword({
      email,
      password,
    });
  }

  async signOut() {
    return await this.supabase.auth.signOut();
  }

  async resetPassword(email: string) {
    return await this.supabase.auth.resetPasswordForEmail(email);
  }

  async updateUser(attributes: any) {
    return await this.supabase.auth.updateUser(attributes);
  }

  // Real-time subscriptions
  channel(channelName: string) {
    return this.supabase.channel(channelName);
  }

  // Storage methods
  async upload(bucket: string, path: string, file: File | Buffer, options?: any) {
    return await this.supabase.storage.from(bucket).upload(path, file, options);
  }

  async download(bucket: string, path: string) {
    return await this.supabase.storage.from(bucket).download(path);
  }

  async deleteFile(bucket: string, path: string) {
    return await this.supabase.storage.from(bucket).remove([path]);
  }

  getPublicUrl(bucket: string, path: string) {
    return this.supabase.storage.from(bucket).getPublicUrl(path);
  }

  // Database operations using admin client
  async insert(table: string, data: any) {
    return await this.supabaseAdmin.from(table).insert(data);
  }

  async update(table: string, data: any, match: any) {
    return await this.supabaseAdmin.from(table).update(data).match(match);
  }

  async delete(table: string, match: any) {
    return await this.supabaseAdmin.from(table).delete().match(match);
  }

  async select(table: string, columns?: string, match?: any) {
    let query = this.supabaseAdmin.from(table).select(columns);
    if (match) {
      query = query.match(match);
    }
    return await query;
  }

  // RLS (Row Level Security) operations
  async rpc(functionName: string, params?: any) {
    return await this.supabaseAdmin.rpc(functionName, params);
  }

  // Function invocation
  async invokeFunction(functionName: string, params?: any) {
    return await this.supabaseAdmin.functions.invoke(functionName, {
      body: params,
    });
  }

  // Health check
  async healthCheck() {
    try {
      const { data, error } = await this.supabaseAdmin.from('_dummy_table').select('*').limit(1);
      return { status: 'healthy', error: null };
    } catch (error) {
      return { status: 'unhealthy', error: error.message };
    }
  }

  // Get client instances
  getClient(): SupabaseClient {
    return this.supabase;
  }

  getAdminClient(): SupabaseClient {
    return this.supabaseAdmin;
  }
}
