import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('Zivver.ZivverOfficePlugin', (version) => [
	`https://downloads.zivver.com/officeplugin/releases/${version}/Zivver.OfficePlugin.Installer-${version}.msi`,
]);
