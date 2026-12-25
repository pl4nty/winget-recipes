export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.xnview.com/old_versions/XnShellEx/',
		regex: /href="XnShellEx64-(\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: [
		'https://download.xnview.com/old_versions/XnShellEx/XnShellEx64-{version}.exe',
		'https://download.xnview.com/old_versions/XnShellEx/XnShellEx-{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://newsgroup.xnview.com/viewtopic.php?f=35&t=19027',
	},
});
