import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('KIR.Szafir', (version) => [
	`https://cdn.elektronicznypodpis.pl/Szafir/Szafir_${version.replace(/\.(\d+)$/, '_b$1')}_x86_jre11.msi`,
	`https://cdn.elektronicznypodpis.pl/Szafir/Szafir_${version.replace(/\.(\d+)$/, '_b$1')}_x64_jre11.msi`,
]);
