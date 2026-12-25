export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Feho',
		repo: 'LogNav',
	},
	urls: [
		'https://github.com/Feho/LogNav/releases/download/v{version}/lognav-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
