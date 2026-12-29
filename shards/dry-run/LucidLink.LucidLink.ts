export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://releases.lucidlink.com/prod/win/installer.json',
		regex: /lucidlink-(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: ['https://releases.lucidlink.com/prod/win/lucidlink-{version}-x64.msi'],
});
