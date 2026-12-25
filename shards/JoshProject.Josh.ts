export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'josh-project',
		repo: 'josh',
		tagRegex: /^r/,
	},
	urls: [
		'https://github.com/josh-project/josh/releases/download/{github.rawTag}/josh-{version}-aarch64-pc-windows-msvc.zip',
		'https://github.com/josh-project/josh/releases/download/{github.rawTag}/josh-{version}-x86_64-pc-windows-msvc.zip',
	],
});
