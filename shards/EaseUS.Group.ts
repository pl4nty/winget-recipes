import { latestUpstreamVersion } from '../scripts/shards-lib/winget';

const exists = async (url: string) => (await fetch(url, { method: 'HEAD' })).ok;

// EaseUS publishes no version anywhere: the download button serves a dated web
// stub, and only the full offline installer keeps a versioned URL that answers
// 403 until a build exists. Start from the newest version already in
// winget-pkgs and walk forward through the next patch, minor and major builds.
function offlineInstaller(id: string, installerUrl: (version: string) => string) {
	return defineShard({
		strategy: async () => {
			let version = await latestUpstreamVersion(id);

			for (;;) {
				const [major, minor, patch] = version.split('.').map(Number) as [number, number, number];
				const candidates = [
					`${major}.${minor}.${patch + 1}`,
					`${major}.${minor}.${patch + 2}`,
					`${major}.${minor + 1}.0`,
					`${major + 1}.0.0`,
				];
				let next: string | undefined;
				for (const candidate of candidates) {
					if (await exists(installerUrl(candidate))) {
						next = candidate;
						break;
					}
				}
				if (!next) {
					break;
				}
				version = next;
			}

			return { version };
		},
		urls: ({ version }) => [installerUrl(version)],
	});
}

export default {
	'EaseUS.TodoBackup': offlineInstaller(
		'EaseUS.TodoBackup',
		(version) => `https://d1.easeus.com/tb/free/TodoBackup${version}_free.exe`,
	),
	'EaseUS.TodoPCTrans': offlineInstaller(
		'EaseUS.TodoPCTrans',
		(version) => `https://d1.easeus.com/pctrans/free/pct${version}_free.exe`,
	),
};
