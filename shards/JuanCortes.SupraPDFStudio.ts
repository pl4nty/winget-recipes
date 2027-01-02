export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'juacortesva',
		repo: 'suprapdf-studio-releases',
	},
	urls: [
		'https://github.com/juacortesva/suprapdf-studio-releases/releases/download/v{version}/SupraPDF_Studio_Setup_v{version}_Onyx.exe',
	],
});
