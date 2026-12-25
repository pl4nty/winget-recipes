export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BlueMystical',
		repo: 'EDHM_UI',
	},
	urls: [
		'https://github.com/BlueMystical/EDHM_UI/releases/download/{github.rawTag}/edhm-ui-v3-windows-x64.exe',
	],
});
