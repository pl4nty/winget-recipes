export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.kde.org/stable/gcompris/qt/windows/',
		regex: /gcompris-teachers-(\d+(?:\.\d+)+)-win64-gcc\.exe/i,
	},
	urls: [
		'https://download.kde.org/stable/gcompris/qt/windows/gcompris-teachers-{version}-win64-gcc.exe',
		'https://download.kde.org/stable/gcompris/qt/windows/gcompris-qt-{version}-win64-gcc.msi',
	],
});
