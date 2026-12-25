export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GDRETools',
		repo: 'gdsdecomp',
	},
	urls: [
		'https://github.com/GDRETools/gdsdecomp/releases/download/{github.rawTag}/GDRE_tools-v{version}-windows.zip',
	],
});
