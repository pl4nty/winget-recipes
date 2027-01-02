export default defineShard({
	strategy: 'json',
	version: '{version|-|.}',
	json: {
		url: 'https://www.synology.com/api/releaseNote/findChangeLog?identify=Presto&lang=en-global&os=Windows',
		path: 'info.versions..all_versions.0.version',
	},
	urls: [
		'https://global.synologydownload.com/download/Utility/Presto/{version}/Windows/Synology%20Presto-{version}.exe',
	],
});
