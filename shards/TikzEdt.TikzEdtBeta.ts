import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('TikzEdt.TikzEdtBeta', (version) => [
	`https://storage.googleapis.com/google-code-archive-downloads/v2/code.google.com/tikzedt/TikzEdtBeta${version.replaceAll('.', '_')}.msi`,
]);
