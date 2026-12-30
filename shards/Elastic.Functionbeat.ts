import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Elastic.Functionbeat', (version) => [
	`https://artifacts.elastic.co/downloads/beats/functionbeat/functionbeat-${version}-windows-x86_64.zip`,
]);
