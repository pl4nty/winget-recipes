export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TRGamer-tech',
		repo: 'FluentTaskScheduler',
		tagRegex: /^V/,
	},
	urls: [
		'https://github.com/TRGamer-tech/FluentTaskScheduler/releases/download/{github.rawTag}/Setup-x64.msi',
		'https://github.com/TRGamer-tech/FluentTaskScheduler/releases/download/{github.rawTag}/Setup-arm64.msi',
	],
});
