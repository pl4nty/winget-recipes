import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('KIR.Szafir.EXE', (version) => [
	`https://cdn.elektronicznypodpis.pl/autoupdate/Szafir_${version.replace(/\.(\d+)$/, '_b$1')}_jre11.exe`,
]);
