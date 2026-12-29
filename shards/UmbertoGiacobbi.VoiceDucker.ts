export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'umbertotechnopreneur',
		repo: 'VoiceDucker',
		tagRegex: /-stable$/,
	},
	urls: [
		'https://github.com/umbertotechnopreneur/VoiceDucker/releases/download/{github.rawTag}/VoiceDucker-win-x64.zip',
		'https://github.com/umbertotechnopreneur/VoiceDucker/releases/download/{github.rawTag}/VoiceDucker-win-arm64.zip',
	],
});
