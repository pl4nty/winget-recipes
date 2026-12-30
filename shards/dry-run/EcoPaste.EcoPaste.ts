export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ayangweb',
		repo: 'EcoPaste',
	},
	urls: [
		'https://github.com/ayangweb/EcoPaste/releases/download/v{version}/ecopaste-{version}-windows-x64-setup.exe',
		'https://github.com/ayangweb/EcoPaste/releases/download/v{version}/ecopaste-{version}-windows-arm64-setup.exe',
	],
});
