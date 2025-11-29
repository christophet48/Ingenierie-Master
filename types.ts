
export type TabId = 'tab-method' | 'tab-questionnaire' | 'tab-analysis';

export interface Tab {
  id: TabId;
  label: string;
}