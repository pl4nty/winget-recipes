import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Quanshi.QuanshiMeeting.MSI', (version) => [
	`https://dle.quanshi.com/onemeeting/download/auto/msi/${version}/G-Net_MeetNow_Setup_E_${version}_admin.msi`,
]);
