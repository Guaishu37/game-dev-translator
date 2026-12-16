export type EngineName = "Unity" | "Unreal" | "Godot";

export interface CompactTerm {
  id: string;
  zh: string;
  en: string;
  summary: string;
  search: Partial<Record<EngineName, string>>;
  demo: string;
}

export interface RelatedTerm {
  id: string;
  zh: string;
  en: string;
  summary?: string;
  demo: string;
}

export interface DetailedTerm extends CompactTerm {
  category: string;
  aliases?: string[];
  detail: string;
  example: string;
  control: string;
  check: string;
  related?: RelatedTerm[];
}

export interface LookupResult {
  total: number;
  more: boolean;
  matches: DetailedTerm[];
}

export interface TranslatedItem extends CompactTerm {
  cue: string;
  check: string;
}

export interface ChecklistItem {
  id: string;
  zh: string;
  excluded: boolean;
  check: string;
}

export interface TranslateResult {
  engine: EngineName | "all";
  include: TranslatedItem[];
  exclude: TranslatedItem[];
  more: boolean;
  conflicts: string[];
  unmatched: string[];
  question: string;
  options: CompactTerm[];
  related: RelatedTerm[];
  checklist: ChecklistItem[];
  translator: string;
}

export interface CompareResult {
  engine: EngineName | "all";
  items: DetailedTerm[];
  notFound: string[];
  closelyRelated: boolean;
  alsoSee: RelatedTerm[];
}

export interface CategorySummary {
  name: string;
  count: number;
  samples: string[];
}

export interface ListResult {
  category?: string;
  total: number;
  more?: boolean;
  categories?: CategorySummary[];
  terms?: CompactTerm[];
}

export interface ToolDefinition {
  name: "gamelex_translate" | "gamelex_lookup" | "gamelex_compare" | "gamelex_list";
  description: string;
  parameters: Record<string, unknown>;
}

export function lookup(query: string, engine?: string): LookupResult;
export function describe(text: string, engine?: string): TranslateResult;
export function compare(ids: string[], engine?: string): CompareResult;
export function list(category?: string, engine?: string, limit?: number): ListResult;
export function normalizeEngine(engine?: string): EngineName | undefined;
export function run(name: string, args?: Record<string, unknown>): unknown;

export const categories: string[];
export const definitions: ToolDefinition[];
export const openaiTools: Array<{ type: "function"; function: ToolDefinition }>;
export const anthropicTools: Array<{
  name: string;
  description: string;
  input_schema: Record<string, unknown>;
}>;
