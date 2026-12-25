export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'orthogonalhq',
		repo: 'apm',
	},
	urls: [
		'https://github.com/orthogonalhq/apm/releases/download/v{version}/apm-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
