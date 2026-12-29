export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.kde.org/stable/kdiff3/',
		regex: /kdiff3-(\d+(?:\.\d+)+)-windows-x86_64\.exe/i,
	},
	urls: ['https://download.kde.org/stable/kdiff3/kdiff3-{version}-windows-x86_64.exe'],
});
