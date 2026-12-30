import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('Adobe.DNGConverter', (version) => [
	`https://download.adobe.com/pub/adobe/dng/win/AdobeDNGConverter_x64_${version.replaceAll('.', '_')}.exe`,
	`https://download.adobe.com/pub/adobe/dng/win/AdobeDNGConverter_arm64_${version.replaceAll('.', '_')}.exe`,
]);
