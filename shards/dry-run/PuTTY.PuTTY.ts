export default defineShard({
	strategy: 'page-match',
	version: '{version}.0.0',
	pageMatch: {
		url: 'https://www.chiark.greenend.org.uk/~sgtatham/putty/latest.html',
		regex: /w32\/putty-(\d+(?:\.\d+)+)-installer\.msi/i,
	},
	urls: [
		'https://the.earth.li/~sgtatham/putty/{version}/w32/putty-{version}-installer.msi',
		'https://the.earth.li/~sgtatham/putty/{version}/w64/putty-64bit-{version}-installer.msi',
		'https://the.earth.li/~sgtatham/putty/{version}/wa64/putty-arm64-{version}-installer.msi',
		'https://the.earth.li/~sgtatham/putty/{version}/w32/putty.zip',
		'https://the.earth.li/~sgtatham/putty/{version}/w64/putty.zip',
		'https://the.earth.li/~sgtatham/putty/{version}/wa64/putty.zip',
	],
});
