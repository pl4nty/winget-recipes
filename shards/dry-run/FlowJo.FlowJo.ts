export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://flowjo.com/flowjo/download',
		regex: /x64\/FlowJo-(\d+(?:\.\d+)+)-installer\.exe/i,
	},
	urls: ['https://downloads.bdaccessportal.com/v11/win/x64/FlowJo-{version}-installer.exe'],
});
