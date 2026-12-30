import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('FilesCommunity.FilesPreview', (version) => [
	`https://cdn.files.community/files/preview/Files.Package_${version}.0_Test/Files.Package_${version}.0_x64_arm64.msixbundle`,
]);
