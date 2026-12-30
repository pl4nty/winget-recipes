import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('NHSEngland.NHSCredentialManagement', (version) => [
	`https://files.digital.nhs.uk/assets/Services/Care%20Identity%20Service/Technical%20services/Credential%20management/NHS.CredentialManagement.Setup-${version}.signed.msi`,
]);
