export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GOALLINNOOUT',
		repo: 'Devmate',
	},
	urls: [
		'https://github.com/GOALLINNOOUT/Devmate/releases/download/v{version}/devmate-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
