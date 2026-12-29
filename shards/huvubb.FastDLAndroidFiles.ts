export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huvubb',
		repo: 'fastdl-android',
		method: 'api-sort',
		tagRegex: /^windows-acquisition-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/huvubb/fastdl-android/releases/download/{github.rawTag}/fastdl-android-acquisition-{version}-windows-x64.zip',
	],
});
