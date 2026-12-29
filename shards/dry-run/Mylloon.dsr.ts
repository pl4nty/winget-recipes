export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://git.mylloon.fr/api/v1/repos/Anri/dsr/releases/latest',
		path: 'tag_name',
	},
	urls: ['https://git.mylloon.fr/Anri/dsr/releases/download/{version}/dsr-win32-x64-{version}.zip'],
});
