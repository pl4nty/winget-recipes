import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('fasm.fasm', (version) => [
	`https://flatassembler.net/fasmw${version.replaceAll('.', '')}.zip`,
]);
