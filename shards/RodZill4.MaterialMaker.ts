export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RodZill4',
		repo: 'material-maker',
	},
	urls: [
		{
			url: 'https://github.com/RodZill4/material-maker/releases/download/{github.rawTag}/material_maker_{version|.|_}_windows.zip',
			nestedInstallerMatches: ['material_maker.exe'],
		},
	],
});
