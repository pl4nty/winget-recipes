import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default {
	...nextVersion('Quanshi.QuanshiMeeting', (version) => [
		`https://dle.quanshi.com/onemeeting/download/auto/${version}/G-Net_MeetNow_Setup_E_${version}.exe`,
	]),
	releaseNotes: { releaseNotesUrl: 'https://www.quanshi.com/pricing-product' },
};
