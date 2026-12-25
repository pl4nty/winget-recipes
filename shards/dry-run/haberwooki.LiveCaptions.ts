export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'haberwooki',
		repo: 'dia_live_captions',
	},
	urls: [
		'https://github.com/haberwooki/dia_live_captions/releases/download/v{version}/LiveCaptions-Setup-{version}.exe',
	],
});
