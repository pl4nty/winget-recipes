export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'base-14',
		repo: 'public-apps',
		method: 'api-sort',
		tagRegex: /^scout-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/base-14/public-apps/releases/download/{github.rawTag}/scout-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/base-14/public-apps/releases/download/{github.rawTag}/scout-{version}-aarch64-pc-windows-msvc.zip',
	],
});
