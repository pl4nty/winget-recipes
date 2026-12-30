import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Advice.myADVICE.Auftragsverwaltung', (version) => [
	`https://advice.blob.core.windows.net/myadvice-apps/myADVICE.Auftragsverwaltung.${version}.exe`,
]);
