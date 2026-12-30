import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'Movavi.MovaviVideoEditorPlus',
	(version) => [
		`https://cs18.movavi.com/dl/videoeditorplus/videoeditorplus22/MovaviVideoEditorPlusSetup_${version.replaceAll('.', '_')}_x64.exe`,
	],
	{ fixed: 1 },
);
