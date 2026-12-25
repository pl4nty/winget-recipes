export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Equicord',
		repo: 'Equibop',
	},
	urls: [
		'https://github.com/Equicord/Equibop/releases/download/v{version}/Equibop-Setup-{version}.exe',
	],
});
