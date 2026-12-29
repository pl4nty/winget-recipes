export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.zwift.com/download',
		regex: /\s*d="M\d+,\d+c-\.\d+,\d+-\d+,\.\d+-\d+,\.\d+v(\d+(?:\.\d+)+)/i,
	},
	urls: [{ url: 'https://cdn.zwift.com/app/ZwiftSetup.exe', overrides: { Architecture: 'x64' } }],
});
