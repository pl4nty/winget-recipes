export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tangency-labs',
		repo: 'solidcraft',
	},
	urls: [
		'https://github.com/tangency-labs/solidcraft/releases/download/v{version}/solidcraft-{version}-windows-x64.msi',
		'https://github.com/tangency-labs/solidcraft/releases/download/v{version}/solidcraft-{version}-windows-x86.msi',
		'https://github.com/tangency-labs/solidcraft/releases/download/v{version}/solidcraft-{version}-windows-arm64.msi',
	],
});
