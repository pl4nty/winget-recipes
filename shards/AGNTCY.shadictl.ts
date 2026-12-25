export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'agntcy',
		repo: 'shadi',
		method: 'api-sort',
		tagRegex: /^agntcy\-shadi\-cli\-v/,
	},
	urls: [
		'https://github.com/agntcy/shadi/releases/download/{github.rawTag}/shadictl-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
