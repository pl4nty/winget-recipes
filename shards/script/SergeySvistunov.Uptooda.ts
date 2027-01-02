import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';
import { match } from 'anthelion/helpers';

// Tags are 1.4.8, but the package version appends the build number from the asset names (1.4.8.5600).
export default defineShard(async () => {
	const release = await getLatestRelease({
		owner: 'zenden2k',
		repo: 'uptooda',
		useLatestEndpoint: true,
		assetRegex: '^uptooda-\\d+(?:\\.\\d+)+-build-\\d+-(?:x64|x86|arm64)-setup\\.exe$',
	});
	const {
		captures: { version, build },
	} = match(
		release.assetNames().join('\n'),
		/^uptooda-(?<version>\d+(?:\.\d+)+)-build-(?<build>\d+)-x64-setup\.exe$/m,
		'No uptooda x64 setup asset found',
	);

	return {
		version: `${version}.${build}`,
		urls: () => release.urls(),
	};
});
