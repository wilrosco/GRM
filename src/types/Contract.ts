export interface MusicContract {
  Artist: string;
  Title: string;
  Usages: string[];
  StartDate: string;
  EndDate?: string | null;
}

export interface PartnerContract {
  Partner: string;
  Usages: string[];
}
