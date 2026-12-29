export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/pidgin/rss?path=/Pidgin',
		regex: /pidgin-(\d+(?:\.\d+)+)-offline\.exe/i,
	},
	urls: [
		'https://sourceforge.net/projects/pidgin/files/Pidgin/{version}/pidgin-{version}-offline.exe/download',
	],
});
