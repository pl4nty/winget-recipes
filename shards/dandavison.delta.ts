export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dandavison',
		repo: 'delta',
	},
	urls: [
		'https://github.com/dandavison/delta/releases/download/{version}/delta-{version}-x86_64-pc-windows-msvc.zip',
	],
});
