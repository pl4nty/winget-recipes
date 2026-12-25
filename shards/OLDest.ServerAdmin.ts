export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://serveradmin.su/en/',
		regex: /\/ServerAdmin\/ServerAdmin-(\d+(?:\.\d+)+)\.zip"/i,
	},
	urls: [
		{
			url: 'https://download.agbis.co/download/admin_tools/ServerAdmin/ServerAdmin-{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		source: 'github',
		owner: 'OLDest',
		repo: 'ServerAdmin',
		tag: 'v{version}',
		cleanup: false,
	},
});
