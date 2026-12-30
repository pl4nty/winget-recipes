import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('NETGEAR.DiscoveryTool', (version) => [
	`https://www.downloads.netgear.com/files/GDC/NDT/NETGEAR_Discovery_Tool_Windows-V${version}.zip`,
]);
