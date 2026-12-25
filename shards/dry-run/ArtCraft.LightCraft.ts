export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'lightcraft',
	},
	urls: [
		'https://github.com/storytold/lightcraft/releases/download/v{version}/lightcraft-{version}-windows-x64.msi',
		'https://github.com/storytold/lightcraft/releases/download/v{version}/lightcraft-{version}-windows-arm64.msi',
	],
});
