export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gabrielolvv',
		repo: 'ghostclip',
	},
	urls: [
		'https://github.com/gabrielolvv/ghostclip/releases/download/v{version}/Ghostclip-win-Setup.exe',
	],
});
