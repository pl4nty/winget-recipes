import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Amebis.Hipsis', (version) => [
	`https://prenos.amebis.si/Hipsis/${version}/Hipsis.Win32.It.msi`,
	`https://prenos.amebis.si/Hipsis/${version}/Hipsis.Win32.Sl.msi`,
]);
