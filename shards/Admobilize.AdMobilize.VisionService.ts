import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Admobilize.AdMobilize.VisionService', (version) => [
	`https://storage.googleapis.com/win-installers.admobilize.com/admobilize-vision-service/admobilize_vision_service-${version}-win32---winget.msi`,
]);
