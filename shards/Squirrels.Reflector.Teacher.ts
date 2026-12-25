export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.airsquirrels.com/reflector/download',
		regex:
			/download\.airsquirrels\.com\/ReflectorTeacher\/Windows\/ReflectorTeacher(\d+\.\d+\.\d+)-64\.msi/i,
	},
	version: '{version}.0',
	urls: [
		'https://download.airsquirrels.com/ReflectorTeacher/Windows/ReflectorTeacher{version}-32.msi',
		'https://download.airsquirrels.com/ReflectorTeacher/Windows/ReflectorTeacher{version}-64.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.airsquirrels.com/reflector/release-notes/windows',
	},
});
