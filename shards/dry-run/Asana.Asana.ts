export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://desktop-downloads.asana.com/win32_x64/prod/RELEASES',
		regex: /\sAsana-(\d+(?:\.\d+)+)-full\.nupkg\s/i,
	},
	urls: ['https://desktop-downloads.asana.com/win32_x64/prod/v{version}/AsanaSetup.exe'],
});
