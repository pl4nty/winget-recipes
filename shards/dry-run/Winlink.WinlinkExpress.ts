import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('Winlink.WinlinkExpress', (version) => [
	`https://downloads.winlink.org/User%20Programs/Winlink_Express_install_${version.replaceAll('.', '-')}.zip`,
]);
