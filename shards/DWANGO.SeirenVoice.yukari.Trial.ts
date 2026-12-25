export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://seiren-voice.dmv.nico/product/yukari/',
		regex:
			/sv-packed-release\.s3\.ap-northeast-1\.amazonaws\.com\/Seiren Voice yuzuki_yukari trial a(?<version>\d+(?:\.\d+)+) l(?<library>\d+(?:\.\d+)+(?:_\d+(?:\.\d+)+)?)\.zip/i,
	},
	version: '{version}-{captures.library}',
	urls: [
		'https://sv-packed-release.s3.ap-northeast-1.amazonaws.com/Seiren%20Voice%20yuzuki_yukari%20trial%20a{version}%20l{captures.library}.zip',
	],
});
