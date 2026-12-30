import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default {
	...nextVersion('NanJingWangYa.OsMonitor', (version) => [
		`https://www.os-monitor.com/OsMonitorServerSetup${version}.exe`,
	]),
	releaseNotes: { releaseNotesUrl: 'https://www.os-monitor.com/download/' },
};
