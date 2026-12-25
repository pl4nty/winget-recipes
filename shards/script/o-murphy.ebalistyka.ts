import { defineShard } from 'anthelion';
import { githubClient } from 'anthelion/config';
import { getLatestRelease } from 'anthelion/github';
import { match } from 'anthelion/helpers';

// The package version ends in the Flutter build number, which the tag leaves out: pubspec.yaml has
// 0.1.22+214 for tag v0.1.22, and winget-pkgs writes 0.1.22.214.
export default defineShard(async () => {
	const repository = { owner: 'o-murphy', repo: 'ebalistyka' };
	const { rawTag, version } = await getLatestRelease({ ...repository, tagRegex: '^v(?=\\d+\\.\\d+\\.\\d+$)' });
	const { data: pubspec } = await githubClient.rest.repos.getContent({
		...repository,
		path: 'pubspec.yaml',
		ref: rawTag,
		mediaType: { format: 'raw' },
	});
	const {
		groups: [name, build],
	} = match(pubspec, /^version:\s*["']?(\d+(?:\.\d+)+)\+(\d+)/m, 'No version with a build number in pubspec.yaml');
	if (name !== version) throw new Error(`pubspec.yaml has version ${name}, but the tag is ${rawTag}`);
	const base = `https://github.com/o-murphy/ebalistyka/releases/download/${rawTag}`;

	return {
		version: `${version}.${build}`,
		urls: () => [
			{ url: `${base}/ebalistyka_windows_x86_64.zip`, nestedInstallerMatches: ['ebalistyka.exe'] },
			`${base}/ebalistyka_windows_x86_64.msix`,
		],
		releaseNotes: { source: 'github', ...repository, tag: rawTag },
	};
});
