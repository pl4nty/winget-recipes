import { defineShard } from 'anthelion';
import { githubClient } from 'anthelion/config';
import { compareVersions } from 'anthelion/helpers';

// The repo publishes many product releases, so the shell releases (shell-v<version>) fall off the release list. Read the tags.
export default defineShard(async () => {
	const { data: refs } = await githubClient.rest.git.listMatchingRefs({ owner: 'Aitherium', repo: 'awdk', ref: 'tags/shell-v' });
	const version = refs
		.map(({ ref }) => /^refs\/tags\/shell-v(\d+(?:\.\d+)+)$/.exec(ref)?.[1])
		.filter((version) => version !== undefined)
		.sort(compareVersions)
		.at(-1);
	if (!version) throw new Error('No shell-v tag in Aitherium/awdk');

	return {
		version,
		urls: () => [`https://github.com/Aitherium/awdk/releases/download/shell-v${version}/aither-shell-win64.exe`],
		releaseNotes: { source: 'github', owner: 'Aitherium', repo: 'awdk', tag: `shell-v${version}`, cleanup: false },
	};
});
