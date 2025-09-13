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
/**
 * 
 * @param text - raw text content of the music contracts file
 * @param partnerName 
 * @returns 
 */

export function parseMusicContracts(
  text: string,
  partnerName?: string
): MusicContract[] {
  return text
    .trim()
    .split('\n')
    .slice(1)
    .map((line) => {
      const [Artist, Title, Usages, StartDate, EndDate] = line.split('|');

      let filteredUsages: string[] = Usages.split(',').map((u) => u.trim());

      if (partnerName) {
        const name = partnerName.toLowerCase();
        if (name === 'youtube') filteredUsages = filteredUsages.filter(u => /streaming/i.test(u));
        if (name === 'itunes') filteredUsages = filteredUsages.filter(u => /digital download/i.test(u));
      }

      return {
        Artist: Artist.trim(),
        Title: Title.trim(),
        Usages: filteredUsages,
        StartDate: StartDate.trim(),
        EndDate: EndDate?.trim() || null,
      };
    });
}

export function parsePartnerContracts(text: string): PartnerContract[] {
  return text
    .trim()
    .split('\n')
    .slice(1)
    .map((line) => {
      const [Partner, Usages] = line.split('|');
      return {
        Partner: Partner.trim(),
        Usages: Usages.split(',').map(u => u.trim()),
      };
    });
}

export function filterContracts(
  musicContracts: MusicContract[],
  effectiveDate: string
): MusicContract[] {
  const date = new Date(effectiveDate);
  return musicContracts.filter(contract => {
    const start = new Date(contract.StartDate);
    const end = contract.EndDate ? new Date(contract.EndDate) : null;
    const isActive = date >= start && (!end || date <= end);
    return isActive && contract.Usages.length > 0;
  });
}
