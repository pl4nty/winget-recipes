// The vendor commits the portable exe to the master branch, with the version only in its file name.
export default defineShard({
	strategy: async () => {
		const owner = 'boan-anbo';
		const repo = 'Zotero-Citation-Picker-for-Windows';
		const { data: branch } = await Anthelion.github.rest.repos.getBranch({
			owner,
			repo,
			branch: 'master',
		});
		const commit = branch.commit.sha;
		const { data: tree } = await Anthelion.github.rest.git.getTree({
			owner,
			repo,
			tree_sha: commit,
			recursive: 'true',
		});
		const regex = /^ZoteroWindowsPicker_v\.(?<v>\d+(?:\.\d+)+)\.exe$/;
		const latest = tree.tree
			.flatMap((entry) => {
				const m = entry.type === 'blob' && entry.path ? regex.exec(entry.path) : null;
				return m?.groups?.v ? [{ path: entry.path as string, version: m.groups.v }] : [];
			})
			.sort((a, b) => Anthelion.compareVersions(a.version, b.version))
			.at(-1);
		if (!latest) throw new Error('No installer found on the master branch');

		return { version: latest.version, data: { owner, repo, commit, latest } };
	},
	releaseNotes: ({ data: { owner, repo } }) => ({
		releaseNotesUrl: `https://github.com/${owner}/${repo}#update-history`,
	}),
	urls: ({ data: { owner, repo, commit, latest } }) => [
		`https://github.com/${owner}/${repo}/raw/${commit}/${latest.path.replaceAll(' ', '%20')}`,
	],
});
