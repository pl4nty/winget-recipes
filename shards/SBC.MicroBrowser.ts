import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('SBC.MicroBrowser', (version) => [
	`https://sbc-support.com/uploads/tx_srcproducts/SBC_MicroBrowser_V${version.replace('.', '_')}.zip`,
]);
