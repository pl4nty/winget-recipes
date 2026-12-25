export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://rb-devops.com/products/hm-praxis',
		regex: /"softwareVersion":"(?<version>\d+(?:\.\d+)+)"/i,
	},
	urls: [
		'https://downloads.rb-devops.com/releases/hm-praxis/{version}/windows/x64/HM%20Praxis_{version}_x64-setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://rb-devops.com/products/hm-praxis',
	},
});
