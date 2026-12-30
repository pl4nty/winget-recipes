import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default {
	...nextVersion('UCloud.US3Browser', (version) => [
		`https://us3-release.cn-bj.ufileos.com/us3browser/us3browser-${version}.exe`,
	]),
	releaseNotes: {
		releaseNotesUrl: 'https://docs.ucloud.cn/ufile/tools/us3Browser/ReleaseNote',
	},
};
