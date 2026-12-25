export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'misfitmodel3d',
		file: 'mm3d-{version}/mm3d-',
	},
	urls: [
		'https://sourceforge.net/projects/misfitmodel3d/files/misfitmodel3d-devel/mm3d-{version}/mm3d-{version|.|_}-win32-installer.exe/download',
	],
});
