export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://storage.googleapis.com/magicnotes-desktop-releases/magicnotes-desktop/win32/x64/RELEASES',
		regex: /\sBeamUpLTD\.MagicNotes-(\d+(?:\.\d+)+)-full\.nupkg\s/i,
	},
	urls: [
		{
			url: 'https://storage.googleapis.com/magicnotes-desktop-releases/magicnotes-desktop/win32/x64/Beam%20Notes-{version}%20Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
