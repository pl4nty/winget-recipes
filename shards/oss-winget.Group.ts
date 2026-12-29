const owner = 'oss-winget';
const repo = 'oss-winget-storage';

// oss-winget commits each build to packages/<name>/<version>/ in its storage repo,
// so take the greatest version folder and pin its archive to the commit that last changed it.
function storagePackage(name: string) {
	const folder = `packages/${name}`;

	return defineShard({
		strategy: async () => {
			const { data: folders } = await Anthelion.github.rest.repos.getContent({
				owner,
				repo,
				path: folder,
			});
			if (!Array.isArray(folders)) throw new Error(`${folder} is not a folder`);
			const version = folders
				.filter((entry) => entry.type === 'dir' && /^\d+(?:\.\d+)*$/.test(entry.name))
				.map((entry) => entry.name)
				.sort(Anthelion.compareVersions)
				.at(-1);
			if (!version) throw new Error(`No ${name} version folders found`);

			const { data: files } = await Anthelion.github.rest.repos.getContent({
				owner,
				repo,
				path: `${folder}/${version}`,
			});
			if (!Array.isArray(files)) throw new Error(`${folder}/${version} is not a folder`);
			const archive = files.find((entry) => entry.type === 'file' && entry.name.endsWith('.zip'));
			if (!archive) throw new Error(`No archive in ${folder}/${version}`);
			const commit = await Anthelion.getLatestFileCommit({ owner, repo, path: archive.path });

			return { version, data: { commit, archive } };
		},
		urls: ({ data: { commit, archive } }) => [
			`https://github.com/${owner}/${repo}/raw/${commit}/${archive.path}`,
		],
		releaseNotes: ({ version, data: { commit } }) => ({
			releaseNotesUrl: `https://github.com/${owner}/${repo}/tree/${commit}/${folder}/${version}`,
		}),
	});
}

export default {
	'oss-winget.dtc': storagePackage('dtc'),
	'oss-winget.gperf': storagePackage('gperf'),
};
