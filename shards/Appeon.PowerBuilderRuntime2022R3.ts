export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.appeon.com/Installer/InfoMaker_JP/version.txt',
		regex: /version=(?<version>22\.\d+\.\d+\.(?<build>\d+))/,
	},
	urls: [
		'https://download.appeon.com/Installer/InfoMaker_JP/PowerBuilderRuntime-{captures.build}/PowerBuilderRuntime.exe',
	],
});
