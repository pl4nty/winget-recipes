export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Moebytes',
		repo: 'Waifu2x-Upscaler',
	},
	urls: [
		'https://github.com/Moebytes/Waifu2x-Upscaler/releases/download/v{version}/Waifu2x-GUI-Setup-{version}.exe',
	],
});
