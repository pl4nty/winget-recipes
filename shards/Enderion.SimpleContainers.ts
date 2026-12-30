import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Enderion.SimpleContainers', (version) => [
	`https://files.simplecontainers.app/cli/rel/${version}/simplecontainers-cli-${version}-windows-386.zip`,
	`https://files.simplecontainers.app/cli/rel/${version}/simplecontainers-cli-${version}-windows-arm64.zip`,
	`https://files.simplecontainers.app/cli/rel/${version}/simplecontainers-cli-${version}-windows-amd64.zip`,
]);
