// The repo publishes several apps, and releases of the others push Scout off the first
// page of the release list, so look up its tags by prefix.
const owner = 'base-14';
const repo = 'public-apps';
const prefix = 'refs/tags/scout-v';

export default defineShard({
	strategy: async () => {
		const { data: refs } = await Anthelion.github.rest.git.listMatchingRefs({
			owner,
			repo,
			ref: 'tags/scout-v',
			per_page: 100,
		});
		const version = refs
			.map(({ ref }) => ref.slice(prefix.length))
			.filter((version) => /^\d+(?:\.\d+)+$/.test(version))
			.sort(Anthelion.compareVersions)
			.at(-1);
		if (!version) throw new Error('No Scout tag found');

		return { version };
	},
	urls: [
		'https://github.com/base-14/public-apps/releases/download/scout-v{version}/scout-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/base-14/public-apps/releases/download/scout-v{version}/scout-{version}-aarch64-pc-windows-msvc.zip',
	],
});
