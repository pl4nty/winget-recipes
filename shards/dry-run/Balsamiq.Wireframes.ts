export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://builds.balsamiq.com/bwd/win.jsonp',
		regex: /"version"\s*:\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		'https://build_archives.s3.amazonaws.com/Wireframes-Windows/Balsamiq_Wireframes_{version}_x86_Setup.exe',
		'https://build_archives.s3.amazonaws.com/Wireframes-Windows/Balsamiq_Wireframes_{version}_x64_Setup.exe',
	],
});
