import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default {
	...nextVersion('Autodesk.EAGLE', (version) => [
		`https://trial2.autodesk.com/NET17SWDLD/2017/EGLPRM/ESD/Autodesk_EAGLE_${version}_English_Win_64bit.exe`,
	]),
	releaseNotes: {
		releaseNotesUrl: 'http://eagle.autodesk.com/eagle/release-notes',
	},
};
