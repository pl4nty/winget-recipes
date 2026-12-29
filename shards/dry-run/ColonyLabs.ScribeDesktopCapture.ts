export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://colony-labs-public.s3.us-east-2.amazonaws.com/windows-minimal-updater.txt',
		regex: /Scribe_(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://colony-labs-public.s3.us-east-2.amazonaws.com/Scribe_{version}.msi'],
});
