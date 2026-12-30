import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('DrayTek.SmartVPN', (version) => [
	`https://fw.draytek.com.tw/Utility/Smart%20VPN%20Client/v${version}/Smart-VPN-Client_v${version}.zip`,
]);
