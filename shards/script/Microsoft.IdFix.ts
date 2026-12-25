import { defineShard } from 'anthelion';
import { githubClient } from 'anthelion/config';
import { compareVersions } from 'anthelion/helpers';

// The repository has no releases or tags: each MSI is committed to its MSIs folder with the version in the file name.
export default defineShard(async () => {
	const { data: files } = await githubClient.rest.repos.getContent({ owner: 'microsoft', repo: 'idfix', path: 'MSIs' });
	if (!Array.isArray(files)) throw new Error('MSIs is not a folder in microsoft/idfix');
	const version = files
		.map(({ name }) => /^IdFix\.Setup\.(\d+(?:\.\d+)+)\.msi$/i.exec(name)?.[1])
		.filter((version) => version !== undefined)
		.sort(compareVersions)
		.at(-1);
	if (!version) throw new Error('No IdFix MSI in microsoft/idfix');

	return {
		version,
		urls: () => [`https://github.com/microsoft/idfix/raw/refs/heads/master/MSIs/IdFix.Setup.${version}.msi`],
	};
});
