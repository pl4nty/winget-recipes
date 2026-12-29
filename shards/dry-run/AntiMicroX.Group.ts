const antimicrox = defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AntiMicroX',
		repo: 'antimicrox',
	},
	urls: [
		'https://github.com/AntiMicroX/antimicrox/releases/download/{version}/antimicrox-{version}-Windows-AMD64.exe',
	],
});

export default {
	'AntiMicroX.antimicrox': antimicrox,
	'AntiMicroX.antimicroxPortable': antimicrox,
};
