export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://ava-tauri-prod.s3.amazonaws.com/?prefix=app-v&delimiter=/',
		regex: /<Prefix>app-v(\d+(?:\.\d+)+)\/<\/Prefix>/i,
	},
	urls: ['https://ava-tauri-prod.s3.amazonaws.com/app-v{version}/AvaCC_{version}_x64-setup.exe'],
	releaseNotes: { releaseNotesUrl: 'https://ava.canny.io/changelog' },
});
