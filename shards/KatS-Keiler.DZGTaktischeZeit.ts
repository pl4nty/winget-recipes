export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KatS-Keiler',
		repo: 'DZG-Taktische-Zeit-Releases',
	},
	urls: [
		'https://github.com/KatS-Keiler/DZG-Taktische-Zeit-Releases/releases/download/{github.rawTag}/DZG_Taktische_Zeit_Setup.exe',
	],
});
