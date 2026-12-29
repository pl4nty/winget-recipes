export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amsdias',
		repo: 'Keet',
	},
	urls: [
		'https://github.com/amsdias/Keet/releases/download/v{version}/keet-v{version}-windows-x86_64.msi',
		'https://github.com/amsdias/Keet/releases/download/v{version}/keet-v{version}-windows-x86_64.exe.zip',
	],
});
