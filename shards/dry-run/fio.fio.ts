export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'axboe',
		repo: 'fio',
		tagRegex: /^fio-/,
	},
	urls: [
		'https://github.com/axboe/fio/releases/download/{github.rawTag}/fio-{version}-x86.msi',
		'https://github.com/axboe/fio/releases/download/{github.rawTag}/fio-{version}-x64.msi',
	],
});
