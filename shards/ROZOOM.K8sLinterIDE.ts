export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ceh13-community',
		repo: 'rozoom',
		method: 'api-sort',
		tagRegex: /^app-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/ceh13-community/rozoom/releases/download/{github.rawTag}/ROZOOM_K8s_Linter_IDE_{version}_x64_slim_en-US.msi',
	],
});
