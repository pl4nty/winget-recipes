export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rebisway',
		repo: 'freespeech',
		method: 'api-sort',
		tagRegex: /^windows-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/rebisway/freespeech/releases/download/{github.rawTag}/FreeSpeech-{version}-x64.msi',
	],
});
