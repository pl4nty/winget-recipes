export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aegisulf',
		repo: 'LycanZip',
	},
	urls: [
		'https://github.com/Aegisulf/LycanZip/releases/download/v{version}/LycanZip-{version}-Setup.exe',
	],
});
