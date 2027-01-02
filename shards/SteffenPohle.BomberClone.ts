export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		project: 'bomberclone',
		path: '/bomberclone',
		regex: /bomberclone-(\d+(?:\.\d+)+)\.exe/,
	},
	urls: [
		'https://sourceforge.net/projects/bomberclone/files/bomberclone/bomberclone-{version}.exe/download',
	],
});
