// Releases are committed as Binary Archive/UI++<version>.zip on main (no GitHub releases).
export default defineShard({
	strategy: async () => {
		const owner = 'jason4tw';
		const repo = 'UIPlusPlus';
		const { data: branch } = await Anthelion.github.rest.repos.getBranch({
			owner,
			repo,
			branch: 'main',
		});
		const commit = branch.commit.sha;
		const { data: tree } = await Anthelion.github.rest.git.getTree({
			owner,
			repo,
			tree_sha: commit,
			recursive: 'true',
		});
		const regex = /^Binary Archive\/UI\+\+(?<v>\d+(?:\.\d+)+)\.zip$/;
		const latest = tree.tree
			.flatMap((entry) => {
				const m = entry.type === 'blob' && entry.path ? regex.exec(entry.path) : null;
				return m?.groups?.v ? [{ path: entry.path as string, version: m.groups.v }] : [];
			})
			.sort((a, b) => Anthelion.compareVersions(a.version, b.version))
			.at(-1);
		if (!latest) throw new Error('No installer found on the main branch');

		return { version: latest.version, data: { owner, repo, commit, latest } };
	},
	urls: ({ data: { owner, repo, commit, latest } }) => {
		const url = `https://github.com/${owner}/${repo}/raw/${commit}/${latest.path.replaceAll(' ', '%20')}`;
		return [
			{ url, overrides: { Architecture: 'x86' }, nestedInstallerMatches: ['x86/UI++.exe'] },
			{ url, overrides: { Architecture: 'x64' }, nestedInstallerMatches: ['x64/UI++64.exe'] },
		];
	},
});
