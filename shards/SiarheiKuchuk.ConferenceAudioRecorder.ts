export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'drweb86',
		repo: 'conference-audio-recorder',
	},
	urls: [
		'https://github.com/drweb86/conference-audio-recorder/releases/download/{version}/conference-audio-recorder_{version}_windows_setup.exe',
	],
});
