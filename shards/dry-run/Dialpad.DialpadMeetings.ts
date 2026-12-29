export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://storage.googleapis.com/uc_native/stable/win32/x64/RELEASES',
		regex: /dialpadmeetings-(\d+(?:\.\d+)+)-full/i,
	},
	urls: ['https://storage.googleapis.com/uc_native/stable/win32/x64/DialpadMeetingsSetup.msi'],
});
