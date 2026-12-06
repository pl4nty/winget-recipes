import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';
import { compareVersions } from 'anthelion/helpers';

// The rolling snapshot release keeps older installers, so take the greatest version.
export default defineShard(async () => {
	const release = await getLatestRelease({ owner: 'yyqh01', repo: 'reaper_actuator', kind: 'all' });
	const [latest] = release.assets
		.flatMap((asset) => {
			const version = /^REAPERActionCommandActuator_\d{4}\.\d{2}\.\d{2}\.(\d+(?:\.\d+)*)\.exe$/i.exec(asset.name)?.[1];
			return version ? [{ version, url: asset.browser_download_url }] : [];
		})
		.sort((a, b) => compareVersions(b.version, a.version));
	if (!latest) throw new Error('No REAPERActionCommandActuator installer in the snapshot release');

	return {
		version: latest.version,
		urls: () => [{ url: latest.url, architecture: 'x64' }],
		releaseNotes: { releaseNotesUrl: 'https://github.com/yyqh01/reaper_actuator/releases/tag/snapshot' },
	};
});
