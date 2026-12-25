export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'patchcleaner',
		file: 'v{version}/PatchCleanerPortable_',
	},
	urls: [
		'https://sourceforge.net/projects/patchcleaner/files/PatchCleaner_Portable/v{version}/PatchCleanerPortable_{version|.|_}.zip/download',
	],
});
