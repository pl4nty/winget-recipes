export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://lockscreen.softros.com/',
		regex: /Version:<\/th>\s*<td>(?<release>\d+\.\d+) \(build (?<build>\d+)\)/i,
	},
	version: '{captures.release}.{captures.build}.0',
	urls: [
		'https://download.softros.com/tls/TransparentLockScreen{captures.release}.{captures.build}.msi',
	],
});
