export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vrc-get',
		repo: 'vrc-get',
		method: 'api-list',
		tagRegex: /^gui-v/,
		perPage: 50,
	},
	urls: [
		'https://github.com/vrc-get/vrc-get/releases/download/{github.rawTag}/ALCOM-{version}-setup.exe',
	],
});
