import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Egnyte.Addin', (version) => [
	`https://egnyte-cdn.egnyte.com/officeaddin/win/en-us/${version}/EgnyteOfficeAddin_v${version}.msi`,
]);
