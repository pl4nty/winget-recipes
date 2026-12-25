export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sunuuc',
		repo: 'mpv-AnimeFusion',
		tagRegex: /^standalone-v/,
	},
	urls: [
		'https://github.com/sunuuc/mpv-AnimeFusion/releases/download/{github.rawTag}/mpv-AnimeFusion-{version}-setup-x64.exe',
	],
});
