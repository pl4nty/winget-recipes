import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Admobilize.AdMobilize.MalosVision', (version) => [
	`https://win-installers.admobilize.com/malos-vision/Malos-Vision-${version}-win64.msi`,
	`https://win-installers.admobilize.com/malos-vision/Malos-Vision-${version}-win32.msi`,
]);
