import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Apollo.Music', (version) => [
	`https://apollo.devtype.com.br/releases/v${version}/apollo-music_${version}_x64-setup.exe`,
]);
