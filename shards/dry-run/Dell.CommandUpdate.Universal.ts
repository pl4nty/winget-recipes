import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('Dell.CommandUpdate.Universal', (version) => [
	`https://dl.dell.com/FOLDER14424601M/1/Dell-Command-Update-Windows-Universal-Application_FGK9X_WIN64_${version}_A00.EXE`,
]);
