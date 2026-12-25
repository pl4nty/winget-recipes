export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fosrl',
		repo: 'windows-linux',
		method: 'api-list',
		tagRegex: /^windows-/,
	},
	urls: [
		'https://github.com/fosrl/windows-linux/releases/download/{github.rawTag}/pangolin-amd64-{version}.msi',
	],
});
