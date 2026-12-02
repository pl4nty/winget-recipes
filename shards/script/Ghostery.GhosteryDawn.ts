import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';
import { match } from 'anthelion/helpers';

// Release tags are dates (2024-12-10); the package version is only in the asset names.
export default defineShard(async () => {
	const release = await getLatestRelease({ owner: 'ghostery', repo: 'user-agent-desktop', useLatestEndpoint: true });
	const names = release.assetNames().join('\n');
	const {
		captures: { version },
	} = match(names, /^Ghostery-(?<version>\d+(?:\.\d+)+)\.en-US\.win64\.installer-stub\.exe$/m, 'No Ghostery win64 stub installer found');
	const base = `https://github.com/ghostery/user-agent-desktop/releases/download/${release.rawTag}/Ghostery-${version}`;

	return {
		version,
		urls: () => [
			`${base}.en-US.win64.installer-stub.exe`,
			`${base}.de.win64.installer-stub.exe`,
			`${base}.fr.win64.installer-stub.exe`,
			`${base}.en-US.win64-aarch64.installer-stub.exe`,
			`${base}.de.win64-aarch64.installer-stub.exe`,
			`${base}.fr.win64-aarch64.installer-stub.exe`,
		],
	};
});
