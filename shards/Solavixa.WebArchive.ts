export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Solavixa',
		repo: 'web-archive-studio',
	},
	urls: [
		'https://github.com/Solavixa/web-archive-studio/releases/download/{version}/Solavixa_SWA_{version}_Setup.exe',
	],
});
