import { Router, Request, Response } from 'express';
import { MusicContract } from '../../types/Contract';
import { parseMusicContracts, parsePartnerContracts, filterContracts } from './utils/grmUtils';



interface GrmRequestBody {
  musicContractsText: string;
  partnerContractsText: string; 
  partnerName: string;
  effectiveDate: string;
}

const router = Router();


/** * POST /api/grm
 * Body: { musicContractsText, partnerName, effectiveDate }
 * Response: { contracts: MusicContract[] } or { error: string }
 */

router.post('/', (req: Request<{}, {}, GrmRequestBody>, res: Response) => {
  const { musicContractsText, partnerName, effectiveDate } = req.body;

  if (!musicContractsText || !partnerName || !effectiveDate) {
    return res.status(400).json({ error: 'Missing required data.' });
  }

  try {

    const musicContracts: MusicContract[] = parseMusicContracts(musicContractsText, partnerName);
    const activeContracts = filterContracts(musicContracts, effectiveDate);

    res.json({ contracts: activeContracts });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error processing files.' });
  }
});

export default router;
