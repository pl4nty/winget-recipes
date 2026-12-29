export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'scarletkc',
		repo: 'Hatoba',
	},
	urls: [
		'https://github.com/scarletkc/Hatoba/releases/download/v{version}/Hatoba_{version}_windows-x64-setup.exe',
	],
});
