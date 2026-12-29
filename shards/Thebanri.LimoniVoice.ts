export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thebanri',
		repo: 'limoni-voice',
	},
	urls: [
		'https://github.com/thebanri/limoni-voice/releases/download/v{version}/limoni-voice_v{version}_windows_amd64.exe',
		'https://github.com/thebanri/limoni-voice/releases/download/v{version}/limoni-voice_v{version}_windows_arm64.exe',
	],
});
