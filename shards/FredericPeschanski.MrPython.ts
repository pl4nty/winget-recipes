// Installers are committed to the win-installer branch as mrpython_<x_y_z[beta]>_install_FR.exe.
export default defineShard({
	strategy: async () => {
		const owner = 'nohtyprm';
		const repo = 'MrPython';
		const { data: branch } = await Anthelion.github.rest.repos.getBranch({
			owner,
			repo,
			branch: 'win-installer',
		});
		const commit = branch.commit.sha;
		const { data: tree } = await Anthelion.github.rest.git.getTree({
			owner,
			repo,
			tree_sha: commit,
			recursive: 'true',
		});
		const regex = /^mrpython_(?<v>\d+(?:_\d+)+[a-z]*)_install_FR\.exe$/;
		const latest = tree.tree
			.flatMap((entry) => {
				const m = entry.type === 'blob' && entry.path ? regex.exec(entry.path) : null;
				return m?.groups?.v
					? [{ path: entry.path as string, version: m.groups.v.replaceAll('_', '.') }]
					: [];
			})
			.sort((a, b) => Anthelion.compareVersions(a.version, b.version))
			.at(-1);
		if (!latest) throw new Error('No installer found on the win-installer branch');

		return { version: latest.version, data: { owner, repo, commit, latest } };
	},
	urls: ({ data: { owner, repo, commit, latest } }) => [
		`https://github.com/${owner}/${repo}/raw/${commit}/${latest.path.replaceAll(' ', '%20')}`,
	],
});
