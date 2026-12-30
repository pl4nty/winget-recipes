import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('ChemAxon.jchemdotnetapi', (version) => [
	`https://dl.chemaxon.com/jchem-net-api/${version}/ChemAxon_NET_API_${version}.msi`,
]);
